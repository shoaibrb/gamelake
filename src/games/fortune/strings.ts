import type { Locale } from "@/lib/i18n";

export type PackId = "love" | "future" | "dares" | "dates";
export const PACKS: PackId[] = ["love", "future", "dares", "dates"];

export type FortuneStrings = {
  play: string;
  make: string;
  kicker: string;
  title: string;
  intro: string;
  packs: Record<PackId, string>;
  /** The four colours on the outside, spelled out letter by letter (one flip a letter). */
  colors: [string, string, string, string];
  steps: [string, string, string];
  tapColor: string;
  spelling: (name: string) => string;
  pickNumber: string;
  counting: (n: number) => string;
  pickFlap: string;
  flap: (n: number, pack: string) => string;
  again: string;
  fold: string;
  share: string;
  copied: string;
  shareText: (fortune: string) => string;
  makeTitle: string;
  makeBody: string;
  slot: (n: number) => string;
  ph: string;
  useMine: string;
  send: string;
  linkCopied: string;
  fromPartner: string;
  mine: string;
  hopsStart: string;
  hopsSpell: string;
  hopsDone: string;
  hopsMake: string;
  help: string;
};

const en: FortuneStrings = {
  play: "Play",
  make: "Make your own",
  kicker: "Paper fortune teller",
  title: "What's in store for us?",
  intro: "The folded paper fortune teller from school, made for two. One of you works the paper, the other picks a colour and two numbers, and the last flap tells your fortune.",
  packs: { love: "Love", future: "Our future", dares: "Dares for two", dates: "Date ideas" },
  colors: ["Rose", "Lilac", "Mint", "Honey"],
  steps: ["Pick a colour: it opens once per letter", "Pick a number: it opens that many times", "Pick one more number and lift its flap"],
  tapColor: "Your partner picks a colour",
  spelling: (c) => `${c.toUpperCase().split("").join("-")}…`,
  pickNumber: "Pick a number",
  counting: (n) => `Counting to ${n}…`,
  pickFlap: "Pick a number to lift its flap",
  flap: (n, p) => `Flap ${n} · ${p}`,
  again: "Ask again",
  fold: "Fold a new one",
  share: "Share",
  copied: "Copied!",
  shareText: (f) => `Our paper fortune teller says: "${f}"`,
  makeTitle: "Write your own fortunes",
  makeBody: "Eight flaps, eight fortunes: sweet promises, little dares or date plans. Fold it, then send the link so your partner can play the one you made.",
  slot: (n) => `Flap ${n}`,
  ph: "Write a fortune…",
  useMine: "Fold it and play",
  send: "Send it to your partner",
  linkCopied: "Link copied. Send it!",
  fromPartner: "A fortune teller made just for you",
  mine: "Yours",
  hopsStart: "Pinch it, pick a colour, see what's in store!",
  hopsSpell: "Open, close, open…",
  hopsDone: "The paper has spoken!",
  hopsMake: "Write something they'll love to find under a flap.",
  help: "One of you works the paper fortune teller, the other picks. Pick a colour: it opens once for each letter. Pick a number: it opens that many times. Pick one more number and lift that flap to read your fortune.",
};

