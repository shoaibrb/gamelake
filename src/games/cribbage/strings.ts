import type { Locale } from "@/lib/i18n";
import type { CribNote, ItemKind, PegKind, PegWhy } from "./engine";

export type CribbageStrings = {
  help: string;
  you: string;
  /** "Your crib" / "Hops' crib" (the crib belongs to the dealer). */
  cribOf: (name: string, you: boolean) => string;
  crib: string;
  count: string;
  starter: string;
  pickTwo: (crib: string) => string;
  toCrib: string;
  waitThrow: (name: string) => string;
  cutCard: (card: string) => string;
  heels: (name: string, you: boolean) => string;
  yourTurn: (count: number) => string;
  thinking: (name: string) => string;
  tooHigh: (count: number) => string;
  notYet: string;
  saysGo: (name: string, you: boolean) => string;
  /** Short call-outs over the pile. */
  call: (k: PegKind, n: number, pts: number) => string;
  go: string;
  goPoint: string;
  lastPoint: string;
  heelsCall: string;
  /** The show: whose count it is. */
  showOf: (name: string, you: boolean, crib: boolean) => string;
  /** One line of the count, with the running total ("Fifteen 2", "a pair is 4"…). */
  line: (k: ItemKind, n: number, total: number) => string;
  nineteen: string;
  showSum: (who: string, total: number) => string;
  nextDeal: string;
  results: string;
  waitNext: (name: string) => string;
  tapSkip: string;
  wins: (name: string) => string;
  skunk: (name: string) => string;
  doubleSkunk: (name: string) => string;
  skunkLabel: string;
  doubleSkunkLabel: string;
  score: string;
  deal: string;
  fast: string;
  resume: string;
  board: string;
  pegsAt: (name: string, n: number) => string;
  teachDiscard: (toss: string, keep: string, now: number, avg: string) => string;
  cribNote: Record<CribNote, (crib: string) => string>;
  teachPeg: Record<PegWhy, (count: number, run: number) => string>;
  /** "the 5 and the K" style list of cards. */
  and: string;
};

const possessive = (n: string) => (n.endsWith("s") ? `${n}'` : `${n}'s`);
const lower = (x: string) => x.charAt(0).toLowerCase() + x.slice(1);
/** German genitive of a name: "Pips", but "Hops'". */
const deGen = (n: string) => (/[sßxz]$/i.test(n) ? `${n}'` : `${n}s`);
const trRun: Record<number, string> = { 3: "3'lü", 4: "4'lü", 5: "5'li", 6: "6'lı", 7: "7'li" };

