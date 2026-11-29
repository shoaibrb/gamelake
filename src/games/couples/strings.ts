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
  /** End the deck early: the end card with the cards talked through so far. */
  doneNow: string;
  /** For someone reading on their own (from the 3rd card): see every question at once, or send the deck to a partner. */
  aloneTitle: string;
  aloneSub: string;
  seeAll: (n: number) => string;
  sendPartner: string;
  /** The list of every card: tap one to ask it on its own card. */
  listHint: string;
  toCards: string;
  /** Someone who came for the questions sees the list first: its heading, and the way into the card game. */
  listTitle: (n: number) => string;
  asGame: string;
  close: string;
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
  /** Setup: how many cards to play. */
  sizeTitle: string;
  size: (n: number) => string;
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
    doneNow: "We're done for now",
    aloneTitle: "Reading on your own?",
    aloneSub: "See every question at once, or send them to your partner and play on two phones.",
    seeAll: (n) => `See all ${n}`,
    sendPartner: "Send to partner",
    listHint: "Tap a question to ask it on its own card.",
    listTitle: (n) => `All ${n} questions`,
    asGame: "Play it as a game with your partner",
    toCards: "Back to the cards",
    close: "Close",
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
      ["Thanks for sharing", "Every answer was a little gift. Heart to heart, done ❤️"],
      ["That was a good talk", "You gave each other your full attention. That's the whole secret."],
      ["Closer than before", "A few honest answers can do that. Hops noticed."],
      ["Lovely conversation", "Come back another day for a fresh set, or pick one answer you want to hear more about."],
      ["You made time for each other", "That's one of the nicest things two people can do."],
      ["Well asked, well answered", "Pick the card that surprised you most and ask one more question about it."],
    ],
    newDeck: "New cards",
    sizeTitle: "How many cards",
    size: (n) => `${n} cards`,
  },
};

