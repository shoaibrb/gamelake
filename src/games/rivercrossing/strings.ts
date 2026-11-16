import type { Locale } from "@/lib/i18n";
import type { Kind } from "./engine";

/** Words of River Crossing, in the site's six languages. */
export type RcStrings = {
  /** Mode tab and the button that opens the level list. */
  levelsMode: string;
  levelsBtn: string;
  levelN: (n: number) => string;
  name: Record<string, string>;
  /** A short line under a level's name; levels without one show `sub(...)`. */
  note: Record<string, string>;
  sub: (chickens: number, foxes: number, cap: number) => string;
  moves: string;
  par: string;
  bestMoves: string;
  startBank: string;
  safeBank: string;
  boatHolds: (n: number) => string;
  cross: string;
  undo: string;
  restart: string;
  nextLevel: string;
  again: string;
  levelList: string;
  ruleFox: string;
  ruleCorn: string;
  /** Hops at the start of a level. */
  intro: string;
  boatFull: (n: number) => string;
  boatEmpty: string;
  otherBank: string;
  /** The foxes would eat the chickens on this bank (true = the safe bank). */
  eaten: (safe: boolean) => string;
  /** Fox and chicken or chicken and corn left alone together. */
  eatenCorn: (safe: boolean) => string;
  crossed: string[];
  nearly: string;
  stuck: string;
  undone: string;
  teachMove: (parts: { k: Kind; n: number }[], toSafe: boolean) => string;
  teachAlone: (toSafe: boolean) => string;
  teachStuck: string;
  wonPar: string;
  wonNear: string;
  wonOver: string;
  body: (steps: number, par: number) => string;
  unlocked: (n: number) => string;
  allDone: string;
  dailyDone: string;
  dailyIntro: (par: number) => string;
  animal: (k: Kind, where: string) => string;
  inBoat: string;
  scene: string;
  starsOf: (got: number, total: number) => string;
  locked: string;
  help: string;
};

const en: RcStrings = {
  levelsMode: "Levels",
  levelsBtn: "Levels",
  levelN: (n) => `Level ${n}`,
  name: { corn: "Fox, chicken and corn", two: "Two and two", three2: "Three chickens, two foxes", three: "Three and three", four: "Four and four", five: "Five and five", six: "Six and six" },
  note: { corn: "The farmer rows, one passenger at a time", three: "The classic puzzle" },
  sub: (c, f, cap) => `${c} chickens, ${f} foxes · boat holds ${cap}`,
  moves: "Crossings",
  par: "Par",
  bestMoves: "Your best",
  startBank: "Start bank",
  safeBank: "Safe bank",
  boatHolds: (n) => `Boat holds ${n}`,
  cross: "Cross the river",
  undo: "Undo",
  restart: "Restart",
  nextLevel: "Next level",
  again: "Try for 3 stars",
  levelList: "All levels",
  ruleFox: "Never leave a bank with more foxes than chickens, or the chickens are gone.",
  ruleCorn: "The farmer rows. Never leave the fox with the chicken, or the chicken with the corn.",
  intro: "Tap animals to load the boat, then cross the river.",
  boatFull: (n) => `The boat only holds ${n}.`,
  boatEmpty: "Someone has to row. Put an animal in the boat first.",
  otherBank: "The boat is on the other bank.",
  eaten: (s) => `The foxes would eat the chickens on the ${s ? "safe" : "start"} bank!`,
  eatenCorn: (s) => `Left alone on the ${s ? "safe" : "start"} bank, someone gets eaten!`,
  crossed: ["Across we go!", "Smooth sailing.", "Splash! Made it.", "Steady as she goes."],
  nearly: "Nearly everyone is across.",
  stuck: "This position can't be solved. Try Undo or Restart.",
  undone: "Undone. Try another way.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "the corn" : x.n === 1 ? `the ${x.k}` : `${x.n} ${x.k === "fox" ? "foxes" : "chickens"}`)).join(" and ");
    return toSafe ? `Row ${list} across to the safe bank.` : `Bring ${list} back to the start bank.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Row across alone and leave everyone where they are." : "Row back alone to the start bank."),
  teachStuck: "No way out from here. Undo a few crossings.",
  wonPar: "Perfect crossing!",
  wonNear: "Everyone made it across!",
  wonOver: "Across at last!",
  body: (s, p) => (s <= p ? `${s} crossings, the fewest possible.` : `${s} crossings. The best possible is ${p}.`),
  unlocked: (n) => `Level ${n} unlocked`,
  allDone: "You finished every level.",
  dailyDone: "Today's river is done. Come back tomorrow for a new one.",
  dailyIntro: (p) => `Today's river. Can you get par (${p})?`,
  animal: (k, w) => `${k === "fox" ? "Fox" : k === "chicken" ? "Chicken" : "Corn"}, ${w}`,
  inBoat: "in the boat",
  scene: "A river with a start bank on the left, a safe bank on the right and a small boat",
  starsOf: (g, t) => `${g} of ${t} stars`,
  locked: "Locked",
  help: "Everyone starts on the start bank. Tap an animal on the boat's bank to put it in the boat, then press Cross the river. If a bank ever has more foxes than chickens, the chickens are eaten. Get everyone to the safe bank in as few crossings as you can.",
};

