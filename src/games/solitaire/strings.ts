import type { Locale } from "@/lib/i18n";

export type SolStrings = {
  help: string;
  draw1: string;
  draw3: string;
  moves: string;
  undo: string;
  autoFinish: string;
  solved: string;
  solvedBody: string;
  stuck: string;
  recycle: string;
  stock: string;
  hop: { start: string; nice: string[]; flip: string[]; stuck: string; finish: string };
};

export const solStrings: Record<Locale, SolStrings> = {
  en: {
    help: "Tap a card to send it where it fits, or drag it. Build the four suits from Ace to King.",
    draw1: "Draw 1",
    draw3: "Draw 3",
    moves: "Moves",
    undo: "Undo",
    autoFinish: "Finish",
    solved: "Solved!",
    solvedBody: "Every card is home. Deal again?",
    stuck: "No more moves here. Undo or try a new deal.",
    recycle: "Turn the pile over",
    stock: "Draw cards",
    hop: {
      start: "Every deal here can be won. Let's go!",
      nice: ["Home it goes!", "Nice, another one up!", "Ribbit, good move!"],
      flip: ["Ooh, a new card!", "What's under there…?"],
      stuck: "Hmm, I don't see a move. Try Undo?",
      finish: "All cards are open. Let me finish it!",
    },
  },
  es: {
    help: "Toca una carta para mandarla donde encaje, o arrástrala. Completa los cuatro palos del As al Rey.",
    draw1: "Robar 1",
    draw3: "Robar 3",
    moves: "Movimientos",
    undo: "Deshacer",
    autoFinish: "Terminar",
    solved: "¡Resuelto!",
    solvedBody: "Todas las cartas están en su sitio. ¿Otra mano?",
    stuck: "No quedan movimientos. Deshaz o prueba otra mano.",
    recycle: "Dar la vuelta al mazo",
    stock: "Robar cartas",
    hop: {
      start: "Todas las manos aquí se pueden ganar. ¡Vamos!",
      nice: ["¡A su casa!", "¡Bien, otra más arriba!", "¡Croac, buen movimiento!"],
      flip: ["¡Uh, una carta nueva!", "¿Qué habrá debajo…?"],
      stuck: "Mmm, no veo ningún movimiento. ¿Deshacer?",
      finish: "Ya están todas destapadas. ¡Lo termino yo!",
    },
  },
  pt: {
    help: "Toque numa carta para mandá-la aonde ela cabe, ou arraste. Monte os quatro naipes do Ás ao Rei.",
    draw1: "Comprar 1",
    draw3: "Comprar 3",
    moves: "Jogadas",
    undo: "Desfazer",
    autoFinish: "Terminar",
    solved: "Resolvido!",
    solvedBody: "Todas as cartas no lugar. Mais uma?",
    stuck: "Não há mais jogadas. Desfaça ou tente outra mão.",
    recycle: "Virar o monte",
    stock: "Comprar cartas",
    hop: {
      start: "Toda mão aqui tem solução. Bora!",
      nice: ["Pra casa!", "Boa, mais uma!", "Croac, ótima jogada!"],
      flip: ["Opa, carta nova!", "O que será que tem embaixo…?"],
      stuck: "Hmm, não vejo jogada. Que tal Desfazer?",
      finish: "Tudo aberto. Deixa que eu termino!",
    },
  },
  tr: {
    help: "Kartı uygun yere göndermek için dokun ya da sürükle. Dört türü As'tan Papaz'a diz.",
    draw1: "1 kart çek",
    draw3: "3 kart çek",
    moves: "Hamle",
    undo: "Geri al",
    autoFinish: "Bitir",
    solved: "Çözüldü!",
    solvedBody: "Bütün kartlar yerinde. Yeni el?",
    stuck: "Başka hamle kalmadı. Geri al ya da yeni bir el dene.",
    recycle: "Desteyi çevir",
    stock: "Kart çek",
    hop: {
      start: "Buradaki her el kazanılabilir. Hadi!",
      nice: ["Yerine gitti!", "Güzel, bir tane daha!", "Vırak, harika hamle!"],
      flip: ["Ooo, yeni bir kart!", "Altında ne var acaba…?"],
      stuck: "Hmm, hamle göremiyorum. Geri al?",
      finish: "Bütün kartlar açık. Ben bitiriyorum!",
    },
  },
  fr: {
    help: "Touchez une carte pour l'envoyer où elle va, ou faites-la glisser. Montez les quatre couleurs de l'As au Roi.",
    draw1: "Tirer 1",
    draw3: "Tirer 3",
    moves: "Coups",
    undo: "Annuler",
    autoFinish: "Terminer",
    solved: "Gagné !",
    solvedBody: "Toutes les cartes sont rangées. Une autre donne ?",
    stuck: "Plus aucun coup possible. Annulez ou essayez une nouvelle donne.",
    recycle: "Retourner la pioche",
    stock: "Piocher",
    hop: {
      start: "Chaque donne ici peut être gagnée. C'est parti !",
      nice: ["Et hop, rangée !", "Bien, une de plus !", "Croâ, beau coup !"],
      flip: ["Oh, une nouvelle carte !", "Qu'est-ce qui se cache là-dessous… ?"],
      stuck: "Hmm, je ne vois aucun coup. Annuler ?",
      finish: "Tout est découvert. Je termine !",
    },
  },
  de: {
    help: "Tippe eine Karte an, damit sie dorthin geht, wo sie passt, oder zieh sie. Lege die vier Farben vom Ass bis zum König ab.",
    draw1: "1 ziehen",
    draw3: "3 ziehen",
    moves: "Züge",
    undo: "Zurück",
    autoFinish: "Fertig",
    solved: "Gelöst!",
    solvedBody: "Alle Karten sind abgelegt. Noch eine Runde?",
    stuck: "Keine Züge mehr. Mach einen Zug zurück oder starte neu.",
    recycle: "Stapel umdrehen",
    stock: "Karten ziehen",
    hop: {
      start: "Jedes Spiel hier ist lösbar. Los geht's!",
      nice: ["Ab nach Hause!", "Gut, noch eine!", "Quak, starker Zug!"],
      flip: ["Oh, eine neue Karte!", "Was liegt wohl darunter…?"],
      stuck: "Hmm, ich sehe keinen Zug. Zurück?",
      finish: "Alles aufgedeckt. Ich mach den Rest!",
    },
  },
};
