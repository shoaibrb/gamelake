/** Long-form help for one game page: what people search for, answered on the page. */
export type Guide = {
  /** Two or three sentences introducing the game (shown under the title). */
  intro: string;
  /** Ordered steps for "How to play". */
  howTo: string[];
  /** Short strategy tips. */
  tips: string[];
  /** Question / answer pairs; also published as FAQ structured data. */
  faq: [string, string][];
};

export type GuideLabels = { howToPlay: string; tips: string; faq: string; controls: string; modes: string };

export type GuideSet = { labels: GuideLabels; games: Record<string, Guide> };
