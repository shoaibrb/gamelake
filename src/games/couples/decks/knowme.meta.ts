import type { DeckMeta } from "../types";

export const knowme: DeckMeta = {
  id: "knowme",
  kind: "guess",
  name: { en: "How Well Do You Know Me?", es: "¿Cuánto me conoces?", pt: "O quanto você me conhece?", tr: "Beni Ne Kadar Tanıyorsun?", fr: "Me connais-tu bien ?", de: "Wie gut kennst du mich?", pl: "Jak dobrze mnie znasz?" },
  slug: { en: "how-well-do-you-know-me-questions", es: "cuanto-me-conoces-preguntas", pt: "o-quanto-voce-me-conhece", tr: "beni-ne-kadar-taniyorsun", fr: "me-connais-tu-bien-quiz", de: "wie-gut-kennst-du-mich-fragen", pl: "jak-dobrze-mnie-znasz" },
  blurb: {
    en: "Answer about yourself, then guess your partner's answer. Find out how well you really know each other.",
    es: "Responde sobre ti y luego adivina lo que ha respondido tu pareja. Descubran cuánto se conocen de verdad.",
    pt: "Responda sobre você e depois adivinhe a resposta do seu par. Descubram o quanto se conhecem de verdade.",
    tr: "Kendin hakkında cevap ver, sonra partnerinin cevabını tahmin et. Birbirinizi gerçekten ne kadar tanıyorsunuz?",
    fr: "Réponds pour toi, puis devine la réponse de l'autre. Découvrez si vous vous connaissez vraiment.",
    de: "Antworte über dich und rate dann die Antwort deines Schatzes. Findet heraus, wie gut ihr euch wirklich kennt.",
    pl: "Odpowiedz o sobie, a potem zgadnij odpowiedź partnera. Sprawdź, jak dobrze naprawdę się znacie.",
  },
  quickstart: {
    en: ["Pick the answer that is most you.", "Then guess what your partner picked about themselves.", "Chat about the surprises."],
    es: ["Elige la respuesta que más va contigo.", "Luego adivina qué ha elegido tu pareja.", "Comenten las sorpresas."],
    pt: ["Escolha a resposta que mais combina com você.", "Depois adivinhe o que seu par escolheu sobre si.", "Conversem sobre as surpresas."],
    tr: ["Sana en çok uyan cevabı seç.", "Sonra partnerinin kendisi için neyi seçtiğini tahmin et.", "Sürprizleri konuşun."],
    fr: ["Choisis la réponse qui te ressemble le plus.", "Puis devine ce que l'autre a répondu.", "Parlez des surprises."],
    de: ["Wähle die Antwort, die am meisten zu dir passt.", "Rate dann, was dein Schatz über sich gewählt hat.", "Sprecht über die Überraschungen."],
    pl: ["Wybierz odpowiedź, która jest najbardziej o tobie.", "Potem zgadnij, co o sobie wybrał partner.", "Pogadajcie o niespodziankach."],
  },
  intro: {
    en: "Each card is about you: pick the answer that fits you best, then guess which one your partner picked about themselves. There are no wrong answers, only things to learn.",
    es: "Cada carta trata de ti: elige la respuesta que más te represente y adivina cuál eligió tu pareja sobre sí misma. No hay respuestas malas, solo cosas por descubrir.",
    pt: "Cada carta é sobre você: escolha a resposta que mais combina com você e adivinhe qual seu par escolheu sobre si. Não há respostas erradas, só coisas a descobrir.",
    tr: "Her kart senin hakkında: sana en uygun cevabı seç, sonra partnerinin kendisi için hangisini seçtiğini tahmin et. Yanlış cevap yok, öğrenilecek şeyler var.",
    fr: "Chaque carte parle de toi : choisis la réponse qui te correspond le mieux, puis devine celle que l'autre a choisie. Pas de mauvaise réponse, juste des choses à découvrir.",
    de: "Jede Karte handelt von dir: Wähle die Antwort, die am besten zu dir passt, und rate, welche dein Schatz über sich gewählt hat. Es gibt keine falschen Antworten, nur Neues zu entdecken.",
    pl: "Każda karta jest o tobie: wybierz odpowiedź, która pasuje do ciebie najlepiej, a potem zgadnij, którą o sobie wybrał partner. Nie ma złych odpowiedzi, są tylko rzeczy do poznania.",
  },
  hint: {
    en: "Pick what is most true for you.",
    es: "Elige lo que más va contigo.",
    pt: "Escolha o que mais combina com você.",
    tr: "Sana en uygun olanı seç.",
    fr: "Choisis ce qui te ressemble le plus.",
    de: "Wähle, was am meisten auf dich zutrifft.",
    pl: "Wybierz to, co jest dla ciebie najbardziej prawdziwe.",
  },
  packs: [
    {
      id: "kn_faves",
      name: { en: "Favourites", es: "Favoritos", pt: "Favoritos", tr: "Favoriler", fr: "Favoris", de: "Lieblingsdinge", pl: "Ulubione" },
      eg: { en: "Food, music, movies", es: "Comida, música, cine", pt: "Comida, música, filmes", tr: "Yemek, müzik, film", fr: "Cuisine, musique, films", de: "Essen, Musik, Filme", pl: "Jedzenie, muzyka, filmy" },
    },
    {
      id: "kn_habits",
      name: { en: "Daily habits", es: "Hábitos diarios", pt: "Hábitos diários", tr: "Günlük alışkanlıklar", fr: "Habitudes", de: "Alltagsgewohnheiten", pl: "Codzienne nawyki" },
      eg: { en: "Mornings, stress, quirks", es: "Mañanas, estrés, manías", pt: "Manhãs, estresse, manias", tr: "Sabahlar, stres, tuhaflıklar", fr: "Matins, stress, manies", de: "Morgen, Stress, Macken", pl: "Poranki, stres, dziwactwa" },
    },
    {
      id: "kn_dreams",
      name: { en: "Dreams", es: "Sueños", pt: "Sonhos", tr: "Hayaller", fr: "Rêves", de: "Träume", pl: "Marzenia" },
      eg: { en: "Goals, wishes, bucket list", es: "Metas, deseos, lista de sueños", pt: "Metas, desejos, lista de sonhos", tr: "Hedefler, dilekler, hayal listesi", fr: "Projets, vœux, envies", de: "Ziele, Wünsche, Bucket List", pl: "Cele, życzenia, lista marzeń" },
    },
    {
      id: "kn_us",
      name: { en: "About us", es: "Sobre nosotros", pt: "Sobre nós", tr: "Biz", fr: "Nous deux", de: "Über uns", pl: "O nas" },
      eg: { en: "What I love, first impressions", es: "Lo que me encanta, primeras impresiones", pt: "O que amo, primeiras impressões", tr: "Sevdiklerim, ilk izlenim", fr: "Ce que j'aime, premières impressions", de: "Was ich liebe, erster Eindruck", pl: "Co kocham, pierwsze wrażenia" },
    },
  ],
  rounds: [8, 12],
  scene: { mark: "question", c: ["#1f5f6e", "#134552", "#0c2d38"], glow: "rgba(90, 220, 205, 0.12)" },
};
