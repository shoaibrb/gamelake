import type { Article } from "../types";

/** Your pits each one step further from the store need one more stone for an extra turn. */
const distances = { 0: "6", 1: "5", 2: "4", 3: "3", 4: "2", 5: "1" };

const article: Article = {
  slug: "mancala-strategy",
  game: "mancala",
  title: "How to Win at Mancala: 8 Strategy Tips",
  seoTitle: "How to Win at Mancala: 8 Strategy Tips | GameLake",
  description:
    "Mancala strategy that wins: chain extra turns, play the pit nearest your store first, set up captures, protect big piles and count to 25. With diagrams.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "To win at Mancala, **chain extra turns** by playing pits whose stones end exactly in your store, starting with the pit **closest to the store**. Set up **captures** with your empty pits, and never leave a big pile opposite one of your opponent's empty pits. Keep count: with 48 stones in the game, **25 in your store wins**.",
  sections: [
    {
      heading: "1. Count every pit's distance to your store",
      blocks: [
        {
          type: "p",
          text: "Everything in Mancala starts with one bit of counting. Your pits are 1 to 6 steps from your store, counting from the right: the pit next to the store is 1 step away, the furthest one 6. **A pit whose number of stones equals its distance ends exactly in your store**, and that means a free extra turn. Before every move, scan your six pits for these matches.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            labels: distances,
            good: [2, 4, 5],
          },
          alt: "A board with the steps to your store written under each of your pits: 6, 5, 4, 3, 2, 1 from left to right. Three pits are ringed in lime because their stone count matches: the third pit (4 stones), the fifth (2) and the sixth (1).",
          caption:
            "Lime numbers are the steps to your store. Three pits match their number exactly (ringed), so each one is an extra turn.",
        },
        {
          type: "p",
          text: "Pits with **more** stones than their distance spill over to your opponent's side, which gives them stones. Pits with **fewer** stones stop on your side, which can set up a capture. Neither is bad, but the exact matches are where the free turns are.",
        },
      ],
    },
    {
      heading: "2. Chain extra turns from the right",
      blocks: [
        {
          type: "p",
          text: "When several pits are ready, the **order** matters. Every pit you sow drops a stone into each pit to its right, which changes their counts. So play the ready pit **closest to your store first**: it doesn't touch any of the others. Then the next one, and so on.",
        },
        {
          type: "p",
          text: "In the board above, playing right to left gives you **five turns in a row**: the 1-stone pit, then the 2-stone pit (which refills the first with exactly 1 stone), the 1-stone pit again, then the 4-stone pit (which drops 1 back into the last pit) and the last pit once more. That's 5 stones banked before you even start a normal move.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 3, 4, 1, 2, 1, 10, 3, 2, 4, 3, 4, 4, 6],
            sow: 2,
            bad: [4, 5],
          },
          alt: "The same board with the third pit sown first. Its 4 stones land in the next three pits and the store, so the fifth pit now has 3 and the sixth 2: neither is an extra turn any more (ringed in orange).",
          caption:
            "Play the 4-stone pit first and you still get one extra turn, but it adds a stone to the two ready pits on its right and spoils both.",
        },
      ],
    },
    {
      heading: "3. Open with the third pit, then the sixth",
      blocks: [
        {
          type: "p",
          text: "At the start every pit holds 4 stones, and the only pit 4 steps from your store is your **third pit from the left**. Playing it puts the last stone in your store, so you go again with 1 stone already banked. A strong follow-up is the **sixth pit** (the one next to your store), which now holds 5: it banks another stone and sends four to your opponent's side, away from your own pits. Hops' search agrees with this classic opening on Hard.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
            sow: 2,
          },
          alt: "The starting position with your third pit sown: its four stones land in pits four, five and six and the last in your store, which is ringed in lime for the extra turn.",
          caption: "The best-known first move: 4 stones, 4 steps, extra turn.",
        },
      ],
    },
    {
      heading: "4. Set up captures with empty pits",
      blocks: [
        {
          type: "p",
          text: "A capture happens when your last stone lands in an **empty pit on your side** and the pit opposite has stones. The best captures are planned: an empty pit across from a **big pile**, plus a pit to the left of it with exactly enough stones to land there.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [2, 1, 0, 3, 2, 1, 12, 2, 1, 0, 5, 3, 2, 14],
            sow: 0,
          },
          alt: "Your first pit has 2 stones and your third pit is empty, opposite Hops' pit of 5. Sowing the first pit lands the last stone in the empty third pit, and orange arrows move the 5 opposite stones plus your stone into your store.",
          caption:
            "2 stones, 2 steps, into an empty pit facing 5 stones: a 6-stone capture.",
        },
        {
          type: "ul",
          items: [
            "Empty a pit on purpose by sowing it, then aim another pit at it on your next turn.",
            "A pit with **13 stones** goes all the way round and lands back in itself, now empty: a long-range capture of whatever has piled up opposite.",
            "Captures end your turn, so take your extra turns **first** and capture with the last move.",
          ],
        },
      ],
    },
    {
      heading: "5. Protect your big piles",
      blocks: [
        {
          type: "p",
          text: "Your opponent is looking for the same captures. Before you end your turn, check every **empty pit on their side**: is there a big pile of yours opposite it, and can one of their pits reach it? If so, you have two fixes.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mancala",
            board: [1, 2, 0, 9, 3, 1, 8, 2, 1, 0, 3, 2, 2, 14],
            sow: 7,
            side: 1,
            bad: [3],
          },
          alt: "Hops' pit on the far right of the top row has 2 stones. Sowing it lands the last stone in Hops' empty pit opposite your 9-stone pit, and orange arrows carry your 9 stones plus his 1 into Hops' store on the left.",
          caption:
            "Danger: Hops' 2-stone pit lands in his empty pit, right across from your 9 stones. Leave it and he takes 10.",
        },
        {
          type: "ol",
          items: [
            "**Move the pile.** Sowing the 9 stones spreads them along your row and onto Hops' side, and one of them fills his empty pit.",
            "**Block the landing.** Drop a stone into the empty pit he needs (or into the pit he would sow from, so it overshoots). A pit that isn't empty can't capture.",
          ],
        },
        {
          type: "tip",
          text: "When you press Teach me on GameLake and a pile of yours is in danger, Hops lights up the pit to play and says whether it moves the pile to safety or blocks the landing.",
        },
      ],
    },
    {
      heading: "6. Watch your opponent's extra turns",
      blocks: [
        {
          type: "p",
          text: "The counting trick works for your opponent too. Their pits are 1 to 6 steps from **their** store, counting from their right (your left). If they have several pits ready for extra turns, a stone from you can break the match: sowing a pit that reaches their side adds 1 to each pit it passes, so a ready 2 becomes a useless 3.",
        },
      ],
    },
    {
      heading: "7. Hoard late in the game, and count to 25",
      blocks: [
        {
          type: "p",
          text: "When one row is empty the game stops, and the stones still on each side go to their owner. So late in the game, **stones on your side are almost as good as stones in your store**, while stones you sow onto your opponent's side may end up theirs. A common plan is to let a pile grow in one of your left-hand pits, far from your store, and to avoid moves that feed the other row.",
        },
        {
          type: "p",
          text: "Keep a running total. There are 48 stones, so **25 in your store is a guaranteed win**: once you're there, play safe and just stop your opponent capturing. If you're behind, look for a capture or a long chain of extra turns; slow moves won't catch up.",
        },
      ],
    },
    {
      heading: "8. Look one move ahead for every pit",
      blocks: [
        {
          type: "p",
          text: "Before you commit, ask three questions about the pit you want to play: **Where does the last stone land?** (store, empty pit, or somewhere harmless). **What does it give my opponent?** (stones on their side, a ready pit, a capture). **What does it leave me next turn?** (a new ready pit, a new empty pit to aim at). Strong play is mostly doing this for all six pits, every turn.",
        },
        {
          type: "p",
          text: "It's a lot to count at first, which is why [Mancala on GameLake](/games/mancala/) shows the number of stones on every pit and a lime count of the stones still in hand while sowing. Play Hops on Easy to practise the counting, use **Teach me** when you're unsure, then move up to Hard: Hops looks about eleven moves ahead there. When you know the basics, the Daily puzzle gives you a fresh endgame to win every day.",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the best first move in Mancala?",
      "Play your third pit from the left. With 4 stones and 4 steps to your store, its last stone lands in the store and you go again. A common follow-up is the pit next to your store.",
    ],
    [
      "Is there a trick to always win at Mancala?",
      "No trick wins every game, but going first helps: computer analysis shows the first player in standard 6-pit, 4-stone Mancala can force a win with perfect play. In practice, chaining extra turns and avoiding captures wins most games against casual players.",
    ],
    [
      "Should you hoard stones in Mancala?",
      "Late in the game, yes. Stones left on your side when a row empties go to your store, so a big pile can be worth a lot. Keep it away from your opponent's empty pits, though, or it becomes their capture.",
    ],
    [
      "How many stones do you need to win Mancala?",
      "25. There are 48 stones in total, so 25 or more in your store is more than your opponent can reach.",
    ],
    [
      "How do you stop the other player capturing?",
      "Move the pile they're aiming at, or drop a stone into the empty pit their last stone would land in. An empty pit stops being a threat as soon as it has a stone in it.",
    ],
  ],
  related: [
    "how-to-play-mancala",
    "how-to-win-at-reversi",
    "how-to-win-checkers",
    "dominoes-strategy",
  ],
};

export default article;
