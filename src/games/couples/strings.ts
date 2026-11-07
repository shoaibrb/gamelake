import type { Locale } from "@/lib/i18n";
import { totStrings, type TotStrings } from "../thisorthat/strings";

/** Lines for end cards: [title, sub]. */
type Lines = [string, string][];

/** What the talk decks say (the guess decks reuse the This or That wording for everything else). */
export type TalkStrings = {
  help: string;
  /** "Alex reads this one" */
  reads: (name: string) => string;
  /** The same, when it is you. */
  readsYou: string;
  next: string;
  back: string;
  finish: string;
  start: string;
  startAgain: string;
  card: (i: number, n: number) => string;
  /** The line under the card: say it out loud, both answer. */
  both: string;
  hops: string[];
  startHint: string;
  waitMe: string;
  cardsLabel: string;
  doneLabel: string;
  end: Lines;
  newDeck: string;
};

export type CoupleStrings = TotStrings & {
  /** Guess decks: the turn to answer. */
  answerTitle: (name: string) => string;
  answerHint: string;
  mixName: string;
  allName: string;
  /** Guess decks: the reveal when you each chose something different, for decks of more than two answers. */
  talk: TalkStrings;
};

const en: Omit<CoupleStrings, keyof TotStrings> = {
  answerTitle: (n) => `${n}, your answer`,
  answerHint: "Tap your answer. Only you can see it.",
  mixName: "Mix",
  allName: "All of it",
  talk: {
    help: "Read the card out loud and each give your own answer. There are no wrong answers. Skip any card you'd rather not answer.",
    reads: (n) => `${n} reads this one`,
    readsYou: "You read this one",
    next: "Next card",
    back: "Back",
    finish: "Finish",
    start: "Start",
    startAgain: "Play again",
    card: (i, n) => `${i} / ${n}`,
    both: "Answer it out loud, both of you.",
    hops: ["Take your time. There's no hurry here.", "Listen all the way to the end of their answer.", "Ask one more question about it. That's where it gets good.", "I love hearing you two talk.", "Look at each other while you answer this one."],
    startHint: "Take turns reading each card out loud.",
    waitMe: "Either of you can move on to the next card.",
    cardsLabel: "Cards talked through",
    doneLabel: "Conversations",
    end: [
      ["That was a good talk", "You gave each other your full attention. That's the whole secret."],
      ["Closer than before", "A few honest answers can do that. Hops noticed."],
      ["Lovely conversation", "Come back tomorrow for a fresh set. Or pick up one answer you want to hear more about."],
      ["You made time for each other", "That's one of the nicest things two people can do."],
      ["Well asked, well answered", "Pick the card that surprised you most and ask one more question about it."],
    ],
    newDeck: "New cards",
  },
};

const es: typeof en = {
  answerTitle: (n) => `${n}, tu respuesta`,
  answerHint: "Toca tu respuesta. Solo tú la ves.",
  mixName: "Mezcla",
  allName: "Todo",
  talk: {
    help: "Lean la carta en voz alta y den cada uno su respuesta. No hay respuestas incorrectas. Salta cualquier carta que prefieras no contestar.",
    reads: (n) => `Lee ${n}`,
    readsYou: "Lees tú esta",
    next: "Siguiente carta",
    back: "Atrás",
    finish: "Terminar",
    start: "Empezar",
    startAgain: "Jugar otra vez",
    card: (i, n) => `${i} / ${n}`,
    both: "Respóndanla en voz alta, los dos.",
    hops: ["Tómense su tiempo. No hay prisa.", "Escucha su respuesta hasta el final.", "Hazle una pregunta más. Ahí es donde se pone bien.", "Me encanta oírlos hablar.", "Mírense mientras responden esta."],
    startHint: "Túrnense para leer cada carta en voz alta.",
    waitMe: "Cualquiera de los dos puede pasar a la siguiente carta.",
    cardsLabel: "Cartas conversadas",
    doneLabel: "Conversaciones",
    end: [
      ["Qué buena charla", "Se dieron toda la atención. Ese es el secreto."],
      ["Más cerca que antes", "Unas cuantas respuestas sinceras pueden lograrlo. Hops lo notó."],
      ["Una conversación preciosa", "Vuelvan mañana por un juego nuevo. O retomen una respuesta de la que quieran saber más."],
      ["Se hicieron tiempo el uno para el otro", "Es de lo más bonito que pueden hacer dos personas."],
      ["Bien preguntado, bien respondido", "Elige la carta que más te sorprendió y hazle una pregunta más."],
    ],
    newDeck: "Cartas nuevas",
  },
};