const es: RcStrings = {
  levelsMode: "Niveles",
  levelsBtn: "Niveles",
  levelN: (n) => `Nivel ${n}`,
  name: { corn: "Zorro, gallina y maíz", two: "Dos y dos", three2: "Tres gallinas, dos zorros", three: "Tres y tres", four: "Cuatro y cuatro", five: "Cinco y cinco", six: "Seis y seis" },
  note: { corn: "El granjero rema, un pasajero cada vez", three: "El rompecabezas clásico" },
  sub: (c, f, cap) => `${c} gallinas, ${f} zorros · la barca lleva ${cap}`,
  moves: "Travesías",
  par: "Par",
  bestMoves: "Tu mejor marca",
  startBank: "Orilla de salida",
  safeBank: "Orilla segura",
  boatHolds: (n) => `La barca lleva ${n}`,
  cross: "Cruzar el río",
  undo: "Deshacer",
  restart: "Reiniciar",
  nextLevel: "Siguiente nivel",
  again: "Inténtalo por las 3 estrellas",
  levelList: "Todos los niveles",
  ruleFox: "Nunca dejes en una orilla más zorros que gallinas, o se comen a las gallinas.",
  ruleCorn: "El granjero rema. Nunca dejes al zorro con la gallina, ni a la gallina con el maíz.",
  intro: "Toca los animales para subirlos a la barca y cruza el río.",
  boatFull: (n) => `La barca solo lleva ${n}.`,
  boatEmpty: "Alguien tiene que remar. Sube primero un animal a la barca.",
  otherBank: "La barca está en la otra orilla.",
  eaten: (s) => `¡Los zorros se comerían a las gallinas en la orilla ${s ? "segura" : "de salida"}!`,
  eatenCorn: (s) => `¡Si los dejas solos en la orilla ${s ? "segura" : "de salida"}, alguien acaba comido!`,
  crossed: ["¡Allá vamos!", "Navegación tranquila.", "¡Chap! Lo logramos.", "Con calma, que llegamos."],
  nearly: "Casi todos han cruzado.",
  stuck: "Esta posición no tiene solución. Prueba Deshacer o Reiniciar.",
  undone: "Deshecho. Prueba de otra manera.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "el maíz" : x.n === 1 ? (x.k === "fox" ? "el zorro" : "la gallina") : `${x.n} ${x.k === "fox" ? "zorros" : "gallinas"}`)).join(" y ");
    return toSafe ? `Cruza con ${list} a la orilla segura.` : `Vuelve con ${list} a la orilla de salida.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Cruza solo y deja a todos donde están." : "Vuelve solo a la orilla de salida."),
  teachStuck: "Desde aquí no hay salida. Deshaz algunas travesías.",
  wonPar: "¡Travesía perfecta!",
  wonNear: "¡Todos han cruzado!",
  wonOver: "¡Por fin al otro lado!",
  body: (s, p) => (s <= p ? `${s} travesías, el mínimo posible.` : `${s} travesías. Lo mejor posible es ${p}.`),
  unlocked: (n) => `Nivel ${n} desbloqueado`,
  allDone: "Terminaste todos los niveles.",
  dailyDone: "Has completado el río de hoy. Vuelve mañana para uno nuevo.",
  dailyIntro: (p) => `El río de hoy. ¿Puedes conseguir el par (${p})?`,
  animal: (k, w) => `${k === "fox" ? "Zorro" : k === "chicken" ? "Gallina" : "Maíz"}, ${w}`,
  inBoat: "en la barca",
  scene: "Un río con la orilla de salida a la izquierda, la orilla segura a la derecha y una barca pequeña",
  starsOf: (g, t) => `${g} de ${t} estrellas`,
  locked: "Bloqueado",
  help: "Todos empiezan en la orilla de salida. Toca un animal de la orilla donde está la barca para subirlo y pulsa Cruzar el río. Si en una orilla hay más zorros que gallinas, los zorros se comen a las gallinas. Lleva a todos a la orilla segura con el menor número de travesías posible.",
};

const pt: RcStrings = {
  levelsMode: "Fases",
  levelsBtn: "Fases",
  levelN: (n) => `Fase ${n}`,
  name: { corn: "Raposa, galinha e milho", two: "Dois e dois", three2: "Três galinhas, duas raposas", three: "Três e três", four: "Quatro e quatro", five: "Cinco e cinco", six: "Seis e seis" },
  note: { corn: "O fazendeiro rema, um passageiro por vez", three: "O quebra-cabeça clássico" },
  sub: (c, f, cap) => `${c} galinhas, ${f} raposas · o barco leva ${cap}`,
  moves: "Travessias",
  par: "Par",
  bestMoves: "Seu melhor",
  startBank: "Margem de partida",
  safeBank: "Margem segura",
  boatHolds: (n) => `O barco leva ${n}`,
  cross: "Atravessar o rio",
  undo: "Desfazer",
  restart: "Recomeçar",
  nextLevel: "Próxima fase",
  again: "Tente de novo para 3 estrelas",
  levelList: "Todas as fases",
  ruleFox: "Nunca deixe numa margem mais raposas que galinhas, ou as galinhas são comidas.",
  ruleCorn: "O fazendeiro rema. Nunca deixe a raposa com a galinha, nem a galinha com o milho.",
  intro: "Toque nos animais para pô-los no barco e atravesse o rio.",
  boatFull: (n) => `O barco só leva ${n}.`,
  boatEmpty: "Alguém precisa remar. Ponha um animal no barco primeiro.",
  otherBank: "O barco está na outra margem.",
  eaten: (s) => `As raposas comeriam as galinhas na margem ${s ? "segura" : "de partida"}!`,
  eatenCorn: (s) => `Se ficarem sozinhos na margem ${s ? "segura" : "de partida"}, alguém é comido!`,
  crossed: ["Lá vamos nós!", "Navegação tranquila.", "Splash! Conseguimos.", "Devagar e sempre."],
  nearly: "Quase todos já atravessaram.",
  stuck: "Esta posição não tem solução. Tente Desfazer ou Recomeçar.",
  undone: "Desfeito. Tente de outro jeito.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "o milho" : x.n === 1 ? (x.k === "fox" ? "a raposa" : "a galinha") : `${x.n} ${x.k === "fox" ? "raposas" : "galinhas"}`)).join(" e ");
    return toSafe ? `Atravesse com ${list} para a margem segura.` : `Volte com ${list} para a margem de partida.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Atravesse sozinho e deixe todos onde estão." : "Volte sozinho para a margem de partida."),
  teachStuck: "Daqui não há saída. Desfaça algumas travessias.",
  wonPar: "Travessia perfeita!",
  wonNear: "Todos atravessaram!",
  wonOver: "Do outro lado, enfim!",
  body: (s, p) => (s <= p ? `${s} travessias, o mínimo possível.` : `${s} travessias. O melhor possível é ${p}.`),
  unlocked: (n) => `Fase ${n} desbloqueada`,
  allDone: "Você terminou todas as fases.",
  dailyDone: "O rio de hoje está feito. Volte amanhã para um novo.",
  dailyIntro: (p) => `O rio de hoje. Consegue fazer o par (${p})?`,
  animal: (k, w) => `${k === "fox" ? "Raposa" : k === "chicken" ? "Galinha" : "Milho"}, ${w}`,
  inBoat: "no barco",
  scene: "Um rio com a margem de partida à esquerda, a margem segura à direita e um barco pequeno",
  starsOf: (g, t) => `${g} de ${t} estrelas`,
  locked: "Bloqueada",
  help: "Todos começam na margem de partida. Toque num animal da margem onde está o barco para embarcá-lo e aperte Atravessar o rio. Se numa margem houver mais raposas que galinhas, as galinhas são comidas. Leve todos à margem segura com o menor número de travessias possível.",
};

