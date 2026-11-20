import type { Locale } from "@/lib/i18n";

export type WsStrings = {
  help: string;
  undo: string;
  undoLeft: string;
  extra: string;
  extraHint: string;
  level: (n: number) => string;
  moves: string;
  par: string;
  solved: string;
  best: string;
  nextLevel: string;
  replay: string;
  restart: string;
  winTitle: string;
  winDaily: string;
  winBody: (moves: number, par: number) => string;
  stuckTitle: string;
  stuckBody: string;
  board: string;
  jar: (n: number, contents: string) => string;
  empty: string;
  full: string;
  /** Colour names as used after "the", in the sentence templates. */
  colours: string[];
  teach: {
    finish: (c: number) => string;
    stack: (c: number) => string;
    reveal: (u: number) => string;
    free: (c: number, u: number) => string;
    park: (c: number) => string;
    stuck: string;
  };
  /** Race mode (online): both players get the same jars. */
  race: { intro: string; help: string };
  hop: {
    start: string[];
    daily: string;
    pour: string[];
    done: string[];
    almost: string;
    undo: string;
    extra: string;
    stuck: string;
    noPour: string;
    win: string[];
  };
};

const cap = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);

/** Colour order matters: small levels use the first few, so these are the easiest to tell apart. */
const en: WsStrings = {
  help: "Tap a jar, then tap another to pour. Water only goes onto the same colour or into an empty jar. Fill every jar with one colour to win.",
  undo: "Undo",
  undoLeft: "Undos left",
  extra: "+ Jar",
  extraHint: "Add an empty jar (once per level)",
  level: (n) => `Level ${n}`,
  moves: "Moves",
  par: "Par",
  solved: "Levels solved",
  best: "Best",
  nextLevel: "Next level",
  replay: "Replay",
  restart: "Restart",
  winTitle: "Sorted!",
  winDaily: "Daily sorted!",
  winBody: (m, p) =>
    m <= p
      ? `${m} pours, as few as Hops' best line!`
      : `${m} pours. Hops' best line takes ${p}.`,
  stuckTitle: "No pours left",
  stuckBody:
    "Every jar is blocked. Undo a pour, add a jar or start the level again.",
  board: "Jars of coloured water",
  jar: (n, c) => `Jar ${n}: ${c}`,
  empty: "empty",
  full: "full",
  colours: [
    "red",
    "yellow",
    "blue",
    "green",
    "purple",
    "orange",
    "pink",
    "teal",
    "lime",
    "brown",
    "sky blue",
    "grey",
  ],
  teach: {
    finish: (c) =>
      `Finish this jar first: pour the ${en.colours[c]} on top and it's full, so it's out of your way.`,
    stack: (c) =>
      `Pour the ${en.colours[c]} onto the other ${en.colours[c]}: matching colours stack.`,
    reveal: (u) =>
      `That uncovers the ${en.colours[u]}, which can go on the other ${en.colours[u]} next.`,
    free: (c, u) =>
      `Use the empty jar to free the ${en.colours[u]} underneath: pour the ${en.colours[c]} in there.`,
    park: (c) =>
      `Move the ${en.colours[c]} into the empty jar to make room for sorting the rest.`,
    stuck:
      "There's no winning line from here. Undo a few pours or restart the level.",
  },
  race: {
    intro: "Same jars for both of you. First to sort every colour wins!",
    help: "You both get the same jars. Tap a jar, then another to pour; you have 3 undos and one extra jar. First to sort every jar wins.",
  },
  hop: {
    start: [
      "Pick a jar and pour!",
      "Let's sort the scents!",
      "One colour per jar. You've got this!",
    ],
    daily: "Everyone gets the same jars today. Can you beat par?",
    pour: ["Glug glug!", "Splash!", "Nice pour!", "Nice!"],
    done: ["Jar done!", "Gold stopper on!", "One jar sorted!"],
    almost: "Just one more jar to go!",
    undo: "Poured back. Try another way!",
    extra: "Here's an extra jar!",
    stuck: "Uh oh, nothing can pour. Undo or add a jar?",
    noPour: "That won't pour there: it has to match the colour on top.",
    win: [
      "Every scent in its own flacon!",
      "Fantastic sorting!",
      "Every jar is perfect!",
    ],
  },
};