const es: typeof en = {
  answerTitle: (n) => `${n}, tu respuesta`,
  answerHint: "Toca tu respuesta. Solo tú la ves.",
  mixName: "Mezcla",
  allName: "Todo",
  talk: {
    help: "Lean la carta en voz alta y que cada uno dé su respuesta. No hay respuestas incorrectas. Sáltate cualquier carta que prefieras no contestar.",
    reads: (n) => `Lee ${n}`,
    readsYou: "Te toca leer a ti",
    next: "Siguiente carta",
    back: "Atrás",
    finish: "Terminar",
    doneNow: "Lo dejamos aquí",
    aloneTitle: "¿Lo lees a solas?",
    aloneSub: "Mira todas las preguntas de una vez, o envíaselas a tu pareja y jugad en dos móviles.",
    seeAll: (n) => `Ver las ${n}`,
    sendPartner: "Enviar a mi pareja",
    listHint: "Toca una pregunta para hacerla en su propia carta.",
    listTitle: (n) => `Las ${n} preguntas`,
    asGame: "Jugarlo como un juego con tu pareja",
    toCards: "Volver a las cartas",
    close: "Cerrar",
    start: "Empezar",
    startAgain: "Jugar otra vez",
    card: (i, n) => `${i} / ${n}`,
    both: "Respóndanla en voz alta, los dos.",
    hops: ["Tómense su tiempo. Aquí no hay prisa.", "Escucha su respuesta hasta el final.", "Hazle una pregunta más sobre eso. Ahí es donde se pone interesante.", "Me encanta oírlos hablar.", "Mírense a los ojos mientras responden esta."],
    startHint: "Túrnense para leer cada carta en voz alta.",
    waitMe: "Cualquiera de los dos puede pasar a la siguiente carta.",
    cardsLabel: "Cartas comentadas",
    doneLabel: "Conversaciones",
    end: [
      ["Gracias por compartir", "Cada respuesta ha sido un pequeño regalo. De corazón a corazón ❤️"],
      ["Qué buena charla", "Se han dedicado toda su atención. Ese es todo el secreto."],
      ["Más cerca que antes", "Unas cuantas respuestas sinceras pueden lograrlo. Hops se ha dado cuenta."],
      ["Una conversación preciosa", "Vuelvan mañana para una tanda nueva. O retomen una respuesta de la que quieran saber más."],
      ["Han sacado tiempo el uno para el otro", "Es de lo más bonito que pueden hacer dos personas."],
      ["Bien preguntado, bien respondido", "Elijan la carta que más los haya sorprendido y háganse una pregunta más sobre ella."],
    ],
    newDeck: "Cartas nuevas",
    sizeTitle: "Cuántas cartas",
    size: (n) => `${n} cartas`,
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
    doneNow: "Paramos por aqui",
    aloneTitle: "Lendo sozinho?",
    aloneSub: "Veja todas as perguntas de uma vez ou mande para o seu par e joguem em dois celulares.",
    seeAll: (n) => `Ver as ${n}`,
    sendPartner: "Mandar para o par",
    listHint: "Toque numa pergunta para fazê-la na própria carta.",
    listTitle: (n) => `As ${n} perguntas`,
    asGame: "Jogar como um jogo com o seu par",
    toCards: "Voltar às cartas",
    close: "Fechar",
    start: "Começar",
    startAgain: "Jogar de novo",
    card: (i, n) => `${i} / ${n}`,
    both: "Respondam em voz alta, os dois.",
    hops: ["Sem pressa. O tempo é todo de vocês.", "Ouça a resposta até o fim.", "Faça mais uma pergunta sobre ela. É aí que fica bom.", "Adoro ouvir vocês conversando.", "Olhem um para o outro enquanto respondem esta."],
    startHint: "Revezem para ler cada carta em voz alta.",
    waitMe: "Qualquer um dos dois pode passar para a próxima carta.",
    cardsLabel: "Cartas lidas",
    doneLabel: "Conversas",
    end: [
      ["Obrigado por compartilhar", "Cada resposta foi um presentinho. De coração para coração ❤️"],
      ["Que boa conversa", "Vocês deram atenção total um ao outro. Esse é o segredo."],
      ["Mais perto do que antes", "Algumas respostas sinceras fazem isso. Hops reparou."],
      ["Uma conversa linda", "Voltem amanhã para novas cartas. Ou retomem uma resposta que vocês querem ouvir de novo."],
      ["Vocês arrumaram tempo um para o outro", "É das coisas mais bonitas que duas pessoas podem fazer."],
      ["Bem perguntado, bem respondido", "Escolha a carta que mais surpreendeu e faça mais uma pergunta."],
    ],
    newDeck: "Cartas novas",
    sizeTitle: "Quantas cartas",
    size: (n) => `${n} cartas`,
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
    doneNow: "Şimdilik bu kadar",
    aloneTitle: "Tek başına mı okuyorsun?",
    aloneSub: "Tüm soruları bir kerede gör ya da partnerine gönder, iki telefonda oynayın.",
    seeAll: (n) => `${n} sorunun hepsi`,
    sendPartner: "Partnerine gönder",
    listHint: "Bir soruya dokun, kendi kartında sor.",
    listTitle: (n) => `${n} sorunun hepsi`,
    asGame: "Partnerinle oyun olarak oyna",
    toCards: "Kartlara dön",
    close: "Kapat",
    start: "Başla",
    startAgain: "Tekrar oyna",
    card: (i, n) => `${i} / ${n}`,
    both: "İkiniz de yüksek sesle cevaplayın.",
    hops: ["Acele yok, tadını çıkarın.", "Cevabını sonuna kadar dinle.", "Bir soru daha sor. Asıl güzellik orada başlar.", "Sizi dinlemeye bayılıyorum.", "Bunu cevaplarken birbirinize bakın."],
    startHint: "Her kartı sırayla yüksek sesle okuyun.",
    waitMe: "İkinizden biri sonraki karta geçebilir.",
    cardsLabel: "Konuşulan kart",
    doneLabel: "Sohbetler",
    end: [
      ["Paylaştığınız için teşekkürler", "Her cevap küçük bir hediyeydi. Kalpten kalbe ❤️"],
      ["Güzel bir sohbetti", "Birbirinize tüm dikkatinizi verdiniz. Bütün sır bu."],
      ["Eskisinden de yakınsınız", "Birkaç içten cevap bunu başarır. Hops da fark etti."],
      ["Çok güzel bir konuşma", "Yeni kartlar için yarın yine gelin ya da daha fazlasını duymak istediğiniz bir cevaba geri dönün."],
      ["Birbiriniz için zaman ayırdınız", "İki insanın yapabileceği en güzel şeylerden biri."],
      ["İyi soruldu, iyi cevaplandı", "En çok şaşırtan kartı seçin ve onunla ilgili bir soru daha sorun."],
    ],
    newDeck: "Yeni kartlar",
    sizeTitle: "Kart sayısı",
    size: (n) => `${n} kart`,
  },
};