const es: FortuneStrings = {
  play: "Jugar",
  make: "Haz el tuyo",
  kicker: "Comecocos de papel",
  title: "¿Qué nos depara el futuro?",
  intro: "El comecocos de papel del colegio, hecho para dos. Uno mueve el papel, el otro elige un color y dos números, y la última solapa os dice la fortuna.",
  packs: { love: "Amor", future: "Nuestro futuro", dares: "Retos para dos", dates: "Ideas de citas" },
  colors: ["Rosa", "Lila", "Menta", "Miel"],
  steps: ["Elige un color: se abre una vez por letra", "Elige un número: se abre tantas veces", "Elige otro número y levanta su solapa"],
  tapColor: "Tu pareja elige un color",
  spelling: (c) => `${c.toUpperCase().split("").join("-")}…`,
  pickNumber: "Elige un número",
  counting: (n) => `Contando hasta ${n}…`,
  pickFlap: "Elige un número para levantar su solapa",
  flap: (n, p) => `Solapa ${n} · ${p}`,
  again: "Otra vez",
  fold: "Doblar uno nuevo",
  share: "Compartir",
  copied: "¡Copiado!",
  shareText: (f) => `Nuestro comecocos de papel dice: «${f}»`,
  makeTitle: "Escribe tus propias fortunas",
  makeBody: "Ocho solapas, ocho fortunas: promesas tiernas, pequeños retos o planes de cita. Dóblalo y manda el enlace para que tu pareja juegue con el tuyo.",
  slot: (n) => `Solapa ${n}`,
  ph: "Escribe una fortuna…",
  useMine: "Doblar y jugar",
  send: "Mandárselo a tu pareja",
  linkCopied: "Enlace copiado. ¡Envíalo!",
  fromPartner: "Un comecocos hecho para ti",
  mine: "El tuyo",
  hopsStart: "Elige un color y mira qué os depara.",
  hopsSpell: "Abre, cierra, abre…",
  hopsDone: "¡El papel ha hablado!",
  hopsMake: "Escribe algo que le encante encontrar bajo una solapa.",
  help: "Uno mueve el comecocos de papel y el otro elige. Elige un color: se abre una vez por cada letra. Elige un número: se abre tantas veces. Elige otro número y levanta esa solapa para leer la fortuna.",
};

const pt: FortuneStrings = {
  play: "Jogar",
  make: "Faça o seu",
  kicker: "Adivinho de papel",
  title: "O que o futuro guarda para nós?",
  intro: "O adivinho de papel da escola, feito para dois. Um mexe o papel, o outro escolhe uma cor e dois números, e a última aba revela a sorte de vocês.",
  packs: { love: "Amor", future: "Nosso futuro", dares: "Desafios a dois", dates: "Ideias de encontro" },
  colors: ["Rosa", "Lilás", "Menta", "Mel"],
  steps: ["Escolha uma cor: abre uma vez por letra", "Escolha um número: abre essa quantidade de vezes", "Escolha mais um número e levante a aba"],
  tapColor: "Seu par escolhe uma cor",
  spelling: (c) => `${c.toUpperCase().split("").join("-")}…`,
  pickNumber: "Escolha um número",
  counting: (n) => `Contando até ${n}…`,
  pickFlap: "Escolha um número para levantar a aba",
  flap: (n, p) => `Aba ${n} · ${p}`,
  again: "De novo",
  fold: "Dobrar um novo",
  share: "Compartilhar",
  copied: "Copiado!",
  shareText: (f) => `Nosso adivinho de papel diz: "${f}"`,
  makeTitle: "Escreva suas próprias sortes",
  makeBody: "Oito abas, oito sortes: promessas fofas, pequenos desafios ou planos de encontro. Dobre e mande o link para seu par jogar com o seu.",
  slot: (n) => `Aba ${n}`,
  ph: "Escreva uma sorte…",
  useMine: "Dobrar e jogar",
  send: "Mandar para seu par",
  linkCopied: "Link copiado. Manda!",
  fromPartner: "Um adivinho feito só para você",
  mine: "O seu",
  hopsStart: "Escolha uma cor e veja o que vem por aí!",
  hopsSpell: "Abre, fecha, abre…",
  hopsDone: "O papel falou!",
  hopsMake: "Escreva algo que seu par vai amar achar debaixo da aba.",
  help: "Um mexe o adivinho de papel e o outro escolhe. Escolha uma cor: abre uma vez para cada letra. Escolha um número: abre essa quantidade de vezes. Escolha mais um número e levante essa aba para ler a sorte.",
};

