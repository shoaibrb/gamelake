import type { HubText } from "../types";

/** solitaire hub, en (1022 words of copy). */
const text: HubText = {
  ...{
  "lead": "Klondike, Spider, FreeCell and a few quick ones for a short break. A new deal every day.",
  "chips": [
    "All",
    "Classic",
    "Long games",
    "Quick games",
    "Daily deal"
  ],
  "card": {
    "h2": "Today's deals",
    "sub": "The same cards for everyone today. Play them all to grow your streak",
    "clock": "New deals in"
  },
  "special": [
    {
      "h2": "Pick how hard",
      "items": [
        {
          "name": "Solitaire, turn 1",
          "line": "Easy, one card at a time"
        },
        {
          "name": "Solitaire, turn 3",
          "line": "The old-school way"
        },
        {
          "name": "Spider, 1 suit",
          "line": "A gentle start"
        },
        {
          "name": "Spider, 2 suits",
          "line": "Where most people settle"
        },
        {
          "name": "Spider, 4 suits",
          "line": "The real test"
        },
        {
          "name": "FreeCell",
          "line": "Almost every deal can be won"
        }
      ]
    }
  ],
  "moreH2": "More for card players",
  "guidesH2": "Solitaire guides"
},
  md: `# Free solitaire games to play online

Solitaire is the card game you play on your own, and there's more than one. This page has all of ours: the classic Klondike everyone knows, Spider for when you've got time, FreeCell for when you want to think, and a few quick ones for a short break. They're free, there's nothing to download, and they work in your browser on a phone or a computer.

## Klondike, the classic

When most people say solitaire, they mean Klondike, and that's our [[solitaire]]. You've got seven columns, the first card face up on each and the rest face down. Build down in alternating colours, red on black on red, and move whole runs between columns. Every Ace goes up to the foundations, then you build each suit up from Ace to King. Get all 52 cards home and you've won.

On Easy you turn one card at a time from the deck. On Medium and Hard it's three at a time, the old-school way, which makes the deck harder to get through. If that's how you learned it, there's a page that opens straight on [turn 3 solitaire](#solitaire-turn-3).

## Spider Solitaire, the long one

[[spider]] uses two decks and ten columns. Instead of sending cards to the foundations one at a time, you build a whole suit in one column, King down to Ace, and it clears itself off the table. Do that eight times and you've won.

How hard it is depends on the suits. [One suit Spider](#spider-1-suit) is a gentle game where any card goes on any card one higher. Two suits, the Medium game, is where most people settle. And [four suit Spider](#spider-4-suits) is the real test: it can take an hour, and you'll need every empty column you can get.

## FreeCell, the thinker

[[freecell]] deals every card face up from the start, so there's no luck in what you can see. You've got four free cells to park a card in while you work, and four foundations to build up. Almost every deal can be won, which makes it the fairest solitaire there is. If you lose, it was a move you made, and you'll spot it next time.

## Quick solitaire games for a short break

Not got long? These three take a few minutes each.

[[pyramid]] lays the cards out in a triangle. Take pairs that add up to 13 (a Queen counts as 12, a Jack 11, a King goes on its own) and clear the pyramid down to the bottom.

[[tripeaks]] has three peaks of cards. Take any card one higher or one lower than the card on the pile, and keep a run going as long as you can. Long runs are what win it.

[[golf]] works like TriPeaks, but the cards lie face up in seven columns of five. On Easy a King and an Ace count as neighbours; on Hard a King stops the run dead. It's short, and harder than it looks.

## Mahjong Solitaire, the tile version

[[mahjong]] isn't a card game, but it's played alone and it's the same idea: clear the table one pair at a time. Pick two free tiles that match and they're gone. A tile is free when nothing sits on top of it and one side is open. Ours is painted like blue and white porcelain.

## A new deal every day

Every solitaire game here has a daily deal. At midnight everyone gets the same cards, so you can play today's deal and then compare your time and moves with a friend. Play it every day and your streak grows. Our [daily puzzles](@daily) page keeps all of them together.

## Stuck? Ask Hops

When you can't see a move, tap Hops and he'll show you the best one and tell you why. It's there to help you learn, so you'll start spotting those moves yourself. And if you make a mistake, Undo takes it back.

## Which solitaire game should you play first?

- You just want to play cards: [[solitaire]] on Easy.
- You've got half an hour and a cup of tea: [[spider]] with two suits.
- You like a game you can win if you think hard enough: [[freecell]].
- Five minutes on the bus: [[tripeaks]] or [[pyramid]].
- You'd rather have tiles than cards: [[mahjong]].

## A few tips

**Klondike:** turn over the face-down cards first. A move that frees one is nearly always better than one that just shuffles cards around.

**Klondike:** don't rush to fill an empty column with any old card. Save it for a King, ideally one with a useful run under it.

**Spider:** build in the same suit whenever you can. Mixed-suit runs look like progress, but you can't move them as one.

**FreeCell:** every free cell you fill makes the next move harder. Plan a few moves ahead before parking a card.

**TriPeaks:** when you've got a choice, take the card that turns over a face-down one. More open cards means longer runs.

## Questions people ask

**Are these solitaire games free?**
Yes. Every one of them is free to play, and you don't need an account. Make one if you want your best times and streaks kept on every device.

**What's the difference between Solitaire, Spider and FreeCell?**
Solitaire (Klondike) has hidden cards and one deck. Spider uses two decks and you build whole suits in the columns. FreeCell shows every card from the start and gives you four cells to park cards in, so it's almost all skill.

**What's the hardest solitaire?**
Four suit Spider takes the longest to win. Klondike with three cards turned at a time is the hardest to win at all, because some deals just can't be beaten.

**Can every game of solitaire be won?**
Not every Klondike deal, no. FreeCell is the exception: almost every deal can be won with the right moves.

**Does solitaire work on my phone?**
Yes. Tap a card to send it to the best spot, or drag it where you want it. Every game works with a finger as well as a mouse.`,
};
export default text;
