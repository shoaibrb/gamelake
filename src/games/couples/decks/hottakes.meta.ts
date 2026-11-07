import type { DeckMeta } from "../types";

export const hottakes: DeckMeta = {
  id: "hottakes",
  kind: "guess",
  name: { en: "Hot Takes for Couples", es: "Opiniones picantes para parejas", pt: "Opiniões polêmicas para casais", tr: "Çiftler İçin Sıcak Fikirler", fr: "Avis tranchés pour couples", de: "Hot Takes für Paare" },
  slug: { en: "hot-takes-questions", es: "opiniones-picantes-para-parejas", pt: "opinioes-polemicas-para-casais", tr: "ciftler-icin-sicak-fikirler", fr: "avis-tranches-pour-couples", de: "hot-takes-fuer-paare" },
  blurb: {
    en: "Agree or disagree with spicy little opinions, then guess where your partner stands. Light, funny, never serious.",
    es: "Di si estás de acuerdo o no con opiniones picantes y adivina qué piensa tu pareja. Ligero, divertido y nada serio.",
    pt: "Concorde ou discorde de opiniões polêmicas e adivinhe o que seu par pensa. Leve, divertido e nada sério.",
    tr: "Cesur küçük fikirlere katıl ya da katılma, sonra partnerinin ne dediğini tahmin et. Hafif, eğlenceli, asla fazla ciddi değil.",
    fr: "D'accord ou pas d'accord avec des avis piquants, puis devinez où en est l'autre. Léger et drôle.",
    de: "Freche Meinungen: Stimmst du zu oder nicht? Rate, wie dein Schatz denkt. Leicht und lustig.",
  },
  quickstart: {
    en: ["Read the hot take and pick: agree or disagree.", "Then guess what your partner picked.", "Debate the ones you split on, in good fun."],
    es: ["Lee la opinión y elige: de acuerdo o en desacuerdo.", "Luego adivina qué eligió tu pareja.", "Debatan con humor aquellas en las que no coinciden."],
    pt: ["Leia a opinião e escolha: concordo ou discordo.", "Depois adivinhe o que seu par escolheu.", "Debatam, na brincadeira, as que dividiram vocês."],
    tr: ["Fikri oku ve seç: katılıyorum ya da katılmıyorum.", "Sonra partnerinin ne seçtiğini tahmin et.", "Ayrıldığınız konuları şakayla tartışın."],
    fr: ["Lisez l'avis et choisissez : d'accord ou pas.", "Devinez ensuite le choix de l'autre.", "Débattez, avec humour, de ce qui vous divise."],
    de: ["Lies die Meinung und entscheide, ob du zustimmst.", "Rate dann, was dein Schatz gewählt hat.", "Diskutiert mit Humor, wo ihr anders denkt."],
  },
  intro: {
    en: "Each round shows a playful, mildly spicy opinion. Agree or disagree, then guess how your partner answered. The fun starts when you split.",
    es: "Cada ronda muestra una opinión juguetona y un poco picante. Decide si estás de acuerdo y adivina qué ha respondido tu pareja. Lo divertido empieza cuando no coinciden.",
    pt: "Cada rodada mostra uma opinião brincalhona e um pouco polêmica. Concorde ou discorde e adivinhe o que seu par respondeu. A diversão começa quando vocês discordam.",
    tr: "Her turda eğlenceli, hafif cesur bir fikir çıkar. Katıl ya da katılma, sonra partnerinin cevabını tahmin et. Eğlence ayrıldığınızda başlar.",
    fr: "Chaque manche montre un avis espiègle et un peu piquant. D'accord ou pas, puis devinez la réponse de l'autre. Le plaisir commence quand vous divergez.",
    de: "Jede Runde zeigt eine freche, leicht provokante Meinung. Stimm zu oder nicht und rate, wie dein Schatz geantwortet hat. Der Spaß beginnt, wenn ihr euch uneinig seid.",
  },
  hint: {
    en: "Do you agree or disagree with this hot take?",
    es: "¿Estás de acuerdo con esta opinión o no?",
    pt: "Você concorda ou discorda desta opinião?",
    tr: "Bu fikre katılıyor musun, katılmıyor musun?",
    fr: "Tu es d'accord ou pas avec cet avis ?",
    de: "Stimmst du dieser Meinung zu oder nicht?",
  },
  opts: {
    en: ["Agree", "Disagree"],
    es: ["De acuerdo", "En desacuerdo"],
    pt: ["Concordo", "Discordo"],
    tr: ["Katılıyorum", "Katılmıyorum"],
    fr: ["D'accord", "Pas d'accord"],
    de: ["Stimme zu", "Stimme nicht zu"],
  },
  optPics: ["/couples/thumb-up.svg", "/couples/thumb-down.svg"],
  packs: [
    {
      id: "ht_food",
      name: { en: "Food and drink", es: "Comida y bebida", pt: "Comida e bebida", tr: "Yeme içme", fr: "Cuisine et boissons", de: "Essen und Trinken" },
      eg: { en: "Pizza, snacks, coffee", es: "Pizza, snacks, café", pt: "Pizza, petiscos, café", tr: "Pizza, atıştırmalık, kahve", fr: "Pizza, snacks, café", de: "Pizza, Snacks, Kaffee" },
    },
    {
      id: "ht_love",
      name: { en: "Love and dating", es: "Amor y citas", pt: "Amor e encontros", tr: "Aşk ve randevu", fr: "Amour et sorties", de: "Liebe und Dating" },
      eg: { en: "Romance, texts, dates", es: "Romance, mensajes, citas", pt: "Romance, mensagens, encontros", tr: "Romantizm, mesajlar, buluşmalar", fr: "Romance, messages, rendez-vous", de: "Romantik, Nachrichten, Dates" },
    },
    {
      id: "ht_home",
      name: { en: "Home and habits", es: "Casa y hábitos", pt: "Casa e hábitos", tr: "Ev ve alışkanlıklar", fr: "Maison et habitudes", de: "Zuhause und Gewohnheiten" },
      eg: { en: "Chores, mornings, routines", es: "Tareas, mañanas, rutinas", pt: "Tarefas, manhãs, rotinas", tr: "Ev işleri, sabahlar, rutinler", fr: "Ménage, matins, routines", de: "Hausarbeit, Morgen, Routinen" },
    },
    {
      id: "ht_fun",
      name: { en: "Fun and culture", es: "Diversión y cultura", pt: "Diversão e cultura", tr: "Eğlence ve kültür", fr: "Loisirs et culture", de: "Spaß und Kultur" },
      eg: { en: "Movies, music, holidays", es: "Cine, música, vacaciones", pt: "Filmes, música, férias", tr: "Filmler, müzik, tatil", fr: "Films, musique, vacances", de: "Filme, Musik, Urlaub" },
    },
  ],
  rounds: [10, 16],
  scene: { mark: "spark", c: ["#1f4f55", "#143a44", "#0d2631"], glow: "rgba(255, 112, 60, 0.14)" },
};
