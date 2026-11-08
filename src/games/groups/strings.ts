import type { Locale } from "@/lib/i18n";

export type GroupsStrings = {
  start: string;
  help: string;
  submit: string;
  deselect: string;
  shuffle: string;
  mistakes: string;
  /** aria label of the grid. */
  board: string;
  solved: string;
  solvedBody: string;
  lost: string;
  lostBody: string;
  oneAway: string;
  pickFour: string;
  /** Already tried that exact set. */
  tried: string;
  nice: string[];
  wrong: string[];
  /** "Teach me": the easiest group left, its link, and a word from it. */
  teach: (name: string, word: string) => string;
  /** Group-name prefix shown on a solved bar for fill-in-the-blank groups. */
  levels: [string, string, string, string];
  /** The share text: four rows of coloured squares. */
  shareTitle: (n: number) => string;
};

export const groupsStrings: Record<Locale, GroupsStrings> = {
  en: {
    start: "Sixteen words, four hidden groups. Find what links them!",
    help: "Tap four words that belong together, then Submit. Groups can be anything: kinds of things, words that fit a blank, even hidden words. Four mistakes and the round is over.",
    submit: "Submit",
    deselect: "Deselect",
    shuffle: "Shuffle",
    mistakes: "Mistakes left",
    board: "Words",
    solved: "All four groups found!",
    solvedBody: "Every link spotted. Another board?",
    lost: "Out of tries",
    lostBody: "Here are the four groups. Another board?",
    oneAway: "One away!",
    pickFour: "Pick four words.",
    tried: "You've tried those four already.",
    nice: ["That's a group!", "Linked!", "Sharp thinking!", "You saw it!"],
    wrong: ["Not a group. Look again.", "Hmm, those don't go together.", "Careful, some words fit two groups."],
    teach: (n, w) => `Start with the easiest group: "${n}". ${w} is one of them. Find the three words that go with it.`,
    levels: ["Easy", "Medium", "Tricky", "Wordplay"],
    shareTitle: (n) => `GameLake Word Groups #${n}`,
  },
  es: {
    start: "Dieciséis palabras, cuatro grupos ocultos. ¡Descubre qué las une!",
    help: "Toca cuatro palabras que vayan juntas y pulsa Comprobar. Un grupo puede ser cualquier cosa: tipos de cosas, palabras que completan una expresión o incluso palabras escondidas. Con cuatro errores se acaba la ronda.",
    submit: "Comprobar",
    deselect: "Quitar",
    shuffle: "Mezclar",
    mistakes: "Errores restantes",
    board: "Palabras",
    solved: "¡Los cuatro grupos!",
    solvedBody: "Has visto todas las conexiones. ¿Otro tablero?",
    lost: "Sin intentos",
    lostBody: "Estos eran los cuatro grupos. ¿Otro tablero?",
    oneAway: "¡Te falta una!",
    pickFour: "Elige cuatro palabras.",
    tried: "Ya probaste esas cuatro.",
    nice: ["¡Es un grupo!", "¡Conectadas!", "¡Qué vista!", "¡Lo viste!"],
    wrong: ["No es un grupo. Vuelve a mirar.", "Mmm, esas no van juntas.", "Ojo, algunas palabras encajan en dos grupos."],
    teach: (n, w) => `Empieza por el grupo más fácil: «${n}». ${w} es una de ellas. Busca las otras tres.`,
    levels: ["Fácil", "Medio", "Difícil", "Juego de palabras"],
    shareTitle: (n) => `GameLake Agrupar palabras #${n}`,
  },
  pt: {
    start: "Dezesseis palavras, quatro grupos escondidos. Descubra o que as liga!",
    help: "Toque em quatro palavras que combinam e depois em Conferir. Um grupo pode ser qualquer coisa: tipos de coisas, palavras que completam uma expressão ou até palavras escondidas. Com quatro erros a rodada acaba.",
    submit: "Conferir",
    deselect: "Desmarcar",
    shuffle: "Embaralhar",
    mistakes: "Erros restantes",
    board: "Palavras",
    solved: "Os quatro grupos!",
    solvedBody: "Você achou todas as ligações. Mais um tabuleiro?",
    lost: "Sem tentativas",
    lostBody: "Estes eram os quatro grupos. Mais um tabuleiro?",
    oneAway: "Falta uma!",
    pickFour: "Escolha quatro palavras.",
    tried: "Você já tentou essas quatro.",
    nice: ["É um grupo!", "Ligadas!", "Que olho!", "Você viu!"],
    wrong: ["Não é um grupo. Olhe de novo.", "Hum, essas não combinam.", "Cuidado: algumas palavras cabem em dois grupos."],
    teach: (n, w) => `Comece pelo grupo mais fácil: "${n}". ${w} é uma delas. Ache as outras três.`,
    levels: ["Fácil", "Médio", "Difícil", "Jogo de palavras"],
    shareTitle: (n) => `GameLake Agrupar Palavras #${n}`,
  },
  tr: {
    start: "On altı kelime, dört gizli grup. Onları neyin bağladığını bul!",
    help: "Birbirine ait dört kelimeye dokun, sonra Kontrol et'e bas. Grup her şey olabilir: bir şeyin türleri, bir boşluğu dolduran kelimeler, hatta saklı kelimeler. Dört hatada tur biter.",
    submit: "Kontrol et",
    deselect: "Seçimi kaldır",
    shuffle: "Karıştır",
    mistakes: "Kalan hata hakkı",
    board: "Kelimeler",
    solved: "Dört grubun hepsi bulundu!",
    solvedBody: "Bütün bağlantıları gördün. Bir tahta daha?",
    lost: "Hakkın bitti",
    lostBody: "Dört grup bunlardı. Bir tahta daha?",
    oneAway: "Bir tane kaldı!",
    pickFour: "Dört kelime seç.",
    tried: "Bu dördünü zaten denedin.",
    nice: ["Bu bir grup!", "Bağlandı!", "Keskin zekâ!", "Gördün!"],
    wrong: ["Grup değil. Yeniden bak.", "Hmm, bunlar birlikte olmuyor.", "Dikkat, bazı kelimeler iki gruba da uyuyor."],
    teach: (n, w) => `En kolay gruptan başla: "${n}". ${w} onlardan biri. Yanına gelecek diğer üçünü bul.`,
    levels: ["Kolay", "Orta", "Zor", "Kelime oyunu"],
    shareTitle: (n) => `GameLake Kelime Grupları #${n}`,
  },
  fr: {
    start: "Seize mots, quatre groupes cachés. Trouvez ce qui les relie !",
    help: "Touchez quatre mots qui vont ensemble, puis Valider. Un groupe peut être n'importe quoi : des sortes de choses, des mots qui complètent une expression, même des mots cachés. Quatre erreurs et la manche est finie.",
    submit: "Valider",
    deselect: "Désélectionner",
    shuffle: "Mélanger",
    mistakes: "Erreurs restantes",
    board: "Mots",
    solved: "Les quatre groupes trouvés !",
    solvedBody: "Vous avez vu tous les liens. Une autre grille ?",
    lost: "Plus d'essais",
    lostBody: "Voici les quatre groupes. Une autre grille ?",
    oneAway: "Il en manque un !",
    pickFour: "Choisissez quatre mots.",
    tried: "Vous avez déjà essayé ces quatre-là.",
    nice: ["C'est un groupe !", "Reliés !", "Bien vu !", "Vous l'avez vu !"],
    wrong: ["Ce n'est pas un groupe. Regardez encore.", "Hmm, ceux-là ne vont pas ensemble.", "Attention, certains mots vont dans deux groupes."],
    teach: (n, w) => `Commencez par le groupe le plus facile : « ${n} ». ${w} en fait partie. Trouvez les trois autres.`,
    levels: ["Facile", "Moyen", "Difficile", "Jeu de mots"],
    shareTitle: (n) => `GameLake Groupes de mots #${n}`,
  },
  de: {
    start: "Sechzehn Wörter, vier versteckte Gruppen. Finde, was sie verbindet!",
    help: "Tippe vier Wörter an, die zusammengehören, dann Prüfen. Eine Gruppe kann alles sein: Arten von Dingen, Wörter, die in eine Lücke passen, sogar versteckte Wörter. Nach vier Fehlern ist die Runde vorbei.",
    submit: "Prüfen",
    deselect: "Abwählen",
    shuffle: "Mischen",
    mistakes: "Fehler übrig",
    board: "Wörter",
    solved: "Alle vier Gruppen gefunden!",
    solvedBody: "Jede Verbindung erkannt. Noch ein Brett?",
    lost: "Keine Versuche mehr",
    lostBody: "Das waren die vier Gruppen. Noch ein Brett?",
    oneAway: "Eins fehlt noch!",
    pickFour: "Wähle vier Wörter.",
    tried: "Diese vier hast du schon probiert.",
    nice: ["Eine Gruppe!", "Verbunden!", "Scharf gedacht!", "Gut gesehen!"],
    wrong: ["Keine Gruppe. Schau noch mal.", "Hmm, die gehören nicht zusammen.", "Vorsicht, manche Wörter passen in zwei Gruppen."],
    teach: (n, w) => `Fang mit der leichtesten Gruppe an: „${n}“. ${w} gehört dazu. Finde die drei anderen.`,
    levels: ["Leicht", "Mittel", "Knifflig", "Wortspiel"],
    shareTitle: (n) => `GameLake Wortgruppen #${n}`,
  },
  it: {
    start: "Sedici parole, quattro gruppi nascosti. Scopri cosa le lega!",
    help: "Tocca quattro parole che stanno bene insieme, poi premi Invia. I gruppi possono essere di tutto: tipi di cose, parole che completano uno spazio, perfino parole nascoste. Quattro errori e il round è finito.",
    submit: "Invia",
    deselect: "Deseleziona",
    shuffle: "Mescola",
    mistakes: "Errori rimasti",
    board: "Parole",
    solved: "Hai trovato tutti e quattro i gruppi!",
    solvedBody: "Hai colto ogni legame. Un'altra griglia?",
    lost: "Tentativi finiti",
    lostBody: "Ecco i quattro gruppi. Un'altra griglia?",
    oneAway: "Ci sei quasi!",
    pickFour: "Scegli quattro parole.",
    tried: "Hai già provato questi quattro.",
    nice: ["Questo è un gruppo!", "Collegate!", "Ottimo ragionamento!", "L'hai visto!"],
    wrong: ["Non è un gruppo. Guarda meglio.", "Mmm, queste non vanno insieme.", "Attento, alcune parole stanno in due gruppi."],
    teach: (n, w) => `Parti dal gruppo più facile: «${n}». ${w} è una di queste. Trova le altre tre parole che ci stanno con lei.`,
    levels: ["Facile", "Medio", "Insidioso", "Giochi di parole"],
    shareTitle: (n) => `Gruppi di parole GameLake #${n}`,
  },
  pl: {
    start: "Szesnaście słów, cztery ukryte grupy. Znajdź to, co je łączy!",
    help: "Stuknij cztery słowa, które do siebie pasują, i wybierz Sprawdź. Grupy mogą być różne: rodzaje rzeczy, słowa pasujące do luki, a nawet ukryte słowa. Po czterech błędach runda się kończy.",
    submit: "Sprawdź",
    deselect: "Odznacz",
    shuffle: "Wymieszaj",
    mistakes: "Pozostałe błędy",
    board: "Słowa",
    solved: "Wszystkie cztery grupy odgadnięte!",
    solvedBody: "Wszystkie powiązania odkryte. Kolejna plansza?",
    lost: "Koniec prób",
    lostBody: "Oto cztery grupy. Kolejna plansza?",
    oneAway: "Brakuje jednego!",
    pickFour: "Wybierz cztery słowa.",
    tried: "Ta czwórka już była.",
    nice: ["To grupa!", "Jest połączenie!", "Bystry umysł!", "Dobrze widzisz!"],
    wrong: ["To nie grupa. Spójrz jeszcze raz.", "Hmm, to do siebie nie pasuje.", "Uważaj, niektóre słowa pasują do dwóch grup."],
    teach: (n, w) => `Zacznij od najłatwiejszej grupy: „${n}”. Słowo ${w} jest w tej grupie. Znajdź trzy słowa, które do niego pasują.`,
    levels: ["Łatwy", "Średni", "Podchwytliwy", "Gra słów"],
    shareTitle: (n) => `GameLake Grupy słów #${n}`,
  },
};