const tr: FortuneStrings = {
  play: "Oyna",
  make: "Kendin yap",
  kicker: "Kağıttan fal",
  title: "Bizi neler bekliyor?",
  intro: "Okuldaki kağıttan fal oyunu, iki kişi için. Biri kağıdı oynatır, öbürü bir renk ve iki sayı seçer; son kapak falınızı söyler.",
  packs: { love: "Aşk", future: "Geleceğimiz", dares: "İkimize cesaret", dates: "Buluşma fikirleri" },
  colors: ["Pembe", "Lila", "Nane", "Bal"],
  steps: ["Bir renk seç: her harfte bir açılır", "Bir sayı seç: o kadar açılır", "Bir sayı daha seç ve kapağını kaldır"],
  tapColor: "Partnerin bir renk seçsin",
  spelling: (c) => `${c.toLocaleUpperCase("tr").split("").join("-")}…`,
  pickNumber: "Bir sayı seç",
  counting: (n) => `${n}'e kadar sayılıyor…`,
  pickFlap: "Kapağını kaldırmak için bir sayı seç",
  flap: (n, p) => `Kapak ${n} · ${p}`,
  again: "Bir daha",
  fold: "Yenisini katla",
  share: "Paylaş",
  copied: "Kopyalandı!",
  shareText: (f) => `Kağıt falımız diyor ki: "${f}"`,
  makeTitle: "Kendi fallarını yaz",
  makeBody: "Sekiz kapak, sekiz fal: tatlı sözler, küçük cesaretler ya da buluşma planları. Katla, sonra bağlantıyı gönder ki partnerin senin yaptığınla oynasın.",
  slot: (n) => `Kapak ${n}`,
  ph: "Bir fal yaz…",
  useMine: "Katla ve oyna",
  send: "Partnerine gönder",
  linkCopied: "Bağlantı kopyalandı. Gönder!",
  fromPartner: "Sadece senin için yapılmış bir fal",
  mine: "Seninki",
  hopsStart: "Bir renk seç, bakalım neler çıkacak!",
  hopsSpell: "Aç, kapa, aç…",
  hopsDone: "Kağıt konuştu!",
  hopsMake: "Kapağın altında bulunca çok sevineceği bir şey yaz.",
  help: "Biri kağıttan falı oynatır, öbürü seçer. Bir renk seç: her harf için bir kez açılır. Bir sayı seç: o kadar açılır. Bir sayı daha seç ve o kapağı kaldırıp falını oku.",
};

const fr: FortuneStrings = {
  play: "Jouer",
  make: "Crée la tienne",
  kicker: "Cocotte en papier",
  title: "Que nous réserve l'avenir ?",
  intro: "La cocotte en papier de l'école, faite pour deux. L'un manie le papier, l'autre choisit une couleur et deux chiffres, et le dernier rabat dit votre avenir.",
  packs: { love: "Amour", future: "Notre avenir", dares: "Gages à deux", dates: "Idées de sorties" },
  colors: ["Rose", "Lilas", "Menthe", "Miel"],
  steps: ["Choisis une couleur : elle s'ouvre une fois par lettre", "Choisis un chiffre : elle s'ouvre autant de fois", "Choisis un dernier chiffre et soulève son rabat"],
  tapColor: "Ton partenaire choisit une couleur",
  spelling: (c) => `${c.toUpperCase().split("").join("-")}…`,
  pickNumber: "Choisis un chiffre",
  counting: (n) => `On compte jusqu'à ${n}…`,
  pickFlap: "Choisis un chiffre pour soulever son rabat",
  flap: (n, p) => `Rabat ${n} · ${p}`,
  again: "Encore",
  fold: "En plier une nouvelle",
  share: "Partager",
  copied: "Copié !",
  shareText: (f) => `Notre cocotte en papier dit : « ${f} »`,
  makeTitle: "Écris tes propres prédictions",
  makeBody: "Huit rabats, huit prédictions : promesses douces, petits gages ou idées de sorties. Plie-la, puis envoie le lien pour que ton partenaire joue avec la tienne.",
  slot: (n) => `Rabat ${n}`,
  ph: "Écris une prédiction…",
  useMine: "La plier et jouer",
  send: "L'envoyer à ton partenaire",
  linkCopied: "Lien copié. Envoie-le !",
  fromPartner: "Une cocotte faite rien que pour toi",
  mine: "La tienne",
  hopsStart: "Choisis une couleur et découvre ton avenir !",
  hopsSpell: "Ouvre, ferme, ouvre…",
  hopsDone: "Le papier a parlé !",
  hopsMake: "Écris quelque chose qu'il adorera trouver sous un rabat.",
  help: "L'un manie la cocotte en papier, l'autre choisit. Choisis une couleur : elle s'ouvre une fois par lettre. Choisis un chiffre : elle s'ouvre autant de fois. Choisis un dernier chiffre et soulève ce rabat pour lire ta prédiction.",
};