const fr: typeof en = {
  answerTitle: (n) => `${n}, ta réponse`,
  answerHint: "Touche ta réponse. Toi seul(e) la vois.",
  mixName: "Mélange",
  allName: "Tout",
  talk: {
    help: "Lisez la carte à voix haute et donnez chacun votre réponse. Il n'y a pas de mauvaise réponse. Passez toute carte à laquelle vous préférez ne pas répondre.",
    reads: (n) => `${n} lit celle-ci`,
    readsYou: "C'est toi qui lis celle-ci",
    next: "Carte suivante",
    back: "Retour",
    finish: "Terminer",
    doneNow: "On s'arrête là",
    aloneTitle: "Vous lisez seul ?",
    aloneSub: "Voyez toutes les questions d'un coup, ou envoyez-les à votre partenaire pour jouer sur deux téléphones.",
    seeAll: (n) => `Voir les ${n}`,
    sendPartner: "Envoyer au partenaire",
    listHint: "Touchez une question pour la poser sur sa propre carte.",
    listTitle: (n) => `Les ${n} questions`,
    asGame: "En faire un jeu avec votre partenaire",
    toCards: "Retour aux cartes",
    close: "Fermer",
    start: "Commencer",
    startAgain: "Rejouer",
    card: (i, n) => `${i} / ${n}`,
    both: "Répondez à voix haute, tous les deux.",
    hops: ["Prenez votre temps. Rien ne presse.", "Écoutez la réponse de l'autre jusqu'au bout.", "Posez une question de plus. C'est là que ça devient intéressant.", "J'adore vous entendre parler.", "Regardez-vous en répondant à celle-ci."],
    startHint: "Lisez les cartes à voix haute, chacun votre tour.",
    waitMe: "L'un ou l'autre peut passer à la carte suivante.",
    cardsLabel: "Cartes discutées",
    doneLabel: "Conversations",
    end: [
      ["Merci pour ce partage", "Chaque réponse était un petit cadeau. De cœur à cœur ❤️"],
      ["Quelle belle discussion", "Vous vous êtes donné toute votre attention. C'est tout le secret."],
      ["Plus proches qu'avant", "Quelques réponses sincères suffisent. Hops l'a remarqué."],
      ["Une conversation adorable", "Revenez demain pour de nouvelles cartes. Ou revenez sur une réponse que vous aimeriez creuser."],
      ["Vous avez pris du temps l'un pour l'autre", "C'est l'une des plus belles choses que deux personnes puissent faire."],
      ["Bien demandé, bien répondu", "Choisissez la carte qui vous a le plus surpris et posez encore une question à son sujet."],
    ],
    newDeck: "Nouvelles cartes",
    sizeTitle: "Nombre de cartes",
    size: (n) => `${n} cartes`,
  },
};