const esC = [
  "rojo",
  "amarillo",
  "azul",
  "verde",
  "morado",
  "naranja",
  "rosa",
  "turquesa",
  "lima",
  "marrón",
  "celeste",
  "gris",
];
const es: WsStrings = {
  help: "Toca un frasco y luego otro para verter. El agua solo cae sobre el mismo color o en un frasco vacío. Llena cada frasco de un solo color para ganar.",
  undo: "Deshacer",
  undoLeft: "Deshacer restantes",
  extra: "+ Frasco",
  extraHint: "Añade un frasco vacío (una vez por nivel)",
  level: (n) => `Nivel ${n}`,
  moves: "Movimientos",
  par: "Par",
  solved: "Niveles resueltos",
  best: "Mejor",
  nextLevel: "Siguiente nivel",
  replay: "Repetir",
  restart: "Reiniciar",
  winTitle: "¡Ordenado!",
  winDaily: "¡Diario ordenado!",
  winBody: (m, p) =>
    m <= p
      ? `¡${m} vertidos, tan pocos como la mejor jugada de Hops!`
      : `${m} vertidos. La mejor jugada de Hops usa ${p}.`,
  stuckTitle: "No quedan vertidos",
  stuckBody:
    "Todos los frascos están bloqueados. Deshaz un vertido, añade un frasco o empieza el nivel de nuevo.",
  board: "Frascos de agua de colores",
  jar: (n, c) => `Frasco ${n}: ${c}`,
  empty: "vacío",
  full: "lleno",
  colours: esC,
  teach: {
    finish: (c) =>
      `Termina primero este frasco: vierte el ${esC[c]} encima y quedará lleno, así ya no estorba.`,
    stack: (c) =>
      `Vierte el ${esC[c]} sobre el otro ${esC[c]}: los colores iguales se apilan.`,
    reveal: (u) =>
      `Así queda a la vista el ${esC[u]}, que después puede ir sobre el otro ${esC[u]}.`,
    free: (c, u) =>
      `Usa el frasco vacío para liberar el ${esC[u]} de debajo: vierte ahí el ${esC[c]}.`,
    park: (c) =>
      `Pasa el ${esC[c]} al frasco vacío para hacer sitio y ordenar el resto.`,
    stuck:
      "Desde aquí no hay forma de ganar. Deshaz algunos vertidos o reinicia el nivel.",
  },
  race: {
    intro: "Los mismos frascos para los dos. ¡Gana quien ordene primero todos los colores!",
    help: "Los dos tienen los mismos frascos. Toca un frasco y luego otro para verter; tienes 3 deshacer y un frasco extra. Gana quien ordene primero todos los frascos.",
  },
  hop: {
    start: [
      "¡Elige un frasco y vierte!",
      "¡A ordenar los perfumes!",
      "Un color por frasco. ¡Tú puedes!",
    ],
    daily: "Hoy todos tienen los mismos frascos. ¿Puedes igualar el par?",
    pour: ["¡Glu glu!", "¡Chof!", "¡Buen vertido!", "¡Bien!"],
    done: [
      "¡Frasco listo!",
      "¡Tapón dorado puesto!",
      "¡Un frasco ordenado!",
    ],
    almost: "¡Solo falta un frasco!",
    undo: "Vuelta atrás. ¡Prueba otro camino!",
    extra: "¡Aquí tienes un frasco extra!",
    stuck: "Vaya, no se puede verter nada. ¿Deshacer o añadir un frasco?",
    noPour: "Ahí no cae: tiene que coincidir con el color de arriba.",
    win: [
      "¡Cada perfume en su frasco!",
      "¡Qué orden más fantástico!",
      "¡Cada frasco perfecto!",
    ],
  },
};

const ptC = [
  "vermelho",
  "amarelo",
  "azul",
  "verde",
  "roxo",
  "laranja",
  "rosa",
  "turquesa",
  "verde-limão",
  "marrom",
  "azul-claro",
  "cinza",
];
const pt: WsStrings = {
  help: "Toque em um pote e depois em outro para despejar. A água só cai sobre a mesma cor ou em um pote vazio. Encha cada pote com uma só cor para vencer.",
  undo: "Desfazer",
  undoLeft: "Desfazer restantes",
  extra: "+ Pote",
  extraHint: "Adicione um pote vazio (uma vez por fase)",
  level: (n) => `Fase ${n}`,
  moves: "Jogadas",
  par: "Par",
  solved: "Fases resolvidas",
  best: "Melhor",
  nextLevel: "Próxima fase",
  replay: "Jogar de novo",
  restart: "Reiniciar",
  winTitle: "Organizado!",
  winDaily: "Desafio do dia organizado!",
  winBody: (m, p) =>
    m <= p
      ? `${m} despejos, tão poucos quanto a melhor linha do Hops!`
      : `${m} despejos. A melhor linha do Hops usa ${p}.`,
  stuckTitle: "Nenhum despejo possível",
  stuckBody:
    "Todos os potes estão travados. Desfaça um despejo, adicione um pote ou recomece a fase.",
  board: "Potes de água colorida",
  jar: (n, c) => `Pote ${n}: ${c}`,
  empty: "vazio",
  full: "cheio",
  colours: ptC,
  teach: {
    finish: (c) =>
      `Termine este pote primeiro: despeje o ${ptC[c]} por cima e ele fica cheio, saindo do seu caminho.`,
    stack: (c) =>
      `Despeje o ${ptC[c]} sobre o outro ${ptC[c]}: cores iguais se empilham.`,
    reveal: (u) =>
      `Isso revela o ${ptC[u]}, que pode ir sobre o outro ${ptC[u]} em seguida.`,
    free: (c, u) =>
      `Use o pote vazio para liberar o ${ptC[u]} que está embaixo: despeje o ${ptC[c]} nele.`,
    park: (c) =>
      `Passe o ${ptC[c]} para o pote vazio para abrir espaço e organizar o resto.`,
    stuck:
      "Daqui não tem como vencer. Desfaça alguns despejos ou recomece a fase.",
  },
  race: {
    intro: "Os mesmos potes para os dois. Quem separar todas as cores primeiro vence!",
    help: "Vocês dois recebem os mesmos potes. Toque em um pote e depois em outro para despejar; você tem 3 desfazer e um pote extra. Quem organizar todos os potes primeiro vence.",
  },
  hop: {
    start: [
      "Escolha um pote e despeje!",
      "Vamos organizar os perfumes!",
      "Uma cor por pote. Você consegue!",
    ],
    daily: "Hoje todo mundo tem os mesmos potes. Consegue bater o par?",
    pour: ["Glub glub!", "Splash!", "Belo despejo!", "Boa!"],
    done: ["Pote pronto!", "Tampa dourada!", "Um pote organizado!"],
    almost: "Só falta um pote!",
    undo: "Voltou. Tente outro caminho!",
    extra: "Aqui está um pote extra!",
    stuck: "Ops, nada pode ser despejado. Desfazer ou adicionar um pote?",
    noPour: "Não dá para despejar aí: tem que combinar com a cor de cima.",
    win: [
      "Cada perfume no seu frasco!",
      "Organização fantástica!",
      "Cada pote perfeito!",
    ],
  },
};

