import type { DeckMeta } from "../types";

export const truthordare: DeckMeta = {
  id: "truthordare",
  kind: "talk",
  name: { en: "Truth or Dare for Couples", es: "Verdad o reto para parejas", pt: "Verdade ou desafio para casais", tr: "Çiftler İçin Doğruluk mu Cesaret mi", fr: "Action ou vérité pour couples", de: "Wahrheit oder Pflicht für Paare", pl: "Prawda czy wyzwanie" },
  slug: { en: "truth-or-dare-for-couples", es: "verdad-o-reto-para-parejas", pt: "verdade-ou-desafio-para-casais", tr: "ciftler-icin-dogruluk-mu-cesaret-mi", fr: "action-ou-verite-pour-couples", de: "wahrheit-oder-pflicht-fuer-paare", pl: "prawda-czy-wyzwanie" },
  blurb: {
    en: "Truth or dare for two: honest, funny and sweet questions plus harmless dares you can do on the couch.",
    es: "Verdad o reto para dos: preguntas sinceras, divertidas y dulces, y retos inofensivos para hacer en el sofá.",
    pt: "Verdade ou desafio a dois: perguntas sinceras, divertidas e fofas, e desafios leves para fazer no sofá.",
    tr: "İki kişilik doğruluk mu cesaret mi: samimi, komik, tatlı sorular ve koltukta yapabileceğiniz zararsız cesaret görevleri.",
    fr: "Action ou vérité à deux : questions sincères, drôles et douces, et défis inoffensifs à faire sur le canapé.",
    de: "Wahrheit oder Pflicht zu zweit: ehrliche, lustige und süße Fragen und harmlose Aufgaben fürs Sofa.",
    pl: "Prawda czy wyzwanie dla dwojga: szczere, zabawne i słodkie pytania oraz niewinne wyzwania do wykonania na kanapie.",
  },
  quickstart: {
    en: ["Take turns reading each card out loud.", "Answer the truth, or do the dare together.", "Laugh, then ask a follow-up question."],
    es: ["Túrnense para leer cada carta en voz alta.", "Respondan la verdad o hagan el reto juntos.", "Ríanse y hagan una pregunta más."],
    pt: ["Revezem para ler cada carta em voz alta.", "Respondam a verdade ou façam o desafio juntos.", "Riam e façam mais uma pergunta."],
    tr: ["Kartları sırayla yüksek sesle okuyun.", "Soruyu dürüstçe cevaplayın ya da görevi birlikte yapın.", "Gülün, sonra bir soru daha sorun."],
    fr: ["Lisez chaque carte à voix haute, chacun son tour.", "Répondez sincèrement ou relevez le défi ensemble.", "Riez, puis posez une question de plus."],
    de: ["Lest abwechselnd jede Karte laut vor.", "Beantwortet die Frage oder macht die Aufgabe zusammen.", "Lacht und fragt noch einmal nach."],
    pl: ["Czytajcie na głos kolejne karty, na zmianę.", "Odpowiedz na pytanie albo wykonajcie wyzwanie razem.", "Pośmiejcie się i zadajcie pytanie dodatkowe."],
  },
  intro: {
    en: "Truth or dare made for two. Each card is a question to answer honestly or a playful dare to do right there on the couch. Read it aloud, take your turn, and keep it light.",
    es: "Verdad o reto pensado para dos. Cada carta es una pregunta para responder con sinceridad o un reto divertido para hacer ahí mismo, en el sofá. Léanla en voz alta, hagan su turno y que no falte el buen humor.",
    pt: "Verdade ou desafio feito para dois. Cada carta é uma pergunta para responder com sinceridade ou um desafio divertido para fazer ali mesmo, no sofá. Leiam em voz alta, cada um na sua vez, e mantenham o clima leve.",
    tr: "İki kişi için doğruluk mu cesaret mi. Her kart, dürüstçe cevaplanacak bir soru ya da koltukta hemen yapılacak eğlenceli bir cesaret görevi. Yüksek sesle okuyun, sırayla oynayın ve havayı hafif tutun.",
    fr: "Action ou vérité pensé pour deux. Chaque carte est une question à laquelle répondre sincèrement ou un défi amusant à relever sur le canapé. Lisez-la à voix haute, jouez à tour de rôle et gardez la légèreté.",
    de: "Wahrheit oder Pflicht für zwei. Jede Karte ist eine Frage, die ihr ehrlich beantwortet, oder eine spielerische Aufgabe, die ihr gleich auf dem Sofa erledigt. Lest sie laut vor, wechselt euch ab und bleibt locker.",
    pl: "Prawda czy wyzwanie stworzone dla dwojga. Każda karta to pytanie, na które odpowiadasz szczerze, albo zabawne wyzwanie do wykonania na kanapie. Przeczytaj na głos, weź swoją kolejkę i trzymaj lekki klimat.",
  },
  hint: {
    en: "Read it out loud, then answer it or do it together.",
    es: "Léela en voz alta y respóndanla o háganla juntos.",
    pt: "Leia em voz alta e respondam ou façam juntos.",
    tr: "Yüksek sesle oku, sonra cevaplayın ya da birlikte yapın.",
    fr: "Lisez-la à voix haute, puis répondez ou faites-la ensemble.",
    de: "Lies sie laut vor, dann antwortet ihr oder erledigt die Aufgabe.",
    pl: "Przeczytaj na głos, potem odpowiedz albo wykonajcie to razem.",
  },
  packs: [
    {
      id: "td_truth",
      name: { en: "Truth", es: "Verdad", pt: "Verdade", tr: "Doğruluk", fr: "Vérité", de: "Wahrheit", pl: "Prawda" },
      eg: { en: "Honest, funny, sweet", es: "Sinceras, graciosas, dulces", pt: "Sinceras, engraçadas, fofas", tr: "Samimi, komik, tatlı", fr: "Sincères, drôles, douces", de: "Ehrlich, lustig, süß", pl: "Szczere, zabawne, słodkie" },
    },
    {
      id: "td_dare",
      name: { en: "Dare", es: "Reto", pt: "Desafio", tr: "Cesaret", fr: "Action", de: "Pflicht", pl: "Wyzwanie" },
      eg: { en: "Do it on the couch", es: "Para hacer en el sofá", pt: "Para fazer no sofá", tr: "Koltukta yapılır", fr: "À faire sur le canapé", de: "Fürs Sofa", pl: "Do zrobienia na kanapie" },
    },
    {
      id: "td_silly",
      name: { en: "Silly", es: "Tonterías", pt: "Bobeira", tr: "Komik", fr: "Délire", de: "Albern", pl: "Wygłupy" },
      eg: { en: "Goofy mix of both", es: "Mezcla disparatada", pt: "Mistura maluca", tr: "Komik karışım", fr: "Mélange déjanté", de: "Ein bisschen Quatsch", pl: "Zwariowany miks obu" },
    },
  ],
  rounds: [12, 20],
  scene: { mark: "spark", c: ["#4a2a6e", "#321a52", "#1f1236"], glow: "rgba(255, 110, 200, 0.14)" },
};
