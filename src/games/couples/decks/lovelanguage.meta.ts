import type { DeckMeta } from "../types";

export const lovelanguage: DeckMeta = {
  id: "lovelanguage",
  kind: "guess",
  name: {
    en: "Love Language Match",
    es: "Test de los lenguajes del amor",
    pt: "Teste das linguagens do amor",
    tr: "Aşk Dilleri Testi",
    fr: "Test des langages de l'amour",
    de: "Liebessprachen-Test für Paare",
  },
  slug: {
    en: "love-language-quiz",
    es: "test-lenguajes-del-amor",
    pt: "teste-linguagens-do-amor",
    tr: "ask-dilleri-testi",
    fr: "test-langages-de-l-amour",
    de: "liebessprachen-test",
  },
  blurb: {
    en: "Pick what makes you feel most loved, then guess your partner's pick. A playful love language quiz for two.",
    es: "Elige lo que te hace sentir más querido y adivina lo que elegirá tu pareja. Un test de lenguajes del amor para dos.",
    pt: "Escolha o que faz você se sentir mais amado e adivinhe a escolha do seu par. Um quiz de linguagens do amor a dois.",
    tr: "Kendini en çok sevilmiş hissettiren şeyi seç, partnerinin seçimini tahmin et. İki kişilik eğlenceli aşk dilleri testi.",
    fr: "Choisis ce qui te fait te sentir aimé, puis devine le choix de l'autre. Un test des langages de l'amour à deux.",
    de: "Wähle, was dich am meisten geliebt fühlen lässt, und rate die Wahl deines Partners. Ein Liebessprachen-Quiz für zwei.",
  },
  quickstart: {
    en: ["Read the situation and pick the answer that feels most loving.", "Then guess which one your partner picked.", "Talk about how each of you likes to be loved."],
    es: ["Lee la situación y elige la respuesta que más cariño te da.", "Luego adivina cuál eligió tu pareja.", "Hablen de cómo le gusta a cada uno que lo quieran."],
    pt: ["Leia a situação e escolha a resposta mais carinhosa.", "Depois adivinhe qual seu par escolheu.", "Conversem sobre como cada um gosta de ser amado."],
    tr: ["Durumu oku, sana en sevgi dolu gelen cevabı seç.", "Sonra partnerinin hangisini seçtiğini tahmin et.", "Her birinizin nasıl sevilmek istediğini konuşun."],
    fr: ["Lis la situation et choisis la réponse la plus tendre.", "Devine ensuite celle de l'autre.", "Parlez de la façon dont chacun aime être aimé."],
    de: ["Lies die Situation und wähle die liebevollste Antwort.", "Rate dann, welche dein Partner gewählt hat.", "Sprecht darüber, wie jeder von euch geliebt werden möchte."],
  },
  intro: {
    en: "Each card is a moment, like a hard day or a birthday, with four ways your partner could show love. Pick the one that would mean the most to you, then guess your partner's pick. Different answers are the interesting part.",
    es: "Cada carta es un momento, como un día difícil o un cumpleaños, con cuatro formas de demostrar cariño. Elige la que más te importaría y adivina la de tu pareja. Las respuestas distintas son lo más interesante.",
    pt: "Cada carta é um momento, como um dia difícil ou um aniversário, com quatro formas de demonstrar carinho. Escolha a que mais significaria para você e adivinhe a do seu par. As respostas diferentes são a parte interessante.",
    tr: "Her kart bir an anlatır: zor bir gün ya da doğum günü gibi. Sevgiyi göstermenin dört yolu var. Senin için en anlamlı olanı seç, sonra partnerinin seçimini tahmin et. Farklı cevaplar işin ilginç kısmı.",
    fr: "Chaque carte est un moment, comme une journée difficile ou un anniversaire, avec quatre façons de montrer son amour. Choisis celle qui compterait le plus pour toi, puis devine celle de l'autre. Les réponses différentes sont le plus intéressant.",
    de: "Jede Karte ist ein Moment, etwa ein harter Tag oder ein Geburtstag, mit vier Wegen, Liebe zu zeigen. Wähle die Antwort, die dir am meisten bedeuten würde, und rate die deines Partners. Unterschiedliche Antworten sind der spannende Teil.",
  },
  hint: {
    en: "Which of these would mean the most to you?",
    es: "¿Cuál de estas te importaría más?",
    pt: "Qual destas significaria mais para você?",
    tr: "Bunlardan hangisi senin için en anlamlı?",
    fr: "Laquelle compterait le plus pour toi ?",
    de: "Welche davon würde dir am meisten bedeuten?",
  },
  packs: [
    {
      id: "ll_daily",
      name: { en: "Ordinary days", es: "Días normales", pt: "Dias comuns", tr: "Sıradan günler", fr: "Jours ordinaires", de: "Ganz normale Tage" },
      eg: { en: "Mornings, evenings, weekends", es: "Mañanas, noches, findes", pt: "Manhãs, noites, fins de semana", tr: "Sabahlar, akşamlar, hafta sonu", fr: "Matins, soirs, week-ends", de: "Morgen, Abende, Wochenende" },
    },
    {
      id: "ll_hard",
      name: { en: "Hard times", es: "Momentos difíciles", pt: "Momentos difíceis", tr: "Zor zamanlar", fr: "Moments difficiles", de: "Schwere Zeiten" },
      eg: { en: "Stress, sad days, being ill", es: "Estrés, tristeza, enfermedad", pt: "Estresse, tristeza, doença", tr: "Stres, hüzün, hastalık", fr: "Stress, tristesse, maladie", de: "Stress, Traurigkeit, Krankheit" },
    },
    {
      id: "ll_party",
      name: { en: "Celebrations", es: "Celebraciones", pt: "Comemorações", tr: "Kutlamalar", fr: "Célébrations", de: "Feiern" },
      eg: { en: "Birthdays, wins, big days", es: "Cumples, logros, días clave", pt: "Aniversários, vitórias, datas", tr: "Doğum günü, başarılar, özel günler", fr: "Anniversaires, réussites, fêtes", de: "Geburtstage, Erfolge, Feste" },
    },
    {
      id: "ll_apart",
      name: { en: "Missing each other", es: "Extrañándonos", pt: "Com saudade", tr: "Birbirimizi özlerken", fr: "Quand on se manque", de: "Wenn wir uns vermissen" },
      eg: { en: "Long distance, time apart", es: "Distancia y tiempo separados", pt: "Distância e tempo longe", tr: "Mesafe ve ayrı zamanlar", fr: "Distance et séparation", de: "Fernbeziehung, Trennung auf Zeit" },
    },
  ],
  rounds: [8, 12],
  scene: { mark: "heart", c: ["#4a2a42", "#2c2a48", "#10303c"], glow: "rgba(255, 122, 162, 0.12)" },
};