const tr: RcStrings = {
  levelsMode: "Seviyeler",
  levelsBtn: "Seviyeler",
  levelN: (n) => `Seviye ${n}`,
  name: { corn: "Tilki, tavuk ve mısır", two: "İki ve iki", three2: "Üç tavuk, iki tilki", three: "Üç ve üç", four: "Dört ve dört", five: "Beş ve beş", six: "Altı ve altı" },
  note: { corn: "Çiftçi kürek çeker, her seferinde bir yolcu", three: "Klasik bulmaca" },
  sub: (c, f, cap) => `${c} tavuk, ${f} tilki · tekne ${cap} hayvanlık`,
  moves: "Geçiş",
  par: "Hedef",
  bestMoves: "En iyin",
  startBank: "Başlangıç kıyısı",
  safeBank: "Güvenli kıyı",
  boatHolds: (n) => `Tekne ${n} hayvan alır`,
  cross: "Nehri geç",
  undo: "Geri al",
  restart: "Yeniden başla",
  nextLevel: "Sonraki seviye",
  again: "3 yıldız için tekrar dene",
  levelList: "Tüm seviyeler",
  ruleFox: "Tavukların olduğu bir kıyıda tilkiler tavuklardan fazla olmasın, yoksa tavuklar yenir.",
  ruleCorn: "Çiftçi kürek çeker. Tilkiyi tavukla, tavuğu da mısırla yalnız bırakma.",
  intro: "Hayvanlara dokunup tekneye bindir, sonra nehri geç.",
  boatFull: (n) => `Tekneye en fazla ${n} hayvan binebilir.`,
  boatEmpty: "Birinin kürek çekmesi lazım. Önce tekneye bir hayvan bindir.",
  otherBank: "Tekne karşı kıyıda.",
  eaten: (s) => `Tilkiler ${s ? "güvenli kıyıdaki" : "başlangıç kıyısındaki"} tavukları yerdi!`,
  eatenCorn: (s) => `${s ? "Güvenli kıyıda" : "Başlangıç kıyısında"} yalnız kalırlarsa biri yenir!`,
  crossed: ["Karşıya geçiyoruz!", "Sakin bir yolculuk.", "Şapır! Başardık.", "Yavaş ama emin."],
  nearly: "Neredeyse herkes karşıda.",
  stuck: "Bu durumdan çıkış yok. Geri al ya da yeniden başla.",
  undone: "Geri alındı. Başka bir yol dene.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "mısırla" : x.n === 1 ? (x.k === "fox" ? "tilkiyle" : "tavukla") : `${x.n} ${x.k === "fox" ? "tilkiyle" : "tavukla"}`)).join(" ve ");
    return toSafe ? `${list} güvenli kıyıya geç.` : `${list} başlangıç kıyısına geri dön.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Tek başına karşıya geç, herkesi olduğu yerde bırak." : "Tek başına başlangıç kıyısına dön."),
  teachStuck: "Buradan çıkış yok. Birkaç geçişi geri al.",
  wonPar: "Kusursuz geçiş!",
  wonNear: "Herkes karşıya geçti!",
  wonOver: "Sonunda karşıdayız!",
  body: (s, p) => (s <= p ? `${s} geçiş, mümkün olan en az.` : `${s} geçiş. En iyisi ${p}.`),
  unlocked: (n) => `Seviye ${n} açıldı`,
  allDone: "Tüm seviyeleri bitirdin.",
  dailyDone: "Bugünün nehri tamam. Yenisi için yarın gel.",
  dailyIntro: (p) => `Bugünün nehri. Hedefe (${p}) ulaşabilir misin?`,
  animal: (k, w) => `${k === "fox" ? "Tilki" : k === "chicken" ? "Tavuk" : "Mısır"}, ${w}`,
  inBoat: "teknede",
  scene: "Solda başlangıç kıyısı, sağda güvenli kıyı ve küçük bir tekne olan bir nehir",
  starsOf: (g, t) => `${g}/${t} yıldız`,
  locked: "Kilitli",
  help: "Herkes başlangıç kıyısında başlar. Teknenin bulunduğu kıyıdaki bir hayvana dokunup tekneye bindir, sonra Nehri geç'e bas. Bir kıyıda tilki sayısı tavuktan fazlaysa tavuklar yenir. Herkesi en az geçişle güvenli kıyıya ulaştır.",
};

const fr: RcStrings = {
  levelsMode: "Niveaux",
  levelsBtn: "Niveaux",
  levelN: (n) => `Niveau ${n}`,
  name: { corn: "Renard, poule et maïs", two: "Deux et deux", three2: "Trois poules, deux renards", three: "Trois et trois", four: "Quatre et quatre", five: "Cinq et cinq", six: "Six et six" },
  note: { corn: "Le fermier rame, un passager à la fois", three: "Le casse-tête classique" },
  sub: (c, f, cap) => `${c} poules, ${f} renards · la barque porte ${cap}`,
  moves: "Traversées",
  par: "Par",
  bestMoves: "Votre record",
  startBank: "Rive de départ",
  safeBank: "Rive sûre",
  boatHolds: (n) => `La barque porte ${n}`,
  cross: "Traverser le fleuve",
  undo: "Annuler",
  restart: "Recommencer",
  nextLevel: "Niveau suivant",
  again: "Visez les 3 étoiles",
  levelList: "Tous les niveaux",
  ruleFox: "Ne laissez jamais sur une rive plus de renards que de poules, sinon les poules sont mangées.",
  ruleCorn: "Le fermier rame. Ne laissez jamais le renard avec la poule, ni la poule avec le maïs.",
  intro: "Touchez les animaux pour les mettre dans la barque, puis traversez le fleuve.",
  boatFull: (n) => `La barque ne porte que ${n}.`,
  boatEmpty: "Il faut quelqu'un pour ramer. Mettez d'abord un animal dans la barque.",
  otherBank: "La barque est sur l'autre rive.",
  eaten: (s) => `Les renards mangeraient les poules sur la rive ${s ? "sûre" : "de départ"} !`,
  eatenCorn: (s) => `Seuls sur la rive ${s ? "sûre" : "de départ"}, l'un mangerait l'autre !`,
  crossed: ["En route !", "Belle traversée.", "Plouf ! Réussi.", "Doucement mais sûrement."],
  nearly: "Presque tout le monde est de l'autre côté.",
  stuck: "Cette position est sans issue. Essayez Annuler ou Recommencer.",
  undone: "Annulé. Essayez autrement.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "le maïs" : x.n === 1 ? (x.k === "fox" ? "le renard" : "la poule") : `${x.n} ${x.k === "fox" ? "renards" : "poules"}`)).join(" et ");
    return toSafe ? `Traversez avec ${list} vers la rive sûre.` : `Revenez avec ${list} vers la rive de départ.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Traversez seul et laissez chacun où il est." : "Revenez seul vers la rive de départ."),
  teachStuck: "Pas d'issue d'ici. Annulez quelques traversées.",
  wonPar: "Traversée parfaite !",
  wonNear: "Tout le monde est passé !",
  wonOver: "Enfin de l'autre côté !",
  body: (s, p) => (s <= p ? `${s} traversées, le minimum possible.` : `${s} traversées. Le mieux possible est ${p}.`),
  unlocked: (n) => `Niveau ${n} débloqué`,
  allDone: "Vous avez terminé tous les niveaux.",
  dailyDone: "Le fleuve du jour est terminé. Revenez demain pour un nouveau.",
  dailyIntro: (p) => `Le fleuve du jour. Saurez-vous égaler le par (${p}) ?`,
  animal: (k, w) => `${k === "fox" ? "Renard" : k === "chicken" ? "Poule" : "Maïs"}, ${w}`,
  inBoat: "dans la barque",
  scene: "Un fleuve avec la rive de départ à gauche, la rive sûre à droite et une petite barque",
  starsOf: (g, t) => `${g} ${g > 1 ? "étoiles" : "étoile"} sur ${t}`,
  locked: "Verrouillé",
  help: "Tout le monde commence sur la rive de départ. Touchez un animal de la rive où se trouve la barque pour l'embarquer, puis appuyez sur Traverser le fleuve. S'il y a plus de renards que de poules sur une rive, les poules sont mangées. Amenez tout le monde sur la rive sûre en un minimum de traversées.",
};