const de: typeof en = {
  answerTitle: (n) => `${n}, deine Antwort`,
  answerHint: "Tippe auf deine Antwort. Nur du siehst sie.",
  mixName: "Mix",
  allName: "Alles",
  talk: {
    help: "Lest die Karte laut vor und gebt beide eure eigene Antwort. Es gibt keine falschen Antworten. Überspringt jede Karte, die ihr lieber nicht beantworten möchtet.",
    reads: (n) => `${n} liest diese Karte vor`,
    readsYou: "Du liest diese Karte vor",
    next: "Nächste Karte",
    back: "Zurück",
    finish: "Fertig",
    doneNow: "Für heute reicht’s",
    aloneTitle: "Liest du allein?",
    aloneSub: "Sieh alle Fragen auf einmal oder schick sie deinem Partner und spielt auf zwei Handys.",
    seeAll: (n) => `Alle ${n} ansehen`,
    sendPartner: "An Partner senden",
    listHint: "Tippe auf eine Frage, um sie auf ihrer eigenen Karte zu stellen.",
    listTitle: (n) => `Alle ${n} Fragen`,
    asGame: "Als Spiel mit deinem Partner spielen",
    toCards: "Zurück zu den Karten",
    close: "Schließen",
    start: "Los geht’s",
    startAgain: "Nochmal spielen",
    card: (i, n) => `${i} / ${n}`,
    both: "Antwortet beide laut.",
    hops: ["Lasst euch Zeit. Hier eilt nichts.", "Hört einander bis zum Ende zu.", "Stellt noch eine Frage dazu. Dann wird es richtig gut.", "Ich höre euch beiden so gern zu.", "Schaut euch beim Antworten in die Augen."],
    startHint: "Lest die Karten abwechselnd laut vor.",
    waitMe: "Jeder von euch kann zur nächsten Karte weiterblättern.",
    cardsLabel: "Besprochene Karten",
    doneLabel: "Gespräche",
    end: [
      ["Danke fürs Teilen", "Jede Antwort war ein kleines Geschenk. Von Herz zu Herz ❤️"],
      ["Das war ein gutes Gespräch", "Ihr habt euch volle Aufmerksamkeit geschenkt. Das ist das ganze Geheimnis."],
      ["Näher als vorher", "Ein paar ehrliche Antworten reichen dafür. Hops hat es bemerkt."],
      ["Ein schönes Gespräch", "Kommt morgen für ein neues Set wieder. Oder greift eine Antwort auf, von der ihr mehr hören wollt."],
      ["Ihr habt euch Zeit füreinander genommen", "Das ist eines der schönsten Dinge, die zwei Menschen tun können."],
      ["Gut gefragt, gut geantwortet", "Sucht euch die Karte aus, die euch am meisten überrascht hat, und stellt noch eine Frage dazu."],
    ],
    newDeck: "Neue Karten",
    sizeTitle: "Anzahl der Karten",
    size: (n) => `${n} Karten`,
  },
};

