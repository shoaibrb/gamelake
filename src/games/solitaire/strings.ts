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
  coachTitle: string;
  coach: string[];
  ok: string;
  hop: { start: string; nice: string[]; flip: string[]; stuck: string; finish: string; lost: string; thinking: string };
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
    coachTitle: "How to play Solitaire",
    coach: ["Goal: move every card to the four piles at the top right, one suit each, from Ace up to King.", "In the seven columns, put a card on one rank higher of the other colour: a red 9 on a black 10. You can move a whole run at once.", "Only a King can go into an empty column. Tap the deck (top left) for more cards.", "Tap a card and it jumps to the best spot. Stuck? Hint always shows a move that keeps the game winnable."],
    ok: "Let's play!",
    hop: {
      start: "Every deal here can be won. Let's go!",
      nice: ["Home it goes!", "Nice, another one up!", "Ribbit, good move!"],
      flip: ["Ooh, a new card!", "What's under there…?"],
      stuck: "Hmm, I don't see a move. Try Undo?",
      finish: "All cards are open. Let me finish it!",
      lost: "Hmm, this deal can't be won from here any more. Undo a few moves and try another way.",
      thinking: "Let me think…",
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
    coachTitle: "Cómo jugar al Solitario",
    coach: ["Objetivo: lleva todas las cartas a las cuatro pilas de arriba a la derecha, un palo en cada una, del As al Rey.", "En las siete columnas, pon una carta sobre otra de un número más y del otro color: un 9 rojo sobre un 10 negro. Puedes mover una escalera entera.", "Solo un Rey puede ir a una columna vacía. Toca el mazo (arriba a la izquierda) para sacar más cartas.", "Toca una carta y salta al mejor sitio. ¿Atascado? La Pista siempre muestra un movimiento con el que aún puedes ganar."],
    ok: "¡A jugar!",
    hop: {
      start: "Todas las manos aquí se pueden ganar. ¡Vamos!",
      nice: ["¡A su casa!", "¡Bien, otra más arriba!", "¡Croac, buen movimiento!"],
      flip: ["¡Uh, una carta nueva!", "¿Qué habrá debajo…?"],
      stuck: "Mmm, no veo ningún movimiento. ¿Deshacer?",
      finish: "Ya están todas destapadas. ¡Lo termino yo!",
      lost: "Mmm, desde aquí ya no se puede ganar. Deshaz algunos movimientos y prueba otro camino.",
      thinking: "Déjame pensar…",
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
    coachTitle: "Como jogar Paciência",
    coach: ["Objetivo: leve todas as cartas para as quatro pilhas no alto à direita, um naipe em cada, do Ás ao Rei.", "Nas sete colunas, coloque uma carta sobre outra um número acima e de outra cor: um 9 vermelho sobre um 10 preto. Dá para mover uma sequência inteira.", "Só um Rei pode ir para uma coluna vazia. Toque no monte (no alto à esquerda) para tirar mais cartas.", "Toque numa carta e ela pula para o melhor lugar. Travou? A Dica sempre mostra uma jogada que ainda permite vencer."],
    ok: "Bora jogar!",
    hop: {
      start: "Toda mão aqui tem solução. Bora!",
      nice: ["Pra casa!", "Boa, mais uma!", "Croac, ótima jogada!"],
      flip: ["Opa, carta nova!", "O que será que tem embaixo…?"],
      stuck: "Hmm, não vejo jogada. Que tal Desfazer?",
      finish: "Tudo aberto. Deixa que eu termino!",
      lost: "Hmm, daqui não dá mais para vencer esta mão. Desfaça algumas jogadas e tente outro caminho.",
      thinking: "Deixa eu pensar…",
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
    coachTitle: "Solitaire nasıl oynanır",
    coach: ["Amaç: bütün kartları sağ üstteki dört desteye, her türü ayrı, As'tan Papaz'a dizmek.", "Yedi sütunda, bir kartı bir büyük ve farklı renkteki kartın üstüne koy: kırmızı 9'u siyah 10'un üstüne. Bir seriyi tek seferde taşıyabilirsin.", "Boş sütuna sadece Papaz konabilir. Yeni kart için sol üstteki desteye dokun.", "Bir karta dokun, en iyi yere gitsin. Takıldın mı? İpucu her zaman hâlâ kazanabileceğin bir hamle gösterir."],
    ok: "Hadi oynayalım!",
    hop: {
      start: "Buradaki her el kazanılabilir. Hadi!",
      nice: ["Yerine gitti!", "Güzel, bir tane daha!", "Vırak, harika hamle!"],
      flip: ["Ooo, yeni bir kart!", "Altında ne var acaba…?"],
      stuck: "Hmm, hamle göremiyorum. Geri al?",
      finish: "Bütün kartlar açık. Ben bitiriyorum!",
      lost: "Hmm, bu el buradan artık kazanılamaz. Birkaç hamle geri al ve başka bir yol dene.",
      thinking: "Bir düşüneyim…",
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
    coachTitle: "Comment jouer au Solitaire",
    coach: ["But : rangez toutes les cartes sur les quatre piles en haut à droite, une couleur chacune, de l'As au Roi.", "Dans les sept colonnes, posez une carte sur une carte d'un rang au-dessus et de l'autre couleur : un 9 rouge sur un 10 noir. Une suite entière peut se déplacer d'un coup.", "Seul un Roi peut aller dans une colonne vide. Touchez la pioche (en haut à gauche) pour tirer des cartes.", "Touchez une carte, elle va au meilleur endroit. Bloqué ? L'indice montre toujours un coup qui permet encore de gagner."],
    ok: "C'est parti !",
    hop: {
      start: "Chaque donne ici peut être gagnée. C'est parti !",
      nice: ["Et hop, rangée !", "Bien, une de plus !", "Croâ, beau coup !"],
      flip: ["Oh, une nouvelle carte !", "Qu'est-ce qui se cache là-dessous… ?"],
      stuck: "Hmm, je ne vois aucun coup. Annuler ?",
      finish: "Tout est découvert. Je termine !",
      lost: "Hmm, cette donne n'est plus gagnable d'ici. Annulez quelques coups et essayez autrement.",
      thinking: "Je réfléchis…",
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
    coachTitle: "So spielst du Solitär",
    coach: ["Ziel: Lege alle Karten auf die vier Stapel oben rechts, jede Farbe für sich, vom Ass bis zum König.", "In den sieben Spalten legst du eine Karte auf eine um eins höhere der anderen Farbe: eine rote 9 auf eine schwarze 10. Ganze Folgen kannst du auf einmal ziehen.", "Nur ein König darf in eine leere Spalte. Tippe auf den Stapel oben links für neue Karten.", "Tippe eine Karte an und sie springt an den besten Platz. Festgefahren? Der Tipp zeigt immer einen Zug, mit dem du noch gewinnen kannst."],
    ok: "Los geht's!",
    hop: {
      start: "Jedes Spiel hier ist lösbar. Los geht's!",
      nice: ["Ab nach Hause!", "Gut, noch eine!", "Quak, starker Zug!"],
      flip: ["Oh, eine neue Karte!", "Was liegt wohl darunter…?"],
      stuck: "Hmm, ich sehe keinen Zug. Zurück?",
      finish: "Alles aufgedeckt. Ich mach den Rest!",
      lost: "Hmm, von hier aus ist das Spiel nicht mehr zu gewinnen. Nimm ein paar Züge zurück und probier einen anderen Weg.",
      thinking: "Lass mich überlegen…",
    },
  },
};
