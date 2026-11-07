import type { DeckMeta } from "../types";

export const wouldyourather: DeckMeta = {
  id: "wouldyourather",
  kind: "guess",
  name: { en: "Would You Rather for Couples", es: "¿Qué prefieres? para parejas", pt: "Você Prefere para Casais", tr: "Hangisini Seçerdin? Çiftler İçin", fr: "Tu préfères ? pour couples", de: "Würdest du eher… für Paare" },
  slug: { en: "would-you-rather-for-couples", es: "que-prefieres-para-parejas", pt: "voce-prefere-para-casais", tr: "hangisini-secerdin-ciftler-icin", fr: "tu-preferes-pour-couples", de: "wuerdest-du-eher-fuer-paare" },
  blurb: {
    en: "Pick the option you like more, guess your partner's pick and laugh at the differences. 80 sweet and silly dilemmas.",
    es: "Elige la opción que más te guste, adivina la de tu pareja y rían de las diferencias. 80 dilemas dulces y divertidos.",
    pt: "Escolha a opção que mais gosta, adivinhe a do seu par e riam das diferenças. 80 dilemas doces e divertidos.",
    tr: "En çok sevdiğini seç, partnerinin seçimini tahmin et, farklılıklara gülün. 80 tatlı ve komik ikilem.",
    fr: "Choisis l'option que tu préfères, devine celle de l'autre et riez des différences. 80 dilemmes doux et drôles.",
    de: "Wähle, was dir besser gefällt, rate die Wahl deines Partners und lacht über die Unterschiede. 80 süße, witzige Dilemmas.",
  },
  quickstart: {
    en: ["Read the question and pick the option you like more.", "Then guess which one your partner picked.", "Talk about the picks that surprised you."],
    es: ["Lee la pregunta y elige la opción que más te guste.", "Luego adivina cuál eligió tu pareja.", "Hablen de las elecciones que los sorprendieron."],
    pt: ["Leia a pergunta e escolha a opção que mais gosta.", "Depois adivinhe qual o seu par escolheu.", "Conversem sobre as escolhas que surpreenderam."],
    tr: ["Soruyu oku ve en çok sevdiğin seçeneği seç.", "Sonra partnerinin hangisini seçtiğini tahmin et.", "Sizi şaşırtan seçimleri konuşun."],
    fr: ["Lis la question et choisis l'option que tu préfères.", "Devine ensuite laquelle l'autre a choisie.", "Parlez des choix qui vous ont surpris."],
    de: ["Lies die Frage und wähle, was dir besser gefällt.", "Rate dann, was dein Partner gewählt hat.", "Sprecht über die Wahlen, die euch überrascht haben."],
  },
  intro: {
    en: "Each round gives you two options. Pick the one you would rather have, then guess what your partner picked. Silly or sweet, every answer tells you something new.",
    es: "Cada ronda te da dos opciones. Elige la que preferirías y adivina qué eligió tu pareja. Sean tontas o dulces, todas las respuestas te cuentan algo nuevo.",
    pt: "Cada rodada traz duas opções. Escolha a que você preferiria e adivinhe o que seu par escolheu. Bobas ou doces, todas as respostas contam algo novo.",
    tr: "Her turda iki seçenek çıkar. Tercih edeceğini seç, sonra partnerinin ne seçtiğini tahmin et. Komik ya da tatlı, her cevap sana yeni bir şey anlatır.",
    fr: "Chaque manche propose deux options. Choisis celle que tu préférerais, puis devine le choix de l'autre. Drôles ou tendres, toutes les réponses apprennent quelque chose.",
    de: "Jede Runde bietet zwei Optionen. Wähle, was dir lieber wäre, und rate dann die Wahl deines Partners. Ob albern oder süß, jede Antwort verrät etwas Neues.",
  },
  hint: {
    en: "Which would you rather?",
    es: "¿Cuál preferirías?",
    pt: "Qual você preferiria?",
    tr: "Hangisini tercih ederdin?",
    fr: "Laquelle préférerais-tu ?",
    de: "Was wäre dir lieber?",
  },
  packs: [
    {
      id: "wy_fun",
      name: { en: "Silly and fun", es: "Tonto y divertido", pt: "Bobo e divertido", tr: "Komik ve eğlenceli", fr: "Fou et drôle", de: "Albern und lustig" },
      eg: { en: "Food, powers, giggles", es: "Comida, poderes, risas", pt: "Comida, poderes, risadas", tr: "Yemek, güçler, kahkaha", fr: "Repas, pouvoirs, fous rires", de: "Essen, Kräfte, Kichern" },
    },
    {
      id: "wy_love",
      name: { en: "Love and dates", es: "Amor y citas", pt: "Amor e encontros", tr: "Aşk ve randevu", fr: "Amour et sorties", de: "Liebe und Dates" },
      eg: { en: "Romance and gestures", es: "Romance y detalles", pt: "Romance e gestos", tr: "Romantizm ve jestler", fr: "Romance et attentions", de: "Romantik und Gesten" },
    },
    {
      id: "wy_life",
      name: { en: "Life together", es: "Vida juntos", pt: "Vida a dois", tr: "Birlikte hayat", fr: "Vie à deux", de: "Leben zu zweit" },
      eg: { en: "Home, travel, balance", es: "Casa, viajes, equilibrio", pt: "Casa, viagens, equilíbrio", tr: "Ev, gezi, denge", fr: "Maison, voyages, équilibre", de: "Zuhause, Reisen, Balance" },
    },
    {
      id: "wy_wild",
      name: { en: "Bold and wild", es: "Atrevido y salvaje", pt: "Ousado e selvagem", tr: "Cesur ve maceracı", fr: "Audacieux et fou", de: "Mutig und wild" },
      eg: { en: "Big adventures", es: "Grandes aventuras", pt: "Grandes aventuras", tr: "Büyük maceralar", fr: "Grandes aventures", de: "Große Abenteuer" },
    },
  ],
  rounds: [10, 16],
  scene: { mark: "question", c: ["#4a3270", "#2b2352", "#142a3a"], glow: "rgba(90, 224, 208, 0.12)" },
};
