import type { DeckMeta } from "../types";

export const redgreen: DeckMeta = {
  id: "redgreen",
  kind: "guess",
  name: { en: "Red Flag or Green Flag", es: "Bandera roja o verde", pt: "Bandeira vermelha ou verde", tr: "Kırmızı mı Yeşil mi Bayrak", fr: "Drapeau rouge ou vert", de: "Rote oder grüne Flagge" },
  slug: { en: "red-flag-green-flag", es: "bandera-roja-o-verde", pt: "bandeira-vermelha-ou-verde", tr: "kirmizi-mi-yesil-mi-bayrak", fr: "drapeau-rouge-ou-vert", de: "rote-oder-gruene-flagge" },
  blurb: {
    en: "Is it a red flag or a green flag? Decide, guess your partner's call and talk about why.",
    es: "¿Bandera roja o verde? Decide, adivina qué ha dicho tu pareja y hablad de por qué.",
    pt: "Bandeira vermelha ou verde? Decida, adivinhe a escolha do seu par e conversem sobre o porquê.",
    tr: "Kırmızı bayrak mı, yeşil bayrak mı? Karar ver, partnerinin kararını tahmin et ve nedenini konuşun.",
    fr: "Drapeau rouge ou vert ? Décidez, devinez le choix de l'autre et parlez-en.",
    de: "Rote oder grüne Flagge? Entscheide, rate die Wahl deines Schatzes und sprecht darüber.",
  },
  quickstart: {
    en: ["Read the habit and call it: green flag or red flag.", "Then guess how your partner called it.", "Talk about the ones you saw differently."],
    es: ["Lee el hábito y decide: bandera verde o roja.", "Luego adivina qué ha dicho tu pareja.", "Comentad en qué no habéis coincidido."],
    pt: ["Leia o hábito e decida: bandeira verde ou vermelha.", "Depois adivinhe o que seu par escolheu.", "Conversem sobre o que viram diferente."],
    tr: ["Alışkanlığı oku ve karar ver: yeşil bayrak mı, kırmızı bayrak mı?", "Sonra partnerinin ne dediğini tahmin et.", "Farklı gördüklerinizi konuşun."],
    fr: ["Lisez l'habitude et tranchez : drapeau vert ou rouge.", "Devinez ensuite le choix de l'autre.", "Parlez de ce que vous voyez différemment."],
    de: ["Lies die Karte und entscheide: grüne oder rote Flagge?", "Rate dann, wie dein Schatz entschieden hat.", "Sprecht über das, was ihr anders seht."],
  },
  intro: {
    en: "Each round shows a habit or situation. Call it a green flag or a red flag, then guess how your partner called it. Different answers are the interesting part.",
    es: "Cada ronda muestra un hábito o una situación. Decide si es bandera verde o roja y adivina qué ha dicho tu pareja. Las respuestas distintas son lo más interesante.",
    pt: "Cada rodada mostra um hábito ou situação. Decida se é bandeira verde ou vermelha e adivinhe o que seu par escolheu. As respostas diferentes são a parte interessante.",
    tr: "Her turda bir alışkanlık ya da durum çıkar. Yeşil bayrak mı, kırmızı bayrak mı, karar ver, sonra partnerinin kararını tahmin et. Farklı cevaplar işin ilginç kısmı.",
    fr: "Chaque manche montre une habitude ou une situation. Dites si c'est un drapeau vert ou rouge, puis devinez le choix de l'autre. Le plus intéressant, ce sont les réponses différentes.",
    de: "Jede Runde zeigt eine Gewohnheit oder Situation. Entscheide, ob sie für dich eine grüne oder rote Flagge ist, und rate dann die Wahl deines Schatzes. Unterschiedliche Antworten sind der spannende Teil.",
  },
  hint: {
    en: "Is this a green flag or a red flag for you?",
    es: "¿Para ti es bandera verde o roja?",
    pt: "Para você é bandeira verde ou vermelha?",
    tr: "Bu senin için yeşil bayrak mı, kırmızı bayrak mı?",
    fr: "Pour toi, drapeau vert ou rouge ?",
    de: "Ist das für dich eine grüne oder rote Flagge?",
  },
  opts: {
    en: ["Green flag", "Red flag"],
    es: ["Bandera verde", "Bandera roja"],
    pt: ["Bandeira verde", "Bandeira vermelha"],
    tr: ["Yeşil bayrak", "Kırmızı bayrak"],
    fr: ["Drapeau vert", "Drapeau rouge"],
    de: ["Grüne Flagge", "Rote Flagge"],
  },
  optPics: ["/couples/flag-green.svg", "/couples/flag-red.svg"],
  packs: [
    {
      id: "rg_habits",
      name: { en: "Habits", es: "Hábitos", pt: "Hábitos", tr: "Alışkanlıklar", fr: "Habitudes", de: "Gewohnheiten" },
      eg: { en: "Everyday quirks", es: "Manías del día a día", pt: "Manias do dia a dia", tr: "Günlük tuhaflıklar", fr: "Petites manies", de: "Alltägliche Macken" },
    },
    {
      id: "rg_tech",
      name: { en: "Phones and texts", es: "Móviles y mensajes", pt: "Celular e mensagens", tr: "Telefon ve mesaj", fr: "Téléphone et messages", de: "Handy und Nachrichten" },
      eg: { en: "Replies and screens", es: "Respuestas y pantallas", pt: "Respostas e telas", tr: "Cevaplar ve ekranlar", fr: "Réponses et écrans", de: "Antworten und Bildschirme" },
    },
    {
      id: "rg_love",
      name: { en: "Dates and love", es: "Citas y amor", pt: "Encontros e amor", tr: "Randevu ve aşk", fr: "Sorties et amour", de: "Dates und Liebe" },
      eg: { en: "Romance moments", es: "Momentos románticos", pt: "Momentos românticos", tr: "Romantik anlar", fr: "Moments romantiques", de: "Romantische Momente" },
    },
    {
      id: "rg_life",
      name: { en: "Life together", es: "Vida juntos", pt: "Vida a dois", tr: "Birlikte hayat", fr: "Vie à deux", de: "Leben zu zweit" },
      eg: { en: "Money, home, family", es: "Dinero, casa, familia", pt: "Dinheiro, casa, família", tr: "Para, ev, aile", fr: "Argent, maison, famille", de: "Geld, Zuhause, Familie" },
    },
  ],
  rounds: [10, 16],
  scene: { mark: "flag", c: ["#24404a", "#182e38", "#10202a"], glow: "rgba(120, 220, 140, 0.12)" },
};
