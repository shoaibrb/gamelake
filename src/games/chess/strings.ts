import type { Locale } from "@/lib/i18n";
import type { Lesson } from "./engine";

/** Chess text for online tables (the rest lives in shared/gameStrings `extra.chess`). */
export type ChessOnlineStrings = {
  /** A new online round: which colour you have. */
  youWhite: string;
  youBlack: string;
};

export const chessOnline: Record<Locale, ChessOnlineStrings> = {
  en: {
    youWhite: "You've got white this round, so you open.",
    youBlack: "You've got black this round. White moves first, then it's you.",
  },
  es: {
    youWhite: "Esta vez llevas blancas, así que abres tú.",
    youBlack: "Esta vez llevas negras. Mueven primero las blancas y luego tú.",
  },
  pt: {
    youWhite: "Nesta rodada você está de brancas e faz o primeiro lance.",
    youBlack: "Nesta rodada você está de pretas. As brancas começam, depois é sua vez.",
  },
  tr: {
    youWhite: "Bu el beyazlar sende, ilk hamleyi sen yapıyorsun.",
    youBlack: "Bu el siyahlar sende. Önce beyaz oynar, sonra sıra sende.",
  },
  fr: {
    youWhite: "Vous avez les blancs cette manche : à vous d'ouvrir.",
    youBlack: "Vous avez les noirs cette manche. Les blancs jouent d'abord, puis c'est à vous.",
  },
  de: {
    youWhite: "Diese Runde hast du Weiß und eröffnest.",
    youBlack: "Diese Runde hast du Schwarz. Weiß zieht zuerst, dann bist du dran.",
  },
  it: {
    youWhite: "In questa partita hai il bianco, quindi apri tu.",
    youBlack: "In questa partita hai il nero. Muove prima il bianco, poi tocca a te.",
  },
  pl: {
    youWhite: "Grasz białymi, więc zaczynasz.",
    youBlack: "Grasz czarnymi. Białe zaczynają, potem ty.",
  },
  nl: {
    youWhite: "Je hebt deze ronde wit, dus jij opent.",
    youBlack: "Je hebt deze ronde zwart. Wit begint, daarna ben jij aan de beurt.",
  },
  sv: {
    youWhite: "Du har vitt den här omgången, så du börjar.",
    youBlack: "Du har svart den här omgången. Vit drar först, sedan är det din tur.",
  },
  ja: {
    youWhite: "今回はあなたが白です。先手でスタートしましょう。",
    youBlack: "今回はあなたが黒です。まず白が動いて、そのあとがあなたの番です。",
  },
  ko: {
    youWhite: "이번 판은 흰색이라 먼저 시작해요.",
    youBlack: "이번 판은 검은색이에요. 흰색이 먼저 두고 그다음 내 차례예요.",
  },
};

/** Board controls and labels. */
export type ChessUi = {
  you: string;
  flip: string;
  moves: string;
  evalBar: (v: string) => string;
  offerDraw: string;
  drawOffered: string;
  resign: string;
  sure: string;
  accept: string;
  decline: string;
  drawOfferFrom: (name: string) => string;
  hopAccepts: string;
  hopDeclines: string;
  hopTooEarly: string;
  youResigned: string;
  resigned: (name: string) => string;
  drawAgreed: string;
  youOutOfTime: string;
  outOfTime: (name: string) => string;
  wins: (name: string) => string;
  noClock: string;
  clock: (min: number, inc: number) => string;
  review: string;
  reviewing: (pct: number) => string;
  accuracy: string;
  kinds: { best: string; good: string; inaccuracy: string; mistake: string; blunder: string };
  said: { best: (m: string) => string; good: (m: string) => string; inaccuracy: (m: string) => string; mistake: (m: string) => string; blunder: (m: string) => string };
  better: (m: string) => string;
  first: string;
  prev: string;
  next: string;
  last: string;
  done: string;
  /** the start screen (approved mockup, 30 Nov 2026) and the side column */
  playWhite: string;
  tapHint: string;
  clockLabel: string;
  opening: string;
  twoHere: string;
  getCode: string;
};

