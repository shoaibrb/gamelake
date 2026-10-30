import type { Locale } from "@/lib/i18n";

export type MjStrings = {
  help: string;
  pairs: string;
  shuffle: string;
  undo: string;
  solved: string;
  solvedBody: string;
  hop: { start: string; nice: string[]; stuck: string; blocked: string; noShuffle: string };
};

export const mjStrings: Record<Locale, MjStrings> = {
  en: {
    help: "Tap two matching tiles to clear them. A tile can be picked when nothing is on top of it and its left or right side is open. Any flower matches any flower, any season any season.",
    pairs: "Pairs left",
    shuffle: "Shuffle",
    undo: "Undo",
    solved: "Board cleared!",
    solvedBody: "Every tile is matched. Another board?",
    hop: {
      start: "Every board here can be cleared. Find the pairs!",
      nice: ["Nice pair!", "Splash, gone!", "Ribbit, combo!"],
      stuck: "No pairs left to pick. Shuffle the board!",
      blocked: "That one is stuck. Free tiles have an open side.",
      noShuffle: "Hmm, even a shuffle can't help. Try Undo.",
    },
  },
  es: {
    help: "Toca dos fichas iguales para quitarlas. Una ficha se puede elegir si no tiene nada encima y su lado izquierdo o derecho está libre. Cualquier flor combina con cualquier flor, y cualquier estación con cualquier estación.",
    pairs: "Parejas",
    shuffle: "Mezclar",
    undo: "Deshacer",
    solved: "¡Tablero despejado!",
    solvedBody: "Todas las fichas emparejadas. ¿Otro tablero?",
    hop: {
      start: "Todos los tableros se pueden despejar. ¡Busca las parejas!",
      nice: ["¡Buena pareja!", "¡Splash, fuera!", "¡Croac, combo!"],
      stuck: "No quedan parejas libres. ¡Mezcla el tablero!",
      blocked: "Esa está bloqueada. Las fichas libres tienen un lado abierto.",
      noShuffle: "Mmm, ni mezclando se arregla. Prueba a deshacer.",
    },
  },
  pt: {
    help: "Toque em duas peças iguais para removê-las. Uma peça pode ser escolhida quando não há nada em cima dela e o lado esquerdo ou direito está livre. Qualquer flor combina com qualquer flor, e qualquer estação com qualquer estação.",
    pairs: "Pares",
    shuffle: "Embaralhar",
    undo: "Desfazer",
    solved: "Tabuleiro limpo!",
    solvedBody: "Todas as peças combinadas. Mais um?",
    hop: {
      start: "Todo tabuleiro aqui tem solução. Ache os pares!",
      nice: ["Belo par!", "Splash, foi!", "Croac, combo!"],
      stuck: "Não há pares livres. Embaralhe o tabuleiro!",
      blocked: "Essa está presa. Peças livres têm um lado aberto.",
      noShuffle: "Hmm, nem embaralhando. Tente desfazer.",
    },
  },
  tr: {
    help: "Aynı iki taşa dokunarak onları kaldır. Bir taşın üstü boşsa ve sağ ya da sol yanı açıksa seçilebilir. Her çiçek her çiçekle, her mevsim her mevsimle eşleşir.",
    pairs: "Kalan çift",
    shuffle: "Karıştır",
    undo: "Geri al",
    solved: "Tahta temizlendi!",
    solvedBody: "Bütün taşlar eşleşti. Yeni tahta?",
    hop: {
      start: "Buradaki her tahta temizlenebilir. Çiftleri bul!",
      nice: ["Güzel çift!", "Şlap, gitti!", "Vırak, kombo!"],
      stuck: "Seçilebilecek çift kalmadı. Tahtayı karıştır!",
      blocked: "O taş sıkışık. Serbest taşların bir yanı açıktır.",
      noShuffle: "Hmm, karıştırmak da işe yaramıyor. Geri al'ı dene.",
    },
  },
  fr: {
    help: "Touchez deux tuiles identiques pour les retirer. Une tuile est libre si rien n'est posé dessus et si son côté gauche ou droit est dégagé. Toutes les fleurs vont ensemble, toutes les saisons aussi.",
    pairs: "Paires",
    shuffle: "Mélanger",
    undo: "Annuler",
    solved: "Plateau terminé !",
    solvedBody: "Toutes les tuiles sont appariées. Un autre plateau ?",
    hop: {
      start: "Chaque plateau ici peut être terminé. Trouvez les paires !",
      nice: ["Belle paire !", "Plouf, disparues !", "Croâ, combo !"],
      stuck: "Plus aucune paire libre. Mélangez le plateau !",
      blocked: "Celle-là est bloquée. Une tuile libre a un côté dégagé.",
      noShuffle: "Hmm, même en mélangeant ça ne passe pas. Essayez Annuler.",
    },
  },
  de: {
    help: "Tippe zwei gleiche Steine an, um sie zu entfernen. Ein Stein ist frei, wenn nichts auf ihm liegt und seine linke oder rechte Seite offen ist. Jede Blume passt zu jeder Blume, jede Jahreszeit zu jeder Jahreszeit.",
    pairs: "Paare übrig",
    shuffle: "Mischen",
    undo: "Zurück",
    solved: "Brett geräumt!",
    solvedBody: "Alle Steine sind gepaart. Noch ein Brett?",
    hop: {
      start: "Jedes Brett hier ist lösbar. Finde die Paare!",
      nice: ["Schönes Paar!", "Platsch, weg!", "Quak, Kombo!"],
      stuck: "Keine freien Paare mehr. Misch das Brett!",
      blocked: "Der ist blockiert. Freie Steine haben eine offene Seite.",
      noShuffle: "Hmm, auch Mischen hilft nicht. Versuch Zurück.",
    },
  },
};