const pt: typeof en = {
  answerTitle: (n) => `${n}, sua resposta`,
  answerHint: "Toque na sua resposta. Só você vê.",
  mixName: "Mistura",
  allName: "Tudo",
  talk: {
    help: "Leiam a carta em voz alta e deem cada um a sua resposta. Não existem respostas erradas. Pulem qualquer carta que preferirem não responder.",
    reads: (n) => `${n} lê esta`,
    readsYou: "Você lê esta",
    next: "Próxima carta",
    back: "Voltar",
    finish: "Terminar",
    start: "Começar",
    startAgain: "Jogar de novo",
    card: (i, n) => `${i} / ${n}`,
    both: "Respondam em voz alta, os dois.",
    hops: ["Sem pressa. Tenham todo o tempo.", "Ouça a resposta até o fim.", "Faça mais uma pergunta sobre ela. É aí que fica bom.", "Adoro ouvir vocês conversando.", "Olhem um para o outro enquanto respondem esta."],
    startHint: "Revezem para ler cada carta em voz alta.",
    waitMe: "Qualquer um dos dois pode passar para a próxima carta.",
    cardsLabel: "Cartas conversadas",
    doneLabel: "Conversas",
    end: [
      ["Que boa conversa", "Vocês deram atenção total um ao outro. Esse é o segredo."],
      ["Mais perto do que antes", "Algumas respostas sinceras fazem isso. Hops reparou."],
      ["Uma conversa linda", "Voltem amanhã para um novo conjunto. Ou retomem uma resposta que queiram ouvir mais."],
      ["Vocês arrumaram tempo um para o outro", "É das coisas mais bonitas que duas pessoas podem fazer."],
      ["Bem perguntado, bem respondido", "Escolha a carta que mais surpreendeu e faça mais uma pergunta."],
    ],
    newDeck: "Cartas novas",
  },
};

const tr: typeof en = {
  answerTitle: (n) => `${n}, cevabın`,
  answerHint: "Cevabına dokun. Yalnızca sen görürsün.",
  mixName: "Karışık",
  allName: "Hepsi",
  talk: {
    help: "Kartı yüksek sesle okuyun ve ikiniz de kendi cevabınızı verin. Yanlış cevap yok. Cevaplamak istemediğiniz kartı geçin.",
    reads: (n) => `Bunu ${n} okuyor`,
    readsYou: "Bunu sen okuyorsun",
    next: "Sonraki kart",
    back: "Geri",
    finish: "Bitir",
    start: "Başla",
    startAgain: "Tekrar oyna",
    card: (i, n) => `${i} / ${n}`,
    both: "İkiniz de yüksek sesle cevaplayın.",
    hops: ["Acele yok, zamanınızı kullanın.", "Cevabını sonuna kadar dinle.", "Bir soru daha sor. Asıl güzel yer orası.", "Konuşmanızı dinlemeyi seviyorum.", "Bunu cevaplarken birbirinize bakın."],
    startHint: "Her kartı sırayla yüksek sesle okuyun.",
    waitMe: "İkinizden biri sonraki karta geçebilir.",
    cardsLabel: "Konuşulan kart",
    doneLabel: "Sohbetler",
    end: [
      ["Güzel bir sohbetti", "Birbirinize tüm dikkatinizi verdiniz. Bütün sır bu."],
      ["Öncekinden daha yakın", "Birkaç içten cevap bunu yapabilir. Hops fark etti."],
      ["Çok güzel bir konuşma", "Yeni bir set için yarın tekrar gelin. Ya da daha çok dinlemek istediğiniz bir cevaba dönün."],
      ["Birbiriniz için zaman ayırdınız", "İki insanın yapabileceği en güzel şeylerden biri."],
      ["İyi soruldu, iyi cevaplandı", "En çok şaşırtan kartı seç ve hakkında bir soru daha sor."],
    ],
    newDeck: "Yeni kartlar",
  },
};

