import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-football-bingo",
  game: "footballbingo",
  title: "How to Play Football Bingo: Rules, Slots and Tips",
  seoTitle: "How to Play Football Bingo | GameLake",
  description:
    "How Football Bingo works: a footballer every 7 seconds, 16 album slots (clubs, countries, a league, positions, a decade, trophies), 3 lives, 2 swaps, streaks and 1v1 matches.",
  published: "2026-11-29",
  updated: "2026-11-29",
  answer:
    "Football Bingo calls **a footballer every 7 seconds**. Stick him on **a slot of your 16-slot album page that he fits**: a club he has played for, his country, the league he plays in now, his position, his decade of birth or a trophy. **A wrong slot tears one of your 3 lives**; too slow and he goes back in the pack. **Fill the page to win.**",
  sections: [
    {
      heading: "The slots",
      blocks: [
        {
          type: "p",
          text: "Every album page has 16 slots: six clubs, four countries, a league, two positions, a decade and two trophies, in a different order every day. The pack has 24 stickers, and every slot has at least one player of its own in it, so a page can always be filled.",
        },
        {
          type: "ul",
          items: [
            "**Club**: he plays there now or played there before (among the clubs of the five big leagues).",
            "**Country**: the national team he plays for.",
            "**League**: the league he plays in now: Premier League, LaLiga, Serie A, Bundesliga or Ligue 1.",
            "**Position**: goalkeeper, defender, midfielder or forward.",
            "**Born in the …s**: the decade of his birth year.",
            "**World Cup winner** and **Champions League winner**: he has lifted the trophy.",
            "[Play Football Bingo](/games/football-bingo/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "The clock, lives and swaps",
      blocks: [
        {
          type: "p",
          text: "The LED board counts down 7 seconds for each sticker. Drag it onto a slot or tap the slot. A wrong slot tears a life but the sticker stays in your hand, so you can still put him somewhere right. If the clock runs out he goes to the bottom of the pack; the second time he's gone. Two swaps send a sticker back at once, for the ones that fit nothing still open. Right stickers in a row build a streak up to x5, and a full page scores a bonus for every life left.",
        },
      ],
    },
    {
      heading: "Matches: same page, first to fill it wins",
      blocks: [
        {
          type: "p",
          text: "PLAY A MATCH finds you an opponent and deals you both the same page and pack. You each play on your own clock; the first to fill the page wins, and if nobody does, more slots filled wins. Play a friend gives you a code to send someone you know.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Narrow slots first.** A small club or a trophy fits few players; a decade or a position fits many.",
            "**Keep the wide slots open** for the stickers that fit nothing else.",
            "**Swap instead of guessing.** A wrong slot costs a life; a swap costs nothing but a swap.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-football-quiz", "how-to-play-guess-the-footballer", "how-to-play-football-grid"],
  faq: [
    ["Where do the players come from?", "From Wikidata's free data: players with a current club in the five big European leagues. Trophy slots use Wikipedia's lists of World Cup and Champions League winners."],
    ["Is there a new page every day?", "Yes, a new album page and pack at midnight, the same for everyone. Unlimited pages are always open as practice."],
    ["Is Football Bingo free?", "Yes. It's free on phone and computer, with no account and no download."],
  ],
};

export default article;