const trC = [
  "kırmızı",
  "sarı",
  "mavi",
  "yeşil",
  "mor",
  "turuncu",
  "pembe",
  "turkuaz",
  "açık yeşil",
  "kahverengi",
  "açık mavi",
  "gri",
];
const tr: WsStrings = {
  help: "Bir kavanoza dokun, sonra dökmek için başka birine dokun. Su yalnızca aynı rengin üstüne ya da boş bir kavanoza dökülür. Kazanmak için her kavanozu tek renkle doldur.",
  undo: "Geri al",
  undoLeft: "Kalan geri alma",
  extra: "+ Kavanoz",
  extraHint: "Boş bir kavanoz ekle (bölüm başına bir kez)",
  level: (n) => `Bölüm ${n}`,
  moves: "Hamle",
  par: "Par",
  solved: "Çözülen bölüm",
  best: "En iyi",
  nextLevel: "Sonraki bölüm",
  replay: "Tekrar oyna",
  restart: "Baştan başla",
  winTitle: "Sıralandı!",
  winDaily: "Günlük bulmaca sıralandı!",
  winBody: (m, p) =>
    m <= p
      ? `${m} dökme, Hops'un en iyi çözümü kadar az!`
      : `${m} dökme. Hops'un en iyi çözümü ${p} dökme.`,
  stuckTitle: "Dökülecek yer kalmadı",
  stuckBody:
    "Bütün kavanozlar tıkandı. Bir dökmeyi geri al, kavanoz ekle ya da bölüme baştan başla.",
  board: "Renkli su kavanozları",
  jar: (n, c) => `Kavanoz ${n}: ${c}`,
  empty: "boş",
  full: "dolu",
  colours: trC,
  teach: {
    finish: (c) =>
      `Önce bu kavanozu bitir: ${trC[c]} suyu üstüne dök, kavanoz dolsun ve aradan çıksın.`,
    stack: (c) =>
      `${cap(trC[c])} suyu diğer ${trC[c]} suyun üstüne dök: aynı renkler üst üste biner.`,
    reveal: (u) =>
      `Böylece alttaki ${trC[u]} su açığa çıkar, sonra onu da diğer ${trC[u]} suyun üstüne dökebilirsin.`,
    free: (c, u) =>
      `Alttaki ${trC[u]} suyu kurtarmak için boş kavanozu kullan: ${trC[c]} suyu oraya dök.`,
    park: (c) =>
      `${cap(trC[c])} suyu boş kavanoza al, kalanları sıralamak için yer açılsın.`,
    stuck:
      "Buradan kazanmanın yolu yok. Birkaç dökmeyi geri al ya da bölüme baştan başla.",
  },
  race: {
    intro: "İkiniz için aynı kavanozlar. Bütün renkleri ilk ayıran kazanır!",
    help: "İkiniz de aynı kavanozları alırsınız. Bir kavanoza, sonra dökmek için başka birine dokun; 3 geri alma hakkın ve bir fazladan kavanozun var. Bütün kavanozları ilk sıralayan kazanır.",
  },
  hop: {
    start: [
      "Bir kavanoz seç ve dök!",
      "Haydi kokuları sıralayalım!",
      "Her kavanoza tek renk. Yaparsın!",
    ],
    daily: "Bugün herkes aynı kavanozları alıyor. Par'ı yakalayabilir misin?",
    pour: ["Lık lık!", "Şıp!", "Güzel döktün!", "Güzel!"],
    done: ["Kavanoz tamam!", "Altın tıpa takıldı!", "Bir kavanoz sıralandı!"],
    almost: "Sadece bir kavanoz kaldı!",
    undo: "Geri döktük. Başka bir yol dene!",
    extra: "İşte fazladan bir kavanoz!",
    stuck: "Eyvah, hiçbir şey dökülmüyor. Geri al mı, kavanoz ekle mi?",
    noPour: "Oraya dökülmez: üstteki renkle aynı olmalı.",
    win: [
      "Her koku kendi şişesinde!",
      "Harika bir sıralama!",
      "Her kavanoz kusursuz!",
    ],
  },
};

const frC = [
  "rouge",
  "jaune",
  "bleu",
  "vert",
  "violet",
  "orange",
  "rose",
  "turquoise",
  "vert clair",
  "marron",
  "bleu ciel",
  "gris",
];
const frThe = (c: number) =>
  /^[aeiouy]/.test(frC[c]) ? `l'${frC[c]}` : `le ${frC[c]}`;
const fr: WsStrings = {
  help: "Touchez un bocal, puis un autre pour verser. L'eau ne va que sur la même couleur ou dans un bocal vide. Remplissez chaque bocal d'une seule couleur pour gagner.",
  undo: "Annuler",
  undoLeft: "Annulations restantes",
  extra: "+ Bocal",
  extraHint: "Ajouter un bocal vide (une fois par niveau)",
  level: (n) => `Niveau ${n}`,
  moves: "Coups",
  par: "Par",
  solved: "Niveaux réussis",
  best: "Record",
  nextLevel: "Niveau suivant",
  replay: "Rejouer",
  restart: "Recommencer",
  winTitle: "Trié !",
  winDaily: "Défi du jour trié !",
  winBody: (m, p) =>
    m <= p
      ? `${m} versements, aussi peu que la meilleure solution de Hops !`
      : `${m} versements. La meilleure solution de Hops en compte ${p}.`,
  stuckTitle: "Plus rien à verser",
  stuckBody:
    "Tous les bocaux sont bloqués. Annulez un versement, ajoutez un bocal ou recommencez le niveau.",
  board: "Bocaux d'eau colorée",
  jar: (n, c) => `Bocal ${n} : ${c}`,
  empty: "vide",
  full: "plein",
  colours: frC,
  teach: {
    finish: (c) =>
      `Finissez d'abord ce bocal : versez ${frThe(c)} dessus et il est plein, donc il ne vous gêne plus.`,
    stack: (c) =>
      `Versez ${frThe(c)} sur l'autre ${frC[c]} : les couleurs identiques s'empilent.`,
    reveal: (u) =>
      `Cela dégage ${frThe(u)}, qui pourra ensuite aller sur l'autre ${frC[u]}.`,
    free: (c, u) =>
      `Utilisez le bocal vide pour libérer ${frThe(u)} du dessous : versez-y ${frThe(c)}.`,
    park: (c) =>
      `Mettez ${frThe(c)} dans le bocal vide pour faire de la place et trier le reste.`,
    stuck:
      "Plus de solution gagnante d'ici. Annulez quelques versements ou recommencez le niveau.",
  },
  race: {
    intro: "Les mêmes bocaux pour vous deux. Le premier à trier toutes les couleurs gagne !",
    help: "Vous avez tous les deux les mêmes bocaux. Touchez un bocal puis un autre pour verser ; vous avez 3 annulations et un bocal en plus. Le premier à trier tous les bocaux gagne.",
  },
  hop: {
    start: [
      "Choisissez un bocal et versez !",
      "Trions la mare !",
      "Une couleur par bocal. Vous allez y arriver !",
    ],
    daily:
      "Tout le monde a les mêmes bocaux aujourd'hui. Battrez-vous le par ?",
    pour: ["Glou glou !", "Plouf !", "Joli versement !", "Joli !"],
    done: ["Bocal terminé !", "Bouchon doré posé !", "Un bocal trié !"],
    almost: "Plus qu'un bocal !",
    undo: "C'est reversé. Essayez autrement !",
    extra: "Voilà un bocal en plus !",
    stuck: "Oups, plus rien ne se verse. Annuler ou ajouter un bocal ?",
    noPour: "Ça ne se verse pas là : il faut la même couleur sur le dessus.",
    win: [
      "Toute la mare est triée !",
      "Un tri croâ-tastique !",
      "Chaque bocal est parfait !",
    ],
  },
};