const de: RcStrings = {
  levelsMode: "Level",
  levelsBtn: "Level",
  levelN: (n) => `Level ${n}`,
  name: { corn: "Fuchs, Huhn und Mais", two: "Zwei und zwei", three2: "Drei Hühner, zwei Füchse", three: "Drei und drei", four: "Vier und vier", five: "Fünf und fünf", six: "Sechs und sechs" },
  note: { corn: "Der Bauer rudert, ein Fahrgast pro Fahrt", three: "Das klassische Rätsel" },
  sub: (c, f, cap) => `${c} Hühner, ${f} Füchse · Boot fasst ${cap}`,
  moves: "Überfahrten",
  par: "Par",
  bestMoves: "Dein Bestes",
  startBank: "Startufer",
  safeBank: "Sicheres Ufer",
  boatHolds: (n) => `Boot fasst ${n}`,
  cross: "Fluss überqueren",
  undo: "Zurück",
  restart: "Neustart",
  nextLevel: "Nächstes Level",
  again: "Nochmal für 3 Sterne",
  levelList: "Alle Level",
  ruleFox: "Lass an keinem Ufer mehr Füchse als Hühner zurück, sonst werden die Hühner gefressen.",
  ruleCorn: "Der Bauer rudert. Lass nie den Fuchs mit dem Huhn allein, und nie das Huhn mit dem Mais.",
  intro: "Tippe Tiere an, um sie ins Boot zu setzen, und überquere dann den Fluss.",
  boatFull: (n) => `Das Boot fasst nur ${n}.`,
  boatEmpty: "Jemand muss rudern. Setz zuerst ein Tier ins Boot.",
  otherBank: "Das Boot ist am anderen Ufer.",
  eaten: (s) => `Die Füchse würden am ${s ? "sicheren Ufer" : "Startufer"} die Hühner fressen!`,
  eatenCorn: (s) => `Allein am ${s ? "sicheren Ufer" : "Startufer"} würde jemand gefressen!`,
  crossed: ["Los geht's!", "Ruhige Fahrt.", "Platsch! Geschafft.", "Immer mit der Ruhe."],
  nearly: "Fast alle sind drüben.",
  stuck: "Von hier aus geht es nicht weiter. Probier Zurück oder Neustart.",
  undone: "Zurückgenommen. Versuch es anders.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "den Mais" : x.n === 1 ? (x.k === "fox" ? "den Fuchs" : "das Huhn") : `${x.n} ${x.k === "fox" ? "Füchse" : "Hühner"}`)).join(" und ");
    return toSafe ? `Bring ${list} ans sichere Ufer.` : `Bring ${list} zurück ans Startufer.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Rudere allein hinüber und lass alle, wo sie sind." : "Rudere allein zurück zum Startufer."),
  teachStuck: "Von hier gibt es keinen Ausweg. Nimm ein paar Überfahrten zurück.",
  wonPar: "Perfekte Überfahrt!",
  wonNear: "Alle sind drüben!",
  wonOver: "Endlich am anderen Ufer!",
  body: (s, p) => (s <= p ? `${s === 1 ? "1 Überfahrt" : `${s} Überfahrten`}, so wenige wie möglich.` : `${s} Überfahrten. Das Beste wären ${p}.`),
  unlocked: (n) => `Level ${n} freigeschaltet`,
  allDone: "Du hast alle Level geschafft.",
  dailyDone: "Der heutige Fluss ist geschafft. Morgen gibt es einen neuen.",
  dailyIntro: (p) => `Der Fluss von heute. Schaffst du das Par (${p})?`,
  animal: (k, w) => `${k === "fox" ? "Fuchs" : k === "chicken" ? "Huhn" : "Mais"}, ${w}`,
  inBoat: "im Boot",
  scene: "Ein Fluss mit dem Startufer links, dem sicheren Ufer rechts und einem kleinen Boot",
  starsOf: (g, t) => `${g} von ${t} Sternen`,
  locked: "Gesperrt",
  help: "Alle starten am Startufer. Tippe ein Tier an, das am selben Ufer wie das Boot steht, um es einzuladen, und drücke Fluss überqueren. Sind an einem Ufer mehr Füchse als Hühner, werden die Hühner gefressen. Bring alle mit möglichst wenigen Überfahrten ans sichere Ufer.",
};

const pl: RcStrings = {
  levelsMode: "Poziomy",
  levelsBtn: "Poziomy",
  levelN: (n) => `Poziom ${n}`,
  name: { corn: "Lis, kura i kukurydza", two: "Dwa i dwa", three2: "Trzy kury, dwa lisy", three: "Trzy i trzy", four: "Cztery i cztery", five: "Pięć i pięć", six: "Sześć i sześć" },
  note: { corn: "Rolnik wiosłuje, jeden pasażer naraz", three: "Klasyczna łamigłówka" },
  sub: (c, f, cap) => `Kury: ${c}, lisy: ${f} · limit łodzi: ${cap}`,
  moves: "Przeprawy",
  par: "Optimum",
  bestMoves: "Twój rekord",
  startBank: "Brzeg startowy",
  safeBank: "Bezpieczny brzeg",
  boatHolds: (n) => `Limit łodzi: ${n}`,
  cross: "Przepłyń rzekę",
  undo: "Cofnij",
  restart: "Od nowa",
  nextLevel: "Następny poziom",
  again: "Zdobądź 3 gwiazdki",
  levelList: "Wszystkie poziomy",
  ruleFox: "Nigdy nie zostawiaj na brzegu więcej lisów niż kur, bo kury znikną.",
  ruleCorn: "Wiosłuje rolnik. Nie zostawiaj lisa z kurą ani kury z kukurydzą.",
  intro: "Stuknij zwierzęta, żeby załadować łódź, i przepłyń rzekę.",
  boatFull: (n) => `Limit łodzi: ${n}.`,
  boatEmpty: "Ktoś musi wiosłować. Najpierw wsadź zwierzę do łodzi.",
  otherBank: "Łódź jest na drugim brzegu.",
  eaten: (s) => `Lisy zjadłyby kury na ${s ? "bezpiecznym" : "startowym"} brzegu!`,
  eatenCorn: (s) => `Ktoś zostanie zjedzony na ${s ? "bezpiecznym" : "startowym"} brzegu!`,
  crossed: ["Płyniemy!", "Gładka przeprawa.", "Plusk! Udało się.", "Tak trzymać."],
  nearly: "Prawie wszyscy są już po drugiej stronie.",
  stuck: "Tego układu nie da się rozwiązać. Cofnij ruch albo zacznij od nowa.",
  undone: "Cofnięto. Spróbuj inaczej.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "kukurydzę" : x.n === 1 ? (x.k === "fox" ? "lisa" : "kurę") : `${x.n} ${x.k === "fox" ? (x.n < 5 ? "lisy" : "lisów") : (x.n < 5 ? "kury" : "kur")}`)).join(" i ");
    return toSafe ? `Przewieź ${list} na bezpieczny brzeg.` : `Zabierz ${list} z powrotem na brzeg startowy.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Przepłyń sam i zostaw wszystkich tam, gdzie są." : "Wróć sam na brzeg startowy."),
  teachStuck: "Stąd nie ma wyjścia. Cofnij kilka przepraw.",
  wonPar: "Idealna przeprawa!",
  wonNear: "Wszyscy są po drugiej stronie!",
  wonOver: "Nareszcie po drugiej stronie!",
  body: (s, p) => (s <= p ? `Przepraw: ${s}. Mniej się nie da.` : `Przepraw: ${s}. Najlepszy możliwy wynik to ${p}.`),
  unlocked: (n) => `Odblokowano poziom ${n}`,
  allDone: "Wszystkie poziomy za tobą.",
  dailyDone: "Dzisiejsza rzeka przepłynięta. Jutro wróć po nową.",
  dailyIntro: (p) => `Dzisiejsza rzeka. Uda ci się osiągnąć optimum (${p})?`,
  animal: (k, w) => `${k === "fox" ? "Lis" : k === "chicken" ? "Kura" : "Kukurydza"}, ${w}`,
  inBoat: "w łodzi",
  scene: "Rzeka z brzegiem startowym po lewej, bezpiecznym brzegiem po prawej i małą łodzią",
  starsOf: (g, t) => `Gwiazdki: ${g} z ${t}`,
  locked: "Zablokowany",
  help: "Wszyscy zaczynają na brzegu startowym. Stuknij zwierzę na brzegu, przy którym stoi łódź, żeby je wsadzić, a potem wybierz „Przepłyń rzekę”. Jeśli na którymś brzegu jest więcej lisów niż kur, kury zostaną zjedzone. Przewieź wszystkich na bezpieczny brzeg w jak najmniejszej liczbie przepraw.",
};

