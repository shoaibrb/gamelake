import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-klaverjassen",
  game: "klaverjassen",
  title: "How to Play Klaverjassen: Rules, Trumps and Roem",
  seoTitle: "How to Play Klaverjassen: Dutch Card Game Rules | GameLake",
  description:
    "Klaverjassen rules step by step: the deal, choosing trumps, following suit and over-trumping, Rotterdam vs Amsterdam, roem, nat and pit, and who wins.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Klaverjassen is a Dutch trick-taking game for **four players in two teams**, played with 32 cards. One team chooses **trumps**, then everyone plays 8 tricks: follow suit, and if you can't, **trump and over-trump**. Cards are worth 162 points a deal, plus **roem** for runs and other combinations in a trick. The team that chose trumps must score **more than half**, or it goes **nat**.",
  sections: [
    {
      heading: "Players, cards and the aim",
      blocks: [
        {
          type: "p",
          text: "Klaverjassen (also called klaverjas) is played by four people in two partnerships: partners sit across from each other. You use 32 cards, the 7 up to the Ace in each suit. Play goes to the left, clockwise. A game is usually 16 deals, called a *boom* (tree); the team with the most points at the end wins.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", tags: ["", "", "partner", ""] },
          alt: "A round green table. You sit at the bottom, Hops across at the top is your partner, Pip sits on the left and Shelly on the right.",
          caption: "You and Hops are a team against Pip and Shelly. Pip, on your left, plays after you.",
        },
        {
          type: "p",
          text: "Every rule below works the same in the [GameLake Klaverjassen game](/games/klaverjassen/), where Hops the turtle is your partner and Teach me explains each move.",
        },
      ],
    },
    {
      heading: "Dealing and choosing trumps",
      blocks: [
        {
          type: "p",
          text: "The dealer gives everyone 8 cards, in packets of 3, 2 and 3. The player on the dealer's left is the first player (*voorhand*): they speak first and lead the first trick. There are a few ways to choose trumps:",
        },
        {
          type: "ul",
          items: [
            "**Drawn suit (common online):** a suit is turned up. In turn, each player says *play* (that suit becomes trumps) or *pass*. If all four pass, the first player must pick one of the other three suits.",
            "**Forced (verplicht):** the first player always names trumps, whatever their hand.",
            "**Free bidding:** players take turns to name a suit or pass; the first to name one plays.",
          ],
        },
        {
          type: "p",
          text: "Whoever chooses trumps makes their team **the players** (*spelers*); the other team defends.",
        },
      ],
    },
    {
      heading: "Card ranks and points",
      blocks: [
        {
          type: "p",
          text: "Trumps rank differently from the other suits. The Jack of trumps (*boer*) is the highest card in the game, followed by the 9 of trumps (*nel*).",
        },
        {
          type: "ul",
          items: [
            "**Trumps:** Jack 20, 9 14, Ace 11, 10 10, King 4, Queen 3, 8 and 7 nothing.",
            "**Other suits:** Ace 11, 10 10, King 4, Queen 3, Jack 2, 9, 8 and 7 nothing.",
            "**Last trick:** 10 extra points. All cards plus the last trick make **162 points** per deal.",
          ],
        },
      ],
    },
    {
      heading: "Playing the tricks",
      blocks: [
        {
          type: "p",
          text: "The first player leads any card. The others play one card each, going left. The highest trump wins the trick; with no trump in it, the highest card of the suit led wins. The winner leads the next trick.",
        },
        {
          type: "ul",
          items: [
            "**Follow suit** whenever you can.",
            "**Trumps led:** you must play a higher trump than the best one on the table, if you have one.",
            "**Can't follow:** you must trump. If someone already trumped, you must **over-trump** if you can.",
            "**No under-trumping:** if you can't beat the trump on the table, play a card of another suit. You may only under-trump when you have nothing but trumps.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", trick: ["8h", "As", "", "Jh"], lead: 1, winner: 3, ring: ["8h"] },
          alt: "Pip on the left led the Ace of spades, Shelly on the right trumped with the Jack of hearts, and you have no spades: you trump with the 8 of hearts. An arrow points to Shelly, who wins.",
          caption: "Hearts are trumps. You have no spades, so you must trump. You can't beat Shelly's Jack, so you would play another suit if you had one; here you only have trumps left.",
        },
      ],
    },
    {
      heading: "Rotterdam or Amsterdam rules",
      blocks: [
        {
          type: "p",
          text: "The two best-known ways of playing differ in one rule: what you do when you can't follow suit and **your partner is already winning the trick**.",
        },
        {
          type: "ul",
          items: [
            "**Rotterdam (Rotterdams):** you must still trump (and over-trump), even on your partner's trick.",
            "**Amsterdam (Amsterdams):** you may play any card, so you can throw away a small card or add points to your partner's trick.",
          ],
        },
        {
          type: "p",
          text: "Agree on the rules before you start. You can play [Amsterdam Klaverjassen](/games/klaverjassen-amsterdam/) on its own page, or pick either rule before every game.",
        },
      ],
    },
    {
      heading: "Roem, nat and pit",
      blocks: [
        {
          type: "p",
          text: "**Roem** is bonus points for combinations that end up in one trick; the team that wins the trick scores them. Three cards in a row of one suit are 20, four in a row 50, the King and Queen of trumps together (*stuk*) 20, four Aces, Tens, Kings or Queens 100 and four Jacks 200. Runs go 7 8 9 10 J Q K A.",
        },
        {
          type: "p",
          text: "After the 8 tricks, add up each team's card points and roem. The players must score **more than half of all points**. If they don't, they are **nat**: they score nothing and the defenders get 162 plus all the roem of the deal. A team that takes all 8 tricks makes a **pit** worth 100 roem extra. The full scoring, with examples, is in our [Klaverjassen scoring guide](/guides/klaverjassen-scoring/).",
        },
      ],
    },
    {
      heading: "Winning the game",
      blocks: [
        {
          type: "p",
          text: "Write each deal's points on the score pad under *Wij* (us) and *Zij* (them). After 16 deals, the team with the higher total wins. On GameLake you can also play a shorter game of 8 deals, and online tables use 8 deals by default.",
        },
      ],
    },
  ],
  faq: [
    ["How many players do you need for Klaverjassen?", "Four, in two teams of two. On GameLake you can play alone with Hops and his friends, or online with one to three friends; Hops fills any empty seat."],
    ["What is the highest card in Klaverjassen?", "The Jack of trumps, worth 20 points. The 9 of trumps comes next (14), then the Ace of trumps."],
    ["Do you have to trump in Klaverjassen?", "Yes, when you can't follow suit you must trump, and over-trump if someone already did. With Amsterdam rules you don't have to when your partner is winning the trick."],
    ["What does nat mean?", "The team that chose trumps scored half of the points or less. It gets nothing for the deal and the other team scores 162 plus all roem."],
  ],
  related: ["klaverjassen-scoring", "how-to-play-belote"],
};

export default article;