const deC = [
  "Rot",
  "Gelb",
  "Blau",
  "Grün",
  "Lila",
  "Orange",
  "Rosa",
  "Türkis",
  "Hellgrün",
  "Braun",
  "Hellblau",
  "Grau",
];
const de: WsStrings = {
  help: "Tipp ein Glas an, dann ein anderes, um umzugießen. Wasser passt nur auf dieselbe Farbe oder in ein leeres Glas. Füll jedes Glas mit nur einer Farbe, um zu gewinnen.",
  undo: "Zurück",
  undoLeft: "Übrige Züge zurück",
  extra: "+ Glas",
  extraHint: "Ein leeres Glas dazunehmen (einmal pro Level)",
  level: (n) => `Level ${n}`,
  moves: "Züge",
  par: "Par",
  solved: "Gelöste Level",
  best: "Bestwert",
  nextLevel: "Nächstes Level",
  replay: "Nochmal",
  restart: "Neustart",
  winTitle: "Sortiert!",
  winDaily: "Tagesrätsel sortiert!",
  winBody: (m, p) =>
    m <= p
      ? `${m} Mal gegossen, so wenig wie Hops' bester Weg!`
      : `${m} Mal gegossen. Hops' bester Weg braucht ${p}.`,
  stuckTitle: "Nichts geht mehr",
  stuckBody:
    "Alle Gläser sind blockiert. Nimm einen Zug zurück, hol dir ein Glas dazu oder starte das Level neu.",
  board: "Gläser mit farbigem Wasser",
  jar: (n, c) => `Glas ${n}: ${c}`,
  empty: "leer",
  full: "voll",
  colours: deC,
  teach: {
    finish: (c) =>
      `Mach erst dieses Glas fertig: Gieß das ${deC[c]} oben drauf, dann ist es voll und dir nicht mehr im Weg.`,
    stack: (c) =>
      `Gieß das ${deC[c]} auf das andere ${deC[c]}: Gleiche Farben stapeln sich.`,
    reveal: (u) =>
      `Dann liegt das ${deC[u]} frei und kann als Nächstes auf das andere ${deC[u]}.`,
    free: (c, u) =>
      `Nutz das leere Glas, um das ${deC[u]} darunter freizulegen: Gieß das ${deC[c]} dort hinein.`,
    park: (c) =>
      `Stell das ${deC[c]} ins leere Glas, dann hast du Platz, um den Rest zu sortieren.`,
    stuck:
      "Von hier aus gibt es keinen Weg zum Sieg. Nimm ein paar Züge zurück oder starte das Level neu.",
  },
  race: {
    intro: "Dieselben Gläser für euch beide. Wer zuerst alle Farben sortiert, gewinnt!",
    help: "Ihr bekommt beide dieselben Gläser. Tipp ein Glas an, dann ein anderes zum Umgießen; du hast 3-mal Zurück und ein Extra-Glas. Wer zuerst alle Gläser sortiert hat, gewinnt.",
  },
  hop: {
    start: [
      "Such dir ein Glas aus und gieß!",
      "Lass uns die Düfte sortieren!",
      "Eine Farbe pro Glas. Du schaffst das!",
    ],
    daily: "Heute haben alle dieselben Gläser. Schaffst du das Par?",
    pour: ["Gluck gluck!", "Platsch!", "Schön gegossen!", "Stark!"],
    done: ["Glas fertig!", "Goldstöpsel drauf!", "Ein Glas sortiert!"],
    almost: "Nur noch ein Glas!",
    undo: "Zurückgegossen. Probier einen anderen Weg!",
    extra: "Hier ist ein Extra-Glas!",
    stuck: "Oh je, nichts lässt sich mehr gießen. Zurück oder ein Glas dazu?",
    noPour: "Da passt es nicht hin: Die Farbe oben muss gleich sein.",
    win: [
      "Jeder Duft in seinem Flakon!",
      "Fantastisch sortiert!",
      "Jedes Glas ist perfekt!",
    ],
  },
};

