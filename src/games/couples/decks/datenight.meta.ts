import type { DeckMeta } from "../types";

export const datenight: DeckMeta = {
  id: "datenight",
  kind: "talk",
  name: { en: "Date Night Questions", es: "Preguntas para una cita", pt: "Perguntas para encontro a dois", tr: "Buluşma Gecesi Soruları", fr: "Questions pour une soirée en amoureux", de: "Fragen fürs Date", pl: "Pytania na randkę" },
  slug: { en: "date-night-questions", es: "preguntas-para-una-cita", pt: "perguntas-para-encontro-a-dois", tr: "bulusma-gecesi-sorulari", fr: "questions-pour-une-soiree-en-amoureux", de: "fragen-fuers-date", pl: "pytania-na-randke" },
  blurb: {
    en: "Conversation starters for couples: playful, cosy, out-and-about and romantic cards for your next date night.",
    es: "Temas de conversación para parejas: cartas divertidas, caseras, para salir y románticas para su próxima cita.",
    pt: "Ideias de conversa para casais: cartas divertidas, caseiras, de passeio e românticas para o seu próximo encontro.",
    tr: "Çiftler için sohbet başlatan sorular: bir sonraki buluşma geceniz için eğlenceli, sıcacık, dışarıda ve romantik kartlar.",
    fr: "Des sujets de conversation pour couples : cartes drôles, cosy, de sortie ou romantiques pour votre prochaine soirée à deux.",
    de: "Gesprächsstarter für Paare: verspielte, gemütliche und romantische Karten für euer nächstes Date, daheim oder unterwegs.",
    pl: "Pomysły na rozmowę dla par: zabawne, domowe, na mieście i romantyczne karty na kolejną randkę.",
  },
  quickstart: {
    en: ["Take turns reading a card out loud.", "Both of you answer, or do the tiny activity.", "Follow the stories, then draw the next card."],
    es: ["Túrnense para leer una carta en voz alta.", "Respondan los dos o hagan la miniactividad.", "Tiren del hilo de cada historia y saquen otra carta."],
    pt: ["Revezem para ler uma carta em voz alta.", "Os dois respondem, ou fazem a mini atividade.", "Sigam as histórias e peguem a próxima carta."],
    tr: ["Sırayla bir kartı yüksek sesle okuyun.", "İkiniz de cevaplayın ya da mini etkinliği yapın.", "Hikâyelerin peşinden gidin, sonra yeni kart çekin."],
    fr: ["Lisez une carte à voix haute, chacun son tour.", "Répondez tous les deux, ou faites la mini-activité.", "Laissez filer la discussion, puis piochez la suivante."],
    de: ["Lest abwechselnd eine Karte laut vor.", "Antwortet beide oder macht die kleine Aktion.", "Erzählt ruhig weiter, dann kommt die nächste Karte."],
    pl: ["Czytajcie karty na głos na zmianę.", "Odpowiedzcie oboje albo zróbcie krótkie zadanie.", "Słuchajcie swoich historii, potem dobierzcie kolejną kartę."],
  },
  intro: {
    en: "A deck of date night questions and tiny two-minute activities, in four packs from silly to sweet. Read a card aloud, answer together and see where the conversation goes.",
    es: "Un mazo de preguntas para citas y miniactividades de dos minutos, en cuatro packs que van de lo tonto a lo tierno. Lean una carta en voz alta, respondan juntos y vean adónde los lleva la conversación.",
    pt: "Um baralho de perguntas para o encontro a dois e mini atividades de dois minutos, em quatro pacotes que vão do bobo ao fofo. Leiam uma carta em voz alta, respondam juntos e vejam até onde a conversa vai.",
    tr: "Dört pakette, saçmadan tatlıya uzanan buluşma gecesi soruları ve iki dakikalık mini etkinlikler. Bir kartı yüksek sesle okuyun, birlikte cevaplayın ve sohbetin sizi nereye götürdüğünü görün.",
    fr: "Des questions pour une soirée en amoureux et des mini-activités de deux minutes, en quatre paquets, du fou rire à la tendresse. Lisez une carte à voix haute, répondez ensemble et voyez où la conversation vous mène.",
    de: "Karten mit Date-Fragen und kleinen Zwei-Minuten-Aktionen, in vier Paketen von albern bis romantisch. Lest eine Karte laut vor, antwortet beide und schaut, wohin euch das Gespräch führt.",
    pl: "Talia pytań na randkę i krótkich, dwuminutowych zadań w czterech zestawach: od wygłupów po czułości. Przeczytaj kartę na głos, odpowiedzcie razem i zobaczcie, dokąd zajdzie rozmowa.",
  },
  hint: {
    en: "Read it out loud, then answer together.",
    es: "Léela en voz alta y respondan juntos.",
    pt: "Leia em voz alta e respondam juntos.",
    tr: "Kartı yüksek sesle oku, sonra birlikte cevaplayın.",
    fr: "Lisez-la à voix haute, puis répondez ensemble.",
    de: "Lies sie laut vor, dann antwortet ihr beide.",
    pl: "Przeczytaj na głos, potem odpowiedzcie razem.",
  },
  packs: [
    {
      id: "dn_fun",
      name: { en: "Fun & Playful", es: "Divertidas", pt: "Divertidas", tr: "Eğlenceli", fr: "Pour rire", de: "Verspielt", pl: "Zabawa i luz" },
      eg: { en: "Favourites, would-you-ever", es: "Favoritos, ¿serías capaz?", pt: "Favoritos, você toparia?", tr: "Favoriler, yapar mıydın?", fr: "Préférences, et si… ?", de: "Lieblingsdinge, Gedankenspiele", pl: "Ulubione rzeczy, hipotetyczne pytania" },
    },
    {
      id: "dn_cosy",
      name: { en: "Cosy Night In", es: "Noche en casa", pt: "Noite em casa", tr: "Evde Bir Gece", fr: "Soirée à la maison", de: "Gemütlich zu Hause", pl: "Przytulny wieczór w domu" },
      eg: { en: "Food, movies, comfort", es: "Comida, pelis, mantita", pt: "Comida, filmes, conforto", tr: "Yemek, film, huzur", fr: "Repas, films, douceur", de: "Essen, Filme, Wohlfühlen", pl: "Jedzenie, filmy, wygoda" },
    },
    {
      id: "dn_out",
      name: { en: "Out & About", es: "De salida", pt: "Pra sair", tr: "Dışarıda", fr: "En sortie", de: "Unterwegs", pl: "Wyjście na miasto" },
      eg: { en: "New places, plan our next date", es: "Lugares nuevos, próxima cita", pt: "Lugares novos, próximo encontro", tr: "Yeni yerler, sıradaki buluşma", fr: "Nouveaux lieux, prochain rendez-vous", de: "Neue Orte, das nächste Date", pl: "Nowe miejsca, plan kolejnej randki" },
    },
    {
      id: "dn_romance",
      name: { en: "Sweet Nothings", es: "Cositas dulces", pt: "Palavras doces", tr: "Tatlı Sözler", fr: "Mots doux", de: "Kleine Liebesbeweise", pl: "Czułe słówka" },
      eg: { en: "Our story, compliments, rituals", es: "Nuestra historia, cumplidos", pt: "Nossa história, elogios", tr: "Hikâyemiz, iltifatlar, ritüeller", fr: "Notre histoire, compliments", de: "Unsere Geschichte, Komplimente", pl: "Nasza historia, komplementy, rytuały" },
    },
  ],
  rounds: [10, 20],
  scene: { mark: "heart", c: ["#5a2b4c", "#3a1b38", "#241228"], glow: "rgba(255, 179, 92, 0.12)" },
};
