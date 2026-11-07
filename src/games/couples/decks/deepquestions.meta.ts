import type { DeckMeta } from "../types";

export const deepquestions: DeckMeta = {
  id: "deepquestions",
  kind: "talk",
  name: { en: "Deep Questions for Couples", es: "Preguntas profundas para parejas", pt: "Perguntas profundas para casais", tr: "Çiftler İçin Derin Sorular", fr: "Questions profondes pour couples", de: "Tiefgründige Fragen für Paare" },
  slug: { en: "deep-questions-for-couples", es: "preguntas-profundas-para-parejas", pt: "perguntas-profundas-para-casais", tr: "ciftler-icin-derin-sorular", fr: "questions-profondes-pour-couples", de: "tiefgruendige-fragen-fuer-paare" },
  blurb: {
    en: "Deep conversation starters for two. One card at a time, about your past, values, future and each other.",
    es: "Preguntas para conversar a fondo en pareja. Una carta cada vez: el pasado, los valores, el futuro y vosotros dos.",
    pt: "Perguntas para conversar a fundo a dois. Uma carta por vez: passado, valores, futuro e vocês.",
    tr: "İkiniz için derin sohbet soruları. Her seferinde bir kart: geçmiş, değerler, gelecek ve siz.",
    fr: "Des questions pour parler vraiment à deux. Une carte à la fois : passé, valeurs, avenir et vous deux.",
    de: "Fragen für richtig gute Gespräche zu zweit, Karte für Karte: Vergangenheit, Werte, Zukunft und ihr beide.",
  },
  quickstart: {
    en: ["Take turns reading each card out loud.", "Both answer in your own words, as little or as much as you like.", "Follow the stories: ask one more question before moving on."],
    es: ["Turnaos para leer cada carta en voz alta.", "Responded los dos con vuestras palabras, lo que queráis contar.", "Tirad del hilo: haced una pregunta más antes de pasar."],
    pt: ["Revezem para ler cada carta em voz alta.", "Os dois respondem com as próprias palavras, o quanto quiserem.", "Sigam as histórias: façam mais uma pergunta antes de passar."],
    tr: ["Her kartı sırayla yüksek sesle okuyun.", "İkiniz de kendi sözlerinizle, istediğiniz kadar cevap verin.", "Hikâyelerin peşinden gidin: geçmeden önce bir soru daha sorun."],
    fr: ["Lisez chaque carte à voix haute, chacun son tour.", "Répondez tous les deux avec vos mots, autant que vous voulez.", "Suivez les histoires : posez une question de plus avant de passer."],
    de: ["Lest abwechselnd jede Karte laut vor.", "Antwortet beide mit euren Worten, so viel oder wenig ihr mögt.", "Bleibt neugierig: Stellt noch eine Frage, bevor ihr weitermacht."],
  },
  intro: {
    en: "Cards that start real conversations: your past, what you value, the future you picture and how you two love each other. Read one aloud, answer in your own words and skip any you don't feel like answering.",
    es: "Cartas que abren conversaciones de verdad: tu pasado, lo que valoras, el futuro que imaginas y cómo os queréis. Lee una en voz alta, responde con tus palabras y sáltate las que no te apetezcan.",
    pt: "Cartas que abrem conversas de verdade: seu passado, o que você valoriza, o futuro que imagina e como vocês se amam. Leia uma em voz alta, responda com suas palavras e pule as que não quiser responder.",
    tr: "Gerçek sohbetler başlatan kartlar: geçmişin, değer verdiklerin, hayal ettiğin gelecek ve birbirinizi nasıl sevdiğiniz. Birini yüksek sesle oku, kendi sözlerinle cevapla, canın istemediklerini atla.",
    fr: "Des cartes qui lancent de vraies conversations : votre passé, ce qui compte pour vous, l'avenir que vous imaginez et votre façon de vous aimer. Lisez-en une à voix haute, répondez avec vos mots et passez celles qui ne vous inspirent pas.",
    de: "Karten, die echte Gespräche anstoßen: deine Vergangenheit, was dir wichtig ist, die Zukunft, die du dir vorstellst, und wie ihr einander liebt. Lest eine Karte laut vor, antwortet mit euren eigenen Worten und überspringt, was ihr nicht beantworten mögt.",
  },
  hint: {
    en: "Read it out loud, then each answer in your own words.",
    es: "Léela en voz alta y responded cada uno con vuestras palabras.",
    pt: "Leia em voz alta e respondam cada um com as próprias palavras.",
    tr: "Yüksek sesle oku, sonra ikiniz de kendi sözlerinizle cevap verin.",
    fr: "Lisez-la à voix haute, puis répondez chacun avec vos mots.",
    de: "Lies sie laut vor, dann antwortet ihr beide mit euren Worten.",
  },
  packs: [
    {
      id: "dq_past",
      name: { en: "The past", es: "El pasado", pt: "O passado", tr: "Geçmiş", fr: "Le passé", de: "Die Vergangenheit" },
      eg: { en: "Childhood and turning points", es: "Infancia y puntos de inflexión", pt: "Infância e viradas", tr: "Çocukluk ve dönüm noktaları", fr: "Enfance et tournants", de: "Kindheit und Wendepunkte" },
    },
    {
      id: "dq_values",
      name: { en: "Values", es: "Valores", pt: "Valores", tr: "Değerler", fr: "Valeurs", de: "Werte" },
      eg: { en: "What matters to you", es: "Lo que te importa", pt: "O que importa para você", tr: "Senin için önemli olanlar", fr: "Ce qui compte pour toi", de: "Was dir wichtig ist" },
    },
    {
      id: "dq_future",
      name: { en: "The future", es: "El futuro", pt: "O futuro", tr: "Gelecek", fr: "L'avenir", de: "Die Zukunft" },
      eg: { en: "Hopes and the life you picture", es: "Sueños y la vida que imaginas", pt: "Sonhos e a vida que imagina", tr: "Umutlar ve hayalindeki hayat", fr: "Espoirs et vie rêvée", de: "Hoffnungen und Zukunftsbilder" },
    },
    {
      id: "dq_us",
      name: { en: "The two of us", es: "Nosotros dos", pt: "Nós dois", tr: "İkimiz", fr: "Nous deux", de: "Wir zwei" },
      eg: { en: "Love, needs and disagreements", es: "Amor, necesidades y desacuerdos", pt: "Amor, necessidades e desentendimentos", tr: "Aşk, ihtiyaçlar ve anlaşmazlıklar", fr: "Amour, besoins et désaccords", de: "Liebe, Bedürfnisse und Streit" },
    },
  ],
  rounds: [10, 20],
  scene: { mark: "chat", c: ["#3a3480", "#241f5a", "#161237"], glow: "rgba(255, 200, 120, 0.12)" },
};