const pl: WsStrings = {
  help: "Stuknij słoik, potem drugi, żeby przelać. Woda wchodzi tylko na ten sam kolor albo do pustego słoika. Wypełnij każdy słoik jednym kolorem, żeby wygrać.",
  undo: "Cofnij",
  undoLeft: "Cofnięcia",
  extra: "+ Słoik",
  extraHint: "Dodaj pusty słoik (raz na poziom)",
  level: (n) => `Poziom ${n}`,
  moves: "Ruchy",
  par: "Par",
  solved: "Ukończone poziomy",
  best: "Rekord",
  nextLevel: "Następny poziom",
  replay: "Jeszcze raz",
  restart: "Od nowa",
  winTitle: "Posortowane!",
  winDaily: "Łamigłówka dnia rozwiązana!",
  winBody: (m, p) =>
    m <= p
      ? `Przelania: ${m}. Tyle co w najlepszym rozwiązaniu Hopsa!`
      : `Przelania: ${m}. Najlepsze rozwiązanie Hopsa: ${p}.`,
  stuckTitle: "Koniec ruchów",
  stuckBody:
    "Wszystkie słoiki są zablokowane. Cofnij przelanie, dodaj słoik albo zacznij poziom od nowa.",
  board: "Słoiki z kolorową wodą",
  jar: (n, c) => `Słoik ${n}: ${c}`,
  empty: "pusty",
  full: "pełny",
  colours: [
    "czerwony",
    "żółty",
    "niebieski",
    "zielony",
    "fioletowy",
    "pomarańczowy",
    "różowy",
    "turkusowy",
    "limonkowy",
    "brązowy",
    "błękitny",
    "szary",
  ],
  teach: {
    finish: (c) =>
      `Najpierw dokończ ten słoik: dolej kolor ${pl.colours[c]} i będzie pełny, z głowy.`,
    stack: (c) =>
      `Przelej kolor ${pl.colours[c]} na ten sam kolor: takie same kolory się łączą.`,
    reveal: (u) =>
      `Odsłonisz kolor ${pl.colours[u]}, który możesz potem przelać na drugi taki sam.`,
    free: (c, u) =>
      `Użyj pustego słoika, żeby uwolnić kolor ${pl.colours[u]} pod spodem: przelej tam kolor ${pl.colours[c]}.`,
    park: (c) =>
      `Przelej kolor ${pl.colours[c]} do pustego słoika, żeby zrobić miejsce na resztę.`,
    stuck:
      "Stąd nie da się już wygrać. Cofnij kilka przelań albo zacznij poziom od nowa.",
  },
  race: {
    intro: "Takie same słoiki dla was obojga. Wygrywa ten, kto pierwszy posortuje wszystkie kolory!",
    help: "Oboje dostajecie te same słoiki. Stuknij słoik, potem drugi, żeby przelać; masz 3 cofnięcia i jeden dodatkowy słoik. Wygrywa ten, kto pierwszy posortuje wszystkie słoiki.",
  },
  hop: {
    start: [
      "Wybierz słoik i przelewaj!",
      "Posortujmy zapachy!",
      "Jeden kolor na słoik. Dasz radę!",
    ],
    daily: "Dziś wszyscy dostają te same słoiki. Pobijesz par?",
    pour: ["Chlup chlup!", "Plum!", "Ładne przelanie!", "Ekstra!"],
    done: ["Słoik gotowy!", "Złoty korek na miejscu!", "Jeden słoik z głowy!"],
    almost: "Został jeszcze tylko jeden słoik!",
    undo: "Przelane z powrotem. Spróbuj inaczej!",
    extra: "Proszę, dodatkowy słoik!",
    stuck: "Ojej, nic się nie da przelać. Cofnąć albo dodać słoik?",
    noPour: "Tu się nie przeleje: kolor na wierzchu musi pasować.",
    win: [
      "Każdy zapach w swoim flakonie!",
      "Fantastyczne sortowanie!",
      "Każdy słoik jest idealny!",
    ],
  },
};

const it: WsStrings = {
  help: "Tocca una provetta, poi tocca un'altra per versare. L’acqua si versa solo su un colore uguale o in una provetta vuota. Riempi ogni provetta con un solo colore per vincere.",
  undo: "Annulla",
  undoLeft: "Annullamenti rimasti",
  extra: "+ Provetta",
  extraHint: "Aggiungi una provetta vuota (una volta per livello)",
  level: (n) => `Livello ${n}`,
  moves: "Mosse",
  par: "Par",
  solved: "Livelli risolti",
  best: "Record",
  nextLevel: "Livello successivo",
  replay: "Rigioca",
  restart: "Ricomincia",
  winTitle: "Ordinato!",
  winDaily: "Enigma del giorno risolto!",
  winBody: (m, p) =>
    m <= p
      ? `${m} travasi, quanti ne servono a Hops per la soluzione migliore!`
      : `${m} travasi. La soluzione migliore di Hops ne richiede ${p}.`,
  stuckTitle: "Nessun travaso possibile",
  stuckBody:
    "Ogni provetta è bloccata. Annulla un travaso, aggiungi una provetta o ricomincia il livello.",
  board: "Provette di acqua colorata",
  jar: (n, c) => `Provetta ${n}: ${c}`,
  empty: "vuota",
  full: "piena",
  colours: [
    "rosso",
    "giallo",
    "blu",
    "verde",
    "viola",
    "arancione",
    "rosa",
    "turchese",
    "verde lime",
    "marrone",
    "azzurro",
    "grigio",
  ],
  teach: {
    finish: (c) =>
      `Completa prima questa provetta: versa il ${en.colours[c]} sopra e sarà piena, così non ti dà più fastidio.`,
    stack: (c) =>
      `Versa il ${en.colours[c]} sull'altro ${en.colours[c]}: i colori uguali si sommano.`,
    reveal: (u) =>
      `Così scopri il ${en.colours[u]}, che poi può andare sull'altro ${en.colours[u]}.`,
    free: (c, u) =>
      `Usa la provetta vuota per liberare il ${en.colours[u]} che sta sotto: versaci dentro il ${en.colours[c]}.`,
    park: (c) =>
      `Sposta il ${en.colours[c]} nella provetta vuota per fare spazio e ordinare il resto.`,
    stuck:
      "Da qui non c'è modo di vincere. Annulla qualche travaso o ricomincia il livello.",
  },
  race: {
    intro: "Stesse provette per tutti e due. Vince chi ordina per primo tutti i colori!",
    help: "Avete le stesse provette. Tocca una provetta, poi un'altra per versare; hai 3 annullamenti e una provetta extra. Vince chi ordina per primo tutte le provette.",
  },
  hop: {
    start: [
      "Scegli una provetta e versa!",
      "Mettiamo in ordine i profumi!",
      "Un colore per provetta. Ce la fai!",
    ],
    daily: "Oggi tutti hanno le stesse provette. Riesci a battere il par?",
    pour: ["Glu glu!", "Splash!", "Bel travaso!", "Bene!"],
    done: ["Provetta completa!", "Tappo dorato messo!", "Una provetta in ordine!"],
    almost: "Manca solo una provetta!",
    undo: "Travaso annullato. Prova un altro modo!",
    extra: "Ecco una provetta in più!",
    stuck: "Ops, non si può versare niente. Annulli o aggiungi una provetta?",
    noPour: "Qui non si può versare: deve essere dello stesso colore di quello in cima.",
    win: [
      "Ogni profumo nella sua boccetta!",
      "Ordine perfetto!",
      "Ogni provetta è perfetta!",
    ],
  },
};

