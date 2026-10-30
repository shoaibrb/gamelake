import type { Locale } from "@/lib/i18n";

export type FcStrings = {
  help: string;
  dealNo: (n: number) => string;
  moves: string;
  solved: string;
  solvedBody: string;
  cell: string;
  hop: { start: string; home: string[]; stuck: string; tight: string };
};

export const fcStrings: Record<Locale, FcStrings> = {
  en: {
    help: "Every card is face up. Use the four free cells to park cards, build columns down in alternating colours, and send each suit home from Ace to King.",
    dealNo: (n) => `Deal #${n}`,
    moves: "Moves",
    solved: "FreeCell solved!",
    solvedBody: "Every suit is home. Try another deal?",
    cell: "Free cell",
    hop: { start: "All cards face up. Plan ahead!", home: ["Home it goes!", "Nice, the suits are filling up!"], stuck: "No useful move I can see. Try Undo?", tight: "Careful, free cells are nearly full!" },
  },
  es: {
    help: "Todas las cartas están boca arriba. Usa las cuatro celdas libres para dejar cartas, baja columnas alternando colores y lleva cada palo a casa del As al Rey.",
    dealNo: (n) => `Mano n.º ${n}`,
    moves: "Movimientos",
    solved: "¡FreeCell resuelto!",
    solvedBody: "Todos los palos están en casa. ¿Otra mano?",
    cell: "Celda libre",
    hop: { start: "Todas boca arriba. ¡Piensa antes de mover!", home: ["¡A su casa!", "¡Bien, los palos se van llenando!"], stuck: "No veo un movimiento útil. ¿Deshacer?", tight: "¡Ojo, las celdas libres están casi llenas!" },
  },
  pt: {
    help: "Todas as cartas ficam viradas para cima. Use as quatro células livres para guardar cartas, monte colunas alternando cores e leve cada naipe para casa do Ás ao Rei.",
    dealNo: (n) => `Mão nº ${n}`,
    moves: "Jogadas",
    solved: "FreeCell resolvido!",
    solvedBody: "Todos os naipes em casa. Mais uma mão?",
    cell: "Célula livre",
    hop: { start: "Tudo virado pra cima. Planeje!", home: ["Pra casa!", "Boa, os naipes estão enchendo!"], stuck: "Não vejo jogada útil. Desfazer?", tight: "Cuidado, as células livres estão quase cheias!" },
  },
  tr: {
    help: "Bütün kartlar açık. Kartları bırakmak için dört boş hücreyi kullan, sütunları renkleri değiştirerek azalan sırayla diz ve her türü As'tan Papaz'a evine gönder.",
    dealNo: (n) => `${n}. el`,
    moves: "Hamle",
    solved: "FreeCell çözüldü!",
    solvedBody: "Bütün türler evinde. Yeni bir el?",
    cell: "Boş hücre",
    hop: { start: "Bütün kartlar açık. Önceden planla!", home: ["Evine gitti!", "Güzel, türler doluyor!"], stuck: "İşe yarar bir hamle göremiyorum. Geri al?", tight: "Dikkat, boş hücreler neredeyse dolu!" },
  },
  fr: {
    help: "Toutes les cartes sont visibles. Utilisez les quatre cellules libres pour garer des cartes, descendez les colonnes en alternant les couleurs et rangez chaque couleur de l'As au Roi.",
    dealNo: (n) => `Donne n° ${n}`,
    moves: "Coups",
    solved: "FreeCell réussi !",
    solvedBody: "Toutes les couleurs sont rangées. Une autre donne ?",
    cell: "Cellule libre",
    hop: { start: "Tout est visible. Réfléchissez avant !", home: ["Et hop, rangée !", "Bien, les piles se remplissent !"], stuck: "Je ne vois pas de coup utile. Annuler ?", tight: "Attention, les cellules sont presque pleines !" },
  },
  de: {
    help: "Alle Karten liegen offen. Parke Karten in den vier freien Zellen, baue Spalten absteigend in wechselnden Farben und lege jede Farbe vom Ass bis zum König ab.",
    dealNo: (n) => `Spiel Nr. ${n}`,
    moves: "Züge",
    solved: "FreeCell gelöst!",
    solvedBody: "Alle Farben sind abgelegt. Noch ein Spiel?",
    cell: "Freie Zelle",
    hop: { start: "Alles liegt offen. Plane voraus!", home: ["Ab nach Hause!", "Gut, die Stapel füllen sich!"], stuck: "Ich sehe keinen sinnvollen Zug. Zurück?", tight: "Vorsicht, die Zellen sind fast voll!" },
  },
};
