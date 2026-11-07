import type { DeckMeta } from "../types";

export const flirty: DeckMeta = {
  id: "flirty",
  kind: "talk",
  name: {
    en: "Flirty Questions for Couples",
    es: "Preguntas coquetas para parejas",
    pt: "Perguntas de flerte para casais",
    tr: "Çiftler İçin Flörtöz Sorular",
    fr: "Questions coquines pour couples",
    de: "Flirtfragen für Paare",
  },
  slug: {
    en: "flirty-questions-for-couples",
    es: "preguntas-coquetas-para-parejas",
    pt: "perguntas-de-flerte-para-casais",
    tr: "cifter-icin-florturoz-sorular",
    fr: "questions-coquines-pour-couples",
    de: "flirty-fragen-fuer-paare",
  },
  blurb: {
    en: "Flirty questions to ask your partner: compliments, playful banter and sweet daydreams, one card at a time.",
    es: "Preguntas coquetas para tu pareja: piropos, pullas cariñosas y sueños románticos, carta a carta.",
    pt: "Perguntas para flertar com seu par: elogios, provocações carinhosas e sonhos românticos, uma carta por vez.",
    tr: "Partnerine sorulacak flörtöz sorular: iltifatlar, tatlı atışmalar ve romantik hayaller, her seferinde bir kart.",
    fr: "Des questions coquines à se poser en couple : compliments, taquineries et rêveries, carte par carte.",
    de: "Flirtfragen für dich und deinen Schatz: Komplimente, freches Geplänkel und süße Tagträume, Karte für Karte.",
  },
  quickstart: {
    en: ["Take turns reading each flirty card out loud.", "Both of you answer, and feel free to tease a little.", "Smile, blush, and pick the card you want to replay."],
    es: ["Turnaos para leer cada carta en voz alta.", "Responded los dos y picaos un poquito, con cariño.", "Sonreíd, ruborizaos y repetid vuestra carta favorita."],
    pt: ["Revezem para ler cada carta em voz alta.", "Os dois respondem, e podem provocar um pouquinho.", "Sorriam, corem um pouco e repitam a carta favorita."],
    tr: ["Her flörtöz kartı sırayla yüksek sesle okuyun.", "İkiniz de cevap verin, hafifçe de takılabilirsiniz.", "Gülümseyin, kızarın, en sevdiğiniz kartı tekrar konuşun."],
    fr: ["Lisez chaque carte coquine à voix haute, chacun son tour.", "Répondez tous les deux, et taquinez-vous un peu.", "Souriez, rougissez, puis parlez de la carte que vous préférez."],
    de: ["Lest die Karten abwechselnd laut vor.", "Antwortet beide und neckt euch ruhig ein bisschen.", "Lächelt, werdet rot und redet über eure Lieblingskarte."],
  },
  intro: {
    en: "Warm, playful questions for two: compliments, teasing and sweet daydreams about dates, kisses and slow dances. Read each card aloud and answer however you like. Always sweet, never over the line.",
    es: "Preguntas cálidas y juguetonas para dos: piropos, pullas cariñosas y sueños dulces sobre citas, besos y bailes lentos. Leed cada carta en voz alta y responded como queráis. Siempre con ternura, nunca pasándose.",
    pt: "Perguntas calorosas e divertidas para dois: elogios, provocações e sonhos fofos sobre encontros, beijos e danças lentas. Leiam cada carta em voz alta e respondam como quiserem. Sempre com carinho.",
    tr: "İki kişilik sıcak ve oyuncu sorular: iltifatlar, takılmalar ve randevular, öpücükler, yavaş danslar üzerine tatlı hayaller. Her kartı yüksek sesle okuyun, istediğiniz gibi cevaplayın. Hep tatlı, asla ileri gitmeyen sorular.",
    fr: "Des questions chaleureuses et espiègles pour deux : compliments, taquineries et rêveries douces sur les rendez-vous, les baisers et les slows. Lisez chaque carte à voix haute et répondez comme vous voulez. Toujours tendre.",
    de: "Warme, verspielte Fragen für zwei: Komplimente, Necken und süße Tagträume von Dates, Küssen und langsamen Tänzen. Lest jede Karte laut vor und antwortet, wie ihr mögt. Immer liebevoll.",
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
      id: "fq_sweet",
      name: { en: "Sweet", es: "Dulce", pt: "Fofo", tr: "Tatlı", fr: "Tendre", de: "Süß" },
      eg: { en: "Compliments, butterflies", es: "Piropos y mariposas", pt: "Elogios e frio na barriga", tr: "İltifat, kelebekler", fr: "Compliments, petits frissons", de: "Komplimente, Schmetterlinge" },
    },
    {
      id: "fq_playful",
      name: { en: "Playful", es: "Juguetón", pt: "Divertido", tr: "Oyuncu", fr: "Espiègle", de: "Verspielt" },
      eg: { en: "Teasing and pick-up lines", es: "Pullas y piropos", pt: "Provocações e cantadas", tr: "Takılma, tavlama replikleri", fr: "Taquineries, phrases de drague", de: "Necken, Anmachsprüche" },
    },
    {
      id: "fq_close",
      name: { en: "Close", es: "Cercano", pt: "Pertinho", tr: "Yakın", fr: "Tout près", de: "Nah" },
      eg: { en: "Dates, kisses, slow dances", es: "Citas, besos, bailes", pt: "Encontros, beijos, danças", tr: "Randevu, öpücük, dans", fr: "Rendez-vous, baisers, slows", de: "Dates, Küsse, Tanzen" },
    },
  ],
  rounds: [10, 20],
  scene: { mark: "spark", c: ["#4a2a46", "#2f1b34", "#1c1424"], glow: "rgba(255, 110, 170, 0.14)" },
};