const ko: WsStrings = {
  help: "병을 탭한 다음 다른 병을 탭하면 부을 수 있어요. 물은 같은 색 위나 빈 병에만 부을 수 있어요. 모든 병을 한 가지 색으로 채우면 이겨요.",
  undo: "되돌리기",
  undoLeft: "남은 되돌리기",
  extra: "+ 병",
  extraHint: "빈 병 추가 (레벨마다 한 번)",
  level: (n) => `레벨 ${n}`,
  moves: "이동",
  par: "기준",
  solved: "깬 레벨",
  best: "최고 기록",
  nextLevel: "다음 레벨",
  replay: "다시 하기",
  restart: "처음부터",
  winTitle: "정리 완료!",
  winDaily: "오늘의 퍼즐 완료!",
  winBody: (m, p) =>
    m <= p
      ? `${m}번 부어서 완료! 홉스의 최단 기록과 같아요!`
      : `${m}번 부어서 완료. 홉스의 최단 기록은 ${p}번이에요.`,
  stuckTitle: "부을 수 있는 곳이 없어요",
  stuckBody:
    "모든 병이 막혔어요. 한 번 되돌리거나, 병을 추가하거나, 레벨을 처음부터 다시 하세요.",
  board: "색깔 물이 든 병",
  jar: (n, c) => `${n}번 병: ${c}`,
  empty: "비어 있음",
  full: "가득 참",
  colours: [
    "빨강",
    "노랑",
    "파랑",
    "초록",
    "보라",
    "주황",
    "분홍",
    "청록",
    "연두",
    "갈색",
    "하늘색",
    "회색",
  ],
  teach: {
    finish: (c) =>
      `이 병부터 끝내. ${["빨강", "노랑", "파랑", "초록", "보라", "주황", "분홍", "청록", "연두", "갈색", "하늘색", "회색"][c]}을(를) 위에 부으면 가득 차서 걸리적거리지 않아.`,
    stack: (c) =>
      `${["빨강", "노랑", "파랑", "초록", "보라", "주황", "분홍", "청록", "연두", "갈색", "하늘색", "회색"][c]}을(를) 다른 같은 색 위에 부어. 같은 색은 쌓을 수 있어.`,
    reveal: (u) =>
      `그러면 밑에 있던 ${["빨강", "노랑", "파랑", "초록", "보라", "주황", "분홍", "청록", "연두", "갈색", "하늘색", "회색"][u]}이(가) 나와. 다음엔 그걸 같은 색 위에 부으면 돼.`,
    free: (c, u) =>
      `빈 병을 써서 밑에 있는 ${["빨강", "노랑", "파랑", "초록", "보라", "주황", "분홍", "청록", "연두", "갈색", "하늘색", "회색"][u]}을(를) 꺼내. ${["빨강", "노랑", "파랑", "초록", "보라", "주황", "분홍", "청록", "연두", "갈색", "하늘색", "회색"][c]}을(를) 거기에 부어.`,
    park: (c) =>
      `${["빨강", "노랑", "파랑", "초록", "보라", "주황", "분홍", "청록", "연두", "갈색", "하늘색", "회색"][c]}을(를) 빈 병으로 옮겨서 나머지를 정리할 공간을 만들어.`,
    stuck:
      "여기서는 이길 방법이 없어. 몇 번 되돌리거나 레벨을 처음부터 다시 해.",
  },
  race: {
    intro: "둘 다 같은 병으로 해요. 모든 색을 먼저 정리하는 사람이 이겨요!",
    help: "둘 다 같은 병을 받아요. 병을 탭한 다음 다른 병을 탭하면 부을 수 있어요. 되돌리기는 3번, 추가 병은 하나예요. 모든 병을 먼저 정리하는 사람이 이겨요.",
  },
  hop: {
    start: [
      "병을 골라서 부어 봐!",
      "향기를 정리해 보자!",
      "병 하나에 색 하나. 넌 할 수 있어!",
    ],
    daily: "오늘은 모두 같은 병이야. 기준보다 잘할 수 있을까?",
    pour: ["꼴깍꼴깍!", "찰랑!", "잘 부었어!", "좋아!"],
    done: ["병 완성!", "금빛 마개 쏙!", "한 병 정리 끝!"],
    almost: "이제 한 병만 남았어!",
    undo: "다시 따라 냈어. 다른 방법을 해 봐!",
    extra: "여기 추가 병이야!",
    stuck: "어라, 부을 수 있는 데가 없어. 되돌릴래, 병을 추가할래?",
    noPour: "거기엔 못 부어. 맨 위 색이랑 같아야 해.",
    win: [
      "향기가 전부 제 병에 들어갔어!",
      "정리 최고야!",
      "모든 병이 완벽해!",
    ],
  },
};