const pl: typeof en = {
  answerTitle: (n) => `${n}, twoja odpowiedź`,
  answerHint: "Wybierz odpowiedź. Widzisz ją tylko ty.",
  mixName: "Mix",
  allName: "Wszystko",
  talk: {
    help: "Przeczytajcie kartę na głos i odpowiedzcie każde po swojemu. Nie ma złych odpowiedzi. Pomiń kartę, na którą nie chcesz odpowiadać.",
    reads: (n) => `${n} czyta tę kartę`,
    readsYou: "Ty czytasz tę kartę",
    next: "Następna karta",
    back: "Wstecz",
    finish: "Zakończ",
    doneNow: "Na razie wystarczy",
    aloneTitle: "Czytasz w pojedynkę?",
    aloneSub: "Zobacz wszystkie pytania naraz albo wyślij je partnerowi i grajcie na dwóch telefonach.",
    seeAll: (n) => `Zobacz wszystkie (${n})`,
    sendPartner: "Wyślij partnerowi",
    listHint: "Stuknij pytanie, aby zadać je na osobnej karcie.",
    listTitle: (n) => `Wszystkie pytania (${n})`,
    asGame: "Zagraj w to z partnerem jak w grę",
    toCards: "Wróć do kart",
    close: "Zamknij",
    start: "Start",
    startAgain: "Zagraj jeszcze raz",
    card: (i, n) => `${i} / ${n}`,
    both: "Odpowiedzcie na głos, oboje.",
    hops: ["Bez pośpiechu. Mamy mnóstwo czasu.", "Wysłuchajcie odpowiedzi do samego końca.", "Zadajcie jeszcze jedno pytanie. Wtedy robi się najciekawiej.", "Uwielbiam słuchać, jak ze sobą rozmawiacie.", "Patrzcie na siebie, odpowiadając na to pytanie."],
    startHint: "Czytajcie karty na głos po kolei.",
    waitMe: "Do następnej karty może przejść każde z was.",
    cardsLabel: "Omówione karty",
    doneLabel: "Rozmowy",
    end: [
      ["Dzięki za szczerość", "Każda odpowiedź była małym prezentem. Od serca do serca, zrobione ❤️"],
      ["To była dobra rozmowa", "Pełna uwaga dla drugiej osoby. To cały sekret."],
      ["Bliżej niż wcześniej", "Kilka szczerych odpowiedzi tak potrafi. Hops widzi różnicę."],
      ["Piękna rozmowa", "Wróćcie kiedy indziej po nowy zestaw albo wybierzcie jedną odpowiedź i dopytajcie o więcej."],
      ["Czas dla siebie", "To jedna z najpiękniejszych rzeczy, jakie mogą zrobić dla siebie dwie osoby."],
      ["Dobre pytania, dobre odpowiedzi", "Wybierzcie kartę, która zaskoczyła was najbardziej, i zadajcie o nią jeszcze jedno pytanie."],
    ],
    newDeck: "Nowe karty",
    sizeTitle: "Ile kart",
    size: (n) => `Karty: ${n}`,
  },
};

const it: typeof en = {
  answerTitle: (n) => `${n}, la tua risposta`,
  answerHint: "Tocca la tua risposta. Solo tu la vedi.",
  mixName: "Mix",
  allName: "Tutto",
  talk: {
    help: "Leggete la carta ad alta voce e rispondete ognuno a modo vostro. Non ci sono risposte sbagliate. Salta pure le carte a cui non vuoi rispondere.",
    reads: (n) => `Questa la legge ${n}`,
    readsYou: "Questa la leggi tu",
    next: "Carta successiva",
    back: "Indietro",
    finish: "Fine",
    doneNow: "Per ora basta",
    aloneTitle: "Leggi da solo?",
    aloneSub: "Vedi tutte le domande insieme, oppure mandale al tuo partner e giocate su due telefoni.",
    seeAll: (n) => `Vedi tutte e ${n}`,
    sendPartner: "Manda al partner",
    listHint: "Tocca una domanda per farla sulla sua carta.",
    listTitle: (n) => `Tutte le ${n} domande`,
    asGame: "Giocalo come un gioco con il partner",
    toCards: "Torna alle carte",
    close: "Chiudi",
    start: "Inizia",
    startAgain: "Gioca ancora",
    card: (i, n) => `${i} / ${n}`,
    both: "Rispondete ad alta voce, tutti e due.",
    hops: ["Prendetevi il vostro tempo. Qui non c’è fretta.", "Ascolta fino in fondo la risposta dell’altro.", "Fai ancora una domanda su questo. È lì che il discorso si fa bello.", "Adoro sentirvi parlare.", "Guardatevi negli occhi mentre rispondete a questa."],
    startHint: "A turno, leggete ogni carta ad alta voce.",
    waitMe: "Uno qualsiasi di voi può passare alla carta successiva.",
    cardsLabel: "Carte discusse",
    doneLabel: "Conversazioni",
    end: [
      ["Grazie per esservi aperti", "Ogni risposta è stata un piccolo regalo. Da cuore a cuore, fatto ❤️"],
      ["È stata una bella chiacchierata", "Vi siete dedicati attenzione piena. Il segreto è tutto qui."],
      ["Più vicini di prima", "Poche risposte sincere possono fare questo. Hops se n’è accorto."],
      ["Una conversazione bellissima", "Torna un altro giorno per nuove carte, o scegli una risposta di cui vuoi sapere di più."],
      ["Avete trovato del tempo per voi", "È una delle cose più belle che due persone possano fare."],
      ["Domande giuste, risposte giuste", "Scegli la carta che ti ha sorpreso di più e fai ancora una domanda su quella."],
    ],
    newDeck: "Nuove carte",
    sizeTitle: "Quante carte",
    size: (n) => `${n} carte`,
  },
};