const de: FortuneStrings = {
  play: "Spielen",
  make: "Selbst gestalten",
  kicker: "Himmel und Hölle aus Papier",
  title: "Was hält die Zukunft für uns bereit?",
  intro: "Das gefaltete Himmel und Hölle aus der Schule, gemacht für zwei. Einer bewegt das Papier, der andere wählt eine Farbe und zwei Zahlen, und die letzte Lasche verrät eure Zukunft.",
  packs: { love: "Liebe", future: "Unsere Zukunft", dares: "Mutproben zu zweit", dates: "Date-Ideen" },
  colors: ["Rosa", "Flieder", "Minze", "Honig"],
  steps: ["Wähl eine Farbe: es öffnet sich einmal pro Buchstabe", "Wähl eine Zahl: es öffnet sich so oft", "Wähl noch eine Zahl und heb die Lasche an"],
  tapColor: "Dein Partner wählt eine Farbe",
  spelling: (c) => `${c.toUpperCase().split("").join("-")}…`,
  pickNumber: "Wähl eine Zahl",
  counting: (n) => `Wir zählen bis ${n}…`,
  pickFlap: "Wähl eine Zahl, um die Lasche anzuheben",
  flap: (n, p) => `Lasche ${n} · ${p}`,
  again: "Noch mal",
  fold: "Ein neues falten",
  share: "Teilen",
  copied: "Kopiert!",
  shareText: (f) => `Unser Himmel und Hölle sagt: „${f}“`,
  makeTitle: "Schreib deine eigenen Sprüche",
  makeBody: "Acht Laschen, acht Sprüche: süße Versprechen, kleine Mutproben oder Date-Pläne. Falte es und schick den Link, damit dein Partner mit deinem spielt.",
  slot: (n) => `Lasche ${n}`,
  ph: "Schreib einen Spruch…",
  useMine: "Falten und spielen",
  send: "An deinen Partner schicken",
  linkCopied: "Link kopiert. Abschicken!",
  fromPartner: "Ein Himmel und Hölle nur für dich",
  mine: "Deins",
  hopsStart: "Wähl eine Farbe und schau, was kommt!",
  hopsSpell: "Auf, zu, auf…",
  hopsDone: "Das Papier hat gesprochen!",
  hopsMake: "Schreib etwas, worüber sich dein Partner unter einer Lasche freut.",
  help: "Einer bewegt das Himmel und Hölle, der andere wählt. Wähl eine Farbe: es öffnet sich einmal pro Buchstabe. Wähl eine Zahl: es öffnet sich so oft. Wähl noch eine Zahl und heb diese Lasche an, um deinen Spruch zu lesen.",
};