const ja: WsStrings = {
  help: "びんをタップして、別のびんをタップすると注げます。注げるのは同じ色の上か空のびんだけ。すべてのびんを1色にそろえたらクリアです。",
  undo: "元に戻す",
  undoLeft: "残り回数",
  extra: "+びん",
  extraHint: "空のびんを追加（1レベルに1回）",
  level: (n) => `レベル${n}`,
  moves: "手数",
  par: "目標",
  solved: "クリア数",
  best: "ベスト",
  nextLevel: "次のレベル",
  replay: "もう一度",
  restart: "やり直す",
  winTitle: "完成！",
  winDaily: "今日の分、完成！",
  winBody: (m, p) =>
    m <= p
      ? `${m}回で完成。Hopsの最短ルートと同じ手数です！`
      : `${m}回で完成。Hopsの最短ルートは${p}回です。`,
  stuckTitle: "注げません",
  stuckBody:
    "すべてのびんがふさがっています。1手戻すか、びんを追加するか、最初からやり直してください。",
  board: "色水のびん",
  jar: (n, c) => `${n}番のびん：${c}`,
  empty: "空",
  full: "満タン",
  colours: [
    "赤",
    "黄",
    "青",
    "緑",
    "紫",
    "オレンジ",
    "ピンク",
    "青緑",
    "黄緑",
    "茶",
    "水色",
    "グレー",
  ],
  teach: {
    finish: (c) =>
      `まずこのびんを仕上げましょう。${["赤", "黄", "青", "緑", "紫", "オレンジ", "ピンク", "青緑", "黄緑", "茶", "水色", "グレー"][c]}を上に注げば満タンになって、じゃまになりません。`,
    stack: (c) =>
      `${["赤", "黄", "青", "緑", "紫", "オレンジ", "ピンク", "青緑", "黄緑", "茶", "水色", "グレー"][c]}を、もう一方の同じ色の上に注ぎましょう。同じ色は重ねられます。`,
    reveal: (u) =>
      `これで下の${["赤", "黄", "青", "緑", "紫", "オレンジ", "ピンク", "青緑", "黄緑", "茶", "水色", "グレー"][u]}が出てきます。次は同じ色の上に注げます。`,
    free: (c, u) =>
      `空のびんを使って、下の${["赤", "黄", "青", "緑", "紫", "オレンジ", "ピンク", "青緑", "黄緑", "茶", "水色", "グレー"][u]}を出しましょう。${["赤", "黄", "青", "緑", "紫", "オレンジ", "ピンク", "青緑", "黄緑", "茶", "水色", "グレー"][c]}をそこに注ぎます。`,
    park: (c) =>
      `${["赤", "黄", "青", "緑", "紫", "オレンジ", "ピンク", "青緑", "黄緑", "茶", "水色", "グレー"][c]}を空のびんに移して、残りを整理するスペースを作りましょう。`,
    stuck:
      "ここから完成する手順はありません。何手か戻すか、レベルをやり直してください。",
  },
  race: {
    intro: "ふたりとも同じびん。先にすべての色をそろえた人の勝ち！",
    help: "ふたりに同じびんが出ます。びんをタップして、別のびんをタップすると注げます。元に戻すは3回、追加のびんは1つ。先にすべてのびんをそろえた人の勝ちです。",
  },
  hop: {
    start: [
      "びんを選んで注ごう！",
      "香りをきれいに分けよう！",
      "1つのびんに1色。きっとできるよ！",
    ],
    daily: "今日は全員が同じびんだよ。目標より少ない手数でいけるかな？",
    pour: ["とくとく！", "ぱしゃっ！", "ナイス！", "いいね！"],
    done: ["びん完成！", "金色のふた、ぴったり！", "1本そろったよ！"],
    almost: "あと1本だけ！",
    undo: "元に戻したよ。別のやり方を試そう！",
    extra: "おまけのびんだよ！",
    stuck: "あれれ、注げないよ。1手戻す？ それともびんを追加する？",
    noPour: "そこには注げないよ。いちばん上の色と同じじゃないとだめなんだ。",
    win: [
      "香りが全部そろったよ！",
      "すばらしい仕分け！",
      "どのびんも完璧！",
    ],
  },
};