export const chessUi: Record<Locale, ChessUi> = {
  en: {
    you: "You", flip: "Flip board", moves: "Moves", evalBar: (v) => `Position: ${v} (plus is good for white)`,
    offerDraw: "Offer draw", drawOffered: "Draw offered", resign: "Resign", sure: "Sure? Tap again", accept: "Accept", decline: "Decline",
    drawOfferFrom: (n) => `${n} offers a draw`,
    hopAccepts: "A draw? Sure, let's shake on it!", hopDeclines: "No thanks, I still think I can win!", hopTooEarly: "A draw already? We've hardly started. Let's play on!",
    youResigned: "You resigned", resigned: (n) => `${n} resigned`, drawAgreed: "Draw agreed",
    youOutOfTime: "You ran out of time", outOfTime: (n) => `${n} ran out of time`, wins: (n) => `${n} wins!`,
    noClock: "No clock", clock: (m, i) => (i ? `${m} + ${i}` : `${m} min`),
    review: "Game review", reviewing: (p) => `Hops is looking at your game… ${p}%`, accuracy: "Accuracy",
    kinds: { best: "Best", good: "Good", inaccuracy: "Inaccuracy", mistake: "Mistake", blunder: "Blunder" },
    said: {
      best: (m) => `${m} was the best move!`,
      good: (m) => `${m} was a good move.`,
      inaccuracy: (m) => `${m} was a little inaccurate.`,
      mistake: (m) => `${m} was a mistake.`,
      blunder: (m) => `${m} was a blunder!`,
    },
    better: (m) => `Better was ${m}.`,
    first: "First move", prev: "Previous move", next: "Next move", last: "Last move", done: "Done",
    playWhite: "You play white", tapHint: "Tap a piece, then a highlighted square, or drag it there.", clockLabel: "Clock", opening: "Opening", twoHere: "2 players on this device", getCode: "Get a code",
  },
  es: {
    you: "Tú", flip: "Girar tablero", moves: "Jugadas", evalBar: (v) => `Posición: ${v} (más es bueno para las blancas)`,
    offerDraw: "Ofrecer tablas", drawOffered: "Tablas ofrecidas", resign: "Rendirse", sure: "¿Seguro? Toca otra vez", accept: "Aceptar", decline: "Rechazar",
    drawOfferFrom: (n) => `Oferta de tablas: ${n}`,
    hopAccepts: "¿Tablas? ¡Claro, choquemos la mano!", hopDeclines: "No, gracias, ¡todavía creo que puedo ganar!", hopTooEarly: "¿Tablas ya? Si apenas empezamos. ¡Sigamos jugando!",
    youResigned: "Te rendiste", resigned: (n) => `Rendición: ${n}`, drawAgreed: "Tablas de mutuo acuerdo",
    youOutOfTime: "Se te acabó el tiempo", outOfTime: (n) => `Sin tiempo: ${n}`, wins: (n) => `¡Victoria: ${n}!`,
    noClock: "Sin reloj", clock: (m, i) => (i ? `${m} + ${i}` : `${m} min`),
    review: "Revisar partida", reviewing: (p) => `Hops está revisando tu partida… ${p}%`, accuracy: "Precisión",
    kinds: { best: "Mejor", good: "Buena", inaccuracy: "Imprecisión", mistake: "Error", blunder: "Error grave" },
    said: {
      best: (m) => `¡${m} fue la mejor jugada!`,
      good: (m) => `${m} fue una buena jugada.`,
      inaccuracy: (m) => `${m} fue un poco imprecisa.`,
      mistake: (m) => `${m} fue un error.`,
      blunder: (m) => `¡${m} fue un error grave!`,
    },
    better: (m) => `Era mejor ${m}.`,
    first: "Primera jugada", prev: "Jugada anterior", next: "Jugada siguiente", last: "Última jugada", done: "Listo",
    playWhite: "Juegas con blancas", tapHint: "Toca una pieza y luego una casilla marcada, o arrástrala.", clockLabel: "Reloj", opening: "Apertura", twoHere: "2 jugadores en este dispositivo", getCode: "Obtener un código",
  },
  pt: {
    you: "Você", flip: "Virar tabuleiro", moves: "Lances", evalBar: (v) => `Posição: ${v} (mais é bom para as brancas)`,
    offerDraw: "Propor empate", drawOffered: "Empate proposto", resign: "Desistir", sure: "Certeza? Toque de novo", accept: "Aceitar", decline: "Recusar",
    drawOfferFrom: (n) => `Proposta de empate: ${n}`,
    hopAccepts: "Empate? Claro, vamos apertar as mãos!", hopDeclines: "Não, obrigado, ainda acho que posso ganhar!", hopTooEarly: "Empate já? Mal começamos. Vamos continuar!",
    youResigned: "Você desistiu", resigned: (n) => `Desistência: ${n}`, drawAgreed: "Empate combinado",
    youOutOfTime: "Seu tempo acabou", outOfTime: (n) => `Tempo esgotado: ${n}`, wins: (n) => `Vitória: ${n}!`,
    noClock: "Sem relógio", clock: (m, i) => (i ? `${m} + ${i}` : `${m} min`),
    review: "Revisar partida", reviewing: (p) => `Hops está revisando sua partida… ${p}%`, accuracy: "Precisão",
    kinds: { best: "Melhor", good: "Bom", inaccuracy: "Imprecisão", mistake: "Erro", blunder: "Erro grave" },
    said: {
      best: (m) => `${m} foi o melhor lance!`,
      good: (m) => `${m} foi um bom lance.`,
      inaccuracy: (m) => `${m} foi um pouco impreciso.`,
      mistake: (m) => `${m} foi um erro.`,
      blunder: (m) => `${m} foi um erro grave!`,
    },
    better: (m) => `Melhor era ${m}.`,
    first: "Primeiro lance", prev: "Lance anterior", next: "Próximo lance", last: "Último lance", done: "Pronto",
    playWhite: "Você joga de brancas", tapHint: "Toque numa peça e depois numa casa destacada, ou arraste-a.", clockLabel: "Relógio", opening: "Abertura", twoHere: "2 jogadores neste aparelho", getCode: "Pegar um código",
  },
  tr: {
    you: "Sen", flip: "Tahtayı çevir", moves: "Hamleler", evalBar: (v) => `Konum: ${v} (artı beyaz için iyi)`,
    offerDraw: "Beraberlik teklif et", drawOffered: "Beraberlik teklif edildi", resign: "Terk et", sure: "Emin misin? Tekrar dokun", accept: "Kabul et", decline: "Reddet",
    drawOfferFrom: (n) => `${n} beraberlik teklif ediyor`,
    hopAccepts: "Beraberlik mi? Olur, el sıkışalım!", hopDeclines: "Yok, sağ ol, hâlâ kazanabileceğimi düşünüyorum!", hopTooEarly: "Şimdiden beraberlik mi? Daha yeni başladık. Oynamaya devam!",
    youResigned: "Oyunu terk ettin", resigned: (n) => `${n} oyunu terk etti`, drawAgreed: "Anlaşmalı beraberlik",
    youOutOfTime: "Süren bitti", outOfTime: (n) => `${n} için süre bitti`, wins: (n) => `${n} kazandı!`,
    noClock: "Saat yok", clock: (m, i) => (i ? `${m} + ${i}` : `${m} dk`),
    review: "Oyun analizi", reviewing: (p) => `Hops oyununa bakıyor… %${p}`, accuracy: "İsabet",
    kinds: { best: "En iyi", good: "İyi", inaccuracy: "Kusur", mistake: "Hata", blunder: "Büyük hata" },
    said: {
      best: (m) => `${m} en iyi hamleydi!`,
      good: (m) => `${m} iyi bir hamleydi.`,
      inaccuracy: (m) => `${m} biraz kusurluydu.`,
      mistake: (m) => `${m} bir hataydı.`,
      blunder: (m) => `${m} büyük bir hataydı!`,
    },
    better: (m) => `${m} daha iyiydi.`,
    first: "İlk hamle", prev: "Önceki hamle", next: "Sonraki hamle", last: "Son hamle", done: "Tamam",
    playWhite: "Beyazlarla oynuyorsun", tapHint: "Bir taşa, sonra işaretli bir kareye dokun ya da taşı sürükle.", clockLabel: "Saat", opening: "Açılış", twoHere: "Bu cihazda 2 oyuncu", getCode: "Kod al",
  },
  fr: {
    you: "Vous", flip: "Retourner", moves: "Coups", evalBar: (v) => `Position : ${v} (plus est bon pour les blancs)`,
    offerDraw: "Proposer nulle", drawOffered: "Nulle proposée", resign: "Abandonner", sure: "Sûr ? Touchez encore", accept: "Accepter", decline: "Refuser",
    drawOfferFrom: (n) => `Proposition de nulle : ${n}`,
    hopAccepts: "Nulle ? D'accord, serrons-nous la main !", hopDeclines: "Non merci, je pense encore pouvoir gagner !", hopTooEarly: "Déjà nulle ? On vient à peine de commencer. On continue !",
    youResigned: "Vous avez abandonné", resigned: (n) => `Abandon : ${n}`, drawAgreed: "Nulle par accord mutuel",
    youOutOfTime: "Votre temps est écoulé", outOfTime: (n) => `Temps écoulé : ${n}`, wins: (n) => `Victoire : ${n} !`,
    noClock: "Sans pendule", clock: (m, i) => (i ? `${m} + ${i}` : `${m} min`),
    review: "Analyse de la partie", reviewing: (p) => `Hops regarde votre partie… ${p} %`, accuracy: "Précision",
    kinds: { best: "Meilleur", good: "Bon", inaccuracy: "Imprécision", mistake: "Erreur", blunder: "Gaffe" },
    said: {
      best: (m) => `${m} était le meilleur coup !`,
      good: (m) => `${m} était un bon coup.`,
      inaccuracy: (m) => `${m} était un peu imprécis.`,
      mistake: (m) => `${m} était une erreur.`,
      blunder: (m) => `${m} était une gaffe !`,
    },
    better: (m) => `${m} était meilleur.`,
    first: "Premier coup", prev: "Coup précédent", next: "Coup suivant", last: "Dernier coup", done: "Terminé",
    playWhite: "Vous jouez les blancs", tapHint: "Touchez une pièce, puis une case en surbrillance, ou faites-la glisser.", clockLabel: "Pendule", opening: "Ouverture", twoHere: "2 joueurs sur cet appareil", getCode: "Obtenir un code",
  },
  de: {
    you: "Du", flip: "Brett drehen", moves: "Züge", evalBar: (v) => `Stellung: ${v} (plus ist gut für Weiß)`,
    offerDraw: "Remis anbieten", drawOffered: "Remis angeboten", resign: "Aufgeben", sure: "Sicher? Nochmal tippen", accept: "Annehmen", decline: "Ablehnen",
    drawOfferFrom: (n) => `${n} bietet Remis an`,
    hopAccepts: "Remis? Klar, Hand drauf!", hopDeclines: "Nein danke, ich glaube, ich kann noch gewinnen!", hopTooEarly: "Schon Remis? Wir haben doch gerade erst angefangen. Weiterspielen!",
    youResigned: "Du hast aufgegeben", resigned: (n) => `${n} hat aufgegeben`, drawAgreed: "Remis vereinbart",
    youOutOfTime: "Deine Zeit ist abgelaufen", outOfTime: (n) => `Zeit abgelaufen für ${n}`, wins: (n) => `${n} gewinnt!`,
    noClock: "Ohne Uhr", clock: (m, i) => (i ? `${m} + ${i}` : `${m} Min.`),
    review: "Partieanalyse", reviewing: (p) => `Hops schaut sich deine Partie an… ${p} %`, accuracy: "Genauigkeit",
    kinds: { best: "Bester", good: "Gut", inaccuracy: "Ungenau", mistake: "Fehler", blunder: "Patzer" },
    said: {
      best: (m) => `${m} war der beste Zug!`,
      good: (m) => `${m} war ein guter Zug.`,
      inaccuracy: (m) => `${m} war etwas ungenau.`,
      mistake: (m) => `${m} war ein Fehler.`,
      blunder: (m) => `${m} war ein Patzer!`,
    },
    better: (m) => `Besser war ${m}.`,
    first: "Erster Zug", prev: "Vorheriger Zug", next: "Nächster Zug", last: "Letzter Zug", done: "Fertig",
    playWhite: "Du spielst Weiß", tapHint: "Tippe eine Figur an, dann ein markiertes Feld, oder zieh sie dorthin.", clockLabel: "Uhr", opening: "Eröffnung", twoHere: "2 Spieler an diesem Gerät", getCode: "Code holen",
  },
  it: {
    you: "Tu", flip: "Ruota scacchiera", moves: "Mosse", evalBar: (v) => `Posizione: ${v} (il più va bene per il bianco)`,
    offerDraw: "Offri patta", drawOffered: "Patta offerta", resign: "Abbandona", sure: "Sicuro? Tocca ancora", accept: "Accetta", decline: "Rifiuta",
    drawOfferFrom: (n) => `${n} offre la patta`,
    hopAccepts: "Una patta? Certo, stringiamoci la mano!", hopDeclines: "No grazie, credo ancora di poter vincere!", hopTooEarly: "Già una patta? Abbiamo appena iniziato. Continuiamo a giocare!",
    youResigned: "Hai abbandonato", resigned: (n) => `${n} ha abbandonato`, drawAgreed: "Patta concordata",
    youOutOfTime: "Hai finito il tempo", outOfTime: (n) => `${n} ha finito il tempo`, wins: (n) => `${n} vince!`,
    noClock: "Senza orologio", clock: (m, i) => (i ? `${m} + ${i}` : `${m} min`),
    review: "Analisi della partita", reviewing: (p) => `Hops sta guardando la tua partita… ${p}%`, accuracy: "Precisione",
    kinds: { best: "Migliore", good: "Buona", inaccuracy: "Imprecisione", mistake: "Errore", blunder: "Svista" },
    said: {
      best: (m) => `${m} era la mossa migliore!`,
      good: (m) => `${m} era una buona mossa.`,
      inaccuracy: (m) => `${m} era un po’ imprecisa.`,
      mistake: (m) => `${m} era un errore.`,
      blunder: (m) => `${m} era una svista!`,
    },
    better: (m) => `Meglio era ${m}.`,
    first: "Prima mossa", prev: "Mossa precedente", next: "Mossa successiva", last: "Ultima mossa", done: "Fatto",
    playWhite: "Giochi con il bianco", tapHint: "Tocca un pezzo, poi una casella evidenziata, oppure trascinalo lì.", clockLabel: "Orologio", opening: "Apertura", twoHere: "2 giocatori su questo dispositivo", getCode: "Ottieni un codice",
  },
  pl: {
    you: "Ty", flip: "Obróć planszę", moves: "Ruchy", evalBar: (v) => `Pozycja: ${v} (plus to przewaga białych)`,
    offerDraw: "Zaproponuj remis", drawOffered: "Remis zaproponowany", resign: "Poddaj się", sure: "Na pewno? Dotknij jeszcze raz", accept: "Przyjmij", decline: "Odrzuć",
    drawOfferFrom: (n) => `${n} proponuje remis`,
    hopAccepts: "Remis? Jasne, przybijamy piątkę!", hopDeclines: "Nie, dzięki, nadal myślę, że mogę wygrać!", hopTooEarly: "Remis już teraz? Ledwo zaczęliśmy. Grajmy dalej!",
    youResigned: "Poddajesz się", resigned: (n) => `${n} poddaje się`, drawAgreed: "Remis za zgodą",
    youOutOfTime: "Skończył ci się czas", outOfTime: (n) => `${n}: koniec czasu`, wins: (n) => `${n} wygrywa!`,
    noClock: "Bez zegara", clock: (m, i) => (i ? `${m} + ${i}` : `${m} min`),
    review: "Analiza partii", reviewing: (p) => `Hops analizuje twoją partię… ${p}%`, accuracy: "Celność",
    kinds: { best: "Najlepszy", good: "Dobry", inaccuracy: "Niedokładność", mistake: "Błąd", blunder: "Wielki błąd" },
    said: {
      best: (m) => `${m} to najlepszy ruch!`,
      good: (m) => `${m} to dobry ruch.`,
      inaccuracy: (m) => `Ruch ${m} był trochę niedokładny.`,
      mistake: (m) => `Ruch ${m} był błędem.`,
      blunder: (m) => `Ruch ${m} był wielkim błędem!`,
    },
    better: (m) => `Lepszy był ruch ${m}.`,
    first: "Pierwszy ruch", prev: "Poprzedni ruch", next: "Następny ruch", last: "Ostatni ruch", done: "Gotowe",
    playWhite: "Grasz białymi", tapHint: "Dotknij figury, potem podświetlonego pola, albo przeciągnij ją tam.", clockLabel: "Zegar", opening: "Debiut", twoHere: "2 graczy na tym urządzeniu", getCode: "Pobierz kod",
  },
  nl: {
    you: "Jij", flip: "Bord draaien", moves: "Zetten", evalBar: (v) => `Stelling: ${v} (plus is goed voor wit)`,
    offerDraw: "Remise aanbieden", drawOffered: "Remise aangeboden", resign: "Opgeven", sure: "Zeker? Tik nogmaals", accept: "Accepteren", decline: "Weigeren",
    drawOfferFrom: (n) => `${n} biedt remise aan`,
    hopAccepts: "Remise? Vooruit, hand erop!", hopDeclines: "Nee, bedankt. Ik denk nog te kunnen winnen!", hopTooEarly: "Nu al remise? We zijn nog maar net begonnen. Speel door!",
    youResigned: "Je hebt opgegeven", resigned: (n) => `${n} heeft opgegeven`, drawAgreed: "Remise afgesproken",
    youOutOfTime: "Je tijd is op", outOfTime: (n) => `De tijd van ${n} is op`, wins: (n) => `${n} wint!`,
    noClock: "Geen klok", clock: (m, i) => (i ? `${m} + ${i}` : `${m} min`),
    review: "Partijanalyse", reviewing: (p) => `Hops bekijkt je partij… ${p}%`, accuracy: "Nauwkeurigheid",
    kinds: { best: "Beste", good: "Goed", inaccuracy: "Onnauwkeurig", mistake: "Fout", blunder: "Blunder" },
    said: {
      best: (m) => `${m} was de beste zet!`,
      good: (m) => `${m} was een goede zet.`,
      inaccuracy: (m) => `${m} was een beetje onnauwkeurig.`,
      mistake: (m) => `${m} was een fout.`,
      blunder: (m) => `${m} was een blunder!`,
    },
    better: (m) => `Beter was ${m}.`,
    first: "Eerste zet", prev: "Vorige zet", next: "Volgende zet", last: "Laatste zet", done: "Klaar",
    playWhite: "Jij speelt met wit", tapHint: "Tik op een stuk en dan op een gemarkeerd vakje, of sleep het erheen.", clockLabel: "Klok", opening: "Opening", twoHere: "2 spelers op dit apparaat", getCode: "Code krijgen",
  },
  sv: {
    you: "Du", flip: "Vänd brädet", moves: "Drag", evalBar: (v) => `Ställning: ${v} (plus är bra för vit)`,
    offerDraw: "Erbjud remi", drawOffered: "Remi erbjuden", resign: "Ge upp", sure: "Säker? Tryck igen", accept: "Acceptera", decline: "Avböj",
    drawOfferFrom: (n) => `${n} erbjuder remi`,
    hopAccepts: "Remi? Visst, vi tar i hand på det!", hopDeclines: "Nej tack, jag tror fortfarande att jag kan vinna!", hopTooEarly: "Remi redan? Vi har ju knappt börjat. Vi spelar vidare!",
    youResigned: "Du gav upp", resigned: (n) => `${n} gav upp`, drawAgreed: "Överenskommen remi",
    youOutOfTime: "Din tid tog slut", outOfTime: (n) => `Tiden tog slut för ${n}`, wins: (n) => `${n} vinner!`,
    noClock: "Ingen klocka", clock: (m, i) => (i ? `${m} + ${i}` : `${m} min`),
    review: "Granska partiet", reviewing: (p) => `Hops tittar på ditt parti… ${p}%`, accuracy: "Precision",
    kinds: { best: "Bäst", good: "Bra", inaccuracy: "Oprecist", mistake: "Misstag", blunder: "Blunder" },
    said: {
      best: (m) => `${m} var det bästa draget!`,
      good: (m) => `${m} var ett bra drag.`,
      inaccuracy: (m) => `${m} var lite oprecist.`,
      mistake: (m) => `${m} var ett misstag.`,
      blunder: (m) => `${m} var en blunder!`,
    },
    better: (m) => `Bättre var ${m}.`,
    first: "Första draget", prev: "Föregående drag", next: "Nästa drag", last: "Sista draget", done: "Klar",
    playWhite: "Du spelar vit", tapHint: "Tryck på en pjäs och sedan på en markerad ruta, eller dra dit den.", clockLabel: "Klocka", opening: "Öppning", twoHere: "2 spelare på den här enheten", getCode: "Hämta en kod",
  },
  ja: {
    you: "あなた", flip: "盤を反転", moves: "手順", evalBar: (v) => `形勢：${v}（プラスは白が有利）`,
    offerDraw: "引き分けを提案", drawOffered: "提案済み", resign: "投了", sure: "本当に？もう一度タップ", accept: "受ける", decline: "断る",
    drawOfferFrom: (n) => `${n}が引き分けを提案しています`,
    hopAccepts: "引き分け？いいね、握手しよう！", hopDeclines: "ううん、まだ勝てる気がするからやめとくよ！", hopTooEarly: "もう引き分け？まだ始まったばかりだよ。続けよう！",
    youResigned: "あなたが投了しました", resigned: (n) => `${n}が投了しました`, drawAgreed: "引き分けが成立しました",
    youOutOfTime: "あなたの時間切れです", outOfTime: (n) => `${n}の時間切れです`, wins: (n) => `${n}の勝ち！`,
    noClock: "時計なし", clock: (m, i) => (i ? `${m}分+${i}秒` : `${m}分`),
    review: "対局を振り返る", reviewing: (p) => `Hopsがあなたの対局を見ています… ${p}%`, accuracy: "正確さ",
    kinds: { best: "最善手", good: "好手", inaccuracy: "疑問手", mistake: "悪手", blunder: "大悪手" },
    said: {
      best: (m) => `${m}は最善手でした！`,
      good: (m) => `${m}は好手でした。`,
      inaccuracy: (m) => `${m}は少し疑問が残る手でした。`,
      mistake: (m) => `${m}は悪手でした。`,
      blunder: (m) => `${m}は大悪手でした！`,
    },
    better: (m) => `おすすめは${m}でした。`,
    first: "最初の手", prev: "前の手", next: "次の手", last: "最後の手", done: "完了",
    playWhite: "あなたは白", tapHint: "駒をタップして、光っているマスをタップします。ドラッグでも動かせます。", clockLabel: "持ち時間", opening: "定跡", twoHere: "この端末で2人で遊ぶ", getCode: "コードを受け取る",
  },
  ko: {
    you: "나", flip: "판 뒤집기", moves: "기보", evalBar: (v) => `형세: ${v} (플러스면 흰색 유리)`,
    offerDraw: "무승부 제안", drawOffered: "무승부 제안함", resign: "기권", sure: "정말요? 한 번 더 누르세요", accept: "수락", decline: "거절",
    drawOfferFrom: (n) => `${n}님이 무승부를 제안했어요`,
    hopAccepts: "무승부? 좋아, 악수하자!", hopDeclines: "고맙지만 아직 이길 수 있을 것 같아!", hopTooEarly: "벌써 무승부? 이제 막 시작했잖아. 계속하자!",
    youResigned: "기권했어요", resigned: (n) => `${n}님이 기권했어요`, drawAgreed: "합의 무승부",
    youOutOfTime: "시간이 다 됐어요", outOfTime: (n) => `${n}님의 시간이 다 됐어요`, wins: (n) => `${n} 승리!`,
    noClock: "시간제한 없음", clock: (m, i) => (i ? `${m} + ${i}` : `${m}분`),
    review: "대국 리뷰", reviewing: (p) => `홉스가 대국을 살펴보는 중… ${p}%`, accuracy: "정확도",
    kinds: { best: "최선", good: "좋음", inaccuracy: "부정확", mistake: "실수", blunder: "대실수" },
    said: {
      best: (m) => `${m}은(는) 최선의 수였어요!`,
      good: (m) => `${m}은(는) 좋은 수였어요.`,
      inaccuracy: (m) => `${m}은(는) 조금 부정확했어요.`,
      mistake: (m) => `${m}은(는) 실수였어요.`,
      blunder: (m) => `${m}은(는) 대실수였어요!`,
    },
    better: (m) => `${m}이(가) 더 좋았어요.`,
    first: "처음 수", prev: "이전 수", next: "다음 수", last: "마지막 수", done: "완료",
    playWhite: "나는 흰색", tapHint: "말을 누르고 표시된 칸을 누르거나 끌어 옮기세요.", clockLabel: "시계", opening: "오프닝", twoHere: "이 기기에서 2명이 하기", getCode: "코드 받기",
  },
};