const it: RcStrings = {
  levelsMode: "Livelli",
  levelsBtn: "Livelli",
  levelN: (n) => `Livello ${n}`,
  name: { corn: "Volpe, gallina e granoturco", two: "Due e due", three2: "Tre galline, due volpi", three: "Tre e tre", four: "Quattro e quattro", five: "Cinque e cinque", six: "Sei e sei" },
  note: { corn: "Il contadino rema, un passeggero alla volta", three: "Il classico rompicapo" },
  sub: (c, f, cap) => `${c} galline, ${f} volpi · la barca porta ${cap}`,
  moves: "Traversate",
  par: "Par",
  bestMoves: "Il tuo record",
  startBank: "Riva di partenza",
  safeBank: "Riva sicura",
  boatHolds: (n) => `La barca porta ${n}`,
  cross: "Attraversa il fiume",
  undo: "Annulla",
  restart: "Ricomincia",
  nextLevel: "Livello successivo",
  again: "Punta alle 3 stelle",
  levelList: "Tutti i livelli",
  ruleFox: "Non lasciare mai su una riva più volpi che galline, o le galline sono perse.",
  ruleCorn: "Il contadino rema. Non lasciare mai la volpe con la gallina, né la gallina con il granoturco.",
  intro: "Tocca gli animali per caricarli sulla barca, poi attraversa il fiume.",
  boatFull: (n) => `La barca ne porta solo ${n}.`,
  boatEmpty: "Qualcuno deve remare. Metti prima un animale sulla barca.",
  otherBank: "La barca è sull’altra riva.",
  eaten: (s) => `Le volpi mangerebbero le galline sulla riva ${s ? "sicura" : "di partenza"}!`,
  eatenCorn: (s) => `Lasciati soli sulla riva ${s ? "sicura" : "di partenza"}, qualcuno verrebbe mangiato!`,
  crossed: ["Si attraversa!", "Navigazione tranquilla.", "Splash! Ce l’abbiamo fatta.", "Si va avanti così."],
  nearly: "Quasi tutti sono dall’altra parte.",
  stuck: "Questa posizione non si può risolvere. Prova con Annulla o Ricomincia.",
  undone: "Annullato. Prova un altro modo.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "il granoturco" : x.n === 1 ? (x.k === "fox" ? "la volpe" : "la gallina") : `${x.n} ${x.k === "fox" ? "volpi" : "galline"}`)).join(" e ");
    return toSafe ? `Porta ${list} sulla riva sicura.` : `Riporta ${list} sulla riva di partenza.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Attraversa da solo e lascia tutti dove sono." : "Torna indietro da solo alla riva di partenza."),
  teachStuck: "Da qui non si esce. Annulla qualche traversata.",
  wonPar: "Traversata perfetta!",
  wonNear: "Sono passati tutti!",
  wonOver: "Finalmente dall’altra parte!",
  body: (s, p) => (s <= p ? `${s} traversate, il minimo possibile.` : `${s} traversate. Il minimo possibile è ${p}.`),
  unlocked: (n) => `Livello ${n} sbloccato`,
  allDone: "Hai completato tutti i livelli.",
  dailyDone: "Il fiume di oggi è fatto. Torna domani per uno nuovo.",
  dailyIntro: (p) => `Il fiume di oggi. Riesci a fare il par (${p})?`,
  animal: (k, w) => `${k === "fox" ? "Volpe" : k === "chicken" ? "Gallina" : "Granoturco"}, ${w}`,
  inBoat: "sulla barca",
  scene: "Un fiume con la riva di partenza a sinistra, la riva sicura a destra e una piccola barca",
  starsOf: (g, t) => `${g} stelle su ${t}`,
  locked: "Bloccato",
  help: "Tutti partono dalla riva di partenza. Tocca un animale sulla riva della barca per metterlo a bordo, poi premi Attraversa il fiume. Se su una riva ci sono più volpi che galline, le galline vengono mangiate. Porta tutti sulla riva sicura con meno traversate che puoi.",
};

const nl: RcStrings = {
  levelsMode: "Levels",
  levelsBtn: "Levels",
  levelN: (n) => `Level ${n}`,
  name: { corn: "Vos, kip en graan", two: "Twee en twee", three2: "Drie kippen, twee vossen", three: "Drie en drie", four: "Vier en vier", five: "Vijf en vijf", six: "Zes en zes" },
  note: { corn: "De boer roeit, steeds met één passagier", three: "De klassieke puzzel" },
  sub: (c, f, cap) => `${c} ${c === 1 ? "kip" : "kippen"}, ${f} ${f === 1 ? "vos" : "vossen"} · boot voor ${cap}`,
  moves: "Overtochten",
  par: "Par",
  bestMoves: "Record",
  startBank: "Startoever",
  safeBank: "Veilige oever",
  boatHolds: (n) => `Boot voor ${n}`,
  cross: "Steek over",
  undo: "Ongedaan maken",
  restart: "Opnieuw",
  nextLevel: "Volgend level",
  again: "Ga voor 3 sterren",
  levelList: "Alle levels",
  ruleFox: "Laat nooit een oever achter met meer vossen dan kippen, anders zijn de kippen weg.",
  ruleCorn: "De boer roeit. Laat de vos nooit alleen met de kip, en de kip nooit alleen met het graan.",
  intro: "Tik op dieren om ze in de boot te zetten en steek dan de rivier over.",
  boatFull: (n) => `In de boot is maar plaats voor ${n}.`,
  boatEmpty: "Iemand moet roeien. Zet eerst een dier in de boot.",
  otherBank: "De boot ligt aan de andere oever.",
  eaten: (s) => `De vossen zouden de kippen opeten op de ${s ? "veilige oever" : "startoever"}!`,
  eatenCorn: (s) => `Als je ze alleen laat op de ${s ? "veilige oever" : "startoever"}, wordt er iemand opgegeten!`,
  crossed: ["Daar gaan we!", "Lekker gevaren.", "Plons! Gelukt.", "Rustig en stabiel."],
  nearly: "Bijna iedereen is overgestoken.",
  stuck: "Deze stand is niet op te lossen. Probeer Ongedaan maken of Opnieuw.",
  undone: "Ongedaan gemaakt. Probeer het anders.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "het graan" : x.n === 1 ? `de ${x.k === "fox" ? "vos" : "kip"}` : `${x.n} ${x.k === "fox" ? "vossen" : "kippen"}`)).join(" en ");
    return toSafe ? `Roei ${list} over naar de veilige oever.` : `Breng ${list} terug naar de startoever.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Roei alleen over en laat iedereen staan waar hij staat." : "Roei alleen terug naar de startoever."),
  teachStuck: "Vanaf hier kom je er niet uit. Maak een paar overtochten ongedaan.",
  wonPar: "Perfecte overtocht!",
  wonNear: "Iedereen is overgestoken!",
  wonOver: "Eindelijk aan de overkant!",
  body: (s, p) => (s <= p ? `${s} overtochten, het minste dat kan.` : `${s} overtochten. Het minimum is ${p}.`),
  unlocked: (n) => `Level ${n} ontgrendeld`,
  allDone: "Je hebt alle levels gehaald.",
  dailyDone: "De rivier van vandaag is klaar. Kom morgen terug voor een nieuwe.",
  dailyIntro: (p) => `De rivier van vandaag. Haal je par (${p})?`,
  animal: (k, w) => `${k === "fox" ? "Vos" : k === "chicken" ? "Kip" : "Graan"}, ${w}`,
  inBoat: "in de boot",
  scene: "Een rivier met links een startoever, rechts een veilige oever en een klein bootje",
  starsOf: (g, t) => `${g} van ${t} sterren`,
  locked: "Vergrendeld",
  help: "Iedereen begint op de startoever. Tik op een dier aan de oever van de boot om het in de boot te zetten en druk dan op Steek over. Als er op een oever ooit meer vossen zijn dan kippen, worden de kippen opgegeten. Breng iedereen naar de veilige oever in zo min mogelijk overtochten.",
};

