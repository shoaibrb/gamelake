import type { Locale } from "@/lib/i18n";

export type ScrambleStrings = {
  start: string;
  help: string;
  theme: string;
  /** "Word 3 of 8" */
  wordOf: (n: number, of: number) => string;
  shuffle: string;
  skip: string;
  clear: string;
  solved: string;
  solvedBody: string;
  /** Hops when a word is found. */
  nice: string[];
  /** Hops when the letters don't make the word. */
  wrong: string[];
  /** A different real word with the same letters, accepted. */
  alsoWord: (w: string) => string;
  /** Hops when the last word of the game is left. */
  lastOne: string;
  /** aria label of the letters to choose from, and of the answer row. */
  letters: string;
  answer: string;
  found: string;
  teach: {
    first: (letter: string) => string;
    next: (letter: string, pos: number) => string;
    pair: (pair: string) => string;
  };
};

const ord = {
  en: (n: number) => `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"}`,
};

export const scrambleStrings: Record<Locale, ScrambleStrings> = {
  en: {
    start: "The letters got muddled in the pond. Put them back in order!",
    help: "Tap the letters (or type them) to spell a word from the theme. Tap a placed letter to send it back. Shuffle mixes the letters again.",
    theme: "Theme",
    wordOf: (n, of) => `Word ${n} of ${of}`,
    shuffle: "Shuffle",
    skip: "Skip",
    clear: "Clear",
    solved: "All words unscrambled!",
    solvedBody: "Every word is back in order. Another round?",
    nice: ["Got it!", "That's the one!", "Unscrambled!", "Sharp!"],
    wrong: ["Not quite. Try another order.", "Hmm, that's not it.", "So close, shuffle and look again."],
    alsoWord: (w) => `${w} works too!`,
    lastOne: "Last word! You've got this.",
    letters: "Letters",
    answer: "Your word",
    found: "Found",
    teach: {
      first: (l) => `Start with the first letter: this word begins with ${l}. Once it's in place, the rest gets easier to see.`,
      next: (l, p) => `The ${ord.en(p + 1)} letter is ${l}. Say the start of the word out loud and listen for what comes next.`,
      pair: (pr) => `Look for letters that go together: ${pr} sits side by side in this word. Put them in after the first letter.`,
    },
  },
  es: {
    start: "Las letras se han mezclado en el estanque. ¡Ponlas en orden!",
    help: "Toca las letras (o escríbelas) para formar una palabra del tema. Toca una letra colocada para devolverla. Mezclar vuelve a revolver las letras.",
    theme: "Tema",
    wordOf: (n, of) => `Palabra ${n} de ${of}`,
    shuffle: "Mezclar",
    skip: "Saltar",
    clear: "Borrar",
    solved: "¡Todas ordenadas!",
    solvedBody: "Todas las palabras están en orden. ¿Otra ronda?",
    nice: ["¡Bien!", "¡Esa es!", "¡Ordenada!", "¡Qué vista!"],
    wrong: ["No es esa. Prueba otro orden.", "Mmm, no es así.", "Casi. Mezcla y vuelve a mirar."],
    alsoWord: (w) => `¡${w} también vale!`,
    lastOne: "¡La última! Tú puedes.",
    letters: "Letras",
    answer: "Tu palabra",
    found: "Encontradas",
    teach: {
      first: (l) => `Empieza por la primera letra: esta palabra empieza por ${l}. Con ella en su sitio, el resto se ve más fácil.`,
      next: (l, p) => `La letra número ${p + 1} es ${l}. Di en voz alta el principio de la palabra y piensa qué viene después.`,
      pair: (pr) => `Busca letras que van juntas: ${pr} van seguidas en esta palabra. Ponlas después de la primera letra.`,
    },
  },
  pt: {
    start: "As letras se embaralharam na lagoa. Coloque-as em ordem!",
    help: "Toque nas letras (ou digite) para formar uma palavra do tema. Toque numa letra colocada para devolvê-la. Embaralhar mistura as letras de novo.",
    theme: "Tema",
    wordOf: (n, of) => `Palavra ${n} de ${of}`,
    shuffle: "Embaralhar",
    skip: "Pular",
    clear: "Limpar",
    solved: "Todas desembaralhadas!",
    solvedBody: "Todas as palavras estão em ordem. Mais uma rodada?",
    nice: ["Acertou!", "É essa!", "Desembaralhada!", "Que olho!"],
    wrong: ["Não é essa. Tente outra ordem.", "Hum, não é assim.", "Quase. Embaralhe e olhe de novo."],
    alsoWord: (w) => `${w} também vale!`,
    lastOne: "A última! Você consegue.",
    letters: "Letras",
    answer: "Sua palavra",
    found: "Encontradas",
    teach: {
      first: (l) => `Comece pela primeira letra: esta palavra começa com ${l}. Com ela no lugar, o resto fica mais fácil de ver.`,
      next: (l, p) => `A ${p + 1}ª letra é ${l}. Fale o começo da palavra em voz alta e pense no que vem depois.`,
      pair: (pr) => `Procure letras que andam juntas: ${pr} ficam lado a lado nesta palavra. Coloque-as depois da primeira letra.`,
    },
  },
  tr: {
    start: "Harfler gölde karıştı. Onları sıraya koy!",
    help: "Temaya uygun bir kelime yazmak için harflere dokun (ya da klavyeden yaz). Yerleşen bir harfe dokunursan geri gider. Karıştır, harfleri yeniden karıştırır.",
    theme: "Tema",
    wordOf: (n, of) => `Kelime ${n}/${of}`,
    shuffle: "Karıştır",
    skip: "Geç",
    clear: "Sil",
    solved: "Bütün kelimeler çözüldü!",
    solvedBody: "Her kelime yerli yerinde. Bir tur daha?",
    nice: ["Buldun!", "İşte bu!", "Çözüldü!", "Keskin göz!"],
    wrong: ["Olmadı. Başka bir sıra dene.", "Hmm, bu değil.", "Çok yakın, karıştırıp yeniden bak."],
    alsoWord: (w) => `${w} da olur!`,
    lastOne: "Son kelime! Başarırsın.",
    letters: "Harfler",
    answer: "Kelimen",
    found: "Bulunanlar",
    teach: {
      first: (l) => `İlk harfle başla: bu kelime ${l} ile başlıyor. O yerine oturunca gerisini görmek kolaylaşır.`,
      next: (l, p) => `${p + 1}. harf ${l}. Kelimenin başını sesli söyle ve ardından ne geldiğini düşün.`,
      pair: (pr) => `Yan yana duran harfleri ara: bu kelimede ${pr} yan yana. İlk harften sonra onları koy.`,
    },
  },
  fr: {
    start: "Les lettres se sont mélangées dans la mare. Remets-les dans l'ordre !",
    help: "Touchez les lettres (ou tapez-les) pour former un mot du thème. Touchez une lettre placée pour la renvoyer. Mélanger remue à nouveau les lettres.",
    theme: "Thème",
    wordOf: (n, of) => `Mot ${n} sur ${of}`,
    shuffle: "Mélanger",
    skip: "Passer",
    clear: "Effacer",
    solved: "Tous les mots sont trouvés !",
    solvedBody: "Chaque mot est remis dans l'ordre. Une autre manche ?",
    nice: ["Trouvé !", "C'est ça !", "Démêlé !", "Bien vu !"],
    wrong: ["Pas tout à fait. Essayez un autre ordre.", "Hmm, ce n'est pas ça.", "Presque : mélangez et regardez encore."],
    alsoWord: (w) => `${w} marche aussi !`,
    lastOne: "Dernier mot ! Vous y êtes presque.",
    letters: "Lettres",
    answer: "Votre mot",
    found: "Trouvés",
    teach: {
      first: (l) => `Commencez par la première lettre : ce mot commence par ${l}. Une fois en place, le reste se voit mieux.`,
      next: (l, p) => `La ${p + 1}e lettre est ${l}. Dites le début du mot à voix haute et cherchez ce qui suit.`,
      pair: (pr) => `Cherchez les lettres qui vont ensemble : ${pr} se suivent dans ce mot. Placez-les après la première lettre.`,
    },
  },
  de: {
    start: "Die Buchstaben sind im Teich durcheinandergeraten. Bring sie in die richtige Reihenfolge!",
    help: "Tippe die Buchstaben an (oder schreib sie), um ein Wort zum Thema zu bilden. Tippe einen gesetzten Buchstaben an, um ihn zurückzulegen. Mischen wirbelt die Buchstaben neu durcheinander.",
    theme: "Thema",
    wordOf: (n, of) => `Wort ${n} von ${of}`,
    shuffle: "Mischen",
    skip: "Überspringen",
    clear: "Löschen",
    solved: "Alle Wörter entwirrt!",
    solvedBody: "Jedes Wort steht wieder richtig. Noch eine Runde?",
    nice: ["Richtig!", "Das ist es!", "Entwirrt!", "Scharfer Blick!"],
    wrong: ["Nicht ganz. Probier eine andere Reihenfolge.", "Hmm, das ist es nicht.", "Knapp daneben: mischen und noch mal schauen."],
    alsoWord: (w) => `${w} geht auch!`,
    lastOne: "Das letzte Wort! Du schaffst das.",
    letters: "Buchstaben",
    answer: "Dein Wort",
    found: "Gefunden",
    teach: {
      first: (l) => `Fang mit dem ersten Buchstaben an: Dieses Wort beginnt mit ${l}. Steht er, siehst du den Rest leichter.`,
      next: (l, p) => `Der ${p + 1}. Buchstabe ist ${l}. Sprich den Anfang des Worts laut aus und überleg, was danach kommt.`,
      pair: (pr) => `Such Buchstaben, die zusammengehören: ${pr} stehen in diesem Wort nebeneinander. Setz sie nach dem ersten Buchstaben.`,
    },
  },
  it: {
    start: "Le lettere si sono mescolate nello stagno. Rimettile in ordine!",
    help: "Tocca le lettere (o scrivile) per formare una parola del tema. Tocca una lettera già messa per toglierla. Mescola rimescola le lettere.",
    theme: "Tema",
    wordOf: (n, of) => `Parola ${n} di ${of}`,
    shuffle: "Mescola",
    skip: "Salta",
    clear: "Cancella",
    solved: "Tutte le parole risolte!",
    solvedBody: "Ogni parola è tornata al suo posto. Un altro giro?",
    nice: ["Trovata!", "Proprio quella!", "Risolta!", "Che occhio!"],
    wrong: ["Quasi. Prova un altro ordine.", "Mmm, non è questa.", "Ci sei vicino, mescola e guarda di nuovo."],
    alsoWord: (w) => `Va bene anche ${w}!`,
    lastOne: "Ultima parola! Ce la fai.",
    letters: "Lettere",
    answer: "La tua parola",
    found: "Trovate",
    teach: {
      first: (l) => `Parti dalla prima lettera: questa parola comincia con ${l}. Una volta messa, il resto si vede meglio.`,
      next: (l, p) => `La lettera numero ${p + 1} è ${l}. Pronuncia ad alta voce l’inizio della parola e ascolta cosa viene dopo.`,
      pair: (pr) => `Cerca le lettere che stanno bene insieme: ${pr} sono una accanto all’altra in questa parola. Mettile subito dopo la prima lettera.`,
    },
  },
  pl: {
    start: "Litery pomieszały się w stawie. Ułóż je z powrotem!",
    help: "Dotykaj liter (albo je wpisuj), żeby ułożyć słowo z tematu. Dotknij ustawionej litery, żeby ją cofnąć. Przetasuj miesza litery od nowa.",
    theme: "Temat",
    wordOf: (n, of) => `Słowo ${n} z ${of}`,
    shuffle: "Przetasuj",
    skip: "Pomiń",
    clear: "Wyczyść",
    solved: "Wszystkie słowa odgadnięte!",
    solvedBody: "Każde słowo wróciło na swoje miejsce. Kolejna runda?",
    nice: ["Jest!", "To to!", "Rozszyfrowane!", "W dziesiątkę!"],
    wrong: ["Nie całkiem. Spróbuj innej kolejności.", "Hmm, to nie to.", "Prawie! Przetasuj i spójrz jeszcze raz."],
    alsoWord: (w) => `${w} też pasuje!`,
    lastOne: "Ostatnie słowo! Dasz radę.",
    letters: "Litery",
    answer: "Twoje słowo",
    found: "Znalezione",
    teach: {
      first: (l) => `Zacznij od pierwszej litery: to słowo zaczyna się na ${l}. Gdy już ją ustawisz, resztę łatwiej zobaczyć.`,
      next: (l, p) => `Litera nr ${p + 1} to ${l}. Powiedz początek słowa na głos i posłuchaj, co dalej.`,
      pair: (pr) => `Poszukaj liter, które lubią być razem: w tym słowie ${pr} stoją obok siebie. Wstaw je po pierwszej literze.`,
    },
  },
  nl: {
    start: "De letters zijn in de vijver door elkaar geraakt. Zet ze weer op volgorde!",
    help: "Tik op de letters (of typ ze) om een woord bij het thema te maken. Tik op een geplaatste letter om hem terug te sturen. Met Husselen gaan de letters opnieuw door elkaar.",
    theme: "Thema",
    wordOf: (n, of) => `Woord ${n} van ${of}`,
    shuffle: "Husselen",
    skip: "Overslaan",
    clear: "Wissen",
    solved: "Alle woorden ontward!",
    solvedBody: "Elk woord staat weer goed. Nog een ronde?",
    nice: ["Gelukt!", "Dat is hem!", "Ontward!", "Scherp!"],
    wrong: ["Net niet. Probeer een andere volgorde.", "Hm, dat is het niet.", "Bijna! Hussel en kijk nog eens."],
    alsoWord: (w) => `${w} kan ook!`,
    lastOne: "Laatste woord! Dat lukt je wel.",
    letters: "Letters",
    answer: "Jouw woord",
    found: "Gevonden",
    teach: {
      first: (l) => `Begin met de eerste letter: dit woord begint met ${l}. Staat die op zijn plek, dan zie je de rest makkelijker.`,
      next: (l, p) => `Letter ${p + 1} is ${l}. Zeg het begin van het woord hardop en luister wat er daarna komt.`,
      pair: (pr) => `Zoek letters die bij elkaar horen: ${pr} staan in dit woord naast elkaar. Zet ze na de eerste letter neer.`,
    },
  },
  sv: {
    start: "Bokstäverna har blandats ihop nere i dammen. Sätt dem i rätt ordning!",
    help: "Tryck på bokstäverna (eller skriv dem) för att stava ett ord inom temat. Tryck på en placerad bokstav för att skicka tillbaka den. Blanda ordnar bokstäverna på nytt.",
    theme: "Tema",
    wordOf: (n, of) => `Ord ${n} av ${of}`,
    shuffle: "Blanda",
    skip: "Hoppa över",
    clear: "Rensa",
    solved: "Alla ord är lösta!",
    solvedBody: "Varje ord är tillbaka på plats. Vill du köra en runda till?",
    nice: ["Där satt den!", "Just det!", "Helt rätt!", "Vassa ögon!"],
    wrong: ["Nästan. Prova en annan ordning.", "Hmm, det var inte det.", "Så nära! Blanda och titta igen."],
    alsoWord: (w) => `${w} funkar också!`,
    lastOne: "Sista ordet! Du fixar det.",
    letters: "Bokstäver",
    answer: "Ditt ord",
    found: "Hittade",
    teach: {
      first: (l) => `Börja med första bokstaven: ordet börjar på ${l}. När den sitter på plats blir resten lättare att se.`,
      next: (l, p) => `Bokstav nummer ${p + 1} är ${l}. Säg början av ordet högt och lyssna efter vad som kommer härnäst.`,
      pair: (pr) => `Leta efter bokstäver som hör ihop: ${pr} står bredvid varandra i ordet. Lägg dem efter första bokstaven.`,
    },
  },
  ja: {
    start: "池の中で文字がごちゃごちゃになってしまいました。正しい順番に並べ直しましょう！",
    help: "文字をタップ（または入力）して、テーマに合うことばを作ります。置いた文字をタップすると戻せます。「シャッフル」で文字を並べ替えられます。",
    theme: "テーマ",
    wordOf: (n, of) => `${of}問中${n}問目`,
    shuffle: "シャッフル",
    skip: "スキップ",
    clear: "クリア",
    solved: "すべて並べ替えました！",
    solvedBody: "どのことばも元通りです。もう一度遊びますか？",
    nice: ["正解！", "それです！", "並べ替え成功！", "さえてます！"],
    wrong: ["おしい！ほかの順番を試してみましょう。", "うーん、ちがうようです。", "あと少し！シャッフルしてもう一度見てみましょう。"],
    alsoWord: (w) => `${w}も正解です！`,
    lastOne: "最後の1問です。きっとできます！",
    letters: "文字",
    answer: "あなたの答え",
    found: "見つけた数",
    teach: {
      first: (l) => `まずは最初の文字から。このことばは「${l}」で始まります。置けたら、残りも見えやすくなりますよ。`,
      next: (l, p) => `${p + 1}文字目は「${l}」です。ことばの最初を声に出して、次に続く音を探してみましょう。`,
      pair: (pr) => `セットになる文字を探してみましょう。このことばでは「${pr}」が並んでいます。最初の文字のあとに入れてみてください。`,
    },
  },
};