/** "Teach me": the explanation for a suggested move. Pieces come as lowercase letters (p n b r q k). */
/** Why a move was better or worse (Stockfish's reasons), in plain words. */
export type ChessWhy = {
  mate: (n: number) => string;
  allowed: (n: number) => string;
  wins: (p: number) => string;
  loses: (p: number) => string;
};
export const chessWhy: Record<Locale, ChessWhy> = {
  en: {
    mate: (n) => (n === 1 ? "It is checkmate." : `It forces checkmate in ${n} moves.`),
    allowed: (n) => (n === 1 ? "That allows checkmate next move." : `That lets your opponent force checkmate in ${n} moves.`),
    wins: (p) => `It wins ${p} points of material.`,
    loses: (p) => `It loses ${p} points of material.`,
  },
  es: {
    mate: (n) => (n === 1 ? "Es jaque mate." : `Fuerza jaque mate en ${n} jugadas.`),
    allowed: (n) => (n === 1 ? "Eso permite jaque mate en la siguiente jugada." : `Eso deja que tu rival fuerce jaque mate en ${n} jugadas.`),
    wins: (p) => `Gana ${p} puntos de material.`,
    loses: (p) => `Pierde ${p} puntos de material.`,
  },
  pt: {
    mate: (n) => (n === 1 ? "É xeque-mate." : `Força xeque-mate em ${n} lances.`),
    allowed: (n) => (n === 1 ? "Isso permite xeque-mate no próximo lance." : `Isso deixa o adversário forçar xeque-mate em ${n} lances.`),
    wins: (p) => `Ganha ${p} pontos de material.`,
    loses: (p) => `Perde ${p} pontos de material.`,
  },
  tr: {
    mate: (n) => (n === 1 ? "Bu bir şah mat." : `${n} hamlede şah mat zorlar.`),
    allowed: (n) => (n === 1 ? "Bu, bir sonraki hamlede şah mata izin verir." : `Bu, rakibinin ${n} hamlede şah mat zorlamasına izin verir.`),
    wins: (p) => `${p} puanlık materyal kazandırır.`,
    loses: (p) => `${p} puanlık materyal kaybettirir.`,
  },
  fr: {
    mate: (n) => (n === 1 ? "C'est échec et mat." : `Il force l'échec et mat en ${n} coups.`),
    allowed: (n) => (n === 1 ? "Cela permet l'échec et mat au coup suivant." : `Cela permet à l'adversaire de forcer l'échec et mat en ${n} coups.`),
    wins: (p) => `Il gagne ${p} points de matériel.`,
    loses: (p) => `Il fait perdre ${p} points de matériel.`,
  },
  de: {
    mate: (n) => (n === 1 ? "Das ist Schachmatt." : `Es erzwingt Schachmatt in ${n} Zügen.`),
    allowed: (n) => (n === 1 ? "Das erlaubt im nächsten Zug Schachmatt." : `Das erlaubt deinem Gegner, in ${n} Zügen Schachmatt zu erzwingen.`),
    wins: (p) => `Es gewinnt Material im Wert von ${p} Punkten.`,
    loses: (p) => `Es verliert Material im Wert von ${p} Punkten.`,
  },
  pl: {
    mate: (n) => (n === 1 ? "To jest mat." : `Wymusza mata w ${n} ruchach.`),
    allowed: (n) => (n === 1 ? "To pozwala na mata w następnym ruchu." : `To pozwala przeciwnikowi wymusić mata w ${n} ruchach.`),
    wins: (p) => `Wygrywa materiał wartości ${p} punktów.`,
    loses: (p) => `Traci materiał wartości ${p} punktów.`,
  },
  it: {
    mate: (n) => (n === 1 ? "È scacco matto." : `Forza lo scacco matto in ${n} mosse.`),
    allowed: (n) => (n === 1 ? "Questo permette lo scacco matto alla mossa dopo." : `Questo permette all'avversario di forzare lo scacco matto in ${n} mosse.`),
    wins: (p) => `Guadagna ${p} punti di materiale.`,
    loses: (p) => `Fa perdere ${p} punti di materiale.`,
  },
  nl: {
    mate: (n) => (n === 1 ? "Dit is schaakmat." : `Hiermee forceer je schaakmat in ${n} zetten.`),
    allowed: (n) => (n === 1 ? "Daarmee kan je tegenstander volgende zet schaakmat zetten." : `Daarmee kan je tegenstander schaakmat forceren in ${n} zetten.`),
    wins: (p) => `Je wint materiaal (+${p}).`,
    loses: (p) => `Je verliest materiaal (-${p}).`,
  },
  sv: {
    mate: (n) => (n === 1 ? "Det är schackmatt." : `Det tvingar fram schackmatt på ${n} drag.`),
    allowed: (n) => (n === 1 ? "Det ger schackmatt nästa drag." : `Det låter motståndaren tvinga fram schackmatt på ${n} drag.`),
    wins: (p) => `Det vinner ${p} poäng i material.`,
    loses: (p) => `Det förlorar ${p} poäng i material.`,
  },
  ja: {
    mate: (n) => (n === 1 ? "チェックメイトです。" : `${n}手でチェックメイトに持ち込めます。`),
    allowed: (n) => (n === 1 ? "次の手でチェックメイトされてしまいます。" : `相手に${n}手でチェックメイトされてしまいます。`),
    wins: (p) => `${p}ポイント分の駒得です。`,
    loses: (p) => `${p}ポイント分の駒損です。`,
  },
  ko: {
    mate: (n) => (n === 1 ? "체크메이트예요." : `${n}수 만에 체크메이트를 강제해요.`),
    allowed: (n) => (n === 1 ? "다음 수에 체크메이트를 당하게 돼요." : `상대가 ${n}수 만에 체크메이트를 강제할 수 있게 돼요.`),
    wins: (p) => `기물 ${p}점을 얻어요.`,
    loses: (p) => `기물 ${p}점을 잃어요.`,
  },
};