const sv: RcStrings = {
  levelsMode: "Nivåer",
  levelsBtn: "Nivåer",
  levelN: (n) => `Nivå ${n}`,
  name: { corn: "Räv, höna och majs", two: "Två och två", three2: "Tre hönor, två rävar", three: "Tre och tre", four: "Fyra och fyra", five: "Fem och fem", six: "Sex och sex" },
  note: { corn: "Bonden ror, en passagerare i taget", three: "Det klassiska pusslet" },
  sub: (c, f, cap) => `Hönor: ${c}, rävar: ${f} · båten rymmer ${cap}`,
  moves: "Överfarter",
  par: "Par",
  bestMoves: "Ditt bästa",
  startBank: "Startstrand",
  safeBank: "Säker strand",
  boatHolds: (n) => `Båten rymmer ${n}`,
  cross: "Ro över floden",
  undo: "Ångra",
  restart: "Börja om",
  nextLevel: "Nästa nivå",
  again: "Sikta på 3 stjärnor",
  levelList: "Alla nivåer",
  ruleFox: "Lämna aldrig en strand med fler rävar än hönor, annars är hönorna borta.",
  ruleCorn: "Bonden ror. Lämna aldrig räven med hönan, eller hönan med majsen.",
  intro: "Tryck på djuren för att lasta båten och ro sedan över floden.",
  boatFull: (n) => `Båten rymmer bara ${n}.`,
  boatEmpty: "Någon måste ro. Lägg först ett djur i båten.",
  otherBank: "Båten ligger på andra stranden.",
  eaten: (s) => `Rävarna skulle äta upp hönorna på ${s ? "den säkra stranden" : "startstranden"}!`,
  eatenCorn: (s) => `Om du lämnar dem ensamma på ${s ? "den säkra stranden" : "startstranden"} blir någon uppäten!`,
  crossed: ["Över går vi!", "Lugnt över vattnet.", "Plask! Vi klarade det.", "Stadigt framåt."],
  nearly: "Nästan alla är över.",
  stuck: "Den här ställningen går inte att lösa. Prova Ångra eller Börja om.",
  undone: "Ångrat. Prova ett annat sätt.",
  teachMove: (p, toSafe) => {
    const list = p.map((x) => (x.k === "corn" ? "majsen" : x.n === 1 ? (x.k === "fox" ? "räven" : "hönan") : `${x.n} ${x.k === "fox" ? "rävar" : "hönor"}`)).join(" och ");
    return toSafe ? `Ro över ${list} till den säkra stranden.` : `Ta tillbaka ${list} till startstranden.`;
  },
  teachAlone: (toSafe) => (toSafe ? "Ro över ensam och låt alla stå kvar där de är." : "Ro tillbaka ensam till startstranden."),
  teachStuck: "Ingen väg ut härifrån. Ångra några överfarter.",
  wonPar: "Perfekt överfart!",
  wonNear: "Alla kom över!",
  wonOver: "Äntligen över!",
  body: (s, p) => (s <= p ? `Överfarter: ${s}, så få det går.` : `Överfarter: ${s}. Bäst möjliga är ${p}.`),
  unlocked: (n) => `Nivå ${n} upplåst`,
  allDone: "Du klarade alla nivåer.",
  dailyDone: "Dagens flod är klar. Kom tillbaka i morgon för en ny.",
  dailyIntro: (p) => `Dagens flod. Klarar du par (${p})?`,
  animal: (k, w) => `${k === "fox" ? "Räv" : k === "chicken" ? "Höna" : "Majs"}, ${w}`,
  inBoat: "i båten",
  scene: "En flod med en startstrand till vänster, en säker strand till höger och en liten båt",
  starsOf: (g, t) => `${g} av ${t} stjärnor`,
  locked: "Låst",
  help: "Alla börjar på startstranden. Tryck på ett djur på båtens strand för att lägga det i båten och tryck sedan på Ro över floden. Om en strand någon gång har fler rävar än hönor blir hönorna uppätna. Få över alla till den säkra stranden med så få överfarter som möjligt.",
};

export const rcStrings: Record<Locale, RcStrings> = { en, es, pt, tr, fr, de, pl, it, nl, sv };
