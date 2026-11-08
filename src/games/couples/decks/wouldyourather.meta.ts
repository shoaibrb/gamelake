import type { DeckMeta } from "../types";

export const wouldyourather: DeckMeta = {
  id: "wouldyourather",
  kind: "guess",
  name: { en: "Would You Rather for Couples", es: "¿Qué prefieres? para parejas", pt: "Você Prefere para casais", tr: "Hangisini Seçerdin? Çiftler İçin", fr: "Tu préfères ? pour couples", de: "Würdest du eher? Für Paare", pl: "Wolałbyś? Dla par" },
  slug: { en: "would-you-rather-for-couples", es: "que-prefieres-para-parejas", pt: "voce-prefere-para-casais", tr: "hangisini-secerdin-ciftler-icin", fr: "tu-preferes-pour-couples", de: "wuerdest-du-eher-fuer-paare", pl: "wolalbys-dla-par" },
  blurb: {
    en: "Pick the option you like more, guess your partner's pick and laugh at the differences. 80 sweet and silly dilemmas.",
    es: "Elige la opción que más te guste, adivina la de tu pareja y ríanse de las diferencias. 80 dilemas tiernos y divertidos.",
    pt: "Escolha a opção de que mais gosta, adivinhe a do seu par e riam das diferenças. 80 dilemas fofos e divertidos.",
    tr: "Daha çok sevdiğin seçeneği seç, partnerinin seçimini tahmin et ve farklılıklarınıza gülün. 80 tatlı ve komik ikilem.",
    fr: "Choisis l'option que tu préfères, devine celle de l'autre et riez des différences. 80 dilemmes doux et drôles.",
    de: "Wähle, was dir lieber wäre, rate die Wahl deines Schatzes und lacht über die Unterschiede. 80 süße, witzige Dilemmas.",
    pl: "Wybierz opcję, która bardziej ci pasuje, zgadnij wybór drugiej osoby i pośmiejcie się z różnic. 80 słodkich i szalonych dylematów.",
  },
  quickstart: {
    en: ["Read the question and pick the option you like more.", "Then guess which one your partner picked.", "Talk about the picks that surprised you."],
    es: ["Lee la pregunta y elige la opción que más te guste.", "Luego adivina cuál ha elegido tu pareja.", "Hablen de las elecciones que los han sorprendido."],
    pt: ["Leia a pergunta e escolha a opção de que mais gosta.", "Depois adivinhe qual o seu par escolheu.", "Conversem sobre as escolhas que surpreenderam."],
    tr: ["Soruyu oku ve daha çok sevdiğin seçeneği seç.", "Sonra partnerinin hangisini seçtiğini tahmin et.", "Sizi şaşırtan seçimleri konuşun."],
    fr: ["Lis la question et choisis l'option que tu préfères.", "Devine ensuite laquelle l'autre a choisie.", "Parlez des choix qui vous ont surpris."],
    de: ["Lies die Frage und wähle, was dir lieber wäre.", "Rate dann, was dein Schatz gewählt hat.", "Sprecht über die Antworten, die euch überrascht haben."],
    pl: ["Przeczytaj pytanie i wybierz opcję, która bardziej ci odpowiada.", "Potem zgadnij, co wybrała druga osoba.", "Pogadajcie o wyborach, które was zaskoczyły."],
  },
  intro: {
    en: "Each round gives you two options. Pick the one you would rather have, then guess what your partner picked. Silly or sweet, every answer tells you something new.",
    es: "Cada ronda te da dos opciones. Elige la que prefieras y adivina qué ha elegido tu pareja. Tontas o tiernas, todas las respuestas te descubren algo nuevo.",
    pt: "Cada rodada traz duas opções. Escolha a que você preferiria e adivinhe o que seu par escolheu. Bobas ou doces, todas as respostas contam algo novo.",
    tr: "Her turda iki seçenek çıkar. Tercih ettiğin seçeneğe dokun, sonra partnerinin ne seçtiğini tahmin et. Komik ya da tatlı, her cevap sana yeni bir şey anlatır.",
    fr: "Chaque manche propose deux options. Choisis celle que tu préférerais, puis devine le choix de l'autre. Drôles ou tendres, chaque réponse vous apprend quelque chose.",
    de: "Jede Runde bietet zwei Möglichkeiten. Wähle, was dir lieber wäre, und rate dann die Wahl deines Schatzes. Ob albern oder süß, jede Antwort verrät etwas Neues.",
    pl: "W każdej rundzie masz dwie opcje. Wybierz tę, którą wolisz, a potem zgadnij, co wybrała druga osoba. Zabawna czy czuła, każda odpowiedź mówi o was coś nowego.",
  },
  hint: {
    en: "Which would you rather?",
    es: "¿Cuál preferirías?",
    pt: "Qual você preferiria?",
    tr: "Hangisini tercih ederdin?",
    fr: "Laquelle préférerais-tu ?",
    de: "Was wäre dir lieber?",
    pl: "Co wolisz?",
  },
  packs: [
    {
      id: "wy_fun",
      name: { en: "Silly and fun", es: "Tonto y divertido", pt: "Bobo e divertido", tr: "Komik ve eğlenceli", fr: "Fou et drôle", de: "Albern und lustig", pl: "Zwariowane i zabawne" },
      eg: { en: "Food, powers, giggles", es: "Comida, poderes, risas", pt: "Comida, poderes, risadas", tr: "Yemek, güçler, kahkaha", fr: "Repas, pouvoirs, fous rires", de: "Essen, Kräfte, Kichern", pl: "Jedzenie, supermoce, śmiechy" },
    },
    {
      id: "wy_love",
      name: { en: "Love and dates", es: "Amor y citas", pt: "Amor e encontros", tr: "Aşk ve randevu", fr: "Amour et sorties", de: "Liebe und Dates", pl: "Miłość i randki" },
      eg: { en: "Romance and gestures", es: "Romance y detalles", pt: "Romance e gestos", tr: "Romantizm ve jestler", fr: "Romance et attentions", de: "Romantik und Gesten", pl: "Romantyzm i gesty" },
    },
    {
      id: "wy_life",
      name: { en: "Life together", es: "Vida juntos", pt: "Vida a dois", tr: "Birlikte hayat", fr: "Vie à deux", de: "Leben zu zweit", pl: "Wspólne życie" },
      eg: { en: "Home, travel, balance", es: "Casa, viajes, equilibrio", pt: "Casa, viagens, equilíbrio", tr: "Ev, gezi, denge", fr: "Maison, voyages, équilibre", de: "Zuhause, Reisen, Balance", pl: "Dom, podróże, równowaga" },
    },
    {
      id: "wy_wild",
      name: { en: "Bold and wild", es: "Atrevido y salvaje", pt: "Ousado e radical", tr: "Cesur ve maceracı", fr: "Audacieux et fou", de: "Mutig und wild", pl: "Odważne i szalone" },
      eg: { en: "Big adventures", es: "Grandes aventuras", pt: "Grandes aventuras", tr: "Büyük maceralar", fr: "Grandes aventures", de: "Große Abenteuer", pl: "Wielkie przygody" },
    },
  ],
  rounds: [10, 16],
  scene: { mark: "question", c: ["#4a3270", "#2b2352", "#142a3a"], glow: "rgba(90, 224, 208, 0.12)" },
};