const nl: WsStrings = {
  help: "Tik op een glas en tik daarna op een ander om te gieten. Water kan alleen op dezelfde kleur of in een leeg glas. Vul elk glas met één kleur om te winnen.",
  undo: "Ongedaan maken",
  undoLeft: "Undo's over",
  extra: "+ Glas",
  extraHint: "Voeg een leeg glas toe (één keer per level)",
  level: (n) => `Level ${n}`,
  moves: "Zetten",
  par: "Par",
  solved: "Levels voltooid",
  best: "Record",
  nextLevel: "Volgend level",
  replay: "Opnieuw spelen",
  restart: "Opnieuw beginnen",
  winTitle: "Gesorteerd!",
  winDaily: "Dagelijkse puzzel gesorteerd!",
  winBody: (m, p) =>
    m <= p
      ? `${m} keer gegoten, net zo weinig als Hops’ beste route!`
      : `${m} keer gegoten. Hops’ beste route kost er ${p}.`,
  stuckTitle: "Geen zetten meer",
  stuckBody:
    "Elk glas zit vast. Maak een zet ongedaan, voeg een glas toe of start het level opnieuw.",
  board: "Glazen met gekleurd water",
  jar: (n, c) => `Glas ${n}: ${c}`,
  empty: "leeg",
  full: "vol",
  colours: [
    "rood",
    "geel",
    "blauw",
    "groen",
    "paars",
    "oranje",
    "roze",
    "blauwgroen",
    "limoengroen",
    "bruin",
    "hemelsblauw",
    "grijs",
  ],
  teach: {
    finish: (c) =>
      `Maak dit glas eerst af: giet het ${nl.colours[c]} erbovenop, dan is het vol en heb je er geen last meer van.`,
    stack: (c) =>
      `Giet het ${nl.colours[c]} op het andere ${nl.colours[c]}: gelijke kleuren stapelen op elkaar.`,
    reveal: (u) =>
      `Zo komt het ${nl.colours[u]} vrij, dat daarna op het andere ${nl.colours[u]} kan.`,
    free: (c, u) =>
      `Gebruik het lege glas om het ${nl.colours[u]} eronder vrij te maken: giet het ${nl.colours[c]} daarheen.`,
    park: (c) =>
      `Zet het ${nl.colours[c]} in het lege glas, zo maak je ruimte om de rest te sorteren.`,
    stuck:
      "Vanaf hier is er geen winnende route meer. Maak een paar zetten ongedaan of start het level opnieuw.",
  },
  race: {
    intro: "Dezelfde glazen voor jullie allebei. Wie het eerst alle kleuren sorteert, wint!",
    help: "Jullie krijgen dezelfde glazen. Tik op een glas en daarna op een ander om te gieten; je hebt 3 keer ongedaan maken en één extra glas. Wie als eerste alle glazen sorteert, wint.",
  },
  hop: {
    start: [
      "Kies een glas en giet!",
      "Laten we de geuren sorteren!",
      "Eén kleur per glas. Dat lukt jou!",
    ],
    daily: "Vandaag krijgt iedereen dezelfde glazen. Kun jij par verslaan?",
    pour: ["Gloeg gloeg!", "Plons!", "Mooi gegoten!", "Mooi!"],
    done: ["Glas klaar!", "Het gouden dopje zit erop!", "Eén glas gesorteerd!"],
    almost: "Nog maar één glas te gaan!",
    undo: "Teruggegoten. Probeer het anders!",
    extra: "Hier is een extra glas!",
    stuck: "Oei, er kan niets meer gegoten worden. Ongedaan maken of een glas erbij?",
    noPour: "Dat past daar niet: de kleur bovenop moet gelijk zijn.",
    win: [
      "Elke geur in zijn eigen flesje!",
      "Fantastisch gesorteerd!",
      "Elk glas is perfect!",
    ],
  },
};

const sv: WsStrings = {
  help: "Tryck på en burk och sedan på en annan för att hälla. Vattnet kan bara hällas på samma färg eller i en tom burk. Fyll varje burk med en färg för att vinna.",
  undo: "Ångra",
  undoLeft: "Ångringar kvar",
  extra: "+ Burk",
  extraHint: "Lägg till en tom burk (en gång per nivå)",
  level: (n) => `Nivå ${n}`,
  moves: "Drag",
  par: "Par",
  solved: "Lösta nivåer",
  best: "Rekord",
  nextLevel: "Nästa nivå",
  replay: "Spela om",
  restart: "Börja om",
  winTitle: "Sorterat!",
  winDaily: "Dagens pussel klart!",
  winBody: (m, p) =>
    m <= p
      ? `${m} hällningar, lika få som i Hops bästa lösning!`
      : `${m} hällningar. Hops bästa lösning klarar det på ${p}.`,
  stuckTitle: "Inga hällningar kvar",
  stuckBody:
    "Alla burkar är blockerade. Ångra en hällning, lägg till en burk eller börja om nivån.",
  board: "Burkar med färgat vatten",
  jar: (n, c) => `Burk ${n}: ${c}`,
  empty: "tom",
  full: "full",
  colours: [
    "rött",
    "gult",
    "blått",
    "grönt",
    "lila",
    "orange",
    "rosa",
    "turkost",
    "limegrönt",
    "brunt",
    "himmelsblått",
    "grått",
  ],
  teach: {
    finish: (c) =>
      `Fyll den här burken först: häll ${en.colours[c]} överst så är den full och ur vägen.`,
    stack: (c) =>
      `Häll ${en.colours[c]} på ${en.colours[c]}: samma färger staplas.`,
    reveal: (u) =>
      `Då blir ${en.colours[u]} fritt och kan hällas på ${en.colours[u]} i nästa burk.`,
    free: (c, u) =>
      `Använd den tomma burken för att frilägga ${en.colours[u]} under: häll ${en.colours[c]} dit.`,
    park: (c) =>
      `Flytta ${en.colours[c]} till den tomma burken för att få plats att sortera resten.`,
    stuck:
      "Det finns ingen vinnande väg härifrån. Ångra några hällningar eller börja om nivån.",
  },
  race: {
    intro: "Samma burkar åt er båda. Först med att sortera alla färger vinner!",
    help: "Ni får samma burkar. Tryck på en burk och sedan på en annan för att hälla; du har 3 ångringar och en extra burk. Först med att sortera alla burkar vinner.",
  },
  hop: {
    start: [
      "Välj en burk och häll!",
      "Nu sorterar vi dofterna!",
      "En färg per burk. Du fixar det!",
    ],
    daily: "Alla får samma burkar i dag. Klarar du par?",
    pour: ["Glugg glugg!", "Plask!", "Fin hällning!", "Snyggt!"],
    done: ["Burken är klar!", "Näckroskorken är på!", "En burk sorterad!"],
    almost: "Bara en burk kvar!",
    undo: "Hällt tillbaka. Prova ett annat sätt!",
    extra: "Här är en extra burk!",
    stuck: "Oj, inget går att hälla. Ångra eller lägg till en burk?",
    noPour: "Det går inte att hälla dit: färgen måste matcha den överst.",
    win: [
      "Varje doft i sin egen flaska!",
      "Fantastisk sortering!",
      "Alla burkar är perfekta!",
    ],
  },
};

export const wsStrings: Record<Locale, WsStrings> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };
