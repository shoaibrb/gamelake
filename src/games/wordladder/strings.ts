import type { Locale } from "@/lib/i18n";

export type WlStrings = {
  /** Hops at the start of a ladder. */
  start: (from: string, to: string) => string;
  help: string;
  par: string;
  steps: string;
  target: string;
  startWord: string;
  /** aria label of the rung being edited */
  yourWord: string;
  /** aria label of a step on the ladder */
  stepN: (n: number, w: string) => string;
  /** aria label of a letter in the rung being edited */
  letterN: (n: number, ch: string) => string;
  ladder: string;
  enter: string;
  back: string;
  undo: string;
  reveal: string;
  /** Why a step was refused */
  notWord: (w: string) => string;
  many: string;
  same: string;
  short: string;
  /** Hops after a good step */
  closer: string[];
  /** a valid step that doesn't get closer */
  sideways: string[];
  further: (target: string) => string;
  oneLeft: (target: string) => string;
  revealed: (w: string) => string;
  undone: string;
  /** "Teach me": the next word on a shortest route, with the letter to change. */
  teach: (from: string, to: string, oldCh: string, newCh: string, left: number, target: string) => string;
  wonPar: string;
  wonUnder: string;
  wonOver: string;
  wonBody: (steps: number, par: number) => string;
  practice: string;
  dailyDone: string;
  /** Race: the other player's ladder is one step from the end. */
  raceIntro: string;
};

export const wlStrings: Record<Locale, WlStrings> = {
  en: {
    start: (a, b) => `Climb from ${a} to ${b}! Tap a letter, then pick its new letter. Every step must be a real word.`,
    help: "Change one letter at a time to turn the start word into the target. Every step must be a real word. Tap a letter in your word and pick a new one, or type a whole word and press Enter. Reach the target in par for three stars.",
    par: "Par",
    steps: "Steps",
    target: "Target",
    startWord: "Start",
    yourWord: "Your next word",
    stepN: (n, w) => `Step ${n}: ${w}`,
    letterN: (n, ch) => `Letter ${n}: ${ch}`,
    ladder: "Word ladder",
    enter: "Enter",
    back: "Delete",
    undo: "Undo",
    reveal: "Reveal a step",
    notWord: (w) => `${w} isn't in the word list`,
    many: "Change just one letter",
    same: "That's the same word",
    short: "Not enough letters",
    closer: ["One rung closer!", "Nice step!", "Climbing well!", "Good one!"],
    sideways: ["A real word, but no closer yet.", "Sideways step. Keep looking!"],
    further: (t) => `That's a word, but further from ${t}. Undo is fine!`,
    oneLeft: (t) => `One step to ${t}!`,
    revealed: (w) => `Here's a step: ${w}. That costs a star.`,
    undone: "Step taken back.",
    teach: (a, b, o, n, left, t) =>
      `Change the ${o} in ${a} to ${n}: ${b}. ${left <= 1 ? "That's the target!" : `Then ${left - 1} more to ${t}.`}`,
    wonPar: "Perfect ladder!",
    wonUnder: "Under par!",
    wonOver: "You made it!",
    wonBody: (s, p) => `You climbed it in ${s} step${s === 1 ? "" : "s"}. Par is ${p}.`,
    practice: "Practice",
    dailyDone: "Today's ladder is done! A new one comes tomorrow.",
    raceIntro: "Same ladder for both of you. First to reach the target wins.",
  },
  es: {
    start: (a, b) => `¡Sube de ${a} a ${b}! Toca una letra y elige la nueva. Cada paso debe ser una palabra real.`,
    help: "Cambia una letra cada vez para convertir la palabra inicial en la final. Cada paso debe ser una palabra real. Toca una letra de tu palabra y elige otra, o escribe una palabra entera y pulsa Enviar. Llega en el par para ganar tres estrellas.",
    par: "Par",
    steps: "Pasos",
    target: "Meta",
    startWord: "Inicio",
    yourWord: "Tu siguiente palabra",
    stepN: (n, w) => `Paso ${n}: ${w}`,
    letterN: (n, ch) => `Letra ${n}: ${ch}`,
    ladder: "Escalera de palabras",
    enter: "Enviar",
    back: "Borrar",
    undo: "Deshacer",
    reveal: "Mostrar un paso",
    notWord: (w) => `${w} no está en la lista`,
    many: "Cambia solo una letra",
    same: "Es la misma palabra",
    short: "Faltan letras",
    closer: ["¡Un peldaño más cerca!", "¡Buen paso!", "¡Vas subiendo!", "¡Muy bien!"],
    sideways: ["Es una palabra, pero aún no te acerca.", "Paso de lado. ¡Sigue buscando!"],
    further: (t) => `Es una palabra, pero te aleja de ${t}. ¡Puedes deshacer!`,
    oneLeft: (t) => `¡Un paso para ${t}!`,
    revealed: (w) => `Aquí tienes un paso: ${w}. Cuesta una estrella.`,
    undone: "Paso deshecho.",
    teach: (a, b, o, n, left, t) =>
      `Cambia la ${o} de ${a} por ${n}: ${b}. ${left <= 1 ? "¡Y llegas a la meta!" : `Luego ${left - 1} más hasta ${t}.`}`,
    wonPar: "¡Escalera perfecta!",
    wonUnder: "¡Por debajo del par!",
    wonOver: "¡Lo lograste!",
    wonBody: (s, p) => `La subiste en ${s} paso${s === 1 ? "" : "s"}. El par es ${p}.`,
    practice: "Práctica",
    dailyDone: "¡Escalera de hoy completada! Mañana llega otra.",
    raceIntro: "La misma escalera para los dos. Gana quien llegue primero a la meta.",
  },
  pt: {
    start: (a, b) => `Suba de ${a} até ${b}! Toque numa letra e escolha a nova. Cada passo tem que ser uma palavra de verdade.`,
    help: "Troque uma letra por vez para transformar a palavra inicial na palavra final. Cada passo tem que ser uma palavra de verdade. Toque numa letra da sua palavra e escolha outra, ou digite a palavra inteira e aperte Enviar. Chegue no par para ganhar três estrelas.",
    par: "Par",
    steps: "Passos",
    target: "Meta",
    startWord: "Início",
    yourWord: "Sua próxima palavra",
    stepN: (n, w) => `Passo ${n}: ${w}`,
    letterN: (n, ch) => `Letra ${n}: ${ch}`,
    ladder: "Escada de palavras",
    enter: "Enviar",
    back: "Apagar",
    undo: "Desfazer",
    reveal: "Mostrar um passo",
    notWord: (w) => `${w} não está na lista`,
    many: "Troque só uma letra",
    same: "É a mesma palavra",
    short: "Faltam letras",
    closer: ["Um degrau mais perto!", "Belo passo!", "Subindo bem!", "Boa!"],
    sideways: ["É uma palavra, mas ainda não chega mais perto.", "Passo de lado. Continue procurando!"],
    further: (t) => `É uma palavra, mas fica mais longe de ${t}. Pode desfazer!`,
    oneLeft: (t) => `Falta um passo para ${t}!`,
    revealed: (w) => `Aqui vai um passo: ${w}. Custa uma estrela.`,
    undone: "Passo desfeito.",
    teach: (a, b, o, n, left, t) =>
      `Troque o ${o} de ${a} por ${n}: ${b}. ${left <= 1 ? "E chegou na meta!" : `Depois mais ${left - 1} até ${t}.`}`,
    wonPar: "Escada perfeita!",
    wonUnder: "Abaixo do par!",
    wonOver: "Você conseguiu!",
    wonBody: (s, p) => `Você subiu em ${s} passo${s === 1 ? "" : "s"}. O par é ${p}.`,
    practice: "Treino",
    dailyDone: "Escada de hoje concluída! Amanhã tem outra.",
    raceIntro: "A mesma escada para os dois. Quem chegar primeiro na meta vence.",
  },
  tr: {
    start: (a, b) => `${a} kelimesinden ${b} kelimesine tırman! Bir harfe dokun, sonra yeni harfini seç. Her adım gerçek bir kelime olmalı.`,
    help: "Başlangıç kelimesini hedef kelimeye çevirmek için her seferinde tek bir harf değiştir. Her adım gerçek bir kelime olmalı. Kelimendeki bir harfe dokunup yenisini seç ya da kelimenin tamamını yazıp Gönder'e bas. Par sayısında bitirirsen üç yıldız alırsın.",
    par: "Par",
    steps: "Adım",
    target: "Hedef",
    startWord: "Başlangıç",
    yourWord: "Sıradaki kelimen",
    stepN: (n, w) => `${n}. adım: ${w}`,
    letterN: (n, ch) => `${n}. harf: ${ch}`,
    ladder: "Kelime merdiveni",
    enter: "Gönder",
    back: "Sil",
    undo: "Geri al",
    reveal: "Bir adım göster",
    notWord: (w) => `${w} kelime listesinde yok`,
    many: "Yalnızca bir harf değiştir",
    same: "Bu aynı kelime",
    short: "Harf eksik",
    closer: ["Bir basamak daha yakın!", "Güzel adım!", "İyi tırmanıyorsun!", "Harika!"],
    sideways: ["Gerçek bir kelime ama henüz yaklaştırmıyor.", "Yana bir adım. Aramaya devam!"],
    further: (t) => `Bu bir kelime ama ${t} hedefinden uzaklaştırıyor. Geri alabilirsin!`,
    oneLeft: (t) => `${t} için tek adım kaldı!`,
    revealed: (w) => `İşte bir adım: ${w}. Bu bir yıldıza mal olur.`,
    undone: "Adım geri alındı.",
    teach: (a, b, o, n, left, t) =>
      `${a} kelimesindeki ${o} harfini ${n} yap: ${b}. ${left <= 1 ? "İşte hedef!" : `Sonra ${t} için ${left - 1} adım daha.`}`,
    wonPar: "Kusursuz merdiven!",
    wonUnder: "Par altında!",
    wonOver: "Başardın!",
    wonBody: (s, p) => `${s} adımda tırmandın. Par ${p}.`,
    practice: "Alıştırma",
    dailyDone: "Bugünün merdiveni tamam! Yarın yenisi gelecek.",
    raceIntro: "İkiniz için aynı merdiven. Hedefe ilk ulaşan kazanır.",
  },
  fr: {
    start: (a, b) => `Grimpez de ${a} à ${b} ! Touchez une lettre, puis choisissez la nouvelle. Chaque étape doit être un vrai mot.`,
    help: "Changez une lettre à la fois pour transformer le mot de départ en mot d'arrivée. Chaque étape doit être un vrai mot. Touchez une lettre de votre mot et choisissez-en une autre, ou tapez un mot entier puis Entrée. Arrivez dans le par pour trois étoiles.",
    par: "Par",
    steps: "Étapes",
    target: "Arrivée",
    startWord: "Départ",
    yourWord: "Votre prochain mot",
    stepN: (n, w) => `Étape ${n} : ${w}`,
    letterN: (n, ch) => `Lettre ${n} : ${ch}`,
    ladder: "Échelle de mots",
    enter: "Entrée",
    back: "Effacer",
    undo: "Annuler",
    reveal: "Montrer une étape",
    notWord: (w) => `${w} n'est pas dans la liste`,
    many: "Ne changez qu'une lettre",
    same: "C'est le même mot",
    short: "Il manque des lettres",
    closer: ["Un barreau plus près !", "Joli pas !", "Belle montée !", "Bien joué !"],
    sideways: ["C'est un mot, mais pas plus près.", "Un pas de côté. Cherchez encore !"],
    further: (t) => `C'est un mot, mais plus loin de ${t}. Vous pouvez annuler !`,
    oneLeft: (t) => `Plus qu'une étape jusqu'à ${t} !`,
    revealed: (w) => `Voici une étape : ${w}. Elle coûte une étoile.`,
    undone: "Étape annulée.",
    teach: (a, b, o, n, left, t) =>
      `Remplacez le ${o} de ${a} par ${n} : ${b}. ${left <= 1 ? "Et c'est l'arrivée !" : `Ensuite, encore ${left - 1} jusqu'à ${t}.`}`,
    wonPar: "Échelle parfaite !",
    wonUnder: "Sous le par !",
    wonOver: "Vous y êtes !",
    wonBody: (s, p) => `Vous l'avez grimpée en ${s} étape${s === 1 ? "" : "s"}. Le par est ${p}.`,
    practice: "Entraînement",
    dailyDone: "L'échelle du jour est faite ! Une nouvelle arrive demain.",
    raceIntro: "La même échelle pour vous deux. Le premier à l'arrivée gagne.",
  },
  de: {
    start: (a, b) => `Klettere von ${a} nach ${b}! Tippe einen Buchstaben an und wähle den neuen. Jede Stufe muss ein echtes Wort sein.`,
    help: "Ändere immer nur einen Buchstaben, bis aus dem Startwort das Zielwort wird. Jede Stufe muss ein echtes Wort sein. Tippe einen Buchstaben deines Worts an und wähle einen neuen, oder tippe ein ganzes Wort und drücke Enter. Schaffst du es in Par, gibt es drei Sterne.",
    par: "Par",
    steps: "Schritte",
    target: "Ziel",
    startWord: "Start",
    yourWord: "Dein nächstes Wort",
    stepN: (n, w) => `Schritt ${n}: ${w}`,
    letterN: (n, ch) => `Buchstabe ${n}: ${ch}`,
    ladder: "Wortleiter",
    enter: "Enter",
    back: "Löschen",
    undo: "Zurück",
    reveal: "Schritt zeigen",
    notWord: (w) => `${w} steht nicht in der Wortliste`,
    many: "Ändere nur einen Buchstaben",
    same: "Das ist dasselbe Wort",
    short: "Zu wenige Buchstaben",
    closer: ["Eine Sprosse näher!", "Guter Schritt!", "Du kletterst gut!", "Prima!"],
    sideways: ["Ein echtes Wort, aber noch nicht näher.", "Ein Schritt zur Seite. Such weiter!"],
    further: (t) => `Ein Wort, aber weiter weg von ${t}. Zurück geht immer!`,
    oneLeft: (t) => `Nur noch ein Schritt bis ${t}!`,
    revealed: (w) => `Hier ist ein Schritt: ${w}. Das kostet einen Stern.`,
    undone: "Schritt zurückgenommen.",
    teach: (a, b, o, n, left, t) =>
      `Mach aus dem ${o} in ${a} ein ${n}: ${b}. ${left <= 1 ? "Das ist schon das Ziel!" : `Danach noch ${left - 1} bis ${t}.`}`,
    wonPar: "Perfekte Leiter!",
    wonUnder: "Unter Par!",
    wonOver: "Geschafft!",
    wonBody: (s, p) => `Du hast sie in ${s} Schritt${s === 1 ? "" : "en"} erklommen. Par ist ${p}.`,
    practice: "Üben",
    dailyDone: "Die Leiter von heute ist geschafft! Morgen kommt eine neue.",
    raceIntro: "Dieselbe Leiter für euch beide. Wer zuerst am Ziel ist, gewinnt.",
  },
  pl: {
    start: (a, b) => `Wspinaj się z ${a} do ${b}! Dotknij litery, potem wybierz nową. Każdy krok musi być prawdziwym słowem.`,
    help: "Zmieniaj po jednej literze, by zamienić słowo startowe w docelowe. Każdy krok musi być prawdziwym słowem. Dotknij litery w swoim słowie i wybierz nową albo wpisz całe słowo i naciśnij Enter. Dojdź do celu w normie, a dostaniesz trzy gwiazdki.",
    par: "Norma",
    steps: "Kroki",
    target: "Cel",
    startWord: "Start",
    yourWord: "Twoje następne słowo",
    stepN: (n, w) => `Krok ${n}: ${w}`,
    letterN: (n, ch) => `Litera ${n}: ${ch}`,
    ladder: "Drabina słów",
    enter: "Enter",
    back: "Usuń",
    undo: "Cofnij",
    reveal: "Pokaż krok",
    notWord: (w) => `${w} nie ma na liście słów`,
    many: "Zmień tylko jedną literę",
    same: "To samo słowo",
    short: "Za mało liter",
    closer: ["Szczebel bliżej!", "Dobry krok!", "Dobrze ci idzie!", "Tak trzymaj!"],
    sideways: ["Prawdziwe słowo, ale bliżej jeszcze nie jest.", "Krok w bok. Szukaj dalej!"],
    further: (t) => `To słowo, ale dalej od ${t}. Możesz cofnąć!`,
    oneLeft: (t) => `Jeden krok do ${t}!`,
    revealed: (w) => `Oto krok: ${w}. Kosztuje gwiazdkę.`,
    undone: "Krok cofnięty.",
    teach: (a, b, o, n, left, t) =>
      `Zmień ${o} w ${a} na ${n}: ${b}. ${left <= 1 ? "To cel!" : `Do ${t} zostało kroków: ${left - 1}.`}`,
    wonPar: "Idealna drabina!",
    wonUnder: "Poniżej normy!",
    wonOver: "Udało się!",
    wonBody: (s, p) => `Wspinaczka zakończona. Kroki: ${s}, norma: ${p}.`,
    practice: "Trening",
    dailyDone: "Dzisiejsza drabina gotowa! Nowa jutro.",
    raceIntro: "Ta sama drabina dla was obojga. Wygrywa ten, kto pierwszy dotrze do celu.",
  },
};