const ko: typeof en = {
  answerTitle: (n) => `${n}, 네 답은?`,
  answerHint: "답을 눌러 줘. 너만 볼 수 있어.",
  mixName: "섞기",
  allName: "전부",
  talk: {
    help: "카드를 소리 내어 읽고 각자 자기 답을 말해요. 틀린 답은 없어요. 답하고 싶지 않은 카드는 넘겨도 돼요.",
    reads: (n) => `이번엔 ${n}이(가) 읽어요`,
    readsYou: "이번엔 내가 읽어요",
    next: "다음 카드",
    back: "뒤로",
    finish: "끝내기",
    doneNow: "오늘은 여기까지",
    aloneTitle: "혼자 읽고 있나요?",
    aloneSub: "질문을 한 번에 모두 보거나, 파트너에게 보내서 휴대폰 두 대로 함께해요.",
    seeAll: (n) => `${n}개 모두 보기`,
    sendPartner: "파트너에게 보내기",
    listHint: "질문을 누르면 그 질문 카드로 넘어가요.",
    listTitle: (n) => `질문 ${n}개 전체`,
    asGame: "연인과 게임으로 해 보기",
    toCards: "카드로 돌아가기",
    close: "닫기",
    start: "시작",
    startAgain: "다시 하기",
    card: (i, n) => `${i} / ${n}`,
    both: "둘 다 소리 내어 답해 봐.",
    hops: ["천천히 해. 서두를 거 없어.", "상대 답을 끝까지 들어 줘.", "그거에 대해 하나만 더 물어봐. 거기서부터 재밌어져.", "둘이 이야기하는 거 듣는 게 너무 좋아.", "이건 서로 눈을 보면서 답해 봐."],
    startHint: "번갈아 가며 카드를 소리 내어 읽어요.",
    waitMe: "둘 중 누구든 다음 카드로 넘어갈 수 있어요.",
    cardsLabel: "나눈 카드",
    doneLabel: "대화",
    end: [
      ["이야기해 줘서 고마워", "답 하나하나가 작은 선물이었어. 마음과 마음, 완료 ❤️"],
      ["좋은 대화였어", "서로에게 온전히 집중했어. 그게 비밀의 전부야."],
      ["전보다 더 가까워졌어", "솔직한 답 몇 개면 그렇게 돼. 홉스도 눈치챘어."],
      ["사랑스러운 대화", "다른 날 새 카드로 또 와. 아니면 더 듣고 싶은 답 하나를 골라 봐."],
      ["서로를 위해 시간을 냈어", "두 사람이 할 수 있는 가장 멋진 일 중 하나야."],
      ["잘 묻고, 잘 답했어", "가장 놀라웠던 카드를 골라서 하나만 더 물어봐."],
    ],
    newDeck: "새 카드",
    sizeTitle: "카드 수",
    size: (n) => `${n}장`,
  },
};