const it: FortuneStrings = {
  play: "Gioca",
  make: "Crea il tuo",
  kicker: "Indovino di carta",
  title: "Cosa ci riserva il futuro?",
  intro: "L'indovino di carta della scuola, fatto per due. Uno muove la carta, l'altro sceglie un colore e due numeri, e l'ultima linguetta svela il vostro futuro.",
  packs: { love: "Amore", future: "Il nostro futuro", dares: "Sfide per due", dates: "Idee per uscire" },
  colors: ["Rosa", "Lilla", "Menta", "Miele"],
  steps: ["Scegli un colore: si apre una volta per lettera", "Scegli un numero: si apre altrettante volte", "Scegli un altro numero e alza la linguetta"],
  tapColor: "Il tuo partner sceglie un colore",
  spelling: (c) => `${c.toUpperCase().split("").join("-")}…`,
  pickNumber: "Scegli un numero",
  counting: (n) => `Contiamo fino a ${n}…`,
  pickFlap: "Scegli un numero per alzare la sua linguetta",
  flap: (n, p) => `Linguetta ${n} · ${p}`,
  again: "Ancora",
  fold: "Piegane uno nuovo",
  share: "Condividi",
  copied: "Copiato!",
  shareText: (f) => `Il nostro indovino di carta dice: «${f}»`,
  makeTitle: "Scrivi le tue previsioni",
  makeBody: "Otto linguette, otto previsioni: promesse dolci, piccole sfide o idee per uscire. Piegalo e manda il link, così il tuo partner gioca con il tuo.",
  slot: (n) => `Linguetta ${n}`,
  ph: "Scrivi una previsione…",
  useMine: "Piega e gioca",
  send: "Mandalo al tuo partner",
  linkCopied: "Link copiato. Mandalo!",
  fromPartner: "Un indovino fatto apposta per te",
  mine: "Il tuo",
  hopsStart: "Scegli un colore e scopri cosa vi aspetta!",
  hopsSpell: "Apri, chiudi, apri…",
  hopsDone: "La carta ha parlato!",
  hopsMake: "Scrivi qualcosa che adorerà trovare sotto una linguetta.",
  help: "Uno muove l'indovino di carta, l'altro sceglie. Scegli un colore: si apre una volta per ogni lettera. Scegli un numero: si apre altrettante volte. Scegli un altro numero e alza quella linguetta per leggere la previsione.",
};

const pl: FortuneStrings = {
  play: "Graj",
  make: "Zrób własne",
  kicker: "Piekło-niebo z papieru",
  title: "Co nas czeka?",
  intro: "Papierowe piekło-niebo ze szkoły, zrobione dla dwojga. Jedno porusza papierem, drugie wybiera kolor i dwie liczby, a ostatnia klapka zdradza waszą przyszłość.",
  packs: { love: "Miłość", future: "Nasza przyszłość", dares: "Wyzwania dla dwojga", dates: "Pomysły na randkę" },
  colors: ["Róż", "Liliowy", "Mięta", "Miód"],
  steps: ["Wybierz kolor: otwiera się raz na każdą literę", "Wybierz liczbę: otwiera się tyle razy", "Wybierz jeszcze jedną liczbę i podnieś klapkę"],
  tapColor: "Druga osoba wybiera kolor",
  spelling: (c) => `${c.toUpperCase().split("").join("-")}…`,
  pickNumber: "Wybierz liczbę",
  counting: (n) => `Liczymy do ${n}…`,
  pickFlap: "Wybierz liczbę, żeby podnieść klapkę",
  flap: (n, p) => `Klapka ${n} · ${p}`,
  again: "Jeszcze raz",
  fold: "Złóż nowe",
  share: "Udostępnij",
  copied: "Skopiowano!",
  shareText: (f) => `Nasze papierowe piekło-niebo mówi: „${f}”`,
  makeTitle: "Napisz własne wróżby",
  makeBody: "Osiem klapek, osiem wróżb: słodkie obietnice, małe wyzwania albo plany na randkę. Złóż je i wyślij link, żeby druga osoba zagrała w twoje.",
  slot: (n) => `Klapka ${n}`,
  ph: "Napisz wróżbę…",
  useMine: "Złóż i graj",
  send: "Wyślij drugiej osobie",
  linkCopied: "Link skopiowany. Wysyłaj!",
  fromPartner: "Piekło-niebo zrobione specjalnie dla ciebie",
  mine: "Twoje",
  hopsStart: "Wybierz kolor i zobacz, co was czeka!",
  hopsSpell: "Otwórz, zamknij, otwórz…",
  hopsDone: "Papier przemówił!",
  hopsMake: "Napisz coś, co druga osoba z radością znajdzie pod klapką.",
  help: "Jedno porusza papierowym piekło-niebem, drugie wybiera. Wybierz kolor: otwiera się raz na każdą literę. Wybierz liczbę: otwiera się tyle razy. Wybierz jeszcze jedną liczbę i podnieś tę klapkę, żeby przeczytać wróżbę.",
};

const ALL: Record<Locale, FortuneStrings> = { en, es, pt, tr, fr, de, it, pl };
export const fortuneStrings = (l: Locale) => ALL[l] ?? en;