export const chessTeach: Record<Locale, (l: Lesson) => string> = {
  en: (l) => {
    const N: Record<string, string> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
    const p = N[l.piece];
    const t = N[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x]);
    switch (l.kind) {
      case "mate": return `Checkmate! After this move your ${p} attacks Hops' king, and the king has nowhere left to go.`;
      case "escapeKing": return "You're in check! Step your king to this square, where nothing can attack it.";
      case "escapeTake": return `You're in check! The best way out is to take that ${t} with your ${p}.`;
      case "escapeBlock": return `You're in check! Put your ${p} in the way to block the attack on your king.`;
      case "promote": return "Push this pawn to the last row and it becomes a queen, the strongest piece!";
      case "free": return `A free ${t}! Nothing guards it, so your ${p} can take it and stay safe.`;
      case "trade": return `Good trade: your ${p} takes Hops' ${t}. Even if Hops takes back, a ${t} is worth more than a ${p}.`;
      case "swap": return `A fair swap: your ${p} takes Hops' ${t}. Trading evenly is fine when nothing better is around.`;
      case "fork": return l.targets?.[0] === "k"
        ? `Fork! Your ${p} checks the king and attacks the ${b} too. Once the king steps away, the ${b} is yours.`
        : `Fork! From here your ${p} attacks the ${a} and the ${b} at once. Hops can only save one of them.`;
      case "attack": return `Your ${p} lands on a safe square and attacks Hops' ${t}, so Hops has to do something about it.`;
      case "rescue": return `Your ${p} was under attack. Move it here, where it's safe.`;
      case "castle": return "Castle now! Your king tucks in safely behind its pawns, and your rook joins the game.";
      case "develop": return `Bring out your ${p}. In the opening, get your knights and bishops off the back row early.`;
      case "centre": return "Grab the centre with this pawn. Pawns in the middle give your pieces room to move.";
      case "passed": return "No enemy pawn can stop this one. Push it: every step takes it closer to becoming a queen.";
      case "check": return `Check with your ${p}! Hops has to answer, and nothing can take your ${p} on that square.`;
      case "safe": return `No tricks right now, so play a solid move: your ${p} is better placed here, and safe.`;
    }
  },
  es: (l) => {
    // [noun, noun with article, feminine?]
    const N: Record<string, [string, string, boolean]> = {
      p: ["peón", "el peón", false],
      n: ["caballo", "el caballo", false],
      b: ["alfil", "el alfil", false],
      r: ["torre", "la torre", true],
      q: ["dama", "la dama", true],
      k: ["rey", "el rey", false],
    };
    const [p, , pf] = N[l.piece];
    const [tn, t, tf] = N[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x][1]);
    const lo = (f: boolean) => (f ? "la" : "lo");
    switch (l.kind) {
      case "mate": return `¡Jaque mate! Tras esta jugada, tu ${p} ataca al rey de Hops, y el rey ya no tiene adónde ir.`;
      case "escapeKing": return "¡Estás en jaque! Mueve tu rey a esta casilla, donde nada puede atacarlo.";
      case "escapeTake": return `¡Estás en jaque! La mejor salida es capturar ${t} con tu ${p}.`;
      case "escapeBlock": return `¡Estás en jaque! Pon tu ${p} en medio para tapar el ataque a tu rey.`;
      case "promote": return "Lleva este peón a la última fila y se convierte en dama, ¡la pieza más fuerte!";
      case "free": return `¡Pieza gratis! Nadie protege ${t}, así que tu ${p} puede capturar${lo(tf)} sin peligro.`;
      case "trade": return `Buen cambio: tu ${p} captura ${t} de Hops. Aunque Hops recapture, ${tf ? "una" : "un"} ${tn} vale más que ${pf ? "una" : "un"} ${p}.`;
      case "swap": return `Un cambio justo: tu ${p} captura ${t} de Hops. Cambiar piezas iguales está bien si no hay nada mejor.`;
      case "fork": return l.targets?.[0] === "k"
        ? `¡Ataque doble! Tu ${p} da jaque y además ataca ${b}. Cuando el rey se aparte, esa pieza es tuya.`
        : `¡Ataque doble! Desde aquí tu ${p} ataca ${a} y ${b} a la vez. Hops solo puede salvar una.`;
      case "attack": return `Tu ${p} va a una casilla segura y ataca ${t} de Hops, así que Hops tendrá que hacer algo.`;
      case "rescue": return `Tu ${p} estaba ${pf ? "amenazada" : "amenazado"}. Muéve${lo(pf)} aquí, donde está a salvo.`;
      case "castle": return "¡Enroca ya! Tu rey se protege detrás de sus peones y tu torre entra en juego.";
      case "develop": return `Saca tu ${p}. En la apertura, saca pronto los caballos y los alfiles de la última fila.`;
      case "centre": return "Ocupa el centro con este peón. Los peones del centro dan espacio a tus piezas.";
      case "passed": return "Ningún peón rival puede pararlo. Avánzalo: cada paso lo acerca a convertirse en dama.";
      case "check": return `¡Jaque con tu ${p}! Hops tiene que responder, y en esa casilla nada puede capturar${lo(pf)}.`;
      case "safe": return `Ahora no hay trucos, así que juega algo sólido: tu ${p} queda mejor ${pf ? "colocada" : "colocado"} aquí, y a salvo.`;
    }
  },
  pt: (l) => {
    // [noun, noun with article, feminine?]
    const N: Record<string, [string, string, boolean]> = {
      p: ["peão", "o peão", false],
      n: ["cavalo", "o cavalo", false],
      b: ["bispo", "o bispo", false],
      r: ["torre", "a torre", true],
      q: ["dama", "a dama", true],
      k: ["rei", "o rei", false],
    };
    const [pn, , pf] = N[l.piece];
    const p = `${pf ? "sua" : "seu"} ${pn}`;
    const P = p.charAt(0).toUpperCase() + p.slice(1);
    const [tn, t, tf] = N[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x][1]);
    switch (l.kind) {
      case "mate": return `Xeque-mate! Depois deste lance, ${p} ataca o rei do Hops, e o rei não tem mais para onde ir.`;
      case "escapeKing": return "Você está em xeque! Leve seu rei para esta casa, onde nada pode atacá-lo.";
      case "escapeTake": return `Você está em xeque! A melhor saída é capturar ${t} com ${p}.`;
      case "escapeBlock": return `Você está em xeque! Coloque ${p} no caminho para bloquear o ataque ao seu rei.`;
      case "promote": return "Leve este peão até a última fileira e ele vira dama, a peça mais forte!";
      case "free": return `Peça de graça! Nada protege ${t}, então ${p} pode capturar sem perigo.`;
      case "trade": return `Boa troca: ${p} captura ${t} do Hops. Mesmo que o Hops recapture, ${tf ? "uma" : "um"} ${tn} vale mais que ${pf ? "uma" : "um"} ${pn}.`;
      case "swap": return `Uma troca justa: ${p} captura ${t} do Hops. Trocar peças iguais é bom quando não há nada melhor.`;
      case "fork": return l.targets?.[0] === "k"
        ? `Garfo! ${P} dá xeque e ainda ataca ${b}. Quando o rei sair, essa peça é sua.`
        : `Garfo! Daqui ${p} ataca ${a} e ${b} ao mesmo tempo. O Hops só consegue salvar uma.`;
      case "attack": return `${P} vai para uma casa segura e ataca ${t} do Hops, então o Hops vai ter que reagir.`;
      case "rescue": return `${P} estava sob ataque. Leve para cá, onde fica a salvo.`;
      case "castle": return "Faça o roque agora! Seu rei fica protegido atrás dos peões e sua torre entra no jogo.";
      case "develop": return `Desenvolva ${p}. Na abertura, tire cedo os cavalos e os bispos da primeira fileira.`;
      case "centre": return "Ocupe o centro com este peão. Peões no meio dão espaço para suas peças.";
      case "passed": return "Nenhum peão adversário consegue pará-lo. Avance: cada passo o deixa mais perto de virar dama.";
      case "check": return `Xeque com ${p}! O Hops tem que responder, e nessa casa nada pode capturá-${pf ? "la" : "lo"}.`;
      case "safe": return `Nada de truques agora, então jogue firme: ${p} fica mais bem ${pf ? "colocada" : "colocado"} aqui, e a salvo.`;
    }
  },
  tr: (l) => {
    // your X: [nominative, accusative, "with"]; Hops' X (accusative); bare noun
    const N: Record<string, [string, string, string, string, string]> = {
      p: ["piyonun", "piyonunu", "piyonunla", "piyonunu", "piyon"],
      n: ["atın", "atını", "atınla", "atını", "at"],
      b: ["filin", "filini", "filinle", "filini", "fil"],
      r: ["kalen", "kaleni", "kalenle", "kalesini", "kale"],
      q: ["vezirin", "vezirini", "vezirinle", "vezirini", "vezir"],
      k: ["şahın", "şahını", "şahınla", "şahını", "şah"],
    };
    const [p, pAcc, pIns] = N[l.piece];
    const up = (x: string) => x.charAt(0).toLocaleUpperCase("tr") + x.slice(1);
    const P = up(p);
    const tg = N[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x][4]);
    switch (l.kind) {
      case "mate": return `Şah mat! Bu hamleden sonra ${p} Hops'un şahına saldırıyor ve şahın kaçacak yeri kalmıyor.`;
      case "escapeKing": return "Şah çekildi! Şahını bu kareye götür, burada ona hiçbir taş saldıramaz.";
      case "escapeTake": return `Şah çekildi! En iyi çıkış: ${pIns} Hops'un ${tg[3]} almak.`;
      case "escapeBlock": return `Şah çekildi! ${up(pAcc)} araya koyarak şahına gelen saldırıyı kes.`;
      case "promote": return "Bu piyonu son sıraya ilerlet, en güçlü taş olan vezire dönüşsün!";
      case "free": return `Bedava taş! Bu ${tg[4]} korunmuyor, ${p} onu güvenle alabilir.`;
      case "trade": return `İyi değişim: ${p} Hops'un ${tg[3]} alıyor. Hops geri alsa bile verdiğinden fazlasını kazanırsın.`;
      case "swap": return `Adil bir değişim: ${p} Hops'un ${tg[3]} alıyor. Daha iyisi yoksa eşit değişim iyidir.`;
      case "fork": return l.targets?.[0] === "k"
        ? `Çatal! ${P} hem şah çekiyor hem de başka bir taşa (${b}) saldırıyor. Şah kaçınca o taş senin.`
        : `Çatal! ${P} buradan aynı anda iki taşa saldırıyor: ${a} ve ${b}. Hops sadece birini kurtarabilir.`;
      case "attack": return `${P} güvenli bir kareye geçip Hops'un ${tg[3]} tehdit ediyor. Hops buna bir çare bulmak zorunda.`;
      case "rescue": return `${P} saldırı altındaydı. Onu buraya götür, burada güvende.`;
      case "castle": return "Hemen rok yap! Şahın piyonlarının arkasında güvende olur, kalen de oyuna girer.";
      case "develop": return `${up(pAcc)} oyuna sok. Açılışta atları ve filleri erkenden arka sıradan çıkar.`;
      case "centre": return "Bu piyonla merkezi al. Ortadaki piyonlar taşlarına hareket alanı açar.";
      case "passed": return "Hiçbir rakip piyon bunu durduramaz. İlerlet: her adım onu vezir olmaya yaklaştırır.";
      case "check": return `${up(pIns)} şah çek! Hops cevap vermek zorunda ve o karede ${pAcc} hiçbir taş alamaz.`;
      case "safe": return `Şu an bir numara yok, sağlam oyna: ${p} burada daha iyi duruyor ve güvende.`;
    }
  },
  fr: (l) => {
    // [noun, noun with article, feminine?]
    const N: Record<string, [string, string, boolean]> = {
      p: ["pion", "le pion", false],
      n: ["cavalier", "le cavalier", false],
      b: ["fou", "le fou", false],
      r: ["tour", "la tour", true],
      q: ["dame", "la dame", true],
      k: ["roi", "le roi", false],
    };
    const [p, , pf] = N[l.piece];
    const [, t, tf] = N[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x][1]);
    const e = (f: boolean) => (f ? "e" : "");
    const le = (f: boolean) => (f ? "la" : "le");
    switch (l.kind) {
      case "mate": return `Échec et mat ! Après ce coup, votre ${p} attaque le roi de Hops, et le roi n'a plus aucune case où aller.`;
      case "escapeKing": return "Vous êtes en échec ! Placez votre roi sur cette case, où rien ne peut l'attaquer.";
      case "escapeTake": return `Vous êtes en échec ! La meilleure parade : prendre ${t} avec votre ${p}.`;
      case "escapeBlock": return `Vous êtes en échec ! Interposez votre ${p} pour couper l'attaque sur votre roi.`;
      case "promote": return "Poussez ce pion jusqu'à la dernière rangée : il devient une dame, la pièce la plus forte !";
      case "free": return `Pièce gratuite ! Rien ne protège ${t}, alors votre ${p} peut ${le(tf)} prendre sans risque.`;
      case "trade": return `Bon échange : votre ${p} prend ${t} de Hops. Même si Hops reprend, vous gagnez plus que vous ne donnez.`;
      case "swap": return `Un échange équitable : votre ${p} prend ${t} de Hops. Échanger à égalité, c'est bien quand rien de mieux ne s'offre.`;
      case "fork": return l.targets?.[0] === "k"
        ? `Fourchette ! Votre ${p} fait échec et attaque aussi ${b}. Dès que le roi bouge, cette pièce est à vous.`
        : `Fourchette ! D'ici, votre ${p} attaque ${a} et ${b} en même temps. Hops ne peut en sauver qu'une.`;
      case "attack": return `Votre ${p} se pose sur une case sûre et attaque ${t} de Hops : Hops va devoir réagir.`;
      case "rescue": return `Votre ${p} était attaqué${e(pf)}. Mettez-${le(pf)} ici, à l'abri.`;
      case "castle": return "Roquez maintenant ! Votre roi se met à l'abri derrière ses pions et votre tour entre en jeu.";
      case "develop": return `Sortez votre ${p}. Dans l'ouverture, sortez tôt les cavaliers et les fous de la première rangée.`;
      case "centre": return "Prenez le centre avec ce pion. Des pions au milieu donnent de l'espace à vos pièces.";
      case "passed": return "Aucun pion adverse ne peut l'arrêter. Poussez-le : chaque pas le rapproche de la promotion en dame.";
      case "check": return `Échec avec votre ${p} ! Hops doit répondre, et sur cette case rien ne peut ${le(pf)} prendre.`;
      case "safe": return `Pas de piège pour l'instant, alors jouez solide : votre ${p} est mieux placé${e(pf)} ici, et à l'abri.`;
    }
  },
  de: (l) => {
    // dein X: [nominative, accusative, dative]; the X (accusative); er/sie; ihn/sie
    const N: Record<string, [string, string, string, string, string, string]> = {
      p: ["dein Bauer", "deinen Bauern", "deinem Bauern", "den Bauern", "er", "ihn"],
      n: ["dein Springer", "deinen Springer", "deinem Springer", "den Springer", "er", "ihn"],
      b: ["dein Läufer", "deinen Läufer", "deinem Läufer", "den Läufer", "er", "ihn"],
      r: ["dein Turm", "deinen Turm", "deinem Turm", "den Turm", "er", "ihn"],
      q: ["deine Dame", "deine Dame", "deiner Dame", "die Dame", "sie", "sie"],
      k: ["dein König", "deinen König", "deinem König", "den König", "er", "ihn"],
    };
    const [p, pAcc, pDat, , er, ihn] = N[l.piece];
    const P = p.charAt(0).toUpperCase() + p.slice(1);
    const t = N[l.target ?? "p"][3];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x][3]);
    switch (l.kind) {
      case "mate": return `Schachmatt! Nach diesem Zug greift ${p} Hops' König an, und der König kann nirgends mehr hin.`;
      case "escapeKing": return "Du stehst im Schach! Zieh deinen König auf dieses Feld, dort kann ihn nichts angreifen.";
      case "escapeTake": return `Du stehst im Schach! Am besten schlägst du ${t} mit ${pDat}.`;
      case "escapeBlock": return `Du stehst im Schach! Stell ${pAcc} dazwischen und blockiere den Angriff auf deinen König.`;
      case "promote": return "Schieb diesen Bauern auf die letzte Reihe, dann wird er zur Dame, der stärksten Figur!";
      case "free": return `Eine Figur gratis! Niemand deckt ${t}, also schlägt ${p} gefahrlos zu.`;
      case "trade": return `Guter Tausch: ${p} schlägt ${t} von Hops. Selbst wenn Hops zurückschlägt, gewinnst du mehr, als du gibst.`;
      case "swap": return `Ein fairer Tausch: ${p} schlägt ${t} von Hops. Gleich gegen gleich ist gut, wenn nichts Besseres da ist.`;
      case "fork": return l.targets?.[0] === "k"
        ? `Gabel! ${P} gibt Schach und greift auch ${b} an. Sobald der König ausweicht, gehört die Figur dir.`
        : `Gabel! Von hier greift ${p} ${a} und ${b} gleichzeitig an. Hops kann nur eine davon retten.`;
      case "attack": return `${P} steht hier sicher und greift ${t} von Hops an. Hops muss etwas dagegen tun.`;
      case "rescue": return `${P} wurde angegriffen. Zieh ${ihn} hierher, hier ist ${er} sicher.`;
      case "castle": return "Jetzt rochieren! Dein König steht sicher hinter seinen Bauern, und dein Turm kommt ins Spiel.";
      case "develop": return `Entwickle ${pAcc}. In der Eröffnung sollten Springer und Läufer früh von der Grundreihe weg.`;
      case "centre": return "Besetz mit diesem Bauern das Zentrum. Bauern in der Mitte geben deinen Figuren Platz.";
      case "passed": return "Kein gegnerischer Bauer kann ihn aufhalten. Schieb ihn vor: Jeder Schritt bringt ihn näher an die Umwandlung zur Dame.";
      case "check": return `Schach mit ${pDat}! Hops muss reagieren, und auf diesem Feld kann ${ihn} nichts schlagen.`;
      case "safe": return `Gerade gibt es keinen Trick, also spiel solide: ${P} steht hier besser und sicher.`;
    }
  },
  it: (l) => {
    const N: Record<string, string> = { p: "pedone", n: "cavallo", b: "alfiere", r: "torre", q: "regina", k: "re" };
    const p = N[l.piece];
    const t = N[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x]);
    switch (l.kind) {
      case "mate": return `Scacco matto! Dopo questa mossa il tuo ${p} attacca il re di Hops, e il re non ha più vie di fuga.`;
      case "escapeKing": return "Sei sotto scacco! Sposta il re su questa casella, dove nessuno può attaccarlo.";
      case "escapeTake": return `Sei sotto scacco! Il modo migliore per uscirne è prendere quel ${t} con il tuo ${p}.`;
      case "escapeBlock": return `Sei sotto scacco! Metti il tuo ${p} in mezzo per bloccare l’attacco al tuo re.`;
      case "promote": return "Porta questo pedone sull’ultima traversa e diventa una regina, il pezzo più forte!";
      case "free": return `${t} gratis! Nessuno lo protegge, quindi il tuo ${p} può prenderlo e restare al sicuro.`;
      case "trade": return `Bello scambio: il tuo ${p} prende il ${t} di Hops. Anche se Hops ricattura, un ${t} vale più di un ${p}.`;
      case "swap": return `Uno scambio alla pari: il tuo ${p} prende il ${t} di Hops. Scambiare alla pari va bene quando non c’è di meglio.`;
      case "fork": return l.targets?.[0] === "k"
        ? `Forchetta! Il tuo ${p} dà scacco al re e attacca anche il ${b}. Appena il re si sposta, il ${b} è tuo.`
        : `Forchetta! Da qui il tuo ${p} attacca il ${a} e il ${b} insieme. Hops può salvarne solo uno.`;
      case "attack": return `Il tuo ${p} arriva su una casella sicura e attacca il ${t} di Hops, quindi Hops deve correre ai ripari.`;
      case "rescue": return `Il tuo ${p} era sotto attacco. Spostalo qui, dove è al sicuro.`;
      case "castle": return "Arrocca adesso! Il tuo re si mette al sicuro dietro i suoi pedoni e la torre entra in gioco.";
      case "develop": return `Sviluppa il tuo ${p}. In apertura, porta fuori presto cavalli e alfieri dall’ultima traversa.`;
      case "centre": return "Conquista il centro con questo pedone. I pedoni al centro lasciano spazio ai tuoi pezzi.";
      case "passed": return "Nessun pedone avversario può fermare questo. Spingilo avanti: ogni passo lo avvicina alla promozione a regina.";
      case "check": return `Scacco con il tuo ${p}! Hops deve rispondere, e nessuno può prendere il tuo ${p} su quella casella.`;
      case "safe": return `Per ora niente trucchi, quindi gioca una mossa solida: il tuo ${p} sta meglio qui, ed è al sicuro.`;
    }
  },
  pl: (l) => {
    const N: Record<string, string> = { p: "pionek", n: "skoczek", b: "goniec", r: "wieża", q: "hetman", k: "król" };
    const A: Record<string, string> = { p: "pionka", n: "skoczka", b: "gońca", r: "wieżę", q: "hetmana", k: "króla" };
    const G: Record<string, string> = { p: "pionka", n: "skoczka", b: "gońca", r: "wieży", q: "hetmana", k: "króla" };
    const p = N[l.piece];
    const pG = G[l.piece];
    const pA = A[l.piece];
    const t = N[l.target ?? "p"];
    const tA = A[l.target ?? "p"];
    const tG = G[l.target ?? "p"];
    const [aA, bA] = (l.targets ?? ["p", "p"]).map((x) => A[x]);
    switch (l.kind) {
      case "mate": return `Szach mat! Po tym ruchu ${p} szachuje króla Hopsa, a ten nie ma dokąd uciec.`;
      case "escapeKing": return "Masz szacha! Przesuń króla na to pole, gdzie nic go nie zaatakuje.";
      case "escapeTake": return `Masz szacha! Najlepiej zbić ${tA}: zrobi to ${p}.`;
      case "escapeBlock": return `Masz szacha! Zasłoń króla: ${p} stanie na drodze ataku.`;
      case "promote": return "Doprowadź tego pionka do ostatniego rzędu, a zamieni się w hetmana, najsilniejszą figurę!";
      case "free": return `Bicie za darmo! Ta bierka nie jest chroniona, więc ${p} zbije ${tA} bez ryzyka.`;
      case "trade": return `Dobra wymiana: ${p} zbija ${tA} Hopsa. Nawet jeśli Hops odbije, wartość ${tG} jest wyższa niż ${pG}.`;
      case "swap": return `Równa wymiana: ${p} zbija ${tA} Hopsa. Wymiana jeden za jeden jest w porządku, gdy nie ma nic lepszego.`;
      case "fork": return l.targets?.[0] === "k"
        ? `Widełki! ${p} szachuje króla i atakuje też ${bA}. Gdy król ucieknie, zbijesz ${bA}.`
        : `Widełki! Stąd ${p} atakuje jednocześnie ${aA} i ${bA}. Hops uratuje tylko jedną z tych bierek.`;
      case "attack": return `${p} staje na bezpiecznym polu i atakuje ${tA} Hopsa, więc Hops musi coś z tym zrobić.`;
      case "rescue": return `Zagrożona bierka: ${p}. Przesuń ją tutaj, na bezpieczne pole.`;
      case "castle": return "Zrób roszadę! Król chowa się bezpiecznie za pionkami, a wieża włącza się do gry.";
      case "develop": return `Wyprowadź ${pA}. W otwarciu jak najszybciej wyprowadzaj skoczki i gońce z pierwszego rzędu.`;
      case "centre": return "Zajmij centrum tym pionkiem. Pionki na środku dają figurom miejsce do ruchu.";
      case "passed": return "Żaden pionek rywala go nie zatrzyma. Pchaj go do przodu: każdy krok przybliża go do hetmana.";
      case "check": return `Szach! Hops musi odpowiedzieć, a na tym polu nic nie może zbić ${pG}.`;
      case "safe": return `Teraz bez sztuczek, więc zagraj solidnie: ${p} stoi tu lepiej, a pole jest bezpieczne.`;
    }
  },
  nl: (l) => {
    const N: Record<string, string> = { p: "pion", n: "paard", b: "loper", r: "toren", q: "dame", k: "koning" };
    const D: Record<string, string> = { p: "de pion", n: "het paard", b: "de loper", r: "de toren", q: "de dame", k: "de koning" };
    const p = N[l.piece];
    const t = N[l.target ?? "p"];
    const dt = D[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => D[x]);
    switch (l.kind) {
      case "mate": return `Schaakmat! Na deze zet staat de koning van Hops schaak door je ${p} en kan hij nergens meer heen.`;
      case "escapeKing": return "Je staat schaak! Zet je koning op dit veld, waar niets hem kan aanvallen.";
      case "escapeTake": return `Je staat schaak! De beste uitweg is ${dt} te slaan met je ${p}.`;
      case "escapeBlock": return `Je staat schaak! Zet je ${p} ertussen om de aanval op je koning te blokkeren.`;
      case "promote": return "Zet deze pion op de laatste rij en hij wordt een dame, het sterkste stuk!";
      case "free": return `Een gratis ${t}! Niets dekt dit stuk, dus je ${p} kan het slaan en blijft veilig.`;
      case "trade": return `Goede ruil: je ${p} slaat ${dt} van Hops. Zelfs als Hops terugslaat, is ${dt} meer waard dan je ${p}.`;
      case "swap": return `Een eerlijke ruil: je ${p} slaat ${dt} van Hops. Gelijk ruilen is prima als er niets beters is.`;
      case "fork": return l.targets?.[0] === "k"
        ? `Vork! Je ${p} geeft schaak en valt ook ${b} aan. Zodra de koning wegstapt, is ${b} van jou.`
        : `Vork! Vanaf hier valt je ${p} ${a} en ${b} tegelijk aan. Hops kan er maar één redden.`;
      case "attack": return `Je ${p} komt op een veilig veld terecht en valt ${dt} van Hops aan, dus Hops moet er iets aan doen.`;
      case "rescue": return `Je ${p} stond onder aanval. Verplaats het stuk naar hier, waar het veilig staat.`;
      case "castle": return "Rokeer nu! Je koning staat veilig achter zijn pionnen en je toren doet mee.";
      case "develop": return `Breng je ${p} in het spel. Haal in de opening je paarden en lopers vroeg van de achterste rij.`;
      case "centre": return "Pak het centrum met deze pion. Pionnen in het midden geven je stukken ruimte.";
      case "passed": return "Geen enkele vijandelijke pion kan deze tegenhouden. Zet hem door: elke stap brengt hem dichter bij een dame.";
      case "check": return `Schaak met je ${p}! Hops moet reageren, en niets kan je ${p} op dat veld slaan.`;
      case "safe": return `Nu geen trucjes, dus speel een degelijke zet: je ${p} staat hier beter, en veilig.`;
    }
  },
  sv: (l) => {
    const N: Record<string, string> = { p: "bonden", n: "springaren", b: "löparen", r: "tornet", q: "damen", k: "kungen" };
    const p = N[l.piece];
    const t = N[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x]);
    switch (l.kind) {
      case "mate": return `Schackmatt! Efter det här draget sätter ${p} Hops kung i schack, och kungen kan inte fly.`;
      case "escapeKing": return "Du står i schack! Flytta kungen hit, här kan inget attackera den.";
      case "escapeTake": return `Du står i schack! Bästa utvägen är att ta ${t} med ${p}.`;
      case "escapeBlock": return `Du står i schack! Ställ ${p} i vägen för att blockera attacken mot kungen.`;
      case "promote": return "Flytta bonden till sista raden så blir den en dam, den starkaste pjäsen!";
      case "free": return `Gratis pjäs! Ingen skyddar ${t}, så ${p} kan ta och ändå stå säkert.`;
      case "trade": return `Bra byte: ${p} tar ${t}. Även om Hops tar tillbaka väger ${t} tyngre än ${p}.`;
      case "swap": return `Rättvist byte: ${p} tar ${t}. Ett jämnt byte är okej när inget bättre finns.`;
      case "fork": return l.targets?.[0] === "k"
        ? `Gaffel! Med det här draget sätter ${p} kungen i schack och attackerar samtidigt ${b}. När kungen har flyttat kan du ta ${b}.`
        : `Gaffel! Härifrån attackerar ${p} både ${a} och ${b}. Hops kan bara rädda en av dem.`;
      case "attack": return `Här står ${p} säkert och attackerar ${t}, så Hops måste göra något åt det.`;
      case "rescue": return `Nu är ${p} hotad, men här är det säkert. Flytta hit!`;
      case "castle": return "Rockera nu! Kungen kommer i säkerhet bakom sina bönder, och tornet kommer med i spelet.";
      case "develop": return `Flytta ut ${p}. I öppningen ska springare och löpare ut från baklinjen tidigt.`;
      case "centre": return "Ta över centrum med den här bonden. Bönder i mitten ger dina pjäser utrymme att röra sig.";
      case "passed": return "Ingen motståndarbonde kan stoppa den här. Skjut fram den: varje steg tar den närmare att bli en dam.";
      case "check": return `Schack med ${p}! Hops måste svara, och inget kan ta ${p} på den rutan.`;
      case "safe": return `Inga knep just nu, så spela säkert: ${p} står bättre här, och i säkerhet.`;
    }
  },
  ja: (l) => {
    const N: Record<string, string> = { p: "ポーン", n: "ナイト", b: "ビショップ", r: "ルーク", q: "クイーン", k: "キング" };
    const p = N[l.piece];
    const t = N[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x]);
    switch (l.kind) {
      case "mate": return `チェックメイト！この手であなたの${p}がHopsのキングを攻撃し、キングの逃げ場はもうありません。`;
      case "escapeKing": return "王手されています！キングをこのマスに動かしましょう。ここなら攻撃されません。";
      case "escapeTake": return `王手されています！あなたの${p}でその${t}を取って切り抜けるのが最善です。`;
      case "escapeBlock": return `王手されています！${p}を間に置いて、キングへの攻撃を防ぎましょう。`;
      case "promote": return "このポーンを最終段まで進めると、最強の駒クイーンになります！";
      case "free": return `タダ取りのチャンス！${t}は誰にも守られていないので、${p}で取っても安全です。`;
      case "trade": return `いい交換です：あなたの${p}でHopsの${t}を取ります。取り返されても、${p}より${t}のほうが価値が高いのでお得です。`;
      case "swap": return `等価交換：あなたの${p}でHopsの${t}を取ります。ほかにいい手がないときは、互角の交換でも問題ありません。`;
      case "fork": return l.targets?.[0] === "k"
        ? `フォーク！あなたの${p}がキングに王手をかけつつ${b}も攻撃しています。キングが逃げたら${b}がもらえます。`
        : `フォーク！ここからあなたの${p}が${a}と${b}を同時に攻撃します。Hopsはどちらか片方しか守れません。`;
      case "attack": return `あなたの${p}が安全なマスに移動して、Hopsの${t}を攻撃します。Hopsは対応しなければなりません。`;
      case "rescue": return `あなたの${p}が攻撃されています。安全なこのマスに逃がしましょう。`;
      case "castle": return "今すぐキャスリング！キングはポーンの後ろで安全になり、ルークも活躍できます。";
      case "develop": return `${p}を前に出しましょう。序盤はナイトとビショップを早めに後ろの段から出すのがコツです。`;
      case "centre": return "このポーンで中央を取りましょう。中央のポーンは駒の動ける場所を広げてくれます。";
      case "passed": return "このポーンを止められる相手のポーンはいません。進めましょう。一歩ごとにクイーンへ近づきます。";
      case "check": return `${p}で王手！Hopsは対応が必要で、そのマスにいるあなたの${p}は取られません。`;
      case "safe": return `今は狙える手がないので、堅実に指しましょう。あなたの${p}はここのほうが働きやすく、安全です。`;
    }
  },
  ko: (l) => {
    const N: Record<string, string> = { p: "폰", n: "나이트", b: "비숍", r: "룩", q: "퀸", k: "킹" };
    const p = N[l.piece];
    const t = N[l.target ?? "p"];
    const [a, b] = (l.targets ?? ["p", "p"]).map((x) => N[x]);
    switch (l.kind) {
      case "mate": return `체크메이트! 이 수 다음에 ${p}이(가) 홉스의 킹을 공격하고, 킹은 더 갈 곳이 없어요.`;
      case "escapeKing": return "체크예요! 킹을 아무것도 공격하지 못하는 이 칸으로 옮기세요.";
      case "escapeTake": return `체크예요! 가장 좋은 방법은 ${p}(으)로 그 ${t}을(를) 잡는 거예요.`;
      case "escapeBlock": return `체크예요! ${p}(으)로 길을 막아 킹에 대한 공격을 막으세요.`;
      case "promote": return "이 폰을 마지막 줄까지 밀면 가장 강한 말인 퀸이 돼요!";
      case "free": return `공짜 ${t}! 지키는 말이 없어서 ${p}(으)로 잡고 안전하게 있을 수 있어요.`;
      case "trade": return `좋은 교환: ${p}(으)로 홉스의 ${t}을(를) 잡아요. 홉스가 되잡아도 ${t}이(가) ${p}보다 가치가 커요.`;
      case "swap": return `공정한 교환: ${p}(으)로 홉스의 ${t}을(를) 잡아요. 더 좋은 수가 없을 땐 맞교환도 괜찮아요.`;
      case "fork": return l.targets?.[0] === "k"
        ? `포크! ${p}이(가) 킹에 체크를 걸면서 ${b}도 공격해요. 킹이 피하면 ${b}은(는) 내 거예요.`
        : `포크! 여기서 ${p}이(가) ${a}와(과) ${b}을(를) 동시에 공격해요. 홉스는 하나만 구할 수 있어요.`;
      case "attack": return `${p}이(가) 안전한 칸에 서서 홉스의 ${t}을(를) 공격해요. 홉스는 대응해야 해요.`;
      case "rescue": return `${p}이(가) 공격받고 있었어요. 안전한 여기로 옮기세요.`;
      case "castle": return "지금 캐슬링하세요! 킹은 폰 뒤로 안전하게 숨고 룩이 싸움에 합류해요.";
      case "develop": return `${p}을(를) 꺼내세요. 오프닝에서는 나이트와 비숍을 일찍 뒷줄에서 꺼내요.`;
      case "centre": return "이 폰으로 중앙을 차지하세요. 가운데 폰은 내 말들이 움직일 공간을 만들어 줘요.";
      case "passed": return "어떤 상대 폰도 이 폰을 막을 수 없어요. 밀어요: 한 칸 갈 때마다 퀸에 가까워져요.";
      case "check": return `${p}(으)로 체크! 홉스는 대응해야 하고, 그 칸의 ${p}은(는) 아무것도 잡을 수 없어요.`;
      case "safe": return `지금은 노릴 수가 없으니 탄탄한 수를 두세요. ${p}은(는) 여기가 더 좋고 안전해요.`;
    }
  },
};