const ja: typeof en = {
  answerTitle: (n) => `${n}、あなたの答え`,
  answerHint: "答えをタップしてください。あなたにだけ見えます。",
  mixName: "ミックス",
  allName: "ぜんぶ",
  talk: {
    help: "カードを声に出して読み、それぞれ自分の答えを話しましょう。正解はありません。答えたくないカードはスキップしてOKです。",
    reads: (n) => `${n}が読みます`,
    readsYou: "あなたが読みます",
    next: "次のカード",
    back: "戻る",
    finish: "終了",
    doneNow: "今日はここまで",
    aloneTitle: "ひとりで読んでいますか？",
    aloneSub: "質問をまとめて見るか、パートナーに送って2台のスマホで遊べます。",
    seeAll: (n) => `${n}問をすべて見る`,
    sendPartner: "パートナーに送る",
    listHint: "質問をタップすると、そのカードで出せます。",
    listTitle: (n) => `${n}問すべて`,
    asGame: "パートナーとゲームで遊ぶ",
    toCards: "カードに戻る",
    close: "閉じる",
    start: "はじめる",
    startAgain: "もう一度",
    card: (i, n) => `${i}／${n}`,
    both: "ふたりとも、声に出して答えましょう。",
    hops: ["ゆっくりで大丈夫。急がなくていいですよ。", "相手の答えを最後までしっかり聞きましょう。", "もうひとつ質問してみて。そこからが面白いんです。", "ふたりが話しているのを聞くのが大好きです。", "この質問は、おたがいの目を見て答えてみましょう。"],
    startHint: "交代でカードを声に出して読みましょう。",
    waitMe: "どちらでも次のカードに進めます。",
    cardsLabel: "話したカード",
    doneLabel: "会話",
    end: [
      ["話してくれてありがとう", "どの答えも小さな贈り物でした。心と心の会話、完了です ❤️"],
      ["いい会話でしたね", "おたがいにしっかり向き合えました。それが一番のコツです。"],
      ["前よりも近づきました", "正直な答えがいくつかあれば、それだけで変わります。Hopsは気づいていますよ。"],
      ["すてきな会話でした", "また別の日に新しいカードで。気になった答えをもっと聞いてみるのもおすすめです。"],
      ["ふたりの時間をつくりました", "それは、ふたりにできるいちばん素敵なことのひとつです。"],
      ["いい質問、いい答え", "いちばん驚いたカードを選んで、もうひとつ質問してみましょう。"],
    ],
    newDeck: "新しいカード",
    sizeTitle: "カードの枚数",
    size: (n) => `${n}枚`,
  },
};

const nl: typeof en = {
  answerTitle: (n) => `${n}, jouw antwoord`,
  answerHint: "Tik op je antwoord. Alleen jij kunt het zien.",
  mixName: "Mix",
  allName: "Alles",
  talk: {
    help: "Lees de kaart hardop voor en geef allebei je eigen antwoord. Er zijn geen foute antwoorden. Sla gerust een kaart over als je liever niet antwoordt.",
    reads: (n) => `${n} leest deze voor`,
    readsYou: "Jij leest deze voor",
    next: "Volgende kaart",
    back: "Terug",
    finish: "Klaar",
    doneNow: "Dit was het voor nu",
    aloneTitle: "Lees je in je eentje?",
    aloneSub: "Bekijk alle vragen in één keer, of stuur ze naar je partner en speel op twee telefoons.",
    seeAll: (n) => `Alle ${n} bekijken`,
    sendPartner: "Stuur naar partner",
    listHint: "Tik op een vraag om die op een eigen kaart te stellen.",
    listTitle: (n) => `Alle ${n} vragen`,
    asGame: "Speel het als spel met je partner",
    toCards: "Terug naar de kaarten",
    close: "Sluiten",
    start: "Start",
    startAgain: "Speel opnieuw",
    card: (i, n) => `${i} / ${n}`,
    both: "Beantwoord hem hardop, allebei.",
    hops: ["Neem de tijd. Er is geen haast.", "Luister tot het einde van hun antwoord.", "Stel er nog één vraag over. Dan wordt het pas echt leuk.", "Ik hoor jullie zo graag praten.", "Kijk elkaar aan terwijl je dit beantwoordt."],
    startHint: "Lees om de beurt elke kaart hardop voor.",
    waitMe: "Een van jullie kan doorgaan naar de volgende kaart.",
    cardsLabel: "Kaarten besproken",
    doneLabel: "Gesprekken",
    end: [
      ["Bedankt voor het delen", "Elk antwoord was een klein cadeautje. Van hart tot hart, gedaan ❤️"],
      ["Dat was een mooi gesprek", "Jullie gaven elkaar jullie volle aandacht. Dat is het hele geheim."],
      ["Dichter bij elkaar dan eerst", "Een paar eerlijke antwoorden kunnen dat doen. Hops heeft het gezien."],
      ["Een fijn gesprek", "Kom een andere dag terug voor nieuwe kaarten, of kies een antwoord waar je meer over wilt horen."],
      ["Jullie maakten tijd voor elkaar", "Dat is een van de mooiste dingen die twee mensen kunnen doen."],
      ["Goed gevraagd, goed beantwoord", "Kies de kaart die je het meest verraste en stel er nog één vraag over."],
    ],
    newDeck: "Nieuwe kaarten",
    sizeTitle: "Hoeveel kaarten",
    size: (n) => `${n} ${n === 1 ? "kaart" : "kaarten"}`,
  },
};