const fr: typeof en = {
  answerTitle: (n) => `${n}, votre réponse`,
  answerHint: "Touchez votre réponse. Vous seul la voyez.",
  mixName: "Mélange",
  allName: "Tout",
  talk: {
    help: "Lisez la carte à voix haute et donnez chacun votre réponse. Il n'y a pas de mauvaise réponse. Passez toute carte à laquelle vous préférez ne pas répondre.",
    reads: (n) => `${n} lit celle-ci`,
    readsYou: "Vous lisez celle-ci",
    next: "Carte suivante",
    back: "Retour",
    finish: "Terminer",
    start: "Commencer",
    startAgain: "Rejouer",
    card: (i, n) => `${i} / ${n}`,
    both: "Répondez à voix haute, tous les deux.",
    hops: ["Prenez votre temps. Rien ne presse.", "Écoutez sa réponse jusqu'au bout.", "Posez une question de plus. C'est là que ça devient beau.", "J'adore vous entendre parler.", "Regardez-vous en répondant à celle-ci."],
    startHint: "Lisez chacun votre tour chaque carte à voix haute.",
    waitMe: "L'un ou l'autre peut passer à la carte suivante.",
    cardsLabel: "Cartes discutées",
    doneLabel: "Conversations",
    end: [
      ["Quelle belle discussion", "Vous vous êtes donné toute votre attention. C'est tout le secret."],
      ["Plus proches qu'avant", "Quelques réponses sincères suffisent. Hops l'a remarqué."],
      ["Une conversation adorable", "Revenez demain pour un nouveau jeu. Ou reprenez une réponse dont vous voulez en savoir plus."],
      ["Vous avez pris du temps l'un pour l'autre", "C'est l'une des plus belles choses que deux personnes puissent faire."],
      ["Bien demandé, bien répondu", "Choisissez la carte qui vous a le plus surpris et posez-y une question de plus."],
    ],
    newDeck: "Nouvelles cartes",
  },
};

const de: typeof en = {
  answerTitle: (n) => `${n}, deine Antwort`,
  answerHint: "Tippe auf deine Antwort. Nur du siehst sie.",
  mixName: "Mix",
  allName: "Alles",
  talk: {
    help: "Lest die Karte laut vor und gebt beide eure eigene Antwort. Es gibt keine falschen Antworten. Überspringt jede Karte, die ihr lieber nicht beantworten möchtet.",
    reads: (n) => `${n} liest diese vor`,
    readsYou: "Du liest diese vor",
    next: "Nächste Karte",
    back: "Zurück",
    finish: "Fertig",
    start: "Start",
    startAgain: "Nochmal spielen",
    card: (i, n) => `${i} / ${n}`,
    both: "Beantwortet sie laut, ihr beide.",
    hops: ["Lasst euch Zeit. Hier eilt nichts.", "Hör der Antwort bis zum Ende zu.", "Stell noch eine Frage dazu. Dann wird es richtig gut.", "Ich höre euch beiden so gern zu.", "Schaut euch an, während ihr diese beantwortet."],
    startHint: "Lest abwechselnd jede Karte laut vor.",
    waitMe: "Jeder von euch kann zur nächsten Karte weitergehen.",
    cardsLabel: "Besprochene Karten",
    doneLabel: "Gespräche",
    end: [
      ["Das war ein gutes Gespräch", "Ihr habt euch volle Aufmerksamkeit geschenkt. Das ist das ganze Geheimnis."],
      ["Näher als vorher", "Ein paar ehrliche Antworten reichen dafür. Hops hat es bemerkt."],
      ["Ein schönes Gespräch", "Kommt morgen für ein neues Set wieder. Oder greift eine Antwort auf, von der ihr mehr hören wollt."],
      ["Ihr habt euch Zeit füreinander genommen", "Das ist eines der schönsten Dinge, die zwei Menschen tun können."],
      ["Gut gefragt, gut geantwortet", "Such die Karte, die dich am meisten überrascht hat, und stell eine Frage mehr dazu."],
    ],
    newDeck: "Neue Karten",
  },
};

const extra: Record<Locale, typeof en> = { en, es, pt, tr, fr, de };

export function coupleStrings(locale: Locale): CoupleStrings {
  return { ...totStrings[locale], ...extra[locale] };
}
