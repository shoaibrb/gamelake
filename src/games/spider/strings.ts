import type { Locale } from "@/lib/i18n";

export type SpiderStrings = {
  help: string;
  suits: (n: number) => string;
  moves: string;
  deal: string;
  dealBlocked: string;
  solved: string;
  solvedBody: string;
  hop: { start: string; run: string[]; stuck: string };
};

export const spiderStrings: Record<Locale, SpiderStrings> = {
  en: {
    help: "Build down from King to Ace. Same-suit runs move together, and a full run of one suit leaves the table. Tap the deck to deal a new row.",
    suits: (n) => (n === 1 ? "1 suit" : `${n} suits`),
    moves: "Moves",
    deal: "Deal",
    dealBlocked: "Fill every empty column before dealing.",
    solved: "Spider solved!",
    solvedBody: "All eight runs are complete. Another web?",
    hop: { start: "Line them up from King to Ace!", run: ["A full run! Off it goes!", "Ribbit, run complete!"], stuck: "Hmm, try dealing a new row, or Undo." },
  },
  es: {
    help: "Ordena de Rey a As. Las escaleras del mismo palo se mueven juntas y una escalera completa sale de la mesa. Toca el mazo para repartir una fila.",
    suits: (n) => (n === 1 ? "1 palo" : `${n} palos`),
    moves: "Movimientos",
    deal: "Repartir",
    dealBlocked: "Llena todas las columnas vacías antes de repartir.",
    solved: "¡Spider resuelto!",
    solvedBody: "Las ocho escaleras están completas. ¿Otra partida?",
    hop: { start: "¡Ordénalas de Rey a As!", run: ["¡Escalera completa! ¡Fuera!", "¡Croac, escalera lista!"], stuck: "Mmm, reparte otra fila o deshaz." },
  },
  pt: {
    help: "Monte do Rei ao Ás. Sequências do mesmo naipe se movem juntas, e uma sequência completa sai da mesa. Toque no monte para distribuir uma fileira.",
    suits: (n) => (n === 1 ? "1 naipe" : `${n} naipes`),
    moves: "Jogadas",
    deal: "Distribuir",
    dealBlocked: "Preencha todas as colunas vazias antes de distribuir.",
    solved: "Spider resolvido!",
    solvedBody: "As oito sequências estão completas. Mais uma?",
    hop: { start: "Organize do Rei ao Ás!", run: ["Sequência completa! Lá se vai!", "Croac, sequência pronta!"], stuck: "Hmm, distribua outra fileira ou desfaça." },
  },
  tr: {
    help: "Papaz'dan As'a doğru diz. Aynı türden seriler birlikte taşınır, tamamlanan seri masadan kalkar. Yeni sıra dağıtmak için desteye dokun.",
    suits: (n) => `${n} tür`,
    moves: "Hamle",
    deal: "Dağıt",
    dealBlocked: "Dağıtmadan önce boş sütunları doldur.",
    solved: "Spider çözüldü!",
    solvedBody: "Sekiz serinin hepsi tamam. Yeni oyun?",
    hop: { start: "Papaz'dan As'a sırala!", run: ["Seri tamam! Gidiyor!", "Vırak, seri bitti!"], stuck: "Hmm, yeni sıra dağıt ya da geri al." },
  },
  fr: {
    help: "Descendez du Roi à l'As. Les suites de même couleur se déplacent ensemble, et une suite complète quitte la table. Touchez la pioche pour distribuer une rangée.",
    suits: (n) => (n === 1 ? "1 couleur" : `${n} couleurs`),
    moves: "Coups",
    deal: "Distribuer",
    dealBlocked: "Remplissez toutes les colonnes vides avant de distribuer.",
    solved: "Spider réussi !",
    solvedBody: "Les huit suites sont complètes. Une autre partie ?",
    hop: { start: "Du Roi à l'As, c'est parti !", run: ["Suite complète ! Et hop !", "Croâ, suite terminée !"], stuck: "Hmm, distribuez une rangée ou annulez." },
  },
  de: {
    help: "Baue absteigend vom König zum Ass. Folgen in einer Farbe bewegen sich zusammen, eine volle Folge verlässt den Tisch. Tippe auf den Stapel, um eine Reihe zu geben.",
    suits: (n) => (n === 1 ? "1 Farbe" : `${n} Farben`),
    moves: "Züge",
    deal: "Geben",
    dealBlocked: "Fülle alle leeren Spalten, bevor du gibst.",
    solved: "Spider gelöst!",
    solvedBody: "Alle acht Folgen sind fertig. Noch eine Runde?",
    hop: { start: "Vom König bis zum Ass!", run: ["Volle Folge! Weg damit!", "Quak, Folge fertig!"], stuck: "Hmm, gib eine neue Reihe oder geh zurück." },
  },
};