const sv: typeof en = {
  answerTitle: (n) => `${n}, ditt svar`,
  answerHint: "Tryck på ditt svar. Bara du ser det.",
  mixName: "Mix",
  allName: "Allt",
  talk: {
    help: "Läs kortet högt och svara var och en för sig. Det finns inga fel svar. Hoppa över kort du hellre inte vill svara på.",
    reads: (n) => `${n} läser det här`,
    readsYou: "Du läser det här",
    next: "Nästa kort",
    back: "Tillbaka",
    finish: "Klar",
    doneNow: "Nu räcker det",
    aloneTitle: "Läser du på egen hand?",
    aloneSub: "Se alla frågor på en gång, eller skicka dem till din partner och spela på två telefoner.",
    seeAll: (n) => `Se alla ${n}`,
    sendPartner: "Skicka till partner",
    listHint: "Tryck på en fråga för att ställa den på ett eget kort.",
    listTitle: (n) => `Alla ${n} frågor`,
    asGame: "Spela det som ett spel med din partner",
    toCards: "Tillbaka till korten",
    close: "Stäng",
    start: "Starta",
    startAgain: "Spela igen",
    card: (i, n) => `${i} / ${n}`,
    both: "Svara högt, båda två.",
    hops: ["Ta den tid du behöver. Ingen brådska här.", "Lyssna ända till slutet på svaret.", "Ställ en följdfråga. Det är då det blir riktigt bra.", "Jag älskar att höra er prata.", "Titta på varandra när ni svarar på den här."],
    startHint: "Läs varje kort högt i tur och ordning.",
    waitMe: "Någon av er kan gå vidare till nästa kort.",
    cardsLabel: "Kort ni pratat om",
    doneLabel: "Samtal",
    end: [
      ["Tack för att du delar med dig", "Varje svar var en liten gåva. Hjärta mot hjärta, klart ❤️"],
      ["Det var ett fint samtal", "Ni gav varandra full uppmärksamhet. Det är hela hemligheten."],
      ["Närmare än förut", "Några ärliga svar kan göra det. Hops märkte det."],
      ["Ett härligt samtal", "Kom tillbaka en annan dag för en ny omgång, eller välj ett svar som du vill höra mer om."],
      ["Ni tog er tid för varandra", "Det är bland det finaste två människor kan göra."],
      ["Bra frågat, bra svarat", "Välj kortet som överraskade mest och ställ en fråga till om det."],
    ],
    newDeck: "Nya kort",
    sizeTitle: "Antal kort",
    size: (n) => `${n} kort`,
  },
};

const extra: Record<Locale, typeof en> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };

export function coupleStrings(locale: Locale): CoupleStrings {
  return { ...totStrings[locale], ...extra[locale] };
}