export const cribbageStrings: Record<Locale, CribbageStrings> = {
  en: {
    help: "Throw 2 cards to the crib, then take turns laying cards without going past 31: score fifteens, pairs and runs. Then count your hand with the starter. First to 121 wins.",
    you: "You",
    cribOf: (n, y) => (y ? "Your crib" : `${possessive(n)} crib`),
    crib: "Crib",
    count: "Count",
    starter: "Starter",
    pickTwo: (c) => `Pick 2 cards for ${c === "Your crib" ? "your crib" : c}.`,
    toCrib: "To the crib",
    waitThrow: (n) => `Waiting for ${n} to throw…`,
    cutCard: (c) => `The starter is ${c}.`,
    heels: (n, y) => (y ? "A Jack is cut: His Heels, 2 for you!" : `A Jack is cut: His Heels, 2 for ${n}!`),
    yourTurn: (c) => (c ? `Your turn: the count is ${c}.` : "Your turn: lead a card."),
    thinking: (n) => `${n} is thinking…`,
    tooHigh: (c) => `That would go past 31: the count is ${c}.`,
    notYet: "Wait for your turn.",
    saysGo: (n, y) => (y ? "You can't play: Go!" : `${n} can't play: Go!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15 for ${p}`
        : k === "thirtyone"
          ? `31 for ${p}`
          : k === "pair"
            ? n === 2
              ? `Pair for ${p}`
              : n === 3
                ? `Three of a kind for ${p}`
                : `Four of a kind for ${p}`
            : `Run of ${n} for ${p}`,
    go: "Go",
    goPoint: "1 for the go",
    lastPoint: "1 for last card",
    heelsCall: "His Heels: 2",
    showOf: (n, y, c) => (c ? (y ? "Your crib" : `${possessive(n)} crib`) : y ? "Your hand" : `${possessive(n)} hand`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `Fifteen ${t}`
        : k === "pair"
          ? n === 2
            ? `a pair is ${t}`
            : n === 3
              ? `three of a kind is ${t}`
              : `four of a kind is ${t}`
          : k === "run"
            ? `a run of ${n} is ${t}`
            : k === "flush"
              ? `a ${n}-card flush is ${t}`
              : `his nobs is ${t}`,
    nineteen: "Nineteen! (That's cribbage for zero.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "Next deal",
    results: "Results",
    waitNext: (n) => `Waiting for ${n}…`,
    tapSkip: "Tap to count faster",
    wins: (n) => `${n} wins!`,
    skunk: (n) => `Skunk! ${n} didn't reach 91.`,
    doubleSkunk: (n) => `Double skunk! ${n} didn't even reach 61.`,
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Double skunk",
    score: "Score",
    deal: "Deals",
    fast: "Fast",
    resume: "Welcome back! Your game is just as you left it.",
    board: "Cribbage board",
    pegsAt: (n, x) => `${n}: ${x} points`,
    teachDiscard: (t, k, now, avg) => `Throw ${t} and keep ${k}: ${now} points already, about ${avg} on average after the cut.`,
    cribNote: {
      mine15: () => "The two you throw make 15 together, in your own crib.",
      minePair: () => "And the pair you throw stays in your own crib.",
      mine5: () => "A 5 in your own crib is gold: every ten-card makes 15 with it.",
      mineRun: () => "Close cards like these can make a run in your own crib.",
      mine: () => "They go to your own crib, so nothing is lost.",
      theirsSafe: (c) => `They're far apart, so they give ${c} very little.`,
      theirs5: (c) => `A 5 helps ${c}, but the cards you keep are worth even more.`,
      theirs: (c) => `It gives ${c} a little, but your hand is worth more this way.`,
    },
    teachPeg: {
      only: () => "It's the only card you can play without going past 31.",
      thirtyone: () => "Exactly 31: 2 points!",
      fifteen: () => "It makes the count 15: 2 points.",
      pair: () => "Pair their card: 2 points.",
      pairRoyal: () => "Three of a kind: 6 points!",
      double: () => "Four of a kind: 12 points!",
      run: (_c, r) => `It makes a run of ${r}: ${r} points.`,
      leadLow: () => "Lead a low card: with 4 or less, nothing they play can make 15.",
      leadPair: () => "Lead from your pair: if they pair it, you can make three of a kind for 6.",
      lead: () => "A safe lead: it gives them the fewest ways to score.",
      avoid: (c) => `Count ${c}: it stays off 5 and 21, where any ten-card would score for them.`,
      squeeze: (c) => `Count ${c}: so close to 31 that they'll likely have to say Go.`,
      safe: (c) => `Count ${c}: of your cards, this one gives them the least to score with.`,
    },
    and: "and",
  },
  es: {
    help: "Echa 2 cartas a la cuna y luego, por turnos, juega cartas sin pasar de 31: suma quinces, parejas y escaleras. Después cuenta tu mano con la carta de corte. Gana quien llegue antes a 121.",
    you: "Tú",
    cribOf: (n, y) => (y ? "Tu cuna" : `Cuna de ${n}`),
    crib: "Cuna",
    count: "Cuenta",
    starter: "Corte",
    pickTwo: (c) => `Elige 2 cartas para ${c === "Tu cuna" ? "tu cuna" : `la ${lower(c)}`}.`,
    toCrib: "A la cuna",
    waitThrow: (n) => `Esperando a que ${n} eche sus cartas…`,
    cutCard: (c) => `La carta de corte es ${c}.`,
    heels: (n, y) => (y ? "¡Sale una jota de corte! 2 para ti." : `¡Sale una jota de corte! 2 para ${n}.`),
    yourTurn: (c) => (c ? `Te toca: la cuenta va en ${c}.` : "Te toca: sal con una carta."),
    thinking: (n) => `${n} está pensando…`,
    tooHigh: (c) => `Pasarías de 31: la cuenta va en ${c}.`,
    notYet: "Espera tu turno.",
    saysGo: (n, y) => (y ? "No puedes jugar: ¡Go!" : `${n} no puede jugar: ¡Go!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15: ${p}`
        : k === "thirtyone"
          ? `31: ${p}`
          : k === "pair"
            ? n === 2
              ? `Pareja: ${p}`
              : n === 3
                ? `Trío: ${p}`
                : `Póker: ${p}`
            : `Escalera de ${n}: ${p}`,
    go: "Go",
    goPoint: "1 por el go",
    lastPoint: "1 por la última",
    heelsCall: "Jota de corte: 2",
    showOf: (n, y, c) => (c ? (y ? "Tu cuna" : `Cuna de ${n}`) : y ? "Tu mano" : `Mano de ${n}`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `Quince, ${t}`
        : k === "pair"
          ? n === 2
            ? `una pareja, ${t}`
            : n === 3
              ? `un trío, ${t}`
              : `un póker, ${t}`
          : k === "run"
            ? `escalera de ${n}, ${t}`
            : k === "flush"
              ? `color de ${n}, ${t}`
              : `la jota del palo (nobs), ${t}`,
    nineteen: "¡Diecinueve! (Así se dice cero en el cribbage.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "Siguiente mano",
    results: "Resultado",
    waitNext: (n) => `Esperando a ${n}…`,
    tapSkip: "Toca para contar más rápido",
    wins: (n) => `¡Gana ${n}!`,
    skunk: (n) => `¡Skunk! ${n === "Tú" ? "No llegaste" : `${n} no llegó`} a 91.`,
    doubleSkunk: (n) => `¡Doble skunk! ${n === "Tú" ? "Ni siquiera llegaste" : `${n} ni siquiera llegó`} a 61.`,
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Doble skunk",
    score: "Puntos",
    deal: "Manos",
    fast: "Rápido",
    resume: "¡Hola de nuevo! Tu partida está tal como la dejaste.",
    board: "Tablero de cribbage",
    pegsAt: (n, x) => `${n}: ${x} puntos`,
    teachDiscard: (t, k, now, avg) => `Echa ${t} y quédate con ${k}: ya son ${now} puntos, y unos ${avg} de media tras el corte.`,
    cribNote: {
      mine15: () => "Las dos que echas suman 15 juntas, en tu propia cuna.",
      minePair: () => "Y la pareja que echas se queda en tu propia cuna.",
      mine5: () => "Un 5 en tu cuna vale oro: cualquier carta de 10 hace 15 con él.",
      mineRun: () => "Cartas seguidas como estas pueden hacer escalera en tu cuna.",
      mine: () => "Van a tu propia cuna, así que no pierdes nada.",
      theirsSafe: (c) => `Están lejos una de otra, así que dan muy poco a la ${lower(c)}.`,
      theirs5: (c) => `Un 5 ayuda a la ${lower(c)}, pero lo que te quedas vale todavía más.`,
      theirs: (c) => `Dan algo a la ${lower(c)}, pero así tu mano vale más.`,
    },
    teachPeg: {
      only: () => "Es la única carta que puedes jugar sin pasar de 31.",
      thirtyone: () => "Justo 31: ¡2 puntos!",
      fifteen: () => "Deja la cuenta en 15: 2 puntos.",
      pair: () => "Haz pareja con su carta: 2 puntos.",
      pairRoyal: () => "Trío: ¡6 puntos!",
      double: () => "Póker: ¡12 puntos!",
      run: (_c, r) => `Hace una escalera de ${r}: ${r} puntos.`,
      leadLow: () => "Sal con una carta baja: con 4 o menos, nada de lo que juegue hace 15.",
      leadPair: () => "Sal con una carta de tu pareja: si te la empareja, harás trío por 6.",
      lead: () => "Una salida segura: le da las menores opciones de puntuar.",
      avoid: (c) => `La cuenta queda en ${c}: evita el 5 y el 21, donde cualquier carta de 10 le daría puntos.`,
      squeeze: (c) => `La cuenta queda en ${c}: tan cerca de 31 que seguramente tendrá que decir Go.`,
      safe: (c) => `La cuenta queda en ${c}: de tus cartas, esta es la que menos le deja puntuar.`,
    },
    and: "y",
  },
  pt: {
    help: "Descarte 2 cartas no crib e depois joguem em turnos sem passar de 31: marque quinzes, pares e sequências. Depois conte sua mão com a carta de corte. Vence quem chegar primeiro a 121.",
    you: "Você",
    cribOf: (n, y) => (y ? "Seu crib" : `Crib de ${n}`),
    crib: "Crib",
    count: "Contagem",
    starter: "Corte",
    pickTwo: (c) => `Escolha 2 cartas para o ${lower(c)}.`,
    toCrib: "Para o crib",
    waitThrow: (n) => `Esperando ${n} descartar…`,
    cutCard: (c) => `A carta de corte é ${c}.`,
    heels: (n, y) => (y ? "Saiu um valete! His Heels: 2 para você." : `Saiu um valete! His Heels: 2 para ${n}.`),
    yourTurn: (c) => (c ? `Sua vez: a contagem está em ${c}.` : "Sua vez: jogue a primeira carta."),
    thinking: (n) => `${n} está pensando…`,
    tooHigh: (c) => `Passaria de 31: a contagem está em ${c}.`,
    notYet: "Espere a sua vez.",
    saysGo: (n, y) => (y ? "Você não pode jogar: Go!" : `${n} não pode jogar: Go!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15: ${p}`
        : k === "thirtyone"
          ? `31: ${p}`
          : k === "pair"
            ? n === 2
              ? `Par: ${p}`
              : n === 3
                ? `Trinca: ${p}`
                : `Quadra: ${p}`
            : `Sequência de ${n}: ${p}`,
    go: "Go",
    goPoint: "1 pelo go",
    lastPoint: "1 pela última",
    heelsCall: "His Heels: 2",
    showOf: (n, y, c) => (c ? (y ? "Seu crib" : `Crib de ${n}`) : y ? "Sua mão" : `Mão de ${n}`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `Quinze, ${t}`
        : k === "pair"
          ? n === 2
            ? `um par, ${t}`
            : n === 3
              ? `uma trinca, ${t}`
              : `uma quadra, ${t}`
          : k === "run"
            ? `sequência de ${n}, ${t}`
            : k === "flush"
              ? `naipe de ${n}, ${t}`
              : `valete do naipe (nobs), ${t}`,
    nineteen: "Dezenove! (É como se diz zero no cribbage.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "Próxima mão",
    results: "Resultado",
    waitNext: (n) => `Esperando ${n}…`,
    tapSkip: "Toque para contar mais rápido",
    wins: (n) => `${n} venceu!`,
    skunk: (n) => `Skunk! ${n} não chegou a 91.`,
    doubleSkunk: (n) => `Skunk duplo! ${n} nem chegou a 61.`,
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Skunk duplo",
    score: "Pontos",
    deal: "Mãos",
    fast: "Rápido",
    resume: "Bem-vindo de volta! Sua partida está como você deixou.",
    board: "Tabuleiro de cribbage",
    pegsAt: (n, x) => `${n}: ${x} pontos`,
    teachDiscard: (t, k, now, avg) => `Descarte ${t} e fique com ${k}: já são ${now} pontos, cerca de ${avg} em média depois do corte.`,
    cribNote: {
      mine15: () => "As duas que você descarta somam 15 juntas, no seu próprio crib.",
      minePair: () => "E o par que você descarta fica no seu próprio crib.",
      mine5: () => "Um 5 no seu crib vale ouro: qualquer carta de 10 faz 15 com ele.",
      mineRun: () => "Cartas próximas como estas podem fazer sequência no seu crib.",
      mine: () => "Elas vão para o seu próprio crib, então nada se perde.",
      theirsSafe: (c) => `Estão longe uma da outra, então dão muito pouco ao ${lower(c)}.`,
      theirs5: (c) => `Um 5 ajuda o ${lower(c)}, mas o que você guarda vale ainda mais.`,
      theirs: (c) => `Dá um pouco ao ${lower(c)}, mas assim sua mão vale mais.`,
    },
    teachPeg: {
      only: () => "É a única carta que você pode jogar sem passar de 31.",
      thirtyone: () => "Exatamente 31: 2 pontos!",
      fifteen: () => "Deixa a contagem em 15: 2 pontos.",
      pair: () => "Faça par com a carta dele: 2 pontos.",
      pairRoyal: () => "Trinca: 6 pontos!",
      double: () => "Quadra: 12 pontos!",
      run: (_c, r) => `Faz uma sequência de ${r}: ${r} pontos.`,
      leadLow: () => "Abra com uma carta baixa: com 4 ou menos, nada que ele jogue faz 15.",
      leadPair: () => "Abra com uma do seu par: se ele fizer par, você faz trinca por 6.",
      lead: () => "Uma saída segura: dá a ele o menor número de jeitos de pontuar.",
      avoid: (c) => `Contagem ${c}: fica longe do 5 e do 21, onde qualquer carta de 10 pontuaria para ele.`,
      squeeze: (c) => `Contagem ${c}: tão perto de 31 que ele provavelmente vai ter de dizer Go.`,
      safe: (c) => `Contagem ${c}: das suas cartas, esta é a que menos deixa ele pontuar.`,
    },
    and: "e",
  },
  tr: {
    help: "Crib'e 2 kart at, sonra sırayla 31'i geçmeden kart aç: on beş, çift ve seri yaparak puan topla. Sonra elini açık kartla say. 121'e ilk ulaşan kazanır.",
    you: "Sen",
    cribOf: (n, y) => (y ? "Senin crib'in" : `${n}'un crib'i`),
    crib: "Crib",
    count: "Toplam",
    starter: "Açık kart",
    pickTwo: (c) => `${c} için 2 kart seç.`,
    toCrib: "Crib'e at",
    waitThrow: (n) => `${n} kartlarını atıyor…`,
    cutCard: (c) => `Açık kart: ${c}.`,
    heels: (n, y) => (y ? "Vale açıldı! His Heels: sana 2 puan." : `Vale açıldı! His Heels: ${n}'a 2 puan.`),
    yourTurn: (c) => (c ? `Sıra sende: toplam ${c}.` : "Sıra sende: bir kartla başla."),
    thinking: (n) => `${n} düşünüyor…`,
    tooHigh: (c) => `31'i geçersin: toplam ${c}.`,
    notYet: "Sıranı bekle.",
    saysGo: (n, y) => (y ? "Oynayamıyorsun: Go!" : `${n} oynayamıyor: Go!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15: ${p} puan`
        : k === "thirtyone"
          ? `31: ${p} puan`
          : k === "pair"
            ? n === 2
              ? `Çift: ${p} puan`
              : n === 3
                ? `Üçlü: ${p} puan`
                : `Dörtlü: ${p} puan`
            : `${trRun[n] ?? n} seri: ${p} puan`,
    go: "Go",
    goPoint: "Go için 1",
    lastPoint: "Son kart için 1",
    heelsCall: "His Heels: 2",
    showOf: (n, y, c) => (c ? (y ? "Senin crib'in" : `${n}'un crib'i`) : y ? "Senin elin" : `${n}'un eli`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `On beş, ${t}`
        : k === "pair"
          ? n === 2
            ? `bir çift, ${t}`
            : n === 3
              ? `üçlü, ${t}`
              : `dörtlü, ${t}`
          : k === "run"
            ? `${trRun[n] ?? n} seri, ${t}`
            : k === "flush"
              ? `${n} kart aynı renk, ${t}`
              : `açık kartın renginde vale (nobs), ${t}`,
    nineteen: "On dokuz! (Cribbage'da sıfıra böyle denir.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "Sonraki el",
    results: "Sonuç",
    waitNext: (n) => `${n} bekleniyor…`,
    tapSkip: "Daha hızlı saymak için dokun",
    wins: (n) => `${n} kazandı!`,
    skunk: (n) => (n === "Sen" ? "Skunk! 91'e ulaşamadın." : `Skunk! ${n} 91'e ulaşamadı.`),
    doubleSkunk: (n) => (n === "Sen" ? "Çifte skunk! 61'e bile ulaşamadın." : `Çifte skunk! ${n} 61'e bile ulaşamadı.`),
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Çifte skunk",
    score: "Puan",
    deal: "El",
    fast: "Hızlı",
    resume: "Tekrar hoş geldin! Oyunun bıraktığın gibi duruyor.",
    board: "Cribbage tahtası",
    pegsAt: (n, x) => `${n}: ${x} puan`,
    teachDiscard: (t, k, now, avg) => `${t} kartlarını at, ${k} kalsın: şimdiden ${now} puan, açık karttan sonra ortalama ${avg} civarı.`,
    cribNote: {
      mine15: () => "Attığın iki kart birlikte 15 ediyor, üstelik kendi crib'inde.",
      minePair: () => "Attığın çift de kendi crib'inde kalıyor.",
      mine5: () => "Kendi crib'inde bir 5 altın değerinde: her 10'luk kartla 15 eder.",
      mineRun: () => "Böyle yakın kartlar kendi crib'inde seri yapabilir.",
      mine: () => "Kendi crib'ine gidiyorlar, yani hiçbir şey kaybolmuyor.",
      theirsSafe: (c) => `Birbirlerinden uzaklar, ${c} için pek işe yaramazlar.`,
      theirs5: (c) => `Bir 5 ${c} için iyidir ama elinde tuttukların daha da değerli.`,
      theirs: (c) => `${c} biraz kazanır ama böyle elin daha değerli.`,
    },
    teachPeg: {
      only: () => "31'i geçmeden oynayabileceğin tek kart bu.",
      thirtyone: () => "Tam 31: 2 puan!",
      fifteen: () => "Toplamı 15 yapar: 2 puan.",
      pair: () => "Onun kartıyla çift yap: 2 puan.",
      pairRoyal: () => "Üçlü: 6 puan!",
      double: () => "Dörtlü: 12 puan!",
      run: (_c, r) => `${trRun[r] ?? r} seri yapar: ${r} puan.`,
      leadLow: () => "Küçük bir kartla başla: 4 veya altında, rakibin hiçbir kartla 15 yapamaz.",
      leadPair: () => "Çiftinden birini aç: rakip çift yaparsa sen üçlüyle 6 alırsın.",
      lead: () => "Güvenli bir başlangıç: rakibe en az puan fırsatı verir.",
      avoid: (c) => `Toplam ${c}: 5 ve 21'den uzak durur, orada her 10'luk kart rakibe puan verir.`,
      squeeze: (c) => `Toplam ${c}: 31'e o kadar yakın ki rakip büyük ihtimalle Go demek zorunda kalır.`,
      safe: (c) => `Toplam ${c}: kartların içinde rakibe en az puan bırakan bu.`,
    },
    and: "ve",
  },
  fr: {
    help: "Écartez 2 cartes au crib, puis chacun pose une carte à son tour sans dépasser 31 : marquez les quinze, paires et suites. Comptez ensuite votre main avec la carte de coupe. Le premier à 121 gagne.",
    you: "Vous",
    cribOf: (n, y) => (y ? "Votre crib" : `Crib de ${n}`),
    crib: "Crib",
    count: "Total",
    starter: "Coupe",
    pickTwo: (c) => `Choisissez 2 cartes pour ${c === "Votre crib" ? "votre crib" : `le ${lower(c)}`}.`,
    toCrib: "Au crib",
    waitThrow: (n) => `${n} choisit ses cartes…`,
    cutCard: (c) => `La carte de coupe est ${c}.`,
    heels: (n, y) => (y ? "Un valet est coupé : His Heels, 2 pour vous !" : `Un valet est coupé : His Heels, 2 pour ${n} !`),
    yourTurn: (c) => (c ? `À vous : le total est de ${c}.` : "À vous : entamez avec une carte."),
    thinking: (n) => `${n} réfléchit…`,
    tooHigh: (c) => `Vous dépasseriez 31 : le total est de ${c}.`,
    notYet: "Attendez votre tour.",
    saysGo: (n, y) => (y ? "Vous ne pouvez pas jouer : Go !" : `${n} ne peut pas jouer : Go !`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15 : ${p}`
        : k === "thirtyone"
          ? `31 : ${p}`
          : k === "pair"
            ? n === 2
              ? `Paire : ${p}`
              : n === 3
                ? `Brelan : ${p}`
                : `Carré : ${p}`
            : `Suite de ${n} : ${p}`,
    go: "Go",
    goPoint: "1 pour le go",
    lastPoint: "1 pour la dernière",
    heelsCall: "His Heels : 2",
    showOf: (n, y, c) => (c ? (y ? "Votre crib" : `Crib de ${n}`) : y ? "Votre main" : `Main de ${n}`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `Quinze, ${t}`
        : k === "pair"
          ? n === 2
            ? `une paire, ${t}`
            : n === 3
              ? `un brelan, ${t}`
              : `un carré, ${t}`
          : k === "run"
            ? `une suite de ${n}, ${t}`
            : k === "flush"
              ? `une couleur de ${n}, ${t}`
              : `le valet de la couleur (nobs), ${t}`,
    nineteen: "Dix-neuf ! (C'est zéro, au cribbage.)",
    showSum: (w, t) => `${w} : ${t}`,
    nextDeal: "Donne suivante",
    results: "Résultat",
    waitNext: (n) => `On attend ${n}…`,
    tapSkip: "Touchez pour compter plus vite",
    wins: (n) => `${n} gagne !`,
    skunk: (n) => `Skunk ! ${n === "Vous" ? "Vous n'avez" : `${n} n'a`} pas atteint 91.`,
    doubleSkunk: (n) => `Double skunk ! ${n === "Vous" ? "Vous n'avez" : `${n} n'a`} même pas atteint 61.`,
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Double skunk",
    score: "Score",
    deal: "Donnes",
    fast: "Rapide",
    resume: "Bon retour ! Votre partie vous attend telle quelle.",
    board: "Planche de cribbage",
    pegsAt: (n, x) => `${n} : ${x} points`,
    teachDiscard: (t, k, now, avg) => `Écartez ${t} et gardez ${k} : déjà ${now} points, environ ${avg} en moyenne après la coupe.`,
    cribNote: {
      mine15: () => "Les deux cartes écartées font 15 ensemble, dans votre propre crib.",
      minePair: () => "Et la paire écartée reste dans votre propre crib.",
      mine5: () => "Un 5 dans votre crib, c'est de l'or : chaque carte de 10 fait 15 avec lui.",
      mineRun: () => "Des cartes proches comme celles-ci peuvent faire une suite dans votre crib.",
      mine: () => "Elles vont dans votre propre crib : rien n'est perdu.",
      theirsSafe: (c) => `Elles sont éloignées, elles n'apportent presque rien au ${lower(c)}.`,
      theirs5: (c) => `Un 5 aide le ${lower(c)}, mais ce que vous gardez vaut encore plus.`,
      theirs: (c) => `Cela donne un peu au ${lower(c)}, mais votre main vaut plus ainsi.`,
    },
    teachPeg: {
      only: () => "C'est la seule carte que vous pouvez jouer sans dépasser 31.",
      thirtyone: () => "Pile 31 : 2 points !",
      fifteen: () => "Le total passe à 15 : 2 points.",
      pair: () => "Faites la paire avec sa carte : 2 points.",
      pairRoyal: () => "Brelan : 6 points !",
      double: () => "Carré : 12 points !",
      run: (_c, r) => `Cela fait une suite de ${r} : ${r} points.`,
      leadLow: () => "Entamez petit : avec 4 ou moins, aucune carte adverse ne fait 15.",
      leadPair: () => "Entamez dans votre paire : s'il fait la paire, vous faites le brelan pour 6.",
      lead: () => "Une entame sûre : elle lui laisse le moins de façons de marquer.",
      avoid: (c) => `Total ${c} : on évite 5 et 21, où n'importe quelle carte de 10 lui ferait marquer.`,
      squeeze: (c) => `Total ${c} : si près de 31 qu'il devra sans doute dire Go.`,
      safe: (c) => `Total ${c} : de vos cartes, c'est celle qui lui laisse le moins à marquer.`,
    },
    and: "et",
  },
  de: {
    help: "Leg 2 Karten in die Krippe, dann legt ihr abwechselnd Karten, ohne 31 zu überschreiten: Fünfzehner, Paare und Folgen zählen. Danach zählst du deine Hand mit der Startkarte. Wer zuerst 121 erreicht, gewinnt.",
    you: "Du",
    cribOf: (n, y) => (y ? "Deine Krippe" : `${deGen(n)} Krippe`),
    crib: "Krippe",
    count: "Summe",
    starter: "Startkarte",
    pickTwo: (c) => `Wähle 2 Karten für ${c === "Deine Krippe" ? "deine Krippe" : c}.`,
    toCrib: "In die Krippe",
    waitThrow: (n) => `${n} wählt noch…`,
    cutCard: (c) => `Die Startkarte ist ${c}.`,
    heels: (n, y) => (y ? "Ein Bube als Startkarte: His Heels, 2 für dich!" : `Ein Bube als Startkarte: His Heels, 2 für ${n}!`),
    yourTurn: (c) => (c ? `Du bist dran: Die Summe ist ${c}.` : "Du bist dran: Spiel eine Karte aus."),
    thinking: (n) => `${n} überlegt…`,
    tooHigh: (c) => `Das wäre über 31: Die Summe ist ${c}.`,
    notYet: "Warte, bis du dran bist.",
    saysGo: (n, y) => (y ? "Du kannst nicht legen: Go!" : `${n} kann nicht legen: Go!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15: ${p}`
        : k === "thirtyone"
          ? `31: ${p}`
          : k === "pair"
            ? n === 2
              ? `Paar: ${p}`
              : n === 3
                ? `Drilling: ${p}`
                : `Vierling: ${p}`
            : `Folge von ${n}: ${p}`,
    go: "Go",
    goPoint: "1 fürs Go",
    lastPoint: "1 für die letzte",
    heelsCall: "His Heels: 2",
    showOf: (n, y, c) => (c ? (y ? "Deine Krippe" : `${deGen(n)} Krippe`) : y ? "Deine Hand" : `${deGen(n)} Hand`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `Fünfzehn, ${t}`
        : k === "pair"
          ? n === 2
            ? `ein Paar, ${t}`
            : n === 3
              ? `ein Drilling, ${t}`
              : `ein Vierling, ${t}`
          : k === "run"
            ? `eine Folge von ${n}, ${t}`
            : k === "flush"
              ? `${n} in einer Farbe, ${t}`
              : `der Bube in Farbe (Nobs), ${t}`,
    nineteen: "Neunzehn! (So sagt man beim Cribbage zu null.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "Nächste Runde",
    results: "Ergebnis",
    waitNext: (n) => `Warte auf ${n}…`,
    tapSkip: "Tippen, um schneller zu zählen",
    wins: (n) => `${n} gewinnt!`,
    skunk: (n) => `Skunk! ${n} ${n === "Du" ? "hast" : "hat"} 91 nicht erreicht.`,
    doubleSkunk: (n) => `Doppel-Skunk! ${n} ${n === "Du" ? "hast" : "hat"} nicht mal 61 erreicht.`,
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Doppel-Skunk",
    score: "Punkte",
    deal: "Runden",
    fast: "Schnell",
    resume: "Willkommen zurück! Deine Partie ist noch genau so wie vorher.",
    board: "Cribbage-Brett",
    pegsAt: (n, x) => `${n}: ${x} Punkte`,
    teachDiscard: (t, k, now, avg) => `Leg ${t} ab und behalte ${k}: schon ${now} Punkte, im Schnitt etwa ${avg} nach der Startkarte.`,
    cribNote: {
      mine15: () => "Die zwei abgelegten Karten ergeben zusammen 15, in deiner eigenen Krippe.",
      minePair: () => "Und das abgelegte Paar bleibt in deiner eigenen Krippe.",
      mine5: () => "Eine 5 in der eigenen Krippe ist Gold wert: Jede Zehnerkarte macht mit ihr 15.",
      mineRun: () => "Nahe Karten wie diese können in deiner Krippe eine Folge bilden.",
      mine: () => "Sie gehen in deine eigene Krippe, es geht also nichts verloren.",
      theirsSafe: (c) => `Sie liegen weit auseinander und bringen ${c} kaum etwas.`,
      theirs5: (c) => `Eine 5 hilft ${c}, aber was du behältst, ist noch mehr wert.`,
      theirs: (c) => `Das gibt ${c} ein wenig, aber so ist deine Hand mehr wert.`,
    },
    teachPeg: {
      only: () => "Das ist die einzige Karte, die du legen kannst, ohne über 31 zu kommen.",
      thirtyone: () => "Genau 31: 2 Punkte!",
      fifteen: () => "Damit ist die Summe 15: 2 Punkte.",
      pair: () => "Mach ein Paar mit seiner Karte: 2 Punkte.",
      pairRoyal: () => "Drilling: 6 Punkte!",
      double: () => "Vierling: 12 Punkte!",
      run: (_c, r) => `Das gibt eine Folge von ${r}: ${r} Punkte.`,
      leadLow: () => "Spiel klein aus: Bei 4 oder weniger kann keine Karte des Gegners 15 machen.",
      leadPair: () => "Spiel aus deinem Paar aus: Paart er, machst du den Drilling für 6.",
      lead: () => "Ein sicheres Ausspiel: Es lässt ihm die wenigsten Wege zu punkten.",
      avoid: (c) => `Summe ${c}: weg von 5 und 21, wo jede Zehnerkarte für ihn punkten würde.`,
      squeeze: (c) => `Summe ${c}: so nah an 31, dass er wohl Go sagen muss.`,
      safe: (c) => `Summe ${c}: Von deinen Karten lässt diese ihm am wenigsten zu punkten.`,
    },
    and: "und",
  },
  it: {
    help: "Scarta 2 carte nella culla, poi giocate a turno una carta alla volta senza superare 31: fai punti con quindici, coppie e scale. Poi conta la tua mano con la carta di taglio. Vince chi arriva per primo a 121.",
    you: "Tu",
    cribOf: (n, y) => (y ? "La tua culla" : `Culla di ${n}`),
    crib: "Culla",
    count: "Conteggio",
    starter: "Taglio",
    pickTwo: (c) => `Scegli 2 carte per ${c === "La tua culla" ? "la tua culla" : `la ${lower(c)}`}.`,
    toCrib: "Alla culla",
    waitThrow: (n) => `Aspettiamo che ${n} scarti…`,
    cutCard: (c) => `La carta di taglio è ${c}.`,
    heels: (n, y) => (y ? "Esce un Fante: His Heels, 2 punti per te!" : `Esce un Fante: His Heels, 2 punti per ${n}!`),
    yourTurn: (c) => (c ? `Tocca a te: il conteggio è ${c}.` : "Tocca a te: apri con una carta."),
    thinking: (n) => `${n} sta pensando…`,
    tooHigh: (c) => `Supereresti 31: il conteggio è ${c}.`,
    notYet: "Aspetta il tuo turno.",
    saysGo: (n, y) => (y ? "Non puoi giocare: Passo!" : `${n} non può giocare: Passo!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15 per ${p}`
        : k === "thirtyone"
          ? `31 per ${p}`
          : k === "pair"
            ? n === 2
              ? `Coppia per ${p}`
              : n === 3
                ? `Tris per ${p}`
                : `Poker per ${p}`
            : `Scala di ${n} per ${p}`,
    go: "Passo",
    goPoint: "1 per il passo",
    lastPoint: "1 per l’ultima carta",
    heelsCall: "His Heels: 2",
    showOf: (n, y, c) => (c ? (y ? "La tua culla" : `Culla di ${n}`) : y ? "La tua mano" : `Mano di ${n}`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `Quindici ${t}`
        : k === "pair"
          ? n === 2
            ? `una coppia vale ${t}`
            : n === 3
              ? `un tris vale ${t}`
              : `un poker vale ${t}`
          : k === "run"
            ? `una scala di ${n} vale ${t}`
            : k === "flush"
              ? `un colore di ${n} carte vale ${t}`
              : `his nobs vale ${t}`,
    nineteen: "Diciannove! (Nel cribbage vuol dire zero.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "Prossima mano",
    results: "Risultati",
    waitNext: (n) => `Aspettiamo ${n}…`,
    tapSkip: "Tocca per contare più in fretta",
    wins: (n) => `${n} vince!`,
    skunk: (n) => `Skunk! ${n} non ha raggiunto 91.`,
    doubleSkunk: (n) => `Doppio skunk! ${n} non ha raggiunto nemmeno 61.`,
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Doppio skunk",
    score: "Punteggio",
    deal: "Smazzate",
    fast: "Veloce",
    resume: "Bentornato! La partita è esattamente come l’hai lasciata.",
    board: "Tabellone del cribbage",
    pegsAt: (n, x) => `${n}: ${x} punti`,
    teachDiscard: (t, k, now, avg) => `Scarta ${t} e tieni ${k}: già ${now} punti, circa ${avg} in media dopo il taglio.`,
    cribNote: {
      mine15: () => "Le due carte che scarti fanno 15 insieme, nella tua culla.",
      minePair: () => "E la coppia che scarti resta nella tua culla.",
      mine5: () => "Un 5 nella tua culla vale oro: ogni carta da dieci fa 15 con lui.",
      mineRun: () => "Carte vicine come queste possono formare una scala nella tua culla.",
      mine: () => "Vanno nella tua culla, quindi non si perde niente.",
      theirsSafe: (c) => `Sono lontane tra loro, quindi danno pochissimo a ${c}.`,
      theirs5: (c) => `Un 5 aiuta ${c}, ma le carte che tieni valgono ancora di più.`,
      theirs: (c) => `Dà un po’ a ${c}, ma così la tua mano vale di più.`,
    },
    teachPeg: {
      only: () => "È l’unica carta che puoi giocare senza superare 31.",
      thirtyone: () => "Esattamente 31: 2 punti!",
      fifteen: () => "Porta il conteggio a 15: 2 punti.",
      pair: () => "Fai coppia con la sua carta: 2 punti.",
      pairRoyal: () => "Tris: 6 punti!",
      double: () => "Poker: 12 punti!",
      run: (_c, r) => `Forma una scala di ${r}: ${r} punti.`,
      leadLow: () => "Apri con una carta bassa: con 4 o meno, niente di ciò che gioca l’avversario può fare 15.",
      leadPair: () => "Apri con una carta della tua coppia: se l’avversario fa coppia, tu puoi fare tris e prendere 6.",
      lead: () => "Un’apertura sicura: gli lascia meno modi possibili di fare punti.",
      avoid: (c) => `Conteggio ${c}: stai lontano da 5 e 21, dove qualsiasi carta da dieci farebbe punti per l’avversario.`,
      squeeze: (c) => `Conteggio ${c}: così vicino a 31 che probabilmente dovrà dire Passo.`,
      safe: (c) => `Conteggio ${c}: tra le tue carte, questa è quella che gli dà meno occasioni di far punti.`,
    },
    and: "e",
  },
  pl: {
    help: "Odłóż 2 karty do cribu, a potem na zmianę wykładajcie karty, nie przekraczając 31: punktuj piętnastki, pary i sekwensy. Potem policz swoją rękę razem z kartą startową. Wygrywa ten, kto pierwszy zdobędzie 121.",
    you: "Ty",
    cribOf: (n, y) => (y ? "Twój crib" : `Crib: ${n}`),
    crib: "Crib",
    count: "Suma",
    starter: "Karta startowa",
    pickTwo: (c) => (c === "Twój crib" ? "Wybierz 2 karty do swojego cribu." : `Wybierz 2 karty do cribu gracza ${c.replace(/^Crib: /, "")}.`),
    toCrib: "Do cribu",
    waitThrow: (n) => `${n} wybiera karty do cribu…`,
    cutCard: (c) => `Karta startowa: ${c}.`,
    heels: (n, y) => (y ? "Odkryty walet (His Heels): dostajesz 2!" : `Odkryty walet (His Heels): ${n} dostaje 2!`),
    yourTurn: (c) => (c ? `Twój ruch: suma to ${c}.` : "Twój ruch: wyłóż kartę."),
    thinking: (n) => `${n} myśli…`,
    tooHigh: (c) => `Przekroczysz 31: suma to ${c}.`,
    notYet: "Poczekaj na swoją kolej.",
    saysGo: (n, y) => (y ? "Nie możesz zagrać: Go!" : `${n} nie może zagrać: Go!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15: ${p}`
        : k === "thirtyone"
          ? `31: ${p}`
          : k === "pair"
            ? n === 2
              ? `Para: ${p}`
              : n === 3
                ? `Trójka: ${p}`
                : `Czwórka: ${p}`
            : `Sekwens ${n}: ${p}`,
    go: "Go",
    goPoint: "1 za Go",
    lastPoint: "1 za ostatnią kartę",
    heelsCall: "His Heels: 2",
    showOf: (n, y, c) => (c ? (y ? "Twój crib" : `Crib: ${n}`) : y ? "Twoja ręka" : `Ręka: ${n}`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `Piętnastka: ${t}`
        : k === "pair"
          ? n === 2
            ? `para: ${t}`
            : n === 3
              ? `trójka: ${t}`
              : `czwórka: ${t}`
          : k === "run"
            ? `sekwens ${n}: ${t}`
            : k === "flush"
              ? `kolor (${n} kart): ${t}`
              : `his nobs: ${t}`,
    nineteen: "Dziewiętnaście! (W cribbage to zero.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "Następne rozdanie",
    results: "Wyniki",
    waitNext: (n) => `Czekamy na: ${n}…`,
    tapSkip: "Dotknij, by liczyć szybciej",
    wins: (n) => `${n} wygrywa!`,
    skunk: (n) => `Skunk! ${n}: mniej niż 91 punktów.`,
    doubleSkunk: (n) => `Podwójny skunk! ${n}: mniej niż 61 punktów.`,
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Podwójny skunk",
    score: "Wynik",
    deal: "Rozdania",
    fast: "Szybko",
    resume: "Witaj ponownie! Twoja gra czeka dokładnie tak, jak wyglądała.",
    board: "Plansza do cribbage",
    pegsAt: (n, x) => `${n}: ${x} pkt`,
    teachDiscard: (t, k, now, avg) => `Odłóż karty ${t} i zostaw karty ${k}: już ${now} pkt, a po odkryciu karty średnio ok. ${avg}.`,
    cribNote: {
      mine15: () => "Te dwie karty dają razem 15, i to w twoim cribie.",
      minePair: () => "A para, którą odkładasz, zostaje w twoim cribie.",
      mine5: () => "Piątka w twoim cribie to skarb: każda dziesiątka daje z nią 15.",
      mineRun: () => "Takie bliskie karty mogą dać sekwens w twoim cribie.",
      mine: () => "Idą do twojego cribu, więc nic nie tracisz.",
      theirsSafe: (c) => `Są daleko od siebie, więc crib gracza ${c.replace(/^Crib: /, "")} prawie nic na nich nie zyska.`,
      theirs5: (c) => `Piątka pomaga cribowi gracza ${c.replace(/^Crib: /, "")}, ale karty, które zostawiasz, są warte jeszcze więcej.`,
      theirs: (c) => `Daje trochę cribowi gracza ${c.replace(/^Crib: /, "")}, ale tak twoja ręka jest warta więcej.`,
    },
    teachPeg: {
      only: () => "To jedyna karta, którą możesz zagrać bez przekroczenia 31.",
      thirtyone: () => "Równo 31: 2 punkty!",
      fifteen: () => "Suma wynosi 15: 2 punkty.",
      pair: () => "Para do ich karty: 2 punkty.",
      pairRoyal: () => "Trójka: 6 punktów!",
      double: () => "Czwórka: 12 punktów!",
      run: (_c, r) => `Tworzysz sekwens z ${r} kart: ${r} pkt.`,
      leadLow: () => "Zacznij niską kartą: przy sumie 4 lub mniej nic, co zagrają, nie da 15.",
      leadPair: () => "Zacznij od karty z pary: jeśli ją sparują, zrobisz trójkę za 6.",
      lead: () => "Bezpieczne otwarcie: daje im najmniej szans na punkty.",
      avoid: (c) => `Suma ${c}: omija 5 i 21, gdzie każda dziesiątka dałaby im punkty.`,
      squeeze: (c) => `Suma ${c}: tak blisko 31, że pewnie nie będą mieć ruchu i powiedzą Go.`,
      safe: (c) => `Suma ${c}: z twoich kart ta daje im najmniej punktów.`,
    },
    and: "i",
  },
  nl: {
    help: "Gooi 2 kaarten in de crib en leg om de beurt kaarten uit zonder over de 31 te gaan: scoor vijftienen, paren en reeksen. Tel daarna je hand met de startkaart. Wie als eerste 121 haalt, wint.",
    you: "Jij",
    cribOf: (n, y) => (y ? "Jouw crib" : `De crib van ${n}`),
    crib: "Crib",
    count: "Tellen",
    starter: "Startkaart",
    pickTwo: (c) => `Kies 2 kaarten voor ${c === "Jouw crib" ? "je crib" : c}.`,
    toCrib: "Naar de crib",
    waitThrow: (n) => `Wachten tot ${n} weggooit…`,
    cutCard: (c) => `De startkaart is ${c}.`,
    heels: (n, y) => (y ? "De startkaart is een boer: His Heels, 2 punten voor jou!" : `De startkaart is een boer: His Heels, 2 punten voor ${n}!`),
    yourTurn: (c) => (c ? `Jouw beurt: de stand is ${c}.` : "Jouw beurt: speel een kaart uit."),
    thinking: (n) => `${n} denkt na…`,
    tooHigh: (c) => `Dat gaat over de 31: de stand is ${c}.`,
    notYet: "Wacht op je beurt.",
    saysGo: (n, y) => (y ? "Je kunt niet spelen: Pas!" : `${n} kan niet spelen: Pas!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15 voor ${p}`
        : k === "thirtyone"
          ? `31 voor ${p}`
          : k === "pair"
            ? n === 2
              ? `Paar voor ${p}`
              : n === 3
                ? `Drie gelijke voor ${p}`
                : `Vier gelijke voor ${p}`
            : `Reeks van ${n} voor ${p}`,
    go: "Pas",
    goPoint: "1 voor Pas",
    lastPoint: "1 voor de laatste kaart",
    heelsCall: "His Heels: 2",
    showOf: (n, y, c) => (c ? (y ? "Jouw crib" : `De crib van ${n}`) : y ? "Jouw hand" : `De hand van ${n}`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `Vijftien ${t}`
        : k === "pair"
          ? n === 2
            ? `een paar is ${t}`
            : n === 3
              ? `drie gelijke is ${t}`
              : `vier gelijke is ${t}`
          : k === "run"
            ? `een reeks van ${n} is ${t}`
            : k === "flush"
              ? `een flush van ${n} kaarten is ${t}`
              : `his nobs is ${t}`,
    nineteen: "Negentien! (In cribbage betekent dat nul.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "Volgende ronde",
    results: "Uitslag",
    waitNext: (n) => `Wachten op ${n}…`,
    tapSkip: "Tik om sneller te tellen",
    wins: (n) => `${n} wint!`,
    skunk: (n) => `Skunk! ${n} haalde de 91 niet.`,
    doubleSkunk: (n) => `Dubbele skunk! ${n} haalde zelfs de 61 niet.`,
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Dubbele skunk",
    score: "Score",
    deal: "Deelt",
    fast: "Snel",
    resume: "Welkom terug! Je spel staat nog precies zoals je het achterliet.",
    board: "Cribbagebord",
    pegsAt: (n, x) => `${n}: ${x} punten`,
    teachDiscard: (t, k, now, avg) => `Gooi ${t} weg en houd ${k}: nu al ${now} punten, gemiddeld ongeveer ${avg} na het afnemen.`,
    cribNote: {
      mine15: () => "De twee kaarten die je weggooit maken samen 15, in je eigen crib.",
      minePair: () => "En het paar dat je weggooit blijft in je eigen crib.",
      mine5: () => "Een 5 in je eigen crib is goud waard: elke tienkaart maakt er 15 mee.",
      mineRun: () => "Kaarten die zo dicht bij elkaar liggen, kunnen in je eigen crib een reeks vormen.",
      mine: () => "Ze gaan naar je eigen crib, dus er gaat niets verloren.",
      theirsSafe: (c) => `Ze liggen ver uit elkaar, dus ze leveren ${c} heel weinig op.`,
      theirs5: (c) => `Een 5 helpt ${c}, maar de kaarten die je houdt zijn nog meer waard.`,
      theirs: (c) => `Het geeft ${c} een klein voordeel, maar zo is je hand meer waard.`,
    },
    teachPeg: {
      only: () => "Dit is de enige kaart die je kunt spelen zonder over de 31 te gaan.",
      thirtyone: () => "Precies 31: 2 punten!",
      fifteen: () => "De stand wordt 15: 2 punten.",
      pair: () => "Je maakt een paar met hun kaart: 2 punten.",
      pairRoyal: () => "Drie gelijke: 6 punten!",
      double: () => "Vier gelijke: 12 punten!",
      run: (_c, r) => `Je maakt een reeks van ${r}: ${r} punten.`,
      leadLow: () => "Speel een lage kaart uit: met 4 of lager kunnen zij nooit 15 maken.",
      leadPair: () => "Speel uit je paar: maken zij er ook een paar van, dan maak jij drie gelijke voor 6.",
      lead: () => "Een veilige start: zo hebben zij de minste kansen om te scoren.",
      avoid: (c) => `Stand ${c}: je blijft van 5 en 21 af, waar elke tienkaart hen punten zou opleveren.`,
      squeeze: (c) => `Stand ${c}: zo dicht bij 31 dat ze waarschijnlijk Pas moeten zeggen.`,
      safe: (c) => `Stand ${c}: van je kaarten geeft deze hen het minst om mee te scoren.`,
    },
    and: "en",
  },
  sv: {
    help: "Släng 2 kort till kribben och lägg sedan kort i tur och ordning utan att gå över 31: du får poäng för femtonden, par och stegar. Räkna därefter din hand tillsammans med startkortet. Först till 121 vinner.",
    you: "Du",
    cribOf: (n, y) => (y ? "Din krib" : `${possessive(n)} krib`),
    crib: "Krib",
    count: "Räkna",
    starter: "Startkort",
    pickTwo: (c) => `Välj 2 kort till ${c === "Din krib" ? "din krib" : c}.`,
    toCrib: "Till kribben",
    waitThrow: (n) => `Väntar på att ${n} ska slänga…`,
    cutCard: (c) => `Startkortet är ${c}.`,
    heels: (n, y) => (y ? "En knekt vänds upp: His Heels, 2 poäng till dig!" : `En knekt vänds upp: His Heels, 2 poäng till ${n}!`),
    yourTurn: (c) => (c ? `Din tur: summan är ${c}.` : "Din tur: spela ut ett kort."),
    thinking: (n) => `${n} tänker…`,
    tooHigh: (c) => `Då går du över 31: summan är ${c}.`,
    notYet: "Vänta på din tur.",
    saysGo: (n, y) => (y ? "Du kan inte lägga: pass!" : `${n} kan inte lägga: pass!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15 för ${p}`
        : k === "thirtyone"
          ? `31 för ${p}`
          : k === "pair"
            ? n === 2
              ? `Par för ${p}`
              : n === 3
                ? `Triss för ${p}`
                : `Fyrtal för ${p}`
            : `Stege på ${n} för ${p}`,
    go: "Pass",
    goPoint: "1 för pass",
    lastPoint: "1 för sista kortet",
    heelsCall: "His Heels: 2",
    showOf: (n, y, c) => (c ? (y ? "Din krib" : `${possessive(n)} krib`) : y ? "Din hand" : `${possessive(n)} hand`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `Femton ger ${t}`
        : k === "pair"
          ? n === 2
            ? `ett par ger ${t}`
            : n === 3
              ? `en triss ger ${t}`
              : `ett fyrtal ger ${t}`
          : k === "run"
            ? `en stege på ${n} ger ${t}`
            : k === "flush"
              ? `en färg på ${n} kort ger ${t}`
              : `knekt i startkortets färg ger ${t}`,
    nineteen: "Nitton! (Det är cribbage för noll.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "Nästa giv",
    results: "Resultat",
    waitNext: (n) => `Väntar på ${n}…`,
    tapSkip: "Tryck för att räkna snabbare",
    wins: (n) => `${n} vinner!`,
    skunk: (n) => `Skunk! ${n} nådde inte 91.`,
    doubleSkunk: (n) => `Dubbel skunk! ${n} nådde inte ens 61.`,
    skunkLabel: "Skunk",
    doubleSkunkLabel: "Dubbel skunk",
    score: "Poäng",
    deal: "Giver",
    fast: "Snabbt",
    resume: "Välkommen tillbaka! Ditt spel är precis som du lämnade det.",
    board: "Cribbagebräde",
    pegsAt: (n, x) => `${n}: ${x} poäng`,
    teachDiscard: (t, k, now, avg) => `Släng ${t} och behåll ${k}: redan ${now} poäng, i snitt cirka ${avg} efter att startkortet vänts upp.`,
    cribNote: {
      mine15: () => "Kortparet du slänger blir 15 tillsammans, i din egen krib.",
      minePair: () => "Och paret du slänger hamnar i din egen krib.",
      mine5: () => "En femma i din egen krib är guld värd: varje tia och bildkort ger 15 med den.",
      mineRun: () => "Kort som ligger nära varandra kan bli en stege i din egen krib.",
      mine: () => "De går till din egen krib, så inget går förlorat.",
      theirsSafe: (c) => `De ligger långt ifrån varandra, så de ger ${c} väldigt lite.`,
      theirs5: (c) => `En femma hjälper ${c}, men korten du behåller är värda ännu mer.`,
      theirs: (c) => `Det ger ${c} lite, men din hand blir värd mer på det här sättet.`,
    },
    teachPeg: {
      only: () => "Det är det enda kortet du kan lägga utan att gå över 31.",
      thirtyone: () => "Exakt 31: 2 poäng!",
      fifteen: () => "Summan blir 15: 2 poäng.",
      pair: () => "Du parar deras kort: 2 poäng.",
      pairRoyal: () => "Triss: 6 poäng!",
      double: () => "Fyrtal: 12 poäng!",
      run: (_c, r) => `Det blir en stege på ${r}: ${r} poäng.`,
      leadLow: () => "Spela ut ett lågt kort: med 4 eller lägre kan inget de lägger bli 15.",
      leadPair: () => "Spela ut ur ditt par: parar de kortet kan du göra triss för 6 poäng.",
      lead: () => "Ett säkert utspel: det ger dem minst chans att få poäng.",
      avoid: (c) => `Summan ${c}: du undviker 5 och 21, där vilken tia som helst ger dem poäng.`,
      squeeze: (c) => `Summan ${c}: så nära 31 att de troligen måste säga pass.`,
      safe: (c) => `Summan ${c}: av dina kort ger det här dem minst att få poäng med.`,
    },
    and: "och",
  },
  ja: {
    help: "クリブに2枚捨てたら、31を超えないように順番にカードを出し、15・ペア・ランで得点します。そのあとスターターを加えて手札を数えます。先に121点に到達した人の勝ちです。",
    you: "あなた",
    cribOf: (n, y) => (y ? "あなたのクリブ" : `${n}のクリブ`),
    crib: "クリブ",
    count: "カウント",
    starter: "スターター",
    pickTwo: (c) => `${c}に出すカードを2枚選んでください。`,
    toCrib: "クリブへ",
    waitThrow: (n) => `${n}が選んでいます…`,
    cutCard: (c) => `スターターは${c}です。`,
    heels: (n, y) => (y ? "ジャックがめくれました：ヒズヒールズ、あなたに2点！" : `ジャックがめくれました：ヒズヒールズ、${n}に2点！`),
    yourTurn: (c) => (c ? `あなたの番：カウントは${c}です。` : "あなたの番：最初のカードを出してください。"),
    thinking: (n) => `${n}が考え中…`,
    tooHigh: (c) => `31を超えてしまいます：カウントは${c}です。`,
    notYet: "順番をお待ちください。",
    saysGo: (n, y) => (y ? "出せるカードがありません：ゴー！" : `${n}は出せません：ゴー！`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15で${p}点`
        : k === "thirtyone"
          ? `31で${p}点`
          : k === "pair"
            ? n === 2
              ? `ペアで${p}点`
              : n === 3
                ? `スリーカードで${p}点`
                : `フォーカードで${p}点`
            : `${n}枚のランで${p}点`,
    go: "ゴー",
    goPoint: "ゴーで1点",
    lastPoint: "ラストカードで1点",
    heelsCall: "ヒズヒールズ：2点",
    showOf: (n, y, c) => (c ? (y ? "あなたのクリブ" : `${n}のクリブ`) : y ? "あなたの手札" : `${n}の手札`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `15で${t}点`
        : k === "pair"
          ? n === 2
            ? `ペアで${t}点`
            : n === 3
              ? `スリーカードで${t}点`
              : `フォーカードで${t}点`
          : k === "run"
            ? `${n}枚のランで${t}点`
            : k === "flush"
              ? `${n}枚のフラッシュで${t}点`
              : `ヒズノブスで${t}点`,
    nineteen: "ナインティーン！（クリベッジでは0点のことです。）",
    showSum: (w, t) => `${w}：${t}点`,
    nextDeal: "次の配り",
    results: "結果",
    waitNext: (n) => `${n}を待っています…`,
    tapSkip: "タップで早送り",
    wins: (n) => `${n}の勝ち！`,
    skunk: (n) => `スカンク！${n}は91点に届きませんでした。`,
    doubleSkunk: (n) => `ダブルスカンク！${n}は61点にも届きませんでした。`,
    skunkLabel: "スカンク",
    doubleSkunkLabel: "ダブルスカンク",
    score: "スコア",
    deal: "親",
    fast: "早送り",
    resume: "おかえりなさい！ゲームは中断したところから再開できます。",
    board: "クリベッジボード",
    pegsAt: (n, x) => `${n}：${x}点`,
    teachDiscard: (t, k, now, avg) => `${t}を捨てて${k}を残すと、すでに${now}点。カットのあとは平均で約${avg}点になります。`,
    cribNote: {
      mine15: () => "捨てた2枚を合わせると15になり、自分のクリブで得点できます。",
      minePair: () => "しかも、捨てたペアは自分のクリブに残ります。",
      mine5: () => "自分のクリブに5があれば最高です。10の札と組むと、どれも15になります。",
      mineRun: () => "近い数字なら、自分のクリブでランができるかもしれません。",
      mine: () => "自分のクリブに入るので、損はありません。",
      theirsSafe: (c) => `離れた数字なので、${c}にはほとんど得点を与えません。`,
      theirs5: (c) => `5は${c}に有利ですが、手札に残すカードの価値のほうがさらに大きいです。`,
      theirs: (c) => `${c}に少し得点を与えますが、この方が手札の価値は高くなります。`,
    },
    teachPeg: {
      only: () => "31を超えずに出せる、たった1枚のカードです。",
      thirtyone: () => "ちょうど31：2点！",
      fifteen: () => "カウントが15になります：2点。",
      pair: () => "相手のカードとペア：2点。",
      pairRoyal: () => "スリーカード：6点！",
      double: () => "フォーカード：12点！",
      run: (_c, r) => `${r}枚のランになります：${r}点。`,
      leadLow: () => "小さいカードから出しましょう。4以下なら、相手は15を作れません。",
      leadPair: () => "ペアの片方から出しましょう。相手がペアにすれば、スリーカードで6点を狙えます。",
      lead: () => "安全な出し方です。相手が得点できる場面が最も少なくなります。",
      avoid: (c) => `カウント${c}：5と21を避けられます。そこでは10の札で相手に得点されてしまいます。`,
      squeeze: (c) => `カウント${c}：31にとても近いので、相手はゴーになりそうです。`,
      safe: (c) => `カウント${c}：手持ちの中で、相手に最も得点されにくいカードです。`,
    },
    and: "と",
  },
  ko: {
    help: "카드 2장을 크립에 버린 뒤, 31을 넘지 않게 번갈아 카드를 내며 15, 페어, 런으로 점수를 내요. 그다음 스타터 카드와 함께 손패를 계산해요. 121점에 먼저 닿으면 이겨요.",
    you: "나",
    cribOf: (n, y) => (y ? "내 크립" : `${n}의 크립`),
    crib: "크립",
    count: "합계",
    starter: "스타터",
    pickTwo: (c) => `${c === "내 크립" ? "내 크립" : c}에 넣을 카드 2장을 고르세요.`,
    toCrib: "크립으로",
    waitThrow: (n) => `${n}이(가) 버리길 기다리는 중…`,
    cutCard: (c) => `스타터는 ${c}예요.`,
    heels: (n, y) => (y ? "잭이 나왔어요: 히즈 힐즈, 나에게 2점!" : `잭이 나왔어요: 히즈 힐즈, ${n}에게 2점!`),
    yourTurn: (c) => (c ? `내 차례: 합계 ${c}.` : "내 차례: 카드를 먼저 내세요."),
    thinking: (n) => `${n}이(가) 생각 중…`,
    tooHigh: (c) => `31을 넘어요: 지금 합계는 ${c}예요.`,
    notYet: "내 차례를 기다리세요.",
    saysGo: (n, y) => (y ? "낼 수 없어요: 고!" : `${n}이(가) 낼 수 없어요: 고!`),
    call: (k, n, p) =>
      k === "fifteen"
        ? `15, ${p} 점수`
        : k === "thirtyone"
          ? `31, ${p} 점수`
          : k === "pair"
            ? n === 2
              ? `페어, ${p} 점수`
              : n === 3
                ? `트리플, ${p} 점수`
                : `포카드, ${p} 점수`
            : `${n}장 런, ${p} 점수`,
    go: "고",
    goPoint: "고 1점",
    lastPoint: "마지막 카드 1점",
    heelsCall: "히즈 힐즈: 2점",
    showOf: (n, y, c) => (c ? (y ? "내 크립" : `${n}의 크립`) : y ? "내 손패" : `${n}의 손패`),
    line: (k, n, t) =>
      k === "fifteen"
        ? `15 합계 ${t}`
        : k === "pair"
          ? n === 2
            ? `페어 합계 ${t}`
            : n === 3
              ? `트리플 합계 ${t}`
              : `포카드 합계 ${t}`
          : k === "run"
            ? `${n}장 런 합계 ${t}`
            : k === "flush"
              ? `${n}장 플러시 합계 ${t}`
              : `히즈 놉스 합계 ${t}`,
    nineteen: "나인틴! (크리비지에서 0점이라는 뜻이에요.)",
    showSum: (w, t) => `${w}: ${t}`,
    nextDeal: "다음 딜",
    results: "결과",
    waitNext: (n) => `${n} 기다리는 중…`,
    tapSkip: "눌러서 빨리 세기",
    wins: (n) => `${n} 승리!`,
    skunk: (n) => `스컹크! ${n}이(가) 91점에 못 닿았어요.`,
    doubleSkunk: (n) => `더블 스컹크! ${n}이(가) 61점에도 못 닿았어요.`,
    skunkLabel: "스컹크",
    doubleSkunkLabel: "더블 스컹크",
    score: "점수",
    deal: "딜",
    fast: "빠르게",
    resume: "다시 왔네요! 하던 게임 그대로예요.",
    board: "크리비지 판",
    pegsAt: (n, x) => `${n}: ${x}점`,
    teachDiscard: (t, k, now, avg) => `${t}을(를) 버리고 ${k}을(를) 남기세요: 이미 ${now}점, 스타터 뒤 평균 약 ${avg}점.`,
    cribNote: {
      mine15: () => "버리는 두 장이 합쳐서 15가 되고, 내 크립에 들어가요.",
      minePair: () => "버리는 페어도 내 크립에 남아요.",
      mine5: () => "내 크립의 5는 보물이에요. 10짜리 카드면 무엇이든 15가 돼요.",
      mineRun: () => "이렇게 가까운 카드는 내 크립에서 런이 될 수 있어요.",
      mine: () => "내 크립으로 가니 잃는 게 없어요.",
      theirsSafe: (c) => `서로 멀리 떨어진 카드라 ${c}에게 주는 게 거의 없어요.`,
      theirs5: (c) => `5는 ${c}에게 도움이 되지만, 남기는 카드가 그보다 더 가치 있어요.`,
      theirs: (c) => `${c}에게 조금 주긴 하지만 이렇게 하면 손패가 더 가치 있어요.`,
    },
    teachPeg: {
      only: () => "31을 넘지 않고 낼 수 있는 카드는 이것뿐이에요.",
      thirtyone: () => "딱 31: 2점!",
      fifteen: () => "합계가 15가 돼요: 2점.",
      pair: () => "상대 카드와 페어: 2점.",
      pairRoyal: () => "트리플: 6점!",
      double: () => "포카드: 12점!",
      run: (_c, r) => `${r}장 런이 돼요: ${r}점.`,
      leadLow: () => "낮은 카드를 먼저 내세요. 4 이하면 상대가 뭘 내도 15를 못 만들어요.",
      leadPair: () => "페어 중 하나를 먼저 내세요. 상대가 페어를 맞추면 트리플로 6점을 낼 수 있어요.",
      lead: () => "안전한 첫 수예요. 상대가 점수를 낼 방법이 가장 적어요.",
      avoid: (c) => `합계 ${c}: 10짜리 카드로 상대가 점수를 내는 5와 21을 피해요.`,
      squeeze: (c) => `합계 ${c}: 31에 아주 가까워서 상대가 고를 외쳐야 할 거예요.`,
      safe: (c) => `합계 ${c}: 내 카드 중 상대에게 점수 기회를 가장 적게 줘요.`,
    },
    and: "그리고",
  },
};
