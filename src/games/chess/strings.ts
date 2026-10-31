import type { Locale } from "@/lib/i18n";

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
};
