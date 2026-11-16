import type { Locale } from "@/lib/i18n";
import type { Guide } from "./types";

/**
 * Page guides for the variation pages (src/lib/variants.ts), keyed by variation id.
 * Each answers the search the page is for ("klondike solitaire turn 3", "solitario spider 4 palos",
 * "caça palavras infantil") and describes exactly what that page plays.
 */
export const variantGuides: Record<Locale, Record<string, Guide>> = {
  en: {
    "xmasquiz-newyear": {
      intro:
        "A free New Year's Eve quiz for the party: 40 trivia questions on how the world sees in the new year (12 grapes in Spain, 108 bells in Japan, smashed plates in Denmark), where the calendar comes from, lucky food and the chemistry of fireworks. Put it on the TV and play as teams, pass one phone round the room, or send a link so up to 8 friends answer on their own phones. A small clock on the start card counts down to your own midnight.",
      howTo: [
        "Tap one of the four answers before the time bar runs out: right answers score 100, plus up to 100 for speed.",
        "After each question you see the right answer with a fun fact about the tradition.",
        "Play solo, pass one phone round the room in Party mode, or choose Online for up to 8 people answering at once on their own phones.",
      ],
      tips: [
        "Put it on the biggest screen and play in teams: one person taps the answer the team agrees on.",
        "Start about half an hour before midnight: a 20-question round ends just in time for the countdown.",
        "Online, everyone gets the same question at once and the first right answers score a bonus.",
      ],
      faq: [
        ["Is the New Year's Eve quiz free?", "Yes. It's free in your browser on phone, tablet, computer or TV, with no download and no account."],
        ["Can we play with friends who aren't at the party?", "Yes. Choose Online and send the link: up to 8 people answer the same questions at the same time, each in their own language."],
        ["Where can I read the questions and answers?", "Our New Year trivia guide has all 40 with answers, ready to read aloud."],
      ],
    },
    "bingo-newyear": {
      intro:
        "New Year's Eve bingo, free: play online with friends who can't be there, or run the party game at home with the caller on the TV and printable bingo cards. Gold balls and midnight-blue cards, 75 or 90 balls, and up to 8 players online.",
      howTo: [
        "Play against Hops and friends on one device, or choose Online and send the link (up to 8 players).",
        "Mark the numbers as they're called; on Easy the game marks them for you.",
        "Call Bingo when you complete a line (or a full card on 90 balls). For the party, use the Caller on the TV and print 6 cards.",
      ],
      tips: [
        "For a party, put the Caller on the biggest screen and let the voice read the numbers.",
        "Small prizes for a line, two lines and a full house keep everyone playing to the end.",
        "Play a quick round at 11:45 so the winner is crowned just before midnight.",
      ],
      faq: [
        ["Is New Year's Eve bingo free?", "Yes. It's free in your browser with no money, no sign-up and no download."],
        ["Can I print New Year bingo cards?", "Yes. Open the Caller and choose Print to get 6 bingo cards ready for the party."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Valentine's Day word search puzzles, free in your browser: find love words, a date night, chocolates and love notes, each letter on a candy heart. Four word lists, Easy, Medium and Hard grids and a new puzzle every game.",
      howTo: ["Pick Easy, Medium or Hard: bigger grids hide more words in more directions.", "Drag across the letters of a word from the list (or tap its first and last letter).", "Find every word to finish the puzzle; Hint shows where a word starts."],
      tips: ["Look for the rare letters first: a Y, a K or a double letter stands out.", "Long words like SWEETHEART are easier to spot than short ones like HUG.", "On Hard, words also run backwards and diagonally: scan in every direction."],
      faq: [["Is the Valentine's word search free?", "Yes. It's free in your browser on phone, tablet or computer, with no download and no printing."], ["Can we play it together?", "Yes. Sit side by side and take turns finding words: one spots a word, the other drags it."]],
    },
    "wordsearch-newyear": {
      intro:
        "New Year's word search puzzles, free in your browser: find the countdown, the confetti, the fireworks and the party food. Four word lists (New Year's Eve, fireworks, new beginnings and party food), Easy, Medium and Hard grids and a new puzzle every game.",
      howTo: [
        "Pick Easy, Medium or Hard: bigger grids hide more words in more directions.",
        "Drag across the letters of a word from the list (or tap its first and last letter).",
        "Find every word to finish the puzzle; Hint shows where a word starts.",
      ],
      tips: [
        "Look for the rare letters first: a Z, an X or a double letter stands out.",
        "Long words like COUNTDOWN are easier to spot than short ones.",
        "On Hard, words also run backwards and diagonally: scan in every direction.",
      ],
      faq: [
        ["Is the New Year word search free?", "Yes. It's free in your browser on phone, tablet or computer, with no download and no printing."],
        ["Is it good for kids?", "Yes. Easy has a small grid with words that only run across and down."],
      ],
    },
    "crossword-valentine": {
      intro:
        "Free Valentine's Day crosswords with clues about Cupid, roses, chocolates, love letters and sweet names. Every round builds a new grid from about 40 Valentine's words, set on a lace-paper love letter. Pick Easy, Medium or Hard, tap a square and type.",
      howTo: ["Pick Easy (5 words), Medium (8) or Hard (12).", "Tap a square to choose a word and read its clue; tap again to switch between across and down.", "Type the answer. Finish every word to solve the crossword; Hint shows one letter if you're stuck."],
      tips: ["Start with the short words: answers like HUG or KISS give you letters for the long ones.", "Many clues are pet names and gifts: think of what goes in a card or a box of chocolates.", "Teach me points to the clue that's easiest to crack right now."],
      faq: [["Is the Valentine's crossword free?", "Yes. It's free in your browser, with no sign-up and no download, on phones and computers."], ["Can couples solve it together?", "Yes. One reads the clues out loud and the other types, or swap after every word."], ["Do I get a new crossword each time?", "Yes. Every round picks words from the Valentine's list and builds a fresh grid."]],
    },
    "crossword-christmas": {
      intro:
        "Free Christmas crosswords with clues about Santa, reindeer, carols, mistletoe and Christmas dinner. Every round builds a new grid from more than 40 Christmas words, so you can play again and again. Pick Easy, Medium or Hard, tap a square and type; there's nothing to download.",
      howTo: [
        "Pick Easy (5 words), Medium (8) or Hard (12).",
        "Tap a square to choose a word and read its clue; tap again to switch between across and down.",
        "Type the answer. Finish every word to solve the crossword; Hint shows one letter if you're stuck.",
      ],
      tips: [
        "Start with the short words: three- and four-letter answers like ELF or EVE give you letters for the long ones.",
        "Fill-in-the-blank clues (Jingle ___) are usually the quickest.",
        "Teach me points to the clue that's easiest to crack right now.",
      ],
      faq: [
        ["Is the Christmas crossword free?", "Yes. It's free in your browser, with no sign-up and no download, on phones and computers."],
        ["Is it good for kids?", "Yes. Easy has five short words and the clues are family-friendly, so it works for kids and grown-ups together."],
        ["Do I get a new crossword each time?", "Yes. Every round picks words from the Christmas list and builds a fresh grid."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Free Christmas jigsaw puzzles made from eight classic paintings: Bruegel's Hunters in the Snow, a Vienna Christmas market, Carl Larsson's Christmas Eve, skaters in Central Park, Silent Night and more. Pick a painting, choose Easy, Medium or Hard, and drag the pieces into place. The title and painter show under the puzzle, and there's nothing to download.",
      howTo: [
        "Tap Picture to choose a painting, then a size: Easy (12 pieces), Medium (35) or Hard (63).",
        "Drag pieces from the tray onto the board; a piece in the right spot snaps in.",
        "Finish the picture to win. Edges first is the classic way to start.",
      ],
      tips: [
        "Sort out the edge pieces first and build the frame.",
        "Group pieces by colour: sky, snow, coats, the Christmas tree.",
        "On Easy and Medium a faint ghost of the picture shows where pieces go.",
      ],
      faq: [
        ["Are these Christmas paintings free to use?", "Yes. They are all public domain: the painters died long ago, and the pictures come from museum open-access collections and Wikimedia Commons."],
        ["Which Christmas paintings are there?", "Silent Night (Viggo Johansen), The Hunters in the Snow (Pieter Bruegel), Christmas Market Am Hof (Carl Wenzel Zajicek), Central Park in winter (Currier & Ives), Christmas Eve (Carl Larsson), Avercamp's skaters, Schweitzer's Strasbourg Christmas market and Tidemand's Norwegian Christmas."],
        ["Can I race a friend?", "Yes. Choose Online and send the link: you both build the same puzzle at once."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "Christmas Solitaire is classic Klondike solitaire dressed for the holidays: a pine-green felt table with snow in the corners and card backs wrapped like presents. Build the four foundations from Ace to King, free, with no download. Easy turns one card at a time, Medium and Hard turn three.",
      howTo: [
        "Move cards onto the columns in alternating colours, counting down from King to Ace.",
        "Tap the stock to turn cards; move Aces to the foundations and build each suit up to King.",
        "Clear every card to the foundations to win. Undo is always there.",
      ],
      tips: [
        "Turn over face-down cards first: they hide the cards you need.",
        "Only fill an empty column with a King you can use.",
        "Stuck? Teach me shows a good next move.",
      ],
      faq: [
        ["Is Christmas Solitaire the same as normal solitaire?", "Yes, the rules are classic Klondike. Only the table and the card backs are Christmas-themed."],
        ["Is it free?", "Yes, free in the browser on phone, tablet and computer, with no account."],
        ["Is there a Christmas card game for the family?", "Try Christmas Bingo or the Christmas Quiz: everyone plays at once, on one phone or online."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "Christmas Mahjong is mahjong solitaire with the tiles stacked as a Christmas tree, a gold star on top and red tile sides on a deep red cloth. Match pairs of free tiles until the tree is bare. Every deal can be cleared, it's free and there's nothing to download.",
      howTo: [
        "Tap two identical tiles that are free: nothing on top, and an open side to the left or right.",
        "Any two flowers match, and so do any two seasons.",
        "Clear the whole tree to win. Out of moves? Shuffle mixes the tiles left.",
      ],
      tips: [
        "Work from the top of the tree down: the upper layers free the most tiles.",
        "When three of a kind are free, take the pair that frees another tile.",
        "Easy dims tiles you can't take yet; Teach me shows a good pair.",
      ],
      faq: [
        ["Is Christmas Mahjong the same as normal mahjong solitaire?", "Yes, the rules are the same. The tiles are stacked as a Christmas tree in three sizes, on a Christmas table."],
        ["Can every board be solved?", "Yes. Every deal is built backwards from an empty board, so it can always be cleared."],
        ["Is it free?", "Yes, free in the browser on phone, tablet and computer, with no account."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "A free Christmas drawing game: one person draws a Christmas word (a reindeer, a snow globe, Santa stuck in the chimney) and everyone else races to guess it. Christmas charades with a pen instead of acting. Play online, each on your own phone, or pass one phone round the table. 2 to 8 players.",
      howTo: [
        "Choose Same device and pass the phone, or Online and send the link to family (Christmas words are already picked).",
        "The artist picks one of three Christmas words: easy, medium or hard, for more points.",
        "Everyone types guesses; letters in the right place fill your blanks. The first to type the word wins the turn, and the artist scores half.",
      ],
      tips: [
        "Draw the shape first, details later: a triangle and a star already say Christmas tree.",
        "For long phrases, draw the parts in order and let guessers build the sentence.",
        "Guessers: try the obvious Christmas word first, then the other names it might go by.",
      ],
      faq: [
        ["How do you play a Christmas drawing game?", "One person draws a Christmas word without letters or numbers, the others guess. Here the game picks the words, times each drawing and keeps score, online or on one phone."],
        ["Is it like Christmas charades?", "Yes, but you draw instead of acting. It works well for families, video calls and parties where not everyone wants to stand up."],
        ["Can family far away join?", "Yes. Choose Online, send the link, and up to 8 people draw and guess from their own phones or computers."],
      ],
    },
    "scramble-christmas": {
      intro:
        "A free Christmas word scramble to play online: unscramble Christmas words like SLEIGH, TINSEL, SNOWMAN and CANDYCANE, one jumbled word at a time. Four Christmas word lists (Christmas, winter wonderland, Christmas food and Santa's workshop), three levels from Easy to Hard and a new set of words every game, so there's nothing to print.",
      howTo: [
        "Pick Easy, Medium or Hard. Each round has 6 to 8 Christmas words from one theme, and the theme is your clue.",
        "Tap the letters in order to spell the word; tap a placed letter to send it back.",
        "Solve every word to finish. Quick solves keep your combo going; a hint places the next letter for you.",
      ],
      tips: [
        "Look for common endings first: -ING, -ER and -S often go last.",
        "Say the letters out loud: hearing them can make the word jump out.",
        "Easy shows the first letter, which suits younger players.",
      ],
      faq: [
        ["Is there a printable Christmas word scramble?", "This one is played on screen and deals new words every game. For a printable list with answers, see our Christmas word scramble guide with 30 puzzles."],
        ["Is it good for kids?", "Easy uses short Christmas words and shows the first letter; Hard has long words like MISTLETOE for grown-ups."],
        ["Can we race each other?", "Yes. Choose Online and send the link: everyone unscrambles the same words at once."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Christmas bingo, free: play online with family wherever they are, play Hops and his friends, or open the Caller to run a Christmas bingo game at home with printable cards. Pick 75-ball (US) or 90-ball (UK) bingo, dab the numbers and shout first for each prize.",
      howTo: [
        "Pick 75 or 90 balls and how fast the balls come.",
        "Dab the numbers on your card as they're called, then claim each prize first: a line, then the full card (90 balls: one line, two lines, full house).",
        "For a game round the table, choose Caller, print six Christmas cards and show the board on the TV.",
      ],
      tips: [
        "Have the youngest player press Next ball in Caller mode: it's their favourite job.",
        "Small prizes for each line keep everyone playing until the full house.",
      ],
      faq: [
        ["How do you play Christmas bingo?", "Like normal bingo: each player has a card, numbers are drawn one by one, and the first to complete a line or the full card wins that prize. Here it's in Christmas colours, online or at home."],
        ["Can I print Christmas bingo cards?", "Yes. In Caller mode, tap Print 6 cards for a sheet of fresh cards, and call the game from your phone, tablet or TV."],
      ],
    },
    "bingo-caller": {
      intro:
        "A free online bingo caller: draw the balls one by one, see every number called on a board, have each call read aloud and print cards for the players. Works for 75-ball (US) and 90-ball (UK, tombola, loto) bingo, on a phone, tablet, laptop or TV.",
      howTo: [
        "Pick 75 or 90 balls.",
        "Tap Next ball for each call, or switch on Auto call and choose the speed.",
        "Check a winner's card against the board, where every called number is lit. New game resets the balls.",
      ],
      tips: [
        "Cast the screen to a TV so everyone sees the board.",
        "Turn on Read aloud and let the caller play along too.",
      ],
      faq: [
        ["What is a bingo caller?", "The person (or tool) that draws the numbers and announces them. This one draws them at random, shows the board and reads every call aloud."],
        ["Can I print bingo cards for free?", "Yes. Tap Print 6 cards for a printable sheet; print it again for more, each card is different."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "A free Christmas word search to play online: find Christmas words like Santa, sleigh, reindeer, tinsel and mince pie hidden across, down and diagonally. Four Christmas word lists (Christmas, winter wonderland, Christmas food and Santa's workshop), three sizes from Easy to Hard and a new grid every game, so there's nothing to print.",
      howTo: [
        "Pick Easy, Medium or Hard. Each grid hides 8 to 14 Christmas words from one theme.",
        "Slide across a word, or tap its first and last letter. Words run across, down, diagonally and, on Hard, backwards.",
        "Find every word on the list to finish. Faster finds keep your combo going and score more.",
      ],
      tips: [
        "Scan for rare letters first: the Z in BLIZZARD or the double L in BELLS stand out.",
        "Long words like MISTLETOE are easiest to spot early, before the grid fills with highlights.",
        "Stuck? A hint lights up the first letter of a word you haven't found.",
      ],
      faq: [
        ["Is there a printable Christmas word search?", "This one is played on screen and makes a new grid every time, so you never run out. On a phone, tablet or computer, it's free and needs no printing."],
        ["Is it good for kids?", "Easy uses short Christmas words on a smaller grid, which suits younger players; Hard is a real challenge for grown-ups."],
        ["What Christmas words are in it?", "Christmas (Santa, sleigh, angel, star), winter (snowman, icicle, mittens), Christmas food (eggnog, pudding, chestnuts) and Santa's workshop (toys, ribbon, Rudolph)."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Christmas movie trivia with answers: 24 questions on the Christmas films everyone watches, from Home Alone and Elf to The Polar Express, Klaus, Die Hard and The Muppet Christmas Carol. Four answers each, a clock for bonus points, and a family Party mode or online play for up to 8.",
      howTo: [
        "Tap one of the four answers before the time bar runs out: right answers score 100, plus up to 100 for speed.",
        "After each question you see the right answer, often with a fun fact.",
        "Play solo, take turns round one phone in Party mode, or choose Online for up to 8 people answering at once.",
      ],
      tips: [
        "Read all four answers before you tap.",
        "Say it out loud: talking it through jogs the memory.",
        "Want a mix? The main Christmas Quiz page has every pack.",
      ],
      faq: [
        ["What are good Christmas movie trivia questions?", "Where Kevin's family flies in Home Alone (Paris), who plays Buddy in Elf (Will Ferrell) and what Jesper's job is in Klaus (postman) are all in this quiz, with 21 more."],
        ["Can we play together?", "Yes: Party mode passes one phone round the table, and Online lets up to 8 people play from their own phones with a link."],
        ["Is it free?", "Yes, free in the browser on any phone, tablet or computer, with no account and no download."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Christmas riddles with answers: 25 'What am I?' riddles about the things you see at Christmas, from the tree and the stocking to the snowman, the chimney and the Advent calendar. Each has four answers to pick from, so they work for kids and grown-ups alike.",
      howTo: [
        "Tap one of the four answers before the time bar runs out: right answers score 100, plus up to 100 for speed.",
        "After each question you see the right answer, often with a fun fact.",
        "Play solo, take turns round one phone in Party mode, or choose Online for up to 8 people answering at once.",
      ],
      tips: [
        "Read all four answers before you tap.",
        "Say it out loud: talking it through jogs the memory.",
        "Want a mix? The main Christmas Quiz page has every pack.",
      ],
      faq: [
        ["What are some Christmas riddles for kids?", "'I have a carrot for a nose and coal for eyes; I disappear when the sun comes out' (a snowman) is a favourite. This page has 25, each with four answers."],
        ["Can we play together?", "Yes: Party mode passes one phone round the table, and Online lets up to 8 people play from their own phones with a link."],
        ["Is it free?", "Yes, free in the browser on any phone, tablet or computer, with no account and no download."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "A Christmas emoji quiz: guess the Christmas film or song from three or four emojis, like a house, a boy and a plane for Home Alone. 15 puzzles with four answers each, playable solo, round one phone or online with up to 8.",
      howTo: [
        "Tap one of the four answers before the time bar runs out: right answers score 100, plus up to 100 for speed.",
        "After each question you see the right answer, often with a fun fact.",
        "Play solo, take turns round one phone in Party mode, or choose Online for up to 8 people answering at once.",
      ],
      tips: [
        "Read all four answers before you tap.",
        "Say it out loud: talking it through jogs the memory.",
        "Want a mix? The main Christmas Quiz page has every pack.",
      ],
      faq: [
        ["What is a Christmas emoji quiz?", "You see a few emojis and guess the Christmas film or song they stand for. 🔔🔔🛷 is Jingle Bells; 🏠👦🧳✈️ is Home Alone."],
        ["Can we play together?", "Yes: Party mode passes one phone round the table, and Online lets up to 8 people play from their own phones with a link."],
        ["Is it free?", "Yes, free in the browser on any phone, tablet or computer, with no account and no download."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "Klondike Solitaire turn 3 is classic Solitaire where the deck turns over three cards at a time and only the top one can be played. It's the traditional way to play and a real step up from turn 1. Every deal here has been checked by a solver, so every game you start can be won.",
      howTo: [
        "Move all 52 cards to the four foundations at the top, building each suit up from Ace to King.",
        "On the seven columns, build down in alternating colours (a red 9 on a black 10). A whole run of face-up cards can move together, and only a King can fill an empty column.",
        "Tap the deck to turn over three cards. Only the top card of the three is free to play; play it and the one beneath becomes free.",
        "When the deck runs out, tap the empty spot to turn the waste back over and go through it again, as often as you need.",
        "Medium deals are the friendlier draw-3 games; Hard deals took our solver the longest to crack. Undo is always there, and Teach me has Hops point out a good move and explain why.",
      ],
      tips: [
        "Learn the deck: with three at a time you see every third card, so the same cards come up on each pass until you play one from the waste. Playing a single waste card shifts the whole order and brings new cards within reach.",
        "Before turning the deck, make every useful move on the table. A card freed in a column can open up the waste card you need.",
        "Keep a column empty only when a King is ready to drop into it.",
        "Don't send low cards home too fast. A 3 or 4 on the table may be the only place a waste card of the other colour can go.",
      ],
      faq: [
        ["What is Klondike turn 3?", "It's Klondike Solitaire played with a draw of three: each tap on the deck turns over three cards, and only the top one is playable. It's also called draw 3 or 3-card Solitaire."],
        ["Is turn 3 harder than turn 1?", "Yes. You can only reach every third card on each pass, so planning matters much more. On GameLake every turn-3 deal has been solved by a computer first, so there's always a way to win."],
        ["How many times can I go through the deck?", "As many times as you like. When the deck is empty, tap its spot to turn the waste back over."],
        ["Where can I play turn 1?", "On the main Solitaire page: Easy and the Daily turn one card at a time."],
      ],
    },
    "spider-4-suits": {
      intro:
        "Spider Solitaire with 4 suits is the expert version of Spider: all four suits, two decks and ten columns, and only runs of a single suit can move together. It takes patience and a lot of Undo, and not every 4-suit deal can be won, which is what makes a win feel so good.",
      howTo: [
        "104 cards are dealt: 54 into ten columns, with only the bottom card of each face up, and 50 left in the deck for five more deals.",
        "Place any card on a card one rank higher, whatever the suit. A 7 of hearts can go on an 8 of clubs.",
        "Only a run of the same suit, in order, moves as a group. Mixed runs have to be taken apart one card at a time.",
        "Complete a run from King down to Ace in one suit and it leaves the table. Clear all eight runs to win.",
        "Tap the deck to deal one card onto every column (not while a column is empty). The level buttons switch between 1, 2 and 4 suits at any time.",
      ],
      tips: [
        "Build in suit whenever you have the choice. A same-suit run can travel; a mixed one is stuck until you untangle it.",
        "Empty columns are your best tool. Use one to shuffle runs around and turn over face-down cards before you fill it for good.",
        "Go after the columns with the most face-down cards first; they hide the cards you'll need later.",
        "Before dealing a new row, tidy up: every deal drops a card on each column and can bury a run you were about to finish.",
        "With 4 suits, try a line and Undo if it leads nowhere. Undo has no limit here.",
      ],
      faq: [
        ["How hard is Spider Solitaire with 4 suits?", "It's the hardest Spider level. With four suits, most of your runs end up mixed, so you have far fewer moves. Good players win a fair share of games, but not all of them."],
        ["Can every 4-suit Spider game be won?", "No. Some 4-suit deals have no solution at all. If you're stuck after trying a few lines with Undo, start a new game."],
        ["What's the difference between 1, 2 and 4 suits?", "The number of suits in the two decks. With 1 suit every card is a spade, so every run can move; with 2 suits about half are; with 4 suits you have to build carefully in suit to move anything."],
        ["Is it free?", "Yes. Play Spider Solitaire 4 suits free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    "spider-1-suit": {
      intro:
        "Spider Solitaire with 1 suit is the relaxed version of Spider: two decks of spades only, so every run you build can be moved. It's the best way to learn how Spider works, and most games can be won.",
      howTo: [
        "104 spades are dealt: 54 into ten columns (only the bottom card face up) and 50 kept in the deck for five more deals.",
        "Place any card on the card one rank higher. With one suit, every ordered run moves together.",
        "Build a full run from King down to Ace and it leaves the table. Clear all eight runs to win.",
        "Tap the deck to deal one new card onto every column. You can't deal while a column is empty.",
        "When you're ready for more, switch to 2 or 4 suits with the level buttons.",
      ],
      tips: [
        "Free up face-down cards first. Every one you turn over gives you more choices.",
        "An empty column lets you split a long run and rebuild it in a better place.",
        "Put cards on the highest card possible: a 6 on a 7 is better than leaving it loose.",
        "Use the moves you have before dealing a new row; each deal lands on top of every column.",
      ],
      faq: [
        ["Is 1-suit Spider easy?", "It's the easiest Spider level and a good place to start. You still need to plan, but almost every game can be won."],
        ["What does 1 suit mean in Spider Solitaire?", "Both decks use spades only, so you never have to worry about matching suits: any ordered run can move."],
        ["How do I win Spider Solitaire?", "Complete eight runs from King to Ace. Each finished run leaves the table, and the game is won when the table is clear."],
        ["Can I play the harder versions?", "Yes. Pick 2 suits or 4 suits with the buttons above the table, or open the Spider Solitaire 4 suits page."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Hard word search puzzles for when the usual grids are too easy. Hard gives you 12×12 grids with words in all eight directions, including backwards; Expert goes to 14×14 with longer words, letters drawn from the hidden words themselves and decoys that start a word and then run off.",
      howTo: [
        "Find every word in the list hidden in the grid. Words can run across, down, diagonally and backwards.",
        "Drag across a word to circle it, or tap its first letter and then its last.",
        "Hard: 12×12 grid, 11 words. Expert: 14×14 grid, 12 words of four letters or more.",
        "On Expert, watch out for decoys: the first letters of a real word, laid out in another direction and then broken off. Check the whole word before you drag.",
        "You get three hints a game, and Teach me has Hops explain which word is easiest to spot next and why.",
      ],
      tips: [
        "Look for the rarest letter in a word, not the first one. On Expert the grid is built from the hidden words' own letters, so common first letters are everywhere.",
        "Check backwards too: read the last two letters of a word as a pair, since many words hide right to left or bottom to top.",
        "Sweep in a pattern, row by row or column by column, instead of jumping around the grid.",
        "Double letters (like LL, SS or EE) are easier to spot than single letters. Hunt for them first.",
      ],
      faq: [
        ["What makes a word search hard?", "A bigger grid, more words, words in all eight directions including backwards, and letters that look like real words. Expert adds all of these."],
        ["How many directions can words go?", "Eight: left to right, right to left, up, down and the four diagonals."],
        ["What are decoys?", "On Expert, a few false starts are planted in the grid: the beginning of a real word that breaks off. They make scanning for first letters much harder."],
        ["Is it free?", "Yes. Hard word search is free in your browser on phone or computer, with no download and no account."],
      ],
    },
    "mapquiz-europe": {"intro": "Play the Europe map quiz free: tap the countries of Europe on the map, 46 in all, from Russia and Türkiye to the micro-states Vatican City, San Marino, Monaco, Liechtenstein and Andorra. Start with the big countries and work down to the small ones, level by level, or switch to Hard and type the name of the country that lights up.", "howTo": ["The map shows Europe. A country's name appears above it: tap that country. You get 3 taps per country.", "Each level has 10 countries: find 8 to clear it. Early levels use the biggest countries, later ones the small ones.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Tiny countries have a circle you can tap.", "Hard: a country lights up and you type its name. Teach me draws a ring around the area to look in."], "tips": ["Learn the big ones first: Russia, Ukraine, France, Spain, Sweden, Germany, Finland, Norway and Poland cover most of the map.", "The Balkans are the hard part: from north-west to south, Slovenia, Croatia, Bosnia and Herzegovina, Serbia, Montenegro, North Macedonia and Albania, then Greece.", "Zoom in for the micro-states: San Marino and Vatican City sit inside Italy, Monaco on the French coast, Liechtenstein between Switzerland and Austria, Andorra between France and Spain."], "faq": [["How many countries are on the Europe map?", "46, including Russia, Türkiye and Cyprus, and the micro-states such as Vatican City and Monaco."], ["What are the smallest countries in Europe?", "Vatican City, Monaco, San Marino, Liechtenstein, Malta and Andorra. On the map they have a circle you can tap."], ["Can I type the names instead?", "Yes: on Hard a country lights up and you type its name, with suggestions as you type."]]},
    "mapquiz-africa": {"intro": "Play the Africa map quiz free: tap all 54 countries of Africa on the map, from Algeria, the largest, to the island nations of the Seychelles, Mauritius and Cabo Verde. Levels start with the biggest countries and move on to the small ones; on Hard a country lights up and you type its name.", "howTo": ["The map shows Africa. A country's name appears above it: tap that country. You get 3 taps per country.", "Each level has 10 countries: find 8 to clear it. Early levels use the biggest countries, later ones the small ones.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Tiny countries have a circle you can tap.", "Hard: a country lights up and you type its name. Teach me draws a ring around the area to look in."], "tips": ["Use the coasts: the Mediterranean has Morocco, Algeria, Tunisia, Libya and Egypt; the Horn of Africa has Eritrea, Djibouti and Somalia.", "West Africa has the most small countries close together: follow the coast from Senegal and The Gambia to Nigeria and Cameroon.", "Six countries are islands: Cabo Verde, São Tomé and Príncipe, Comoros, Madagascar, Mauritius and the Seychelles."], "faq": [["How many countries are in Africa?", "54, all of them on this map."], ["What is the largest country in Africa?", "Algeria, followed by the DR Congo and Sudan."], ["Which African country is inside another?", "Lesotho is completely surrounded by South Africa, and The Gambia is surrounded by Senegal except for its coast."]]},
    "mapquiz-asia": {"intro": "Play the Asia map quiz free: tap the 48 countries of Asia on the map, from Türkiye and the Middle East to China, India, Japan and Indonesia, plus small ones like Singapore, Bahrain and the Maldives. Clear levels of 10 or type the names on Hard.", "howTo": ["The map shows Asia. A country's name appears above it: tap that country. You get 3 taps per country.", "Each level has 10 countries: find 8 to clear it. Early levels use the biggest countries, later ones the small ones.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Tiny countries have a circle you can tap.", "Hard: a country lights up and you type its name. Teach me draws a ring around the area to look in."], "tips": ["Anchor yourself with China, India and Russia, then fill in the countries around them.", "Central Asia's five \"-stans\" sit together north of Afghanistan: Kazakhstan, Uzbekistan, Turkmenistan, Kyrgyzstan and Tajikistan.", "Southeast Asia is mostly peninsulas and islands: Myanmar, Thailand, Laos, Cambodia and Vietnam on the mainland; Malaysia, Indonesia, the Philippines, Brunei, Singapore and East Timor at sea."], "faq": [["How many countries are on the Asia map?", "48, including Russia and Türkiye, which lie partly in Europe."], ["What are the smallest countries in Asia?", "The Maldives, Singapore and Bahrain; zoom in and tap their circles."], ["Is there a Middle East map too?", "Yes, the Middle East has its own map with 16 countries."]]},
    "mapquiz-middle-east": {"intro": "Play the Middle East map quiz free: tap the 16 countries of the Middle East on the map, from Egypt and Türkiye to Iran, Saudi Arabia, Yemen and the Gulf states. It's a short map, perfect for clearing in a few minutes, and Hard mode asks you to type each name.", "howTo": ["The map shows the Middle East. A country's name appears above it: tap that country. You get 3 taps per country.", "Each level has 10 countries: find 8 to clear it. Early levels use the biggest countries, later ones the small ones.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Tiny countries have a circle you can tap.", "Hard: a country lights up and you type its name. Teach me draws a ring around the area to look in."], "tips": ["Start with the big four: Saudi Arabia, Iran, Egypt and Türkiye.", "Around the Gulf, from north to south: Kuwait, Bahrain (an island, zoom in), Qatar, the United Arab Emirates and Oman.", "Along the Mediterranean coast, from north to south: Syria, Lebanon and Palestine, with Jordan inland."], "faq": [["Which countries are on the Middle East map?", "Bahrain, Cyprus, Egypt, Iran, Iraq, Jordan, Kuwait, Lebanon, Oman, Palestine, Qatar, Saudi Arabia, Syria, Türkiye, the United Arab Emirates and Yemen."], ["What is the smallest country on it?", "Bahrain, an island in the Gulf; it has a circle you can tap."], ["How long does a level take?", "About a minute: 10 countries, 3 taps each."]]},
    "mapquiz-north-america": {"intro": "Play the North America map quiz free: tap the 23 countries of North America on the map, Canada, the United States and Mexico, the seven countries of Central America and the island nations of the Caribbean. Zoom in on the small islands, clear levels of 10, or type names on Hard.", "howTo": ["The map shows North America. A country's name appears above it: tap that country. You get 3 taps per country.", "Each level has 10 countries: find 8 to clear it. Early levels use the biggest countries, later ones the small ones.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Tiny countries have a circle you can tap.", "Hard: a country lights up and you type its name. Teach me draws a ring around the area to look in."], "tips": ["Canada, the United States and Mexico are easy; the points are in Central America and the Caribbean.", "Central America runs from Guatemala and Belize down to Panama.", "The Caribbean islands are tiny on this map: zoom in, or play the Central America and Caribbean map for a closer view."], "faq": [["How many countries are in North America?", "23 independent countries, from Canada to Trinidad and Tobago."], ["Is Central America part of North America?", "Yes, together with the Caribbean islands."], ["Is Greenland on the map?", "It's shown, but it isn't asked, because it is part of the Kingdom of Denmark."]]},
    "mapquiz-central-america": {"intro": "Play the Central America and Caribbean map quiz free: tap the 7 countries of Central America and the 13 island nations of the Caribbean on a close-up map, from Guatemala to Panama and from the Bahamas to Trinidad and Tobago.", "howTo": ["The map shows Central America and the Caribbean. A country's name appears above it: tap that country. You get 3 taps per country.", "Each level has 10 countries: find 8 to clear it. Early levels use the biggest countries, later ones the small ones.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Tiny countries have a circle you can tap.", "Hard: a country lights up and you type its name. Teach me draws a ring around the area to look in."], "tips": ["Central America from north to south: Guatemala and Belize, El Salvador and Honduras, Nicaragua, Costa Rica, Panama.", "The big islands first: Cuba, Jamaica, and Hispaniola, which Haiti (west) and the Dominican Republic (east) share.", "The small islands make a chain to the south-east: Saint Kitts and Nevis, Antigua and Barbuda, Dominica, Saint Lucia, Saint Vincent and the Grenadines and Grenada, with Barbados out to the east and Trinidad and Tobago near Venezuela."], "faq": [["How many countries are in Central America?", "7: Belize, Costa Rica, El Salvador, Guatemala, Honduras, Nicaragua and Panama."], ["How many Caribbean island countries are there?", "13 independent island nations, all on this map."], ["Which is the largest Caribbean country?", "Cuba."]]},
    "mapquiz-south-america": {"intro": "Play the South America map quiz free: tap the 12 countries of South America on the map, from Colombia and Venezuela in the north to Chile and Argentina in the south. It's quick to learn, and Hard mode asks you to type each name.", "howTo": ["The map shows South America. A country's name appears above it: tap that country. You get 3 taps per country.", "Each level has 10 countries: find 8 to clear it. Early levels use the biggest countries, later ones the small ones.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Tiny countries have a circle you can tap.", "Hard: a country lights up and you type its name. Teach me draws a ring around the area to look in."], "tips": ["Down the west coast: Colombia, Ecuador, Peru, Chile.", "Along the north coast, west to east: Venezuela, Guyana, Suriname (French Guiana, next to it, is part of France).", "Bolivia and Paraguay are the two countries with no coast; Uruguay sits between Brazil and Argentina."], "faq": [["How many countries are in South America?", "12 independent countries. French Guiana is an overseas region of France."], ["Which is the biggest?", "Brazil, which covers about half of the continent."], ["Which countries have no sea coast?", "Bolivia and Paraguay."]]},
    "mapquiz-oceania": {"intro": "Play the Oceania map quiz free: tap Australia, New Zealand, Papua New Guinea and the island nations of the Pacific on the map, from Palau and Micronesia to Fiji, Samoa, Tonga and Kiribati. Most are tiny, so zoom in and tap their circles.", "howTo": ["The map shows Oceania. A country's name appears above it: tap that country. You get 3 taps per country.", "Each level has 10 countries: find 8 to clear it. Early levels use the biggest countries, later ones the small ones.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Tiny countries have a circle you can tap.", "Hard: a country lights up and you type its name. Teach me draws a ring around the area to look in."], "tips": ["Australia, New Zealand and Papua New Guinea are easy; the rest are islands.", "North of the equator: Palau, Micronesia, the Marshall Islands and Nauru.", "South-east of Papua New Guinea: the Solomon Islands, Vanuatu, Fiji, then Tonga and Samoa further east."], "faq": [["How many countries are on the Oceania map?", "13: Australia, Fiji, Kiribati, the Marshall Islands, Micronesia, Nauru, New Zealand, Palau, Papua New Guinea, Samoa, the Solomon Islands, Tonga and Vanuatu."], ["Why are some countries circles?", "They are islands too small to see at this size: tap the circle, or zoom in."], ["Is it hard?", "The island nations are: use Teach me to see the area."]]},
    "mapquiz-us-states": {"intro": "Play the 50 states quiz free: tap every US state on the map, from the big ones like Texas and California to small Rhode Island and Delaware. Alaska and Hawaii sit in their own corner. Clear levels of 10, or switch to Hard and type the name of the state that lights up.", "howTo": ["A state's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the biggest, later ones the small ones, until you know all 50.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.", "Alaska and Hawaii are shown in the bottom left corner, as on most maps of the US.", "Hard: a state lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["Start with the outline states: Florida, Texas, California, Michigan and Maine are easy to spot.", "Learn the rectangles of the West in rows: Washington, Oregon, Idaho, Montana; then Nevada, Utah, Wyoming, Colorado.", "New England is tiny: zoom in for Connecticut, Rhode Island, Massachusetts, Vermont and New Hampshire."], "faq": [["How many states are on the map?", "All 50. Washington, D.C. is a federal district, not a state, so it isn't asked."], ["Which is the largest state? The smallest?", "Alaska is the largest, Rhode Island the smallest."], ["Where are Alaska and Hawaii?", "In the bottom left corner, drawn smaller and closer, as on most US maps."]]},
    "mapquiz-es-provinces": {"intro": "Play the Spain provinces quiz free: tap all 50 provinces of Spain on the map, from A Coruña and Girona to Cádiz and the Canary Islands. Levels start with the biggest provinces and move on to the small ones; on Hard a province lights up and you type its name.", "howTo": ["A province's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the biggest, later ones the small ones, until you know all 50.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.", "The Canary Islands are shown in a box at the bottom left.", "Hard: a province lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["Learn the coast first: the provinces along the sea form a ring around the inland ones.", "Group them by autonomous community: Andalusia has 8 provinces, Castile and León has 9, Catalonia 4, Galicia 4.", "The Canary Islands (Las Palmas and Santa Cruz de Tenerife) are in the box at the bottom left."], "faq": [["How many provinces does Spain have?", "50, plus the autonomous cities of Ceuta and Melilla, which are not on this map."], ["Which is the largest province? The smallest?", "Badajoz is the largest, Gipuzkoa the smallest."], ["Where are the Canary Islands?", "In the box at the bottom left, at the same scale as the mainland."]]},
    "mapquiz-tr-provinces": {"intro": "Play the Türkiye map game free: tap all 81 provinces of Türkiye on the map, from Edirne in the west to Hakkari in the east. The early levels use the biggest provinces such as Konya and Sivas; later ones bring in the small ones; on Hard a province lights up and you type its name.", "howTo": ["A province's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the biggest, later ones the small ones, until you know all 81.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.", "Hard: a province lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["Use the coasts: the Black Sea provinces in the north, the Aegean in the west and the Mediterranean in the south.", "Anchor yourself with the big cities: İstanbul, Ankara, İzmir, Bursa and Antalya.", "The east has many mid-sized provinces close together: learn them around Lake Van."], "faq": [["How many provinces does Türkiye have?", "81."], ["Which is the largest province? The smallest?", "Konya is the largest, Yalova the smallest."], ["Can I type the names?", "Yes, on Hard: a province lights up and you type its name."]]},
    "mapquiz-br-states": {"intro": "Play the Brazil states quiz free: tap Brazil's 26 states and the Federal District on the map, from huge Amazonas and Pará to small Sergipe and Alagoas. Clear levels of 10, or switch to Hard and type the name of the state that lights up.", "howTo": ["A state's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the biggest, later ones the small ones, until you know all 27.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.", "Hard: a state lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["Start with the giants: Amazonas, Pará, Mato Grosso and Minas Gerais.", "The Northeast has nine states along the coast: learn them from Maranhão round to Bahia.", "The Federal District is the small square around Brasília, inside Goiás."], "faq": [["How many states does Brazil have?", "26 states plus the Federal District, 27 places on this map."], ["Which is the largest state? The smallest?", "Amazonas is the largest, Sergipe the smallest state."], ["Where is Brasília?", "In the Federal District, the small area surrounded by Goiás."]]},
    "mapquiz-fr-departments": {"intro": "Play the France departments quiz free: tap the 96 departments of mainland France and Corsica on the map, from Nord and Finistère to the Alpes-Maritimes and Corse-du-Sud. The early levels use the biggest departments; later levels the small ones around Paris; on Hard a department lights up and you type its name.", "howTo": ["A department's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the biggest, later ones the small ones, until you know all 96.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.", "Hard: a department lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["Learn the coast and the borders first, then fill in the middle.", "The departments around Paris are tiny: zoom in for Paris, Hauts-de-Seine, Seine-Saint-Denis and Val-de-Marne.", "Rivers name many departments: follow the Loire, the Seine or the Garonne."], "faq": [["How many departments are on the map?", "96, the departments of mainland France and Corsica. The 5 overseas departments are not on this map."], ["Which is the largest department? The smallest?", "On the mainland, Gironde is the largest and Paris the smallest."], ["Can I type the names?", "Yes, on Hard: a department lights up and you type its name."]]},
    "mapquiz-de-states": {"intro": "Play the Germany states quiz free: tap all 16 states of Germany on the map, from Schleswig-Holstein in the north to Bavaria in the south, and the three city-states Berlin, Hamburg and Bremen. It's a quick map to learn; then switch to Hard and type each name.", "howTo": ["A state's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the biggest, later ones the small ones, until you know all 16.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.", "Hard: a state lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["Bavaria and Baden-Württemberg share the south; Lower Saxony is the big one in the north-west.", "The three city-states are small: Berlin sits inside Brandenburg, Hamburg and Bremen in the north.", "Saarland is the small state on the French border."], "faq": [["How many states does Germany have?", "16."], ["Which is the largest state? The smallest?", "Bavaria is the largest, Bremen the smallest."], ["Which states are cities?", "Berlin, Hamburg and Bremen."]]},
    "mapquiz-it-regions": {"intro": "Play the Italy regions quiz free: tap all 20 regions of Italy on the map, from Valle d'Aosta and Lombardy in the north to Sicily and Sardinia. It's a quick map to learn; then switch to Hard and type the name of each region that lights up.", "howTo": ["A region's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the biggest, later ones the small ones, until you know all 20.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.", "Hard: a region lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["Learn the boot from top to toe: the north, then the centre (Tuscany, Umbria, Marche, Lazio), then the south.", "The two big islands are regions of their own: Sicily and Sardinia.", "Small regions: Valle d'Aosta, Molise and Liguria; zoom in if you need to."], "faq": [["How many regions does Italy have?", "20."], ["Which is the largest region? The smallest?", "Sicily is the largest, Valle d'Aosta the smallest."], ["Can I type the names?", "Yes, on Hard: a region lights up and you type its name."]]},
    "mapquiz-pl-voivodeships": {"intro": "Play the Poland voivodeships quiz free: tap all 16 voivodeships of Poland on the map, from West Pomerania and Pomerania on the Baltic to Lesser Poland and Subcarpathia in the south. A quick map to learn; then switch to Hard and type each name.", "howTo": ["A voivodeship's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the biggest, later ones the small ones, until you know all 16.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.", "Hard: a voivodeship lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["The Baltic coast has West Pomerania, Pomerania and Warmia-Masuria.", "Masovia, around Warsaw, is the biggest, right in the middle-east of the map.", "In the south: Lower Silesia, Opole, Silesia, Lesser Poland and Subcarpathia, west to east."], "faq": [["How many voivodeships does Poland have?", "16."], ["Which is the largest voivodeship? The smallest?", "Masovia is the largest, Opole the smallest."], ["Can I type the names?", "Yes, on Hard: a voivodeship lights up and you type its name."]]},
    "flags-capitals": {"intro": "Play the world capitals quiz free: a country and its flag appear, and you name its capital, from Paris and Tokyo to Ouagadougou and Ulaanbaatar. Easy and Medium give 4 choices, Hard asks you to type the capital, and every level of 10 brings in less familiar countries.", "howTo": ["A country and its flag appear: name its capital. Easy and Medium give 4 choices; on Hard you type it, with suggestions as you type.", "Each level has 10 countries from all over the world: get 8 right to clear it and unlock the next. Early levels use the best-known countries, later ones the harder ones.", "Three misses end the level. Your level is saved, so you can carry on later.", "Teach me gives the first letter of the capital and, with 4 choices, takes away two wrong answers."], "tips": ["Learn the capitals that aren't the biggest city: Canberra (not Sydney), Ottawa (not Toronto), Brasília (not Rio), Ankara (not İstanbul), Abuja (not Lagos).", "Many capitals share the country's name: Mexico City, Guatemala City, Panama City, Kuwait City, Singapore, Monaco.", "Learn by region: do Europe first (try the Europe capitals page), then South America, then Africa."], "faq": [["How many capitals are there?", "One for each of the 194 countries in the quiz; a few countries have more than one, and the quiz accepts the other names too."], ["Can I type the names in my language?", "Yes: type the capital in your language or in English; common spellings work too."], ["Is there a Europe-only version?", "Yes, the Europe capitals quiz asks only European countries."]]},
    "flags-capitals-europe": {"intro": "Play the Europe capitals quiz free: a European country and its flag appear, and you name its capital, from Lisbon and Madrid to Moscow, Reykjavík and Valletta. Easy and Medium give 4 choices, Hard asks you to type the capital, and every level of 10 brings in harder ones.", "howTo": ["A country and its flag appear: name its capital. Easy and Medium give 4 choices; on Hard you type it, with suggestions as you type.", "Each level has 10 countries from Europe: get 8 right to clear it and unlock the next. Early levels use the best-known countries, later ones the harder ones.", "Three misses end the level. Your level is saved, so you can carry on later.", "Teach me gives the first letter of the capital and, with 4 choices, takes away two wrong answers."], "tips": ["The tricky ones: Switzerland's capital is Bern, Türkiye's Ankara, Malta's Valletta, Liechtenstein's Vaduz.", "Pair neighbours: Bratislava and Vienna are the closest capitals in Europe, only about 55 km apart.", "The Baltic capitals from north to south: Tallinn, Riga, Vilnius."], "faq": [["Which countries are in the Europe quiz?", "The countries of Europe plus Türkiye and Russia, as most quizzes count them."], ["What is the capital of Switzerland?", "Bern."], ["Can I type the names?", "Yes, on Hard: type the capital, with suggestions as you type."]]},
    "wordsearch-kids": {
      intro:
        "A free word search for kids, with big letters, short everyday words and a picture next to every word, so even early readers know what to look for. Themes include pets, farm animals, fruit, toys, colours and things that go.",
      howTo: [
        "Look at the words at the bottom. Each one has a picture to help.",
        "Find the word in the letters, then slide your finger across it, or tap its first letter and then its last.",
        "When you find a word, it lights up and is crossed off the list. Find them all to win!",
        "6 × 6 hides 4 words that only run across, from left to right. 8 × 8 hides 6 words that run across and down.",
        "Stuck? Tap Teach me and Hops the turtle shows where a word starts.",
      ],
      tips: [
        "Start with the 6 × 6 grid, then try 8 × 8 when it feels easy.",
        "Look for the first letter of a word, then check the letters next to it.",
        "Say each word out loud and point at its picture before you look for it.",
        "Grown-ups: let your child do the dragging and help by reading the words together.",
      ],
      faq: [
        ["What age is this word search for?", "Children who are learning to read, roughly 5 to 9. The 6 × 6 grid suits beginners, and the 8 × 8 grid is a step up."],
        ["Do kids need an account?", "No. It plays straight away in the browser, with nothing to download and no sign-up."],
        ["Can kids play on a tablet or phone?", "Yes. The grid is made for touch, with large letters that are easy to drag across."],
        ["What themes are there?", "Pets, farm animals, the zoo, the sea, fruit, food, toys, colours, bugs, the sky and things that go, in eight languages."],
      ],
    },
  },
  es: {
    "xmasquiz-newyear": {
      intro:
        "Un quiz de Año Nuevo gratis para la fiesta: 40 preguntas sobre cómo recibe el mundo el año (12 uvas en España, 108 campanadas en Japón, platos rotos en Dinamarca), de dónde viene el calendario, la comida de la suerte y la química de los fuegos artificiales. Ponlo en la tele y jugad por equipos, pasad un móvil o envía un enlace para que hasta 8 amigos respondan desde su teléfono. Un pequeño reloj cuenta los minutos hasta tu medianoche.",
      howTo: [
        "Toca una de las cuatro respuestas antes de que se acabe la barra: cada acierto vale 100, más hasta 100 por rapidez.",
        "Después de cada pregunta ves la respuesta correcta con un dato curioso.",
        "Juega solo, pasa el móvil en el modo Fiesta o elige Online para que hasta 8 personas respondan a la vez desde su teléfono.",
      ],
      tips: [
        "Ponlo en la pantalla más grande y jugad por equipos: una persona toca la respuesta que decida el equipo.",
        "Empieza media hora antes de las doce: una ronda de 20 preguntas termina justo para las campanadas.",
        "Online, todos reciben la misma pregunta a la vez y los primeros aciertos suman un extra.",
      ],
      faq: [
        ["¿El quiz de Año Nuevo es gratis?", "Sí. Es gratis en el navegador del móvil, la tablet, el ordenador o la tele, sin descargas ni cuenta."],
        ["¿Podemos jugar con amigos que no están en la fiesta?", "Sí. Elige Online y envía el enlace: hasta 8 personas responden a la vez, cada una en su idioma."],
        ["¿Dónde leo las preguntas con respuestas?", "Nuestra guía de preguntas de Año Nuevo tiene las 40 con respuestas, listas para leer en voz alta."],
      ],
    },
    "bingo-newyear": {
      intro:
        "Bingo de Año Nuevo gratis: juega online con quien no puede venir o monta el juego en casa con el cantor en la tele y cartones para imprimir. Bolas doradas y cartones azul medianoche, 90 o 75 bolas y hasta 8 jugadores online.",
      howTo: [
        "Juega contra Hops y amigos en un dispositivo o elige Online y envía el enlace (hasta 8 jugadores).",
        "Marca los números según salen; en fácil se marcan solos.",
        "Canta línea o bingo al completar. Para la fiesta, pon el cantor en la tele e imprime 6 cartones.",
      ],
      tips: [
        "En la fiesta, pon el cantor en la pantalla más grande y deja que la voz cante los números.",
        "Pequeños premios por línea y bingo mantienen a todos jugando hasta el final.",
        "Juega una ronda rápida a las 23:45 para coronar al ganador antes de las campanadas.",
      ],
      faq: [
        ["¿El bingo de Año Nuevo es gratis?", "Sí. Es gratis en el navegador, sin dinero, sin registro ni descargas."],
        ["¿Puedo imprimir cartones?", "Sí. Abre el cantor y elige Imprimir para tener 6 cartones listos para la fiesta."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Sopas de letras de San Valentín gratis en el navegador: encuentra palabras de amor, una cita, bombones y detalles, cada letra en un corazón de caramelo. Cuatro listas, tableros fácil, medio y difícil y uno nuevo en cada partida.",
      howTo: ["Elige fácil, medio o difícil: los tableros grandes esconden más palabras en más direcciones.", "Arrastra sobre las letras de una palabra de la lista (o toca la primera y la última).", "Encuéntralas todas para terminar; Pista muestra dónde empieza una palabra."],
      tips: ["Busca primero las letras raras: una Ñ, una Z o una doble letra destacan.", "Las palabras largas como ATARDECER se ven antes que las cortas como BESO.", "En difícil las palabras también van al revés y en diagonal: mira en todas las direcciones."],
      faq: [["¿La sopa de letras de San Valentín es gratis?", "Sí. Es gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni impresora."], ["¿Podemos jugar en pareja?", "Sí. Sentaos juntos y buscad a la vez: uno ve la palabra y el otro la marca."]],
    },
    "wordsearch-newyear": {
      intro:
        "Sopas de letras de Año Nuevo gratis en el navegador: encuentra las campanadas, el confeti, los fuegos artificiales y la cena. Cuatro listas (Nochevieja, fuegos, año nuevo y cena), tableros fácil, medio y difícil y uno nuevo en cada partida.",
      howTo: [
        "Elige fácil, medio o difícil: los tableros grandes esconden más palabras en más direcciones.",
        "Arrastra sobre las letras de una palabra de la lista (o toca la primera y la última).",
        "Encuentra todas para terminar; Pista muestra dónde empieza una palabra.",
      ],
      tips: [
        "Busca primero las letras raras: una Ñ, una Z o una letra doble destacan.",
        "Las palabras largas como CAMPANADAS se ven antes que las cortas.",
        "En difícil, las palabras también van al revés y en diagonal.",
      ],
      faq: [
        ["¿La sopa de letras de Año Nuevo es gratis?", "Sí. Es gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni imprimir."],
        ["¿Sirve para niños?", "Sí. Fácil tiene un tablero pequeño con palabras solo en horizontal y vertical."],
      ],
    },
    "crossword-valentine": {
      intro:
        "Crucigramas de San Valentín gratis con pistas sobre Cupido, rosas, bombones, cartas de amor y palabras tiernas. Cada ronda arma una cuadrícula nueva con unas 40 palabras, sobre una carta de amor con encaje. Elige fácil, medio o difícil, toca una casilla y escribe.",
      howTo: ["Elige fácil (5 palabras), medio (8) o difícil (12).", "Toca una casilla para elegir una palabra y leer su pista; toca otra vez para cambiar entre horizontal y vertical.", "Escribe la respuesta. Completa todas para resolverlo; Pista muestra una letra si te atascas."],
      tips: ["Empieza por las cortas: respuestas como BESO o CITA te dan letras para las largas.", "Muchas pistas son regalos y palabras cariñosas: piensa en lo que va en una tarjeta.", "Enséñame señala la pista más fácil de resolver ahora."],
      faq: [["¿El crucigrama de San Valentín es gratis?", "Sí. Es gratis en el navegador, sin registro ni descargas, en el móvil y en el ordenador."], ["¿Se puede resolver en pareja?", "Sí. Uno lee las pistas en voz alta y el otro escribe, o cambiad después de cada palabra."], ["¿Hay un crucigrama nuevo cada vez?", "Sí. Cada ronda elige palabras de la lista de San Valentín y arma una cuadrícula nueva."]],
    },
    "crossword-christmas": {
      intro:
        "Crucigramas de Navidad gratis con pistas sobre renos, villancicos, Reyes Magos, turrón y Nochebuena. Cada ronda arma una cuadrícula nueva con más de 40 palabras navideñas, así que puedes jugar una y otra vez. Elige fácil, medio o difícil, toca una casilla y escribe; no hay nada que descargar.",
      howTo: [
        "Elige fácil (5 palabras), medio (8) o difícil (12).",
        "Toca una casilla para elegir una palabra y leer su pista; tócala otra vez para cambiar entre horizontal y vertical.",
        "Escribe la respuesta. Completa todas las palabras para resolverlo; Pista muestra una letra si te atascas.",
      ],
      tips: [
        "Empieza por las palabras cortas: ORO o RENO te dan letras para las largas.",
        "Las pistas con hueco (Muñeco de ___) suelen ser las más rápidas.",
        "Enséñame señala la pista más fácil de resolver en ese momento.",
      ],
      faq: [
        ["¿El crucigrama de Navidad es gratis?", "Sí. Es gratis en el navegador, sin registro ni descargas, en móvil y ordenador."],
        ["¿Sirve para niños?", "Sí. Fácil tiene cinco palabras cortas y las pistas son para toda la familia."],
        ["¿Sale un crucigrama nuevo cada vez?", "Sí. Cada ronda elige palabras de la lista navideña y arma una cuadrícula nueva."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Puzzles de Navidad gratis con ocho cuadros clásicos: Los cazadores en la nieve de Bruegel, un mercado navideño en Viena, la Nochebuena de Carl Larsson, patinadores en Central Park, Noche de paz y más. Elige un cuadro y un nivel (fácil, medio o difícil) y arrastra las piezas. El título y el pintor aparecen bajo el puzzle; no hay nada que descargar.",
      howTo: [
        "Toca Imagen para elegir un cuadro y luego un tamaño: fácil (12 piezas), medio (35) o difícil (63).",
        "Arrastra las piezas de la bandeja al tablero; si está en su sitio, encaja sola.",
        "Completa la imagen para ganar. Empezar por los bordes es lo clásico.",
      ],
      tips: [
        "Separa primero las piezas de borde y monta el marco.",
        "Agrupa por colores: cielo, nieve, abrigos, el árbol de Navidad.",
        "En fácil y medio se ve una sombra de la imagen que guía.",
      ],
      faq: [
        ["¿Se pueden usar estos cuadros libremente?", "Sí. Son de dominio público: los pintores murieron hace mucho y las imágenes vienen de colecciones abiertas de museos y de Wikimedia Commons."],
        ["¿Qué cuadros navideños hay?", "Noche de paz (Viggo Johansen), Los cazadores en la nieve (Bruegel), el mercado navideño Am Hof (Zajicek), Central Park en invierno (Currier & Ives), Nochebuena (Carl Larsson), los patinadores de Avercamp, el mercado de Estrasburgo de Schweitzer y la Navidad noruega de Tidemand."],
        ["¿Puedo competir con un amigo?", "Sí. Elige Online y envía el enlace: los dos montáis el mismo puzzle a la vez."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "El Solitario de Navidad es el Klondike de siempre vestido de fiesta: una mesa verde pino con nieve en las esquinas y dorsos de cartas envueltos como regalos. Sube los cuatro palos del As al Rey, gratis y sin descargas. Fácil saca una carta cada vez; medio y difícil, tres.",
      howTo: [
        "Coloca cartas en las columnas alternando colores, del Rey al As.",
        "Toca el mazo para sacar cartas; lleva los Ases a las bases y sube cada palo hasta el Rey.",
        "Gana llevando todas las cartas a las bases. Siempre puedes deshacer.",
      ],
      tips: [
        "Destapa primero las cartas boca abajo: esconden las que necesitas.",
        "Llena una columna vacía solo con un Rey que te sirva.",
        "¿Atascado? Enséñame muestra una buena jugada.",
      ],
      faq: [
        ["¿Es igual que el solitario normal?", "Sí, las reglas son las del Klondike clásico. Solo la mesa y los dorsos son navideños."],
        ["¿Es gratis?", "Sí, gratis en el navegador del móvil, la tableta o el ordenador, sin cuenta."],
        ["¿Hay un juego de cartas navideño para la familia?", "Prueba el Bingo de Navidad o el Quiz de Navidad: juegan todos a la vez, en un móvil u online."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "El Mahjong de Navidad es mahjong solitario con las fichas apiladas como un árbol de Navidad, una estrella dorada en la punta y laterales rojos sobre un mantel rojo. Empareja fichas libres hasta dejar el árbol vacío. Todas las partidas tienen solución, es gratis y no hay que descargar nada.",
      howTo: [
        "Toca dos fichas iguales que estén libres: nada encima y un lado abierto a la izquierda o la derecha.",
        "Dos flores cualesquiera se emparejan, y también dos estaciones.",
        "Vacía el árbol para ganar. ¿Sin jugadas? Mezclar reparte las fichas que quedan.",
      ],
      tips: [
        "Trabaja de arriba abajo: las capas altas liberan más fichas.",
        "Si hay tres iguales libres, quita la pareja que libere otra ficha.",
        "Fácil oscurece las fichas que aún no puedes coger; Enséñame muestra una buena pareja.",
      ],
      faq: [
        ["¿Es igual que el mahjong solitario normal?", "Sí, las reglas son las mismas. Las fichas forman un árbol de Navidad en tres tamaños, sobre una mesa navideña."],
        ["¿Se pueden resolver todas las partidas?", "Sí. Cada partida se crea al revés desde un tablero vacío, así que siempre tiene solución."],
        ["¿Es gratis?", "Sí, gratis en el navegador del móvil, la tableta o el ordenador, sin cuenta."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "Un juego gratis de dibujar de Navidad: uno dibuja una palabra navideña (un reno, una bola de nieve, Papá Noel en la chimenea) y los demás corren a adivinarla. Es como la mímica de Navidad, pero con lápiz. Juega online, cada uno en su móvil, o pasando un móvil por la mesa. De 2 a 8 jugadores.",
      howTo: [
        "Elige Mismo dispositivo y pasaos el móvil, u Online y envía el enlace a la familia (las palabras navideñas ya están elegidas).",
        "El que dibuja elige una de tres palabras navideñas: fácil, media o difícil, que da más puntos.",
        "Todos escriben; las letras en su sitio rellenan tus huecos. El primero en escribir la palabra gana el turno, y quien dibuja se lleva la mitad.",
      ],
      tips: [
        "Dibuja primero la forma y luego los detalles: un triángulo y una estrella ya dicen árbol de Navidad.",
        "En frases largas, dibuja las partes en orden y deja que los demás monten la frase.",
        "Si adivinas, prueba primero la palabra navideña más obvia y luego otros nombres.",
      ],
      faq: [
        ["¿Cómo se juega a dibujar en Navidad?", "Uno dibuja una palabra navideña sin letras ni números y los demás adivinan. Aquí el juego elige las palabras, cronometra cada dibujo y lleva los puntos, online o en un móvil."],
        ["¿Es como la mímica navideña?", "Sí, pero dibujando en lugar de actuar. Va muy bien en familia, por videollamada y en fiestas donde no todos quieren levantarse."],
        ["¿Puede jugar la familia que está lejos?", "Sí. Elige Online, envía el enlace y hasta 8 personas dibujan y adivinan desde su móvil u ordenador."],
      ],
    },
    "scramble-christmas": {
      intro:
        "Un juego gratis de palabras desordenadas de Navidad: ordena palabras navideñas como RENO, TURRON, VILLANCICO y ESPUMILLON, una a una. Cuatro listas de Navidad (Navidad, invierno, comida navideña y taller de juguetes), tres niveles de fácil a difícil y palabras nuevas en cada partida, sin imprimir nada.",
      howTo: [
        "Elige fácil, medio o difícil. Cada ronda tiene de 6 a 8 palabras navideñas de un tema, y el tema es tu pista.",
        "Toca las letras en orden para formar la palabra; toca una letra colocada para devolverla.",
        "Resuelve todas las palabras para terminar. Ir rápido mantiene el combo; una pista coloca la siguiente letra.",
      ],
      tips: [
        "Busca primero terminaciones comunes como -ON, -ES o -AS.",
        "Di las letras en voz alta: oírlas ayuda a ver la palabra.",
        "El nivel fácil muestra la primera letra, ideal para los pequeños.",
      ],
      faq: [
        ["¿Hay palabras desordenadas de Navidad para imprimir?", "Este juego es en pantalla y da palabras nuevas cada vez. Para una lista con soluciones, mira nuestra guía de palabras desordenadas de Navidad con 30 pasatiempos."],
        ["¿Sirve para niños?", "El nivel fácil usa palabras cortas y muestra la primera letra; el difícil tiene palabras largas para mayores."],
        ["¿Podemos competir?", "Sí. Elige Online y envía el enlace: todos ordenan las mismas palabras a la vez."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Bingo de Navidad gratis: juega online con la familia esté donde esté, contra Hops y sus amigos, o abre Cantar para un bingo navideño en casa con cartones para imprimir. Elige 90 o 75 bolas, marca los números y canta primero cada premio.",
      howTo: [
        "Elige 90 o 75 bolas y la velocidad.",
        "Marca los números según salen y canta primero cada premio: línea, doble línea y bingo.",
        "Para jugar en la mesa, elige Cantar, imprime seis cartones navideños y muestra el tablero en la tele.",
      ],
      tips: [
        "Deja que el más pequeño pulse Siguiente bola: le encanta.",
        "Pequeños premios por línea mantienen a todos jugando hasta el bingo.",
      ],
      faq: [
        ["¿Cómo se juega al bingo de Navidad?", "Como el bingo de siempre: cada uno con su cartón, se sacan bolas y gana quien completa primero línea o cartón. Aquí con colores navideños, online o en casa."],
        ["¿Puedo imprimir cartones de bingo navideños?", "Sí. En Cantar, toca Imprimir 6 cartones y canta la partida desde el móvil, la tableta o la tele."],
      ],
    },
    "bingo-caller": {
      intro:
        "Cantor de bingo online gratis: saca las bolas una a una, ve todos los números en el tablero, escucha cada número en voz alta e imprime cartones. Sirve para bingo de 90 bolas (el de España) y de 75 bolas, en móvil, tableta, portátil o tele.",
      howTo: [
        "Elige 90 o 75 bolas.",
        "Toca Siguiente bola en cada número o activa Automático y la velocidad.",
        "Comprueba el cartón ganador con el tablero, donde se iluminan los números que han salido. Nueva partida reinicia las bolas.",
      ],
      tips: [
        "Proyecta la pantalla en la tele para que todos vean el tablero.",
        "Activa Leer en voz alta y así el cantor también juega.",
      ],
      faq: [
        ["¿Qué es un cantor de bingo?", "Quien saca y anuncia los números. Este los saca al azar, los muestra en el tablero y los lee en voz alta."],
        ["¿Puedo imprimir cartones gratis?", "Sí. Toca Imprimir 6 cartones; repítelo para más, cada cartón es distinto."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "Una sopa de letras de Navidad gratis para jugar online: encuentra palabras navideñas como belén, reno, villancico, turrón y espumillón en horizontal, vertical y diagonal. Cuatro listas (Navidad, invierno, comida navideña y taller de juguetes), tres tamaños de Fácil a Difícil y un tablero nuevo en cada partida, sin imprimir nada.",
      howTo: [
        "Elige Fácil, Medio o Difícil. Cada tablero esconde de 8 a 14 palabras de un tema navideño.",
        "Desliza el dedo por una palabra o toca su primera y última letra. Van en horizontal, vertical, diagonal y, en Difícil, al revés.",
        "Encuentra todas las palabras de la lista. Cuanto más rápido, más larga la racha y más puntos.",
      ],
      tips: [
        "Busca primero las letras raras: la Ñ de MUÑECO o la doble L de VILLANCICO destacan.",
        "Las palabras largas como ESPUMILLON se ven mejor al principio.",
        "¿Atascado? Una pista ilumina la primera letra de una palabra que te falta.",
      ],
      faq: [
        ["¿Hay sopa de letras de Navidad para imprimir?", "Esta se juega en pantalla y crea un tablero nuevo cada vez, así que nunca se acaba. Es gratis en móvil, tableta u ordenador, sin imprimir."],
        ["¿Sirve para niños?", "Fácil usa palabras cortas en un tablero pequeño, ideal para los peques; Difícil es un reto para adultos."],
        ["¿Qué palabras navideñas tiene?", "Navidad (belén, reyes, estrella), invierno (nieve, bufanda, patines), comida navideña (turrón, polvorón, roscón) y el taller de juguetes."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Preguntas de películas de Navidad con respuesta: 24 preguntas sobre las películas navideñas que todos vemos, de Solo en casa y Elf a Polar Express, Klaus o Jungla de cristal. Cuatro respuestas, reloj con puntos extra, modo Fiesta en familia u online hasta 8.",
      howTo: [
        "Toca una de las cuatro respuestas antes de que acabe el tiempo: acertar da 100 puntos y hasta 100 más por rapidez.",
        "Tras cada pregunta ves la respuesta correcta, a menudo con un dato curioso.",
        "Juega solo, por turnos en un móvil en modo Fiesta, o en línea con hasta 8 personas a la vez.",
      ],
      tips: [
        "Lee las cuatro respuestas antes de tocar.",
        "Dilo en voz alta: ayuda a recordar.",
        "¿Quieres de todo? La página principal del Quiz de Navidad tiene todos los temas.",
      ],
      faq: [
        ["¿Qué preguntas de películas navideñas son buenas?", "A dónde vuela la familia de Kevin en Solo en casa (París), quién interpreta a Buddy en Elf (Will Ferrell) o el oficio de Jesper en Klaus (cartero): todas están aquí, con 21 más."],
        ["¿Podemos jugar juntos?", "Sí: el modo Fiesta pasa un móvil por la mesa y en línea pueden jugar hasta 8 personas desde su móvil con un enlace."],
        ["¿Es gratis?", "Sí, gratis en el navegador de cualquier móvil, tableta u ordenador, sin cuenta ni descargas."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Adivinanzas de Navidad con respuesta: 25 adivinanzas de «¿Qué soy?» sobre lo que ves en Navidad, del árbol y el calcetín al muñeco de nieve, la chimenea y el calendario de Adviento. Cuatro respuestas para elegir, ideales para niños y mayores.",
      howTo: [
        "Toca una de las cuatro respuestas antes de que acabe el tiempo: acertar da 100 puntos y hasta 100 más por rapidez.",
        "Tras cada pregunta ves la respuesta correcta, a menudo con un dato curioso.",
        "Juega solo, por turnos en un móvil en modo Fiesta, o en línea con hasta 8 personas a la vez.",
      ],
      tips: [
        "Lee las cuatro respuestas antes de tocar.",
        "Dilo en voz alta: ayuda a recordar.",
        "¿Quieres de todo? La página principal del Quiz de Navidad tiene todos los temas.",
      ],
      faq: [
        ["¿Qué adivinanzas de Navidad hay para niños?", "«Tengo una zanahoria por nariz y carbón por ojos, y desaparezco cuando sale el sol» (un muñeco de nieve) es de las favoritas. Aquí hay 25, con cuatro respuestas."],
        ["¿Podemos jugar juntos?", "Sí: el modo Fiesta pasa un móvil por la mesa y en línea pueden jugar hasta 8 personas desde su móvil con un enlace."],
        ["¿Es gratis?", "Sí, gratis en el navegador de cualquier móvil, tableta u ordenador, sin cuenta ni descargas."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "Un quiz de emojis navideño: adivina la película o canción de Navidad con tres o cuatro emojis, como una casa, un niño y un avión para Solo en casa. 15 retos con cuatro respuestas, solo, pasando el móvil u online hasta 8.",
      howTo: [
        "Toca una de las cuatro respuestas antes de que acabe el tiempo: acertar da 100 puntos y hasta 100 más por rapidez.",
        "Tras cada pregunta ves la respuesta correcta, a menudo con un dato curioso.",
        "Juega solo, por turnos en un móvil en modo Fiesta, o en línea con hasta 8 personas a la vez.",
      ],
      tips: [
        "Lee las cuatro respuestas antes de tocar.",
        "Dilo en voz alta: ayuda a recordar.",
        "¿Quieres de todo? La página principal del Quiz de Navidad tiene todos los temas.",
      ],
      faq: [
        ["¿Qué es un quiz de emojis navideño?", "Ves unos emojis y adivinas la película o canción de Navidad que representan. 🔔🔔🛷 es Jingle Bells; 🏠👦🧳✈️ es Solo en casa."],
        ["¿Podemos jugar juntos?", "Sí: el modo Fiesta pasa un móvil por la mesa y en línea pueden jugar hasta 8 personas desde su móvil con un enlace."],
        ["¿Es gratis?", "Sí, gratis en el navegador de cualquier móvil, tableta u ordenador, sin cuenta ni descargas."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "El solitario de 3 cartas es el Klondike clásico en el que el mazo levanta tres cartas a la vez y solo se puede jugar la de arriba. Es la forma tradicional de jugar y un buen salto respecto al de 1 carta. Todas las manos de esta página las ha comprobado un programa, así que todas tienen solución.",
      howTo: [
        "Lleva las 52 cartas a las cuatro bases de arriba, subiendo cada palo del As al Rey.",
        "En las siete columnas, baja alternando colores (un 9 rojo sobre un 10 negro). Una escalera de cartas boca arriba se mueve entera, y solo un Rey puede ocupar una columna vacía.",
        "Toca el mazo para levantar tres cartas. Solo la de arriba de las tres está libre; al jugarla, queda libre la de debajo.",
        "Cuando se acaba el mazo, toca el hueco para volver a darle la vuelta al descarte y recorrerlo de nuevo, tantas veces como quieras.",
        "Medio son las manos de 3 cartas más amables; Difícil, las que más le costaron al programa. Siempre puedes deshacer, y con Enséñame Hops te muestra una buena jugada y te explica por qué.",
      ],
      tips: [
        "Aprende el mazo: con tres cartas por vez ves una de cada tres, y salen las mismas en cada vuelta hasta que juegas una del descarte. Jugar una sola carta del descarte cambia todo el orden y te acerca otras.",
        "Antes de levantar más cartas, haz todos los movimientos útiles en la mesa. Una carta liberada en una columna puede abrirte la del descarte que necesitas.",
        "Deja una columna vacía solo si tienes un Rey listo para ocuparla.",
        "No mandes las cartas bajas a las bases demasiado pronto: un 3 o un 4 en la mesa puede ser el único sitio para una carta del descarte del otro color.",
      ],
      faq: [
        ["¿Qué es el solitario de 3 cartas?", "Es el solitario Klondike jugado robando de tres en tres: cada toque al mazo levanta tres cartas y solo la de arriba se puede jugar. También se llama solitario robar 3."],
        ["¿Es más difícil que el de 1 carta?", "Sí. En cada vuelta solo llegas a una de cada tres cartas, así que hay que planificar mucho más. Aquí todas las manos de 3 cartas tienen solución comprobada."],
        ["¿Cuántas veces puedo pasar el mazo?", "Todas las que quieras. Cuando el mazo se vacía, toca su hueco para volver a darle la vuelta al descarte."],
        ["¿Dónde juego el solitario de 1 carta?", "En la página principal del Solitario: Fácil y el Diario levantan las cartas de una en una."],
      ],
    },
    "spider-4-suits": {
      intro:
        "El Solitario Spider de 4 palos es la versión experta del Spider: los cuatro palos, dos barajas y diez columnas, y solo las escaleras de un mismo palo se mueven juntas. Pide paciencia y mucho deshacer, y no todas las manos de 4 palos tienen solución, por eso ganar sabe tan bien.",
      howTo: [
        "Se reparten 104 cartas: 54 en diez columnas, con solo la última de cada una boca arriba, y 50 quedan en el mazo para cinco repartos más.",
        "Pon cualquier carta sobre otra de un número más alto, sea del palo que sea. Un 7 de corazones puede ir sobre un 8 de tréboles.",
        "Solo una escalera ordenada del mismo palo se mueve en grupo. Las escaleras mezcladas hay que deshacerlas carta a carta.",
        "Completa una escalera del Rey al As de un solo palo y saldrá de la mesa. Retira las ocho para ganar.",
        "Toca el mazo para repartir una carta en cada columna (no se puede con una columna vacía). Los botones de nivel cambian entre 1, 2 y 4 palos cuando quieras.",
      ],
      tips: [
        "Construye en el mismo palo siempre que puedas. Una escalera del mismo palo se mueve; una mezclada se queda atascada.",
        "Las columnas vacías son tu mejor herramienta: úsalas para recolocar escaleras y destapar cartas antes de llenarlas.",
        "Ve primero a por las columnas con más cartas boca abajo; esconden las que necesitarás después.",
        "Antes de repartir otra fila, ordena la mesa: cada reparto deja una carta en cada columna y puede tapar una escalera casi terminada.",
        "Con 4 palos, prueba una jugada y deshaz si no lleva a nada. Aquí deshacer no tiene límite.",
      ],
      faq: [
        ["¿Qué tan difícil es el Spider de 4 palos?", "Es el nivel más difícil del Spider. Con cuatro palos casi todas las escaleras salen mezcladas y tienes muchos menos movimientos. Los buenos jugadores ganan bastantes partidas, pero no todas."],
        ["¿Se pueden ganar todas las partidas de 4 palos?", "No. Algunas manos de 4 palos no tienen solución. Si te atascas después de probar varias jugadas con deshacer, empieza otra partida."],
        ["¿Qué diferencia hay entre 1, 2 y 4 palos?", "El número de palos de las dos barajas. Con 1 palo todas son picas y cualquier escalera se mueve; con 4 palos tienes que construir con cuidado en el mismo palo para mover algo."],
        ["¿Es gratis?", "Sí. Juega al Solitario Spider de 4 palos gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta."],
      ],
    },
    "spider-1-suit": {
      intro:
        "El Solitario Spider de 1 palo es la versión tranquila del Spider: dos barajas solo de picas, así que cualquier escalera que construyas se puede mover. Es la mejor forma de aprender a jugar al Spider, y casi todas las partidas se pueden ganar.",
      howTo: [
        "Se reparten 104 picas: 54 en diez columnas (solo la última boca arriba) y 50 quedan en el mazo para cinco repartos más.",
        "Pon cualquier carta sobre la de un número más alto. Con un solo palo, toda escalera ordenada se mueve junta.",
        "Completa una escalera del Rey al As y sale de la mesa. Retira las ocho para ganar.",
        "Toca el mazo para repartir una carta nueva en cada columna. No se puede repartir con una columna vacía.",
        "Cuando quieras más reto, cambia a 2 o 4 palos con los botones de nivel.",
      ],
      tips: [
        "Destapa primero las cartas boca abajo: cada una que giras te da más opciones.",
        "Una columna vacía te deja partir una escalera larga y rehacerla en un sitio mejor.",
        "Coloca cada carta sobre la más alta posible: un 6 sobre un 7 es mejor que dejarlo suelto.",
        "Usa todos los movimientos antes de repartir otra fila; cada reparto cae sobre todas las columnas.",
      ],
      faq: [
        ["¿El Spider de 1 palo es fácil?", "Es el nivel más fácil del Spider y el mejor para empezar. Hay que pensar un poco, pero casi todas las partidas se pueden ganar."],
        ["¿Qué significa 1 palo en el Solitario Spider?", "Que las dos barajas son solo de picas, así que no tienes que fijarte en los palos: cualquier escalera ordenada se mueve."],
        ["¿Cómo se gana al Solitario Spider?", "Completando ocho escaleras del Rey al As. Cada escalera terminada sale de la mesa, y ganas cuando la mesa queda vacía."],
        ["¿Puedo jugar las versiones más difíciles?", "Sí. Elige 2 o 4 palos con los botones de encima de la mesa, o abre la página del Solitario Spider de 4 palos."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Sopas de letras difíciles para cuando las normales se quedan cortas. Difícil te da tableros de 12×12 con palabras en las ocho direcciones, también al revés; Experto sube a 14×14 con palabras más largas, letras sacadas de las propias palabras escondidas y señuelos que empiezan una palabra y luego se desvían.",
      howTo: [
        "Encuentra en la sopa todas las palabras de la lista. Pueden ir en horizontal, en vertical, en diagonal y al revés.",
        "Arrastra sobre una palabra para marcarla, o toca su primera letra y después la última.",
        "Difícil: tablero de 12×12 con 11 palabras. Experto: 14×14 con 12 palabras de cuatro letras o más.",
        "En Experto, cuidado con los señuelos: las primeras letras de una palabra real puestas en otra dirección y cortadas. Comprueba la palabra entera antes de arrastrar.",
        "Tienes tres pistas por partida, y con Enséñame Hops te dice qué palabra es más fácil de encontrar y por qué.",
      ],
      tips: [
        "Busca la letra más rara de la palabra, no la primera. En Experto el relleno sale de las propias palabras, así que las primeras letras comunes están por todas partes.",
        "Mira también al revés: lee las dos últimas letras de una palabra como pareja, porque muchas se esconden de derecha a izquierda o de abajo arriba.",
        "Recorre el tablero con un orden, fila a fila o columna a columna, en vez de saltar de un lado a otro.",
        "Las letras dobles (como LL o RR) se ven mejor que las sueltas. Búscalas primero.",
      ],
      faq: [
        ["¿Qué hace difícil una sopa de letras?", "Un tablero más grande, más palabras, palabras en las ocho direcciones y al revés, y letras que parecen palabras de verdad. Experto junta todo eso."],
        ["¿En cuántas direcciones van las palabras?", "En ocho: de izquierda a derecha, de derecha a izquierda, arriba, abajo y las cuatro diagonales."],
        ["¿Qué son los señuelos?", "En Experto hay unos cuantos comienzos falsos: el principio de una palabra real que se corta. Hacen mucho más difícil buscar por la primera letra."],
        ["¿Es gratis?", "Sí. La sopa de letras difícil es gratis en el navegador del móvil o del ordenador, sin descargas ni cuenta."],
      ],
    },
    "mapquiz-europe": {"intro": "Juega gratis a los países de Europa en el mapa: toca los 46 países de Europa, de Rusia y Turquía a los microestados Ciudad del Vaticano, San Marino, Mónaco, Liechtenstein y Andorra. Empieza por los países grandes y baja hasta los pequeños nivel a nivel, como en un mapa mudo, o pasa a Difícil y escribe el nombre del país que se ilumina.", "howTo": ["El mapa muestra Europa. Aparece el nombre de un país encima del mapa: toca ese país. Tienes 3 toques por país.", "Cada nivel tiene 10 países: encuentra 8 para superarlo. Los primeros niveles usan los países más grandes; los siguientes, los pequeños.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los países diminutos tienen un círculo que puedes tocar.", "Difícil: se ilumina un país y escribes su nombre. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Aprende primero los grandes: Rusia, Ucrania, Francia, España, Suecia, Alemania, Finlandia, Noruega y Polonia ocupan casi todo el mapa.", "Los Balcanes son lo más difícil: de noroeste a sur, Eslovenia, Croacia, Bosnia y Herzegovina, Serbia, Montenegro, Macedonia del Norte y Albania, y después Grecia.", "Haz zoom para los microestados: San Marino y la Ciudad del Vaticano están dentro de Italia, Mónaco en la costa francesa, Liechtenstein entre Suiza y Austria, y Andorra entre Francia y España."], "faq": [["¿Cuántos países hay en el mapa de Europa?", "46, incluidos Rusia, Turquía y Chipre, y microestados como la Ciudad del Vaticano y Mónaco."], ["¿Cuáles son los países más pequeños de Europa?", "Ciudad del Vaticano, Mónaco, San Marino, Liechtenstein, Malta y Andorra. En el mapa tienen un círculo que puedes tocar."], ["¿Puedo escribir los nombres?", "Sí: en Difícil se ilumina un país y escribes su nombre, con sugerencias mientras escribes."]]},
    "mapquiz-africa": {"intro": "Juega gratis al mapa de África: toca los 54 países de África en el mapa, desde Argelia, el más grande, hasta los países insulares de Seychelles, Mauricio y Cabo Verde. Los niveles empiezan por los países más grandes y pasan luego a los pequeños; en Difícil se ilumina un país y escribes su nombre.", "howTo": ["El mapa muestra África. Aparece el nombre de un país encima del mapa: toca ese país. Tienes 3 toques por país.", "Cada nivel tiene 10 países: encuentra 8 para superarlo. Los primeros niveles usan los países más grandes; los siguientes, los pequeños.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los países diminutos tienen un círculo que puedes tocar.", "Difícil: se ilumina un país y escribes su nombre. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Usa las costas: en el Mediterráneo están Marruecos, Argelia, Túnez, Libia y Egipto; en el Cuerno de África, Eritrea, Yibuti y Somalia.", "África occidental tiene muchos países pequeños juntos: sigue la costa desde Senegal y Gambia hasta Nigeria y Camerún.", "Seis países son islas: Cabo Verde, Santo Tomé y Príncipe, Comoras, Madagascar, Mauricio y Seychelles."], "faq": [["¿Cuántos países hay en África?", "54, y todos están en este mapa."], ["¿Cuál es el país más grande de África?", "Argelia, seguida de la República Democrática del Congo y Sudán."], ["¿Qué país africano está dentro de otro?", "Lesoto está rodeado por completo por Sudáfrica, y Gambia está rodeada por Senegal salvo por su costa."]]},
    "mapquiz-asia": {"intro": "Juega gratis al mapa de Asia: toca los 48 países de Asia en el mapa, de Turquía y Oriente Medio a China, India, Japón e Indonesia, y también los pequeños, como Singapur, Baréin o Maldivas. Supera niveles de 10 o escribe los nombres en Difícil.", "howTo": ["El mapa muestra Asia. Aparece el nombre de un país encima del mapa: toca ese país. Tienes 3 toques por país.", "Cada nivel tiene 10 países: encuentra 8 para superarlo. Los primeros niveles usan los países más grandes; los siguientes, los pequeños.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los países diminutos tienen un círculo que puedes tocar.", "Difícil: se ilumina un país y escribes su nombre. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Oriéntate con China, India y Rusia, y luego completa los países que los rodean.", "Los cinco «-istán» de Asia central están juntos al norte de Afganistán: Kazajistán, Uzbekistán, Turkmenistán, Kirguistán y Tayikistán.", "El sudeste asiático son sobre todo penínsulas e islas: Myanmar, Tailandia, Laos, Camboya y Vietnam en el continente; Malasia, Indonesia, Filipinas, Brunéi, Singapur y Timor Oriental en el mar."], "faq": [["¿Cuántos países hay en el mapa de Asia?", "48, incluidos Rusia y Turquía, que están en parte en Europa."], ["¿Cuáles son los países más pequeños de Asia?", "Maldivas, Singapur y Baréin; haz zoom y toca sus círculos."], ["¿Hay también un mapa de Oriente Medio?", "Sí, Oriente Medio tiene su propio mapa con 16 países."]]},
    "mapquiz-middle-east": {"intro": "Juega gratis al mapa de Oriente Medio: toca los 16 países de Oriente Medio en el mapa, de Egipto y Turquía a Irán, Arabia Saudita, Yemen y los países del Golfo. Es un mapa corto, perfecto para completarlo en pocos minutos, y en el modo Difícil tienes que escribir cada nombre.", "howTo": ["El mapa muestra Oriente Medio. Aparece el nombre de un país encima del mapa: toca ese país. Tienes 3 toques por país.", "Cada nivel tiene 10 países: encuentra 8 para superarlo. Los primeros niveles usan los países más grandes; los siguientes, los pequeños.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los países diminutos tienen un círculo que puedes tocar.", "Difícil: se ilumina un país y escribes su nombre. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Empieza por los cuatro grandes: Arabia Saudita, Irán, Egipto y Turquía.", "Alrededor del Golfo, de norte a sur: Kuwait, Baréin (una isla, haz zoom), Catar, Emiratos Árabes Unidos y Omán.", "En la costa mediterránea, de norte a sur: Siria, Líbano y Palestina, con Jordania en el interior."], "faq": [["¿Qué países hay en el mapa de Oriente Medio?", "Arabia Saudita, Baréin, Catar, Chipre, Egipto, Emiratos Árabes Unidos, Irán, Iraq, Jordania, Kuwait, Líbano, Omán, Palestina, Siria, Turquía y Yemen."], ["¿Cuál es el país más pequeño del mapa?", "Baréin, una isla del Golfo; tiene un círculo que puedes tocar."], ["¿Cuánto dura un nivel?", "Más o menos un minuto: 10 países y 3 toques por país."]]},
    "mapquiz-north-america": {"intro": "Juega gratis al mapa de América del Norte: toca los 23 países de América del Norte en el mapa: Canadá, Estados Unidos y México, los siete países de Centroamérica y los países insulares del Caribe. Haz zoom en las islas pequeñas, supera niveles de 10 o escribe los nombres en Difícil.", "howTo": ["El mapa muestra América del Norte. Aparece el nombre de un país encima del mapa: toca ese país. Tienes 3 toques por país.", "Cada nivel tiene 10 países: encuentra 8 para superarlo. Los primeros niveles usan los países más grandes; los siguientes, los pequeños.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los países diminutos tienen un círculo que puedes tocar.", "Difícil: se ilumina un país y escribes su nombre. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Canadá, Estados Unidos y México son fáciles; los puntos están en Centroamérica y el Caribe.", "Centroamérica va de Guatemala y Belice hasta Panamá.", "Las islas del Caribe se ven diminutas en este mapa: haz zoom o juega al mapa de Centroamérica y el Caribe para verlas más de cerca."], "faq": [["¿Cuántos países hay en América del Norte?", "23 países independientes, de Canadá a Trinidad y Tobago."], ["¿Centroamérica forma parte de América del Norte?", "Sí, junto con las islas del Caribe."], ["¿Sale Groenlandia en el mapa?", "Aparece, pero no se pregunta, porque forma parte del Reino de Dinamarca."]]},
    "mapquiz-central-america": {"intro": "Juega gratis a los países de Centroamérica y al mapa del Caribe: toca los 7 países de Centroamérica y los 13 países insulares del Caribe en un mapa ampliado, de Guatemala a Panamá y de Bahamas a Trinidad y Tobago.", "howTo": ["El mapa muestra Centroamérica y el Caribe. Aparece el nombre de un país encima del mapa: toca ese país. Tienes 3 toques por país.", "Cada nivel tiene 10 países: encuentra 8 para superarlo. Los primeros niveles usan los países más grandes; los siguientes, los pequeños.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los países diminutos tienen un círculo que puedes tocar.", "Difícil: se ilumina un país y escribes su nombre. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Centroamérica de norte a sur: Guatemala y Belice, El Salvador y Honduras, Nicaragua, Costa Rica y Panamá.", "Primero las islas grandes: Cuba, Jamaica y La Española, que comparten Haití (al oeste) y República Dominicana (al este).", "Las islas pequeñas forman una cadena hacia el sureste: San Cristóbal y Nieves, Antigua y Barbuda, Dominica, Santa Lucía, San Vicente y las Granadinas y Granada, con Barbados más al este y Trinidad y Tobago cerca de Venezuela."], "faq": [["¿Cuántos países hay en Centroamérica?", "7: Belice, Costa Rica, El Salvador, Guatemala, Honduras, Nicaragua y Panamá."], ["¿Cuántos países insulares hay en el Caribe?", "13 países insulares independientes, y todos están en este mapa."], ["¿Cuál es el país más grande del Caribe?", "Cuba."]]},
    "mapquiz-south-america": {"intro": "Juega gratis al mapa de América del Sur: toca los 12 países de América del Sur en el mapa, de Colombia y Venezuela en el norte a Chile y Argentina en el sur. Se aprende rápido, y en el modo Difícil tienes que escribir cada nombre.", "howTo": ["El mapa muestra América del Sur. Aparece el nombre de un país encima del mapa: toca ese país. Tienes 3 toques por país.", "Cada nivel tiene 10 países: encuentra 8 para superarlo. Los primeros niveles usan los países más grandes; los siguientes, los pequeños.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los países diminutos tienen un círculo que puedes tocar.", "Difícil: se ilumina un país y escribes su nombre. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Bajando por la costa oeste: Colombia, Ecuador, Perú y Chile.", "Por la costa norte, de oeste a este: Venezuela, Guyana y Suriname (la Guayana Francesa, a su lado, es parte de Francia).", "Bolivia y Paraguay son los dos países sin costa; Uruguay está entre Brasil y Argentina."], "faq": [["¿Cuántos países hay en América del Sur?", "12 países independientes. La Guayana Francesa es una región de ultramar de Francia."], ["¿Cuál es el más grande?", "Brasil, que ocupa más o menos la mitad del continente."], ["¿Qué países no tienen salida al mar?", "Bolivia y Paraguay."]]},
    "mapquiz-oceania": {"intro": "Juega gratis al mapa de Oceanía: toca en el mapa Australia, Nueva Zelanda, Papua Nueva Guinea y los países insulares del Pacífico, de Palau y Micronesia a Fiji, Samoa, Tonga y Kiribati. Casi todos son diminutos, así que haz zoom y toca sus círculos.", "howTo": ["El mapa muestra Oceanía. Aparece el nombre de un país encima del mapa: toca ese país. Tienes 3 toques por país.", "Cada nivel tiene 10 países: encuentra 8 para superarlo. Los primeros niveles usan los países más grandes; los siguientes, los pequeños.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los países diminutos tienen un círculo que puedes tocar.", "Difícil: se ilumina un país y escribes su nombre. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Australia, Nueva Zelanda y Papua Nueva Guinea son fáciles; el resto son islas.", "Al norte del ecuador: Palau, Micronesia, Islas Marshall y Nauru.", "Al sureste de Papua Nueva Guinea: Islas Salomón, Vanuatu y Fiji, y más al este Tonga y Samoa."], "faq": [["¿Cuántos países hay en el mapa de Oceanía?", "13: Australia, Fiji, Islas Marshall, Islas Salomón, Kiribati, Micronesia, Nauru, Nueva Zelanda, Palau, Papua Nueva Guinea, Samoa, Tonga y Vanuatu."], ["¿Por qué algunos países son círculos?", "Son islas demasiado pequeñas para verse a este tamaño: toca el círculo o haz zoom."], ["¿Es difícil?", "Los países insulares, sí: usa Enséñame para ver la zona."]]},
    "mapquiz-us-states": {"intro": "Juega gratis al juego de los estados de Estados Unidos: toca cada estado en el mapa, desde los grandes como Texas y California hasta los pequeños Rhode Island y Delaware. Alaska y Hawái tienen su propia esquina. Supera niveles de 10 o pasa a Difícil y escribe el nombre del estado que se ilumina.", "howTo": ["Aparece el nombre de un estado encima del mapa: tócalo. Tienes 3 toques para cada uno y, si fallas, ves cuál has tocado.", "Cada nivel tiene 10: acierta 8 para superarlo. Los primeros niveles usan los más grandes y los siguientes los más pequeños, hasta que te sepas los 50.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los muy pequeños tienen un círculo que puedes tocar.", "Alaska y Hawái aparecen en la esquina inferior izquierda, como en la mayoría de mapas de EE. UU.", "Difícil: se ilumina un estado y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Empieza por los estados de silueta fácil: Florida, Texas, California, Míchigan y Maine se reconocen enseguida.", "Aprende los rectángulos del Oeste por filas: Washington, Oregón, Idaho, Montana; luego Nevada, Utah, Wyoming, Colorado.", "Nueva Inglaterra es diminuta: haz zoom para Connecticut, Rhode Island, Massachusetts, Vermont y Nuevo Hampshire."], "faq": [["¿Cuántos estados hay en el mapa?", "Los 50. Washington D. C. es un distrito federal, no un estado, así que no se pregunta."], ["¿Cuál es el estado más grande? ¿Y el más pequeño?", "Alaska es el más grande y Rhode Island, el más pequeño."], ["¿Dónde están Alaska y Hawái?", "En la esquina inferior izquierda, más pequeños y más cerca, como en la mayoría de mapas de EE. UU."]]},
    "mapquiz-es-provinces": {"intro": "Juega gratis al juego de las provincias de España: toca las 50 provincias en el mapa, de A Coruña y Girona a Cádiz y las Canarias. Los niveles empiezan por las provincias más grandes y siguen con las pequeñas; en Difícil se ilumina una provincia y escribes su nombre.", "howTo": ["Aparece el nombre de una provincia encima del mapa: tócala. Tienes 3 toques para cada una y, si fallas, ves cuál has tocado.", "Cada nivel tiene 10: acierta 8 para superarlo. Los primeros niveles usan las más grandes y los siguientes las más pequeñas, hasta que te sepas las 50.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Las muy pequeñas tienen un círculo que puedes tocar.", "Las islas Canarias aparecen en un recuadro abajo a la izquierda.", "Difícil: se ilumina una provincia y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Apréndete primero la costa: las provincias que dan al mar forman un anillo alrededor de las de interior.", "Agrúpalas por comunidad autónoma: Andalucía tiene 8 provincias, Castilla y León 9, Cataluña 4 y Galicia 4.", "Las Canarias (Las Palmas y Santa Cruz de Tenerife) están en el recuadro de abajo a la izquierda."], "faq": [["¿Cuántas provincias tiene España?", "50, más las ciudades autónomas de Ceuta y Melilla, que no están en este mapa."], ["¿Cuál es la provincia más grande? ¿Y la más pequeña?", "Badajoz es la más grande y Gipuzkoa, la más pequeña."], ["¿Dónde están las islas Canarias?", "En el recuadro de abajo a la izquierda, a la misma escala que la península."]]},
    "mapquiz-tr-provinces": {"intro": "Juega gratis al juego del mapa de Turquía: toca las 81 provincias de Turquía en el mapa, de Edirne en el oeste a Hakkâri en el este. Los primeros niveles usan las provincias más grandes, como Konya y Sivas; los siguientes traen las pequeñas; en Difícil se ilumina una provincia y escribes su nombre.", "howTo": ["Aparece el nombre de una provincia encima del mapa: tócala. Tienes 3 toques para cada una y, si fallas, ves cuál has tocado.", "Cada nivel tiene 10: acierta 8 para superarlo. Los primeros niveles usan las más grandes y los siguientes las más pequeñas, hasta que te sepas las 81.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Las muy pequeñas tienen un círculo que puedes tocar.", "Difícil: se ilumina una provincia y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Guíate por las costas: las provincias del mar Negro al norte, las del Egeo al oeste y las del Mediterráneo al sur.", "Sitúate con las grandes ciudades: Estambul, Ankara, Esmirna, Bursa y Antalya.", "El este tiene muchas provincias medianas muy juntas: apréndetelas alrededor del lago Van."], "faq": [["¿Cuántas provincias tiene Turquía?", "81."], ["¿Cuál es la provincia más grande? ¿Y la más pequeña?", "Konya es la más grande y Yalova, la más pequeña."], ["¿Puedo escribir los nombres?", "Sí, en Difícil: se ilumina una provincia y escribes su nombre."]]},
    "mapquiz-br-states": {"intro": "Juega gratis al juego de los estados de Brasil: toca los 26 estados y el Distrito Federal en el mapa, desde los enormes Amazonas y Pará hasta los pequeños Sergipe y Alagoas. Supera niveles de 10 o pasa a Difícil y escribe el nombre del estado que se ilumina.", "howTo": ["Aparece el nombre de un estado encima del mapa: tócalo. Tienes 3 toques para cada uno y, si fallas, ves cuál has tocado.", "Cada nivel tiene 10: acierta 8 para superarlo. Los primeros niveles usan los más grandes y los siguientes los más pequeños, hasta que te sepas los 27.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los muy pequeños tienen un círculo que puedes tocar.", "Difícil: se ilumina un estado y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Empieza por los gigantes: Amazonas, Pará, Mato Grosso y Minas Gerais.", "El Nordeste tiene nueve estados a lo largo de la costa: apréndetelos de Maranhão hasta Bahía.", "El Distrito Federal es el pequeño cuadrado alrededor de Brasilia, dentro de Goiás."], "faq": [["¿Cuántos estados tiene Brasil?", "26 estados más el Distrito Federal: 27 lugares en este mapa."], ["¿Cuál es el estado más grande? ¿Y el más pequeño?", "Amazonas es el más grande y Sergipe, el estado más pequeño."], ["¿Dónde está Brasilia?", "En el Distrito Federal, la pequeña zona rodeada por Goiás."]]},
    "mapquiz-fr-departments": {"intro": "Juega gratis al juego de los departamentos de Francia: toca los 96 departamentos de la Francia continental y Córcega en el mapa, de Norte y Finisterre a Alpes Marítimos y Córcega del Sur. Los primeros niveles usan los departamentos más grandes; los siguientes, los pequeños alrededor de París; en Difícil se ilumina un departamento y escribes su nombre.", "howTo": ["Aparece el nombre de un departamento encima del mapa: tócalo. Tienes 3 toques para cada uno y, si fallas, ves cuál has tocado.", "Cada nivel tiene 10: acierta 8 para superarlo. Los primeros niveles usan los más grandes y los siguientes los más pequeños, hasta que te sepas los 96.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los muy pequeños tienen un círculo que puedes tocar.", "Difícil: se ilumina un departamento y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Apréndete primero la costa y las fronteras, y luego rellena el centro.", "Los departamentos alrededor de París son diminutos: haz zoom para París, Altos del Sena, Sena-Saint-Denis y Valle del Marne.", "Muchos departamentos llevan el nombre de un río: sigue el Loira, el Sena o el Garona."], "faq": [["¿Cuántos departamentos hay en el mapa?", "96, los de la Francia continental y Córcega. Los 5 departamentos de ultramar no están en este mapa."], ["¿Cuál es el departamento más grande? ¿Y el más pequeño?", "En la Francia continental, Gironda es el más grande y París, el más pequeño."], ["¿Puedo escribir los nombres?", "Sí, en Difícil: se ilumina un departamento y escribes su nombre."]]},
    "mapquiz-de-states": {"intro": "Juega gratis al juego de los estados de Alemania: toca los 16 estados federados en el mapa, de Schleswig-Holstein en el norte a Baviera en el sur, y las tres ciudades-estado: Berlín, Hamburgo y Bremen. Es un mapa rápido de aprender; después pasa a Difícil y escribe cada nombre.", "howTo": ["Aparece el nombre de un estado encima del mapa: tócalo. Tienes 3 toques para cada uno y, si fallas, ves cuál has tocado.", "Cada nivel tiene 10: acierta 8 para superarlo. Los primeros niveles usan los más grandes y los siguientes los más pequeños, hasta que te sepas los 16.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los muy pequeños tienen un círculo que puedes tocar.", "Difícil: se ilumina un estado y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Baviera y Baden-Wurtemberg se reparten el sur; Baja Sajonia es el grande del noroeste.", "Las tres ciudades-estado son pequeñas: Berlín está dentro de Brandeburgo, y Hamburgo y Bremen en el norte.", "Sarre es el pequeño estado en la frontera con Francia."], "faq": [["¿Cuántos estados tiene Alemania?", "16."], ["¿Cuál es el estado más grande? ¿Y el más pequeño?", "Baviera es el más grande y Bremen, el más pequeño."], ["¿Qué estados son ciudades?", "Berlín, Hamburgo y Bremen."]]},
    "mapquiz-it-regions": {"intro": "Juega gratis al juego de las regiones de Italia: toca las 20 regiones en el mapa, del Valle de Aosta y Lombardía en el norte a Sicilia y Cerdeña. Es un mapa rápido de aprender; después pasa a Difícil y escribe el nombre de cada región que se ilumina.", "howTo": ["Aparece el nombre de una región encima del mapa: tócala. Tienes 3 toques para cada una y, si fallas, ves cuál has tocado.", "Cada nivel tiene 10: acierta 8 para superarlo. Los primeros niveles usan las más grandes y los siguientes las más pequeñas, hasta que te sepas las 20.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Las muy pequeñas tienen un círculo que puedes tocar.", "Difícil: se ilumina una región y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["Apréndete la bota de arriba abajo: el norte, luego el centro (Toscana, Umbría, Marcas, Lacio) y después el sur.", "Las dos islas grandes son regiones por sí solas: Sicilia y Cerdeña.", "Regiones pequeñas: Valle de Aosta, Molise y Liguria; haz zoom si lo necesitas."], "faq": [["¿Cuántas regiones tiene Italia?", "20."], ["¿Cuál es la región más grande? ¿Y la más pequeña?", "Sicilia es la más grande y el Valle de Aosta, la más pequeña."], ["¿Puedo escribir los nombres?", "Sí, en Difícil: se ilumina una región y escribes su nombre."]]},
    "mapquiz-pl-voivodeships": {"intro": "Juega gratis al juego de los voivodatos de Polonia: toca los 16 voivodatos en el mapa, de Pomerania Occidental y Pomerania en el Báltico a Pequeña Polonia y Subcarpacia en el sur. Un mapa rápido de aprender; después pasa a Difícil y escribe cada nombre.", "howTo": ["Aparece el nombre de un voivodato encima del mapa: tócalo. Tienes 3 toques para cada uno y, si fallas, ves cuál has tocado.", "Cada nivel tiene 10: acierta 8 para superarlo. Los primeros niveles usan los más grandes y los siguientes los más pequeños, hasta que te sepas los 16.", "Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los muy pequeños tienen un círculo que puedes tocar.", "Difícil: se ilumina un voivodato y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."], "tips": ["En la costa del Báltico están Pomerania Occidental, Pomerania y Varmia y Masuria.", "Mazovia, alrededor de Varsovia, es el más grande, justo en el centro-este del mapa.", "En el sur, de oeste a este: Baja Silesia, Opole, Silesia, Pequeña Polonia y Subcarpacia."], "faq": [["¿Cuántos voivodatos tiene Polonia?", "16."], ["¿Cuál es el voivodato más grande? ¿Y el más pequeño?", "Mazovia es el más grande y Opole, el más pequeño."], ["¿Puedo escribir los nombres?", "Sí, en Difícil: se ilumina un voivodato y escribes su nombre."]]},
    "flags-capitals": {"intro": "Juega gratis a las capitales del mundo: aparece un país con su bandera y tú dices su capital, de París y Tokio a Uagadugú y Ulán Bator. Fácil y Medio te dan 4 opciones, en Difícil escribes la capital, y cada nivel de 10 trae países menos conocidos.", "howTo": ["Aparece un país con su bandera: di su capital. En Fácil y Medio eliges entre 4 opciones; en Difícil la escribes, con sugerencias mientras escribes.", "Cada nivel tiene 10 países de todo el mundo: acierta 8 para superarlo y desbloquear el siguiente. Los primeros niveles usan los países más conocidos; los siguientes, los más difíciles.", "Con tres fallos termina el nivel. Tu nivel se guarda, así que puedes seguir más tarde.", "Enséñame te da la primera letra de la capital y, con 4 opciones, quita dos respuestas incorrectas."], "tips": ["Apréndete las capitales que no son la ciudad más grande: Canberra (no Sídney), Ottawa (no Toronto), Brasilia (no Río), Ankara (no Estambul), Abuja (no Lagos).", "Muchas capitales comparten nombre con su país: Ciudad de México, Ciudad de Guatemala, Ciudad de Panamá, Ciudad de Kuwait, Singapur, Mónaco.", "Aprende por regiones: empieza por Europa (prueba la página de capitales de Europa), luego América del Sur y después África."], "faq": [["¿Cuántas capitales hay?", "Una por cada uno de los 194 países del juego; algunos países tienen más de una, y el juego también acepta los otros nombres."], ["¿Puedo escribir los nombres en español?", "Sí: escribe la capital en español o en inglés; también valen las grafías habituales."], ["¿Hay una versión solo de Europa?", "Sí, el juego de capitales de Europa solo pregunta por países europeos."]]},
    "flags-capitals-europe": {"intro": "Juega gratis a las capitales de Europa: aparece un país europeo con su bandera y tú dices su capital, de Lisboa y Madrid a Moscú, Reikiavik y La Valeta. Fácil y Medio te dan 4 opciones, en Difícil escribes la capital, y cada nivel de 10 trae capitales más difíciles.", "howTo": ["Aparece un país con su bandera: di su capital. En Fácil y Medio eliges entre 4 opciones; en Difícil la escribes, con sugerencias mientras escribes.", "Cada nivel tiene 10 países de Europa: acierta 8 para superarlo y desbloquear el siguiente. Los primeros niveles usan los países más conocidos; los siguientes, los más difíciles.", "Con tres fallos termina el nivel. Tu nivel se guarda, así que puedes seguir más tarde.", "Enséñame te da la primera letra de la capital y, con 4 opciones, quita dos respuestas incorrectas."], "tips": ["Las más difíciles: la capital de Suiza es Berna; la de Turquía, Ankara; la de Malta, La Valeta, y la de Liechtenstein, Vaduz.", "Aprende las vecinas por parejas: Bratislava y Viena son las capitales más cercanas de Europa, a solo unos 55 km.", "Las capitales bálticas de norte a sur: Tallin, Riga, Vilna."], "faq": [["¿Qué países entran en el juego de Europa?", "Los países de Europa más Turquía y Rusia, como los cuentan la mayoría de los juegos de preguntas."], ["¿Cuál es la capital de Suiza?", "Berna."], ["¿Puedo escribir los nombres?", "Sí, en Difícil: escribe la capital, con sugerencias mientras escribes."]]},
    "wordsearch-kids": {
      intro:
        "Una sopa de letras para niños gratis, con letras grandes, palabras cortas de todos los días y un dibujo junto a cada palabra, para que hasta los que empiezan a leer sepan qué buscar. Hay temas de mascotas, la granja, frutas, juguetes, colores y transportes.",
      howTo: [
        "Mira las palabras de abajo. Cada una tiene un dibujo que ayuda.",
        "Busca la palabra entre las letras y desliza el dedo por encima, o toca su primera letra y luego la última.",
        "Cuando encuentras una palabra, se ilumina y se tacha de la lista. ¡Encuéntralas todas para ganar!",
        "En 6 × 6 hay 4 palabras escondidas que solo van en horizontal, de izquierda a derecha. En 8 × 8 hay 6 palabras en horizontal y en vertical.",
        "¿Te atascas? Toca Enséñame y Hops, la tortuga, te enseña dónde empieza una palabra.",
      ],
      tips: [
        "Empieza por el tablero de 6 × 6 y pasa al de 8 × 8 cuando te resulte fácil.",
        "Busca la primera letra de la palabra y luego mira las letras de al lado.",
        "Di cada palabra en voz alta y señala su dibujo antes de buscarla.",
        "Para los mayores: dejad que el niño arrastre y ayudadle leyendo las palabras juntos.",
      ],
      faq: [
        ["¿Para qué edad es esta sopa de letras?", "Para niños que están aprendiendo a leer, más o menos de 5 a 9 años. El tablero de 6 × 6 es para empezar y el de 8 × 8 es un paso más."],
        ["¿Hace falta una cuenta?", "No. Se juega al momento en el navegador, sin descargas y sin registrarse."],
        ["¿Se puede jugar en tablet o móvil?", "Sí. El tablero está pensado para el dedo, con letras grandes fáciles de arrastrar."],
        ["¿Qué temas hay?", "Mascotas, la granja, el zoo, el mar, frutas, comida, juguetes, colores, bichos, el cielo y transportes, en ocho idiomas."],
      ],
    },
  },
  pt: {
    "xmasquiz-newyear": {
      intro:
        "Um quiz de Ano-Novo grátis para a festa: 40 perguntas sobre como o mundo recebe o ano (sete ondas no Brasil, 12 uvas na Espanha, 108 sinos no Japão), de onde vem o calendário, as comidas da sorte e a química dos fogos. Coloque na TV e joguem em times, passem um celular ou mande um link para até 8 amigos responderem do próprio celular. Um pequeno relógio conta o tempo até a sua meia-noite.",
      howTo: [
        "Toque numa das quatro respostas antes que a barra acabe: cada acerto vale 100, mais até 100 pela rapidez.",
        "Depois de cada pergunta você vê a resposta certa com uma curiosidade.",
        "Jogue sozinho, passe o celular no modo Festa ou escolha Online para até 8 pessoas responderem ao mesmo tempo, cada uma no seu celular.",
      ],
      tips: [
        "Coloque na maior tela e joguem em times: uma pessoa toca na resposta que o time escolher.",
        "Comece meia hora antes da meia-noite: uma rodada de 20 perguntas termina bem na hora da contagem.",
        "Online, todos recebem a mesma pergunta ao mesmo tempo e os primeiros acertos ganham bônus.",
      ],
      faq: [
        ["O quiz de Ano-Novo é grátis?", "Sim. É grátis no navegador do celular, tablet, computador ou TV, sem download e sem conta."],
        ["Dá para jogar com amigos que não estão na festa?", "Sim. Escolha Online e mande o link: até 8 pessoas respondem ao mesmo tempo, cada uma no seu idioma."],
        ["Onde leio as perguntas e respostas?", "Nosso guia de perguntas de Ano-Novo tem as 40 com respostas, prontas para ler em voz alta."],
      ],
    },
    "bingo-newyear": {
      intro:
        "Bingo de Ano-Novo grátis: jogue online com quem não pode vir ou faça a brincadeira em casa com o sorteador na TV e cartelas para imprimir. Bolas douradas e cartelas azul-meia-noite, 75 ou 90 bolas e até 8 jogadores online.",
      howTo: [
        "Jogue contra o Hops e amigos num aparelho ou escolha Online e mande o link (até 8 jogadores).",
        "Marque os números conforme saem; no fácil eles são marcados sozinhos.",
        "Grite bingo ao completar. Para a festa, coloque o sorteador na TV e imprima 6 cartelas.",
      ],
      tips: [
        "Na festa, coloque o sorteador na maior tela e deixe a voz cantar os números.",
        "Pequenos prêmios por linha e cartela cheia mantêm todo mundo jogando até o fim.",
        "Jogue uma rodada rápida às 23h45 para coroar o vencedor antes da virada.",
      ],
      faq: [
        ["O bingo de Ano-Novo é grátis?", "Sim. É grátis no navegador, sem dinheiro, sem cadastro e sem download."],
        ["Dá para imprimir cartelas?", "Sim. Abra o sorteador e escolha Imprimir para ter 6 cartelas prontas para a festa."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Caça-palavras do Dia dos Namorados grátis no navegador: ache palavras de amor, um encontro, docinhos e presentes, cada letra num coração de bala. Quatro listas, grades fácil, médio e difícil e uma nova a cada jogo.",
      howTo: ["Escolha fácil, médio ou difícil: grades maiores escondem mais palavras em mais direções.", "Arraste sobre as letras de uma palavra da lista (ou toque na primeira e na última).", "Ache todas para terminar; a Dica mostra onde uma palavra começa."],
      tips: ["Procure primeiro as letras raras: um Ç, um X ou uma letra dobrada se destacam.", "Palavras longas como BRIGADEIRO são mais fáceis de ver que as curtas como ANEL.", "No difícil as palavras também vão de trás para frente e na diagonal: olhe em todas as direções."],
      faq: [["O caça-palavras do Dia dos Namorados é grátis?", "Sim. É grátis no navegador do celular, tablet ou computador, sem download e sem imprimir."], ["Dá para jogar a dois?", "Sim. Sentem juntos e procurem por turnos: um acha a palavra e o outro marca."]],
    },
    "wordsearch-newyear": {
      intro:
        "Caça-palavras de Ano-Novo grátis no navegador: ache a virada, o confete, os fogos e a ceia. Quatro listas (Réveillon, fogos, Ano-Novo e ceia), grades fácil, médio e difícil e uma nova a cada jogo.",
      howTo: [
        "Escolha fácil, médio ou difícil: grades maiores escondem mais palavras em mais direções.",
        "Arraste sobre as letras de uma palavra da lista (ou toque na primeira e na última).",
        "Ache todas para terminar; Dica mostra onde uma palavra começa.",
      ],
      tips: [
        "Procure primeiro as letras raras: um Ç, um Z ou uma letra dupla chamam atenção.",
        "Palavras longas como MEIANOITE aparecem antes das curtas.",
        "No difícil, as palavras também vão de trás para frente e na diagonal.",
      ],
      faq: [
        ["O caça-palavras de Ano-Novo é grátis?", "Sim. É grátis no navegador do celular, tablet ou computador, sem download e sem imprimir."],
        ["Serve para crianças?", "Sim. O fácil tem uma grade pequena com palavras só na horizontal e na vertical."],
      ],
    },
    "crossword-valentine": {
      intro:
        "Cruzadinhas do Dia dos Namorados grátis com dicas sobre Cupido, rosas, docinhos, cartas de amor e apelidos carinhosos. Cada rodada monta uma grade nova com cerca de 40 palavras, numa carta de amor com renda. Escolha fácil, médio ou difícil, toque num quadrado e digite.",
      howTo: ["Escolha fácil (5 palavras), médio (8) ou difícil (12).", "Toque num quadrado para escolher uma palavra e ler a dica; toque de novo para trocar entre horizontal e vertical.", "Digite a resposta. Complete todas para resolver; a Dica mostra uma letra se você travar."],
      tips: ["Comece pelas curtas: respostas como LUA ou ANEL dão letras para as longas.", "Muitas dicas são presentes e apelidos: pense no que vai num cartão.", "Me ensina aponta a dica mais fácil de resolver agora."],
      faq: [["A cruzadinha do Dia dos Namorados é grátis?", "Sim. É grátis no navegador, sem cadastro e sem download, no celular e no computador."], ["Dá para resolver a dois?", "Sim. Um lê as dicas em voz alta e o outro digita, ou troquem a cada palavra."], ["Tem uma cruzadinha nova toda vez?", "Sim. Cada rodada escolhe palavras da lista do Dia dos Namorados e monta uma grade nova."]],
    },
    "crossword-christmas": {
      intro:
        "Cruzadinhas de Natal grátis com dicas sobre renas, presépio, panetone, ceia e Papai Noel. Cada rodada monta uma grade nova com mais de 40 palavras de Natal, então dá para jogar de novo e de novo. Escolha fácil, médio ou difícil, toque num quadrado e digite; não precisa baixar nada.",
      howTo: [
        "Escolha fácil (5 palavras), médio (8) ou difícil (12).",
        "Toque num quadrado para escolher uma palavra e ler a dica; toque de novo para trocar entre horizontal e vertical.",
        "Digite a resposta. Complete todas as palavras para resolver; Dica mostra uma letra se você travar.",
      ],
      tips: [
        "Comece pelas palavras curtas: SINO ou PERU dão letras para as longas.",
        "Dicas com lacuna (Boneco de ___) costumam ser as mais rápidas.",
        "Me ensina aponta a dica mais fácil de resolver naquele momento.",
      ],
      faq: [
        ["A cruzadinha de Natal é grátis?", "Sim. É grátis no navegador, sem cadastro nem download, no celular e no computador."],
        ["Serve para crianças?", "Sim. O fácil tem cinco palavras curtas e as dicas são para toda a família."],
        ["Sai uma cruzadinha nova a cada vez?", "Sim. Cada rodada escolhe palavras da lista de Natal e monta uma grade nova."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Quebra-cabeças de Natal grátis com oito pinturas clássicas: Caçadores na neve de Bruegel, uma feira de Natal em Viena, a Véspera de Natal de Carl Larsson, patinadores no Central Park, Noite feliz e mais. Escolha uma pintura e um nível (fácil, médio ou difícil) e arraste as peças. O título e o pintor aparecem embaixo; não precisa baixar nada.",
      howTo: [
        "Toque em Imagem para escolher uma pintura e depois um tamanho: fácil (12 peças), médio (35) ou difícil (63).",
        "Arraste as peças da bandeja para o tabuleiro; no lugar certo, ela encaixa sozinha.",
        "Complete a imagem para vencer. Começar pelas bordas é o jeito clássico.",
      ],
      tips: [
        "Separe primeiro as peças da borda e monte a moldura.",
        "Agrupe por cor: céu, neve, casacos, a árvore de Natal.",
        "No fácil e no médio aparece uma sombra da imagem como guia.",
      ],
      faq: [
        ["Essas pinturas podem ser usadas livremente?", "Sim. Todas são de domínio público: os pintores morreram há muito tempo, e as imagens vêm de acervos abertos de museus e do Wikimedia Commons."],
        ["Quais pinturas de Natal tem?", "Noite feliz (Viggo Johansen), Caçadores na neve (Bruegel), a feira de Natal Am Hof (Zajicek), Central Park no inverno (Currier & Ives), Véspera de Natal (Carl Larsson), os patinadores de Avercamp, a feira de Estrasburgo de Schweitzer e o Natal norueguês de Tidemand."],
        ["Dá para competir com um amigo?", "Sim. Escolha Online e mande o link: vocês montam o mesmo quebra-cabeça ao mesmo tempo."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "A Paciência de Natal é o Klondike de sempre com roupa de festa: uma mesa verde-pinheiro com neve nos cantos e versos das cartas embrulhados como presentes. Monte os quatro naipes do Ás ao Rei, grátis e sem download. O fácil vira uma carta por vez; médio e difícil, três.",
      howTo: [
        "Coloque cartas nas colunas alternando cores, do Rei ao Ás.",
        "Toque no monte para virar cartas; leve os Ases às fundações e suba cada naipe até o Rei.",
        "Vença levando todas as cartas às fundações. Dá para desfazer sempre.",
      ],
      tips: [
        "Vire primeiro as cartas viradas para baixo: elas escondem as que você precisa.",
        "Só ocupe uma coluna vazia com um Rei que sirva.",
        "Travou? Me ensine mostra uma boa jogada.",
      ],
      faq: [
        ["É igual à paciência normal?", "Sim, as regras são do Klondike clássico. Só a mesa e os versos são de Natal."],
        ["É grátis?", "Sim, grátis no navegador do celular, do tablet ou do computador, sem conta."],
        ["Tem um jogo de Natal para a família?", "Experimente o Bingo de Natal ou o Quiz de Natal: todos jogam ao mesmo tempo, num celular ou online."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "O Mahjong de Natal é mahjong solitário com as peças empilhadas como uma árvore de Natal, uma estrela dourada no topo e laterais vermelhas sobre uma toalha vermelha. Forme pares de peças livres até a árvore ficar vazia. Toda partida tem solução, é grátis e não precisa baixar nada.",
      howTo: [
        "Toque em duas peças iguais que estejam livres: nada em cima e um lado aberto à esquerda ou à direita.",
        "Quaisquer duas flores formam par, assim como quaisquer duas estações.",
        "Esvazie a árvore para vencer. Sem jogadas? Embaralhar mistura as peças que sobraram.",
      ],
      tips: [
        "Trabalhe de cima para baixo: as camadas altas liberam mais peças.",
        "Com três iguais livres, tire o par que libera outra peça.",
        "O fácil escurece as peças que ainda não dá para pegar; Me ensine mostra um bom par.",
      ],
      faq: [
        ["É igual ao mahjong solitário normal?", "Sim, as regras são as mesmas. As peças formam uma árvore de Natal em três tamanhos, numa mesa natalina."],
        ["Toda partida tem solução?", "Sim. Cada partida é montada de trás para frente a partir de um tabuleiro vazio, então sempre dá para resolver."],
        ["É grátis?", "Sim, grátis no navegador do celular, do tablet ou do computador, sem conta."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "Um jogo grátis de desenhar de Natal: um desenha uma palavra de Natal (uma rena, um globo de neve, o Papai Noel na chaminé) e os outros correm para adivinhar. É como mímica de Natal, mas com lápis. Jogue online, cada um no seu celular, ou passando um celular pela mesa. De 2 a 8 jogadores.",
      howTo: [
        "Escolha Mesmo aparelho e passem o celular, ou Online e mande o link para a família (as palavras de Natal já estão escolhidas).",
        "Quem desenha escolhe uma de três palavras de Natal: fácil, média ou difícil, que vale mais pontos.",
        "Todos digitam palpites; letras no lugar certo preenchem seus espaços. O primeiro a digitar a palavra ganha a vez, e quem desenhou leva metade.",
      ],
      tips: [
        "Desenhe a forma primeiro e os detalhes depois: um triângulo e uma estrela já dizem árvore de Natal.",
        "Em frases longas, desenhe as partes em ordem e deixe os outros montarem a frase.",
        "Para adivinhar, tente primeiro a palavra de Natal mais óbvia e depois outros nomes.",
      ],
      faq: [
        ["Como se joga um jogo de desenhar de Natal?", "Um desenha uma palavra de Natal sem letras nem números e os outros adivinham. Aqui o jogo escolhe as palavras, cronometra cada desenho e marca os pontos, online ou num celular."],
        ["É como mímica de Natal?", "Sim, mas desenhando em vez de atuar. Funciona bem em família, por videochamada e em festas onde nem todo mundo quer levantar."],
        ["A família que está longe pode jogar?", "Sim. Escolha Online, mande o link e até 8 pessoas desenham e adivinham do próprio celular ou computador."],
      ],
    },
    "scramble-christmas": {
      intro:
        "Um jogo grátis de palavras embaralhadas de Natal: desembaralhe palavras como RENA, PANETONE, PRESEPIO e FESTAO, uma de cada vez. Quatro listas de Natal (Natal, inverno, ceia e oficina de brinquedos), três níveis do fácil ao difícil e palavras novas a cada jogo, sem precisar imprimir.",
      howTo: [
        "Escolha fácil, médio ou difícil. Cada rodada tem de 6 a 8 palavras de Natal de um tema, e o tema é a sua pista.",
        "Toque as letras na ordem para formar a palavra; toque numa letra colocada para devolvê-la.",
        "Resolva todas as palavras para terminar. Ser rápido mantém o combo; uma dica coloca a próxima letra.",
      ],
      tips: [
        "Procure primeiro finais comuns como -AO, -ES ou -AS.",
        "Fale as letras em voz alta: ouvir ajuda a ver a palavra.",
        "O fácil mostra a primeira letra, bom para as crianças.",
      ],
      faq: [
        ["Tem palavras embaralhadas de Natal para imprimir?", "Este jogo é na tela e traz palavras novas sempre. Para uma lista com respostas, veja nosso guia de palavras embaralhadas de Natal com 30 desafios."],
        ["Serve para crianças?", "O fácil usa palavras curtas e mostra a primeira letra; o difícil tem palavras longas para adultos."],
        ["Dá para competir?", "Sim. Escolha Online e mande o link: todos desembaralham as mesmas palavras ao mesmo tempo."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Bingo de Natal grátis: jogue online com a família onde ela estiver, contra o Hops e os amigos dele, ou abra o Sorteador para um bingo de Natal em casa com cartelas para imprimir. Escolha 75 ou 90 bolas, marque os números e grite primeiro cada prêmio.",
      howTo: [
        "Escolha 75 ou 90 bolas e a velocidade.",
        "Marque os números conforme saem e grite primeiro cada prêmio: linha e depois cartela cheia.",
        "Para jogar à mesa, escolha Cantar, imprima seis cartelas de Natal e mostre o painel na TV.",
      ],
      tips: [
        "Deixe o mais novo apertar Próxima bola: é a tarefa favorita dele.",
        "Prêmios pequenos por linha mantêm todos no jogo até a cartela cheia.",
      ],
      faq: [
        ["Como jogar bingo de Natal?", "Como o bingo de sempre: cada um com sua cartela, as bolas saem uma a uma e vence quem completar primeiro a linha ou a cartela. Aqui com cores de Natal, online ou em casa."],
        ["Posso imprimir cartelas de bingo de Natal?", "Sim. No modo Cantar, toque em Imprimir 6 cartelas e conduza o jogo pelo celular, tablet ou TV."],
      ],
    },
    "bingo-caller": {
      intro:
        "Sorteador de bingo online grátis: sorteie as bolas uma a uma, veja todos os números no painel, ouça cada número em voz alta e imprima cartelas. Serve para bingo de 75 bolas (o do Brasil) e de 90 bolas, no celular, tablet, notebook ou TV.",
      howTo: [
        "Escolha 75 ou 90 bolas.",
        "Toque em Próxima bola a cada número ou ligue o Automático e a velocidade.",
        "Confira a cartela vencedora no painel, onde os números sorteados ficam acesos. Novo jogo recomeça.",
      ],
      tips: [
        "Espelhe a tela na TV para todos verem o painel.",
        "Ligue Ler em voz alta para quem sorteia jogar também.",
      ],
      faq: [
        ["O que é um sorteador de bingo?", "É quem (ou o que) sorteia e anuncia os números. Este sorteia ao acaso, mostra o painel e lê cada número em voz alta."],
        ["Posso imprimir cartelas grátis?", "Sim. Toque em Imprimir 6 cartelas; repita para mais, cada cartela é diferente."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "Um caça-palavras de Natal grátis para jogar online: ache palavras de Natal como rena, presépio, panetone, guirlanda e rabanada na horizontal, na vertical e na diagonal. Quatro listas (Natal, inverno, ceia de Natal e oficina do Noel), três tamanhos do Fácil ao Difícil e uma grade nova a cada jogo, sem precisar imprimir.",
      howTo: [
        "Escolha Fácil, Médio ou Difícil. Cada grade esconde de 8 a 14 palavras de um tema de Natal.",
        "Deslize o dedo sobre a palavra ou toque na primeira e na última letra. Elas vão na horizontal, vertical, diagonal e, no Difícil, de trás para frente.",
        "Ache todas as palavras da lista. Quanto mais rápido, maior a sequência e mais pontos.",
      ],
      tips: [
        "Procure primeiro letras raras: o Ç de LAÇO ou o LH de BACALHAU se destacam.",
        "Palavras longas como GUIRLANDA são mais fáceis de ver no começo.",
        "Travou? Uma dica acende a primeira letra de uma palavra que falta.",
      ],
      faq: [
        ["Tem caça-palavras de Natal para imprimir?", "Este é jogado na tela e cria uma grade nova a cada vez, então nunca acaba. É grátis no celular, tablet ou computador, sem imprimir."],
        ["Serve para crianças?", "O Fácil usa palavras curtas numa grade menor, ótimo para os pequenos; o Difícil é um desafio para adultos."],
        ["Quais palavras de Natal tem?", "Natal (rena, sino, presépio), inverno (neve, cachecol, lareira), ceia (panetone, rabanada, peru) e a oficina do Noel."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Perguntas sobre filmes de Natal com resposta: 24 perguntas sobre os filmes de Natal que todo mundo vê, de Esqueceram de Mim e O Expresso Polar a Klaus e Duro de Matar. Quatro respostas, relógio com pontos extras, modo Festa ou online com até 8.",
      howTo: [
        "Toque numa das quatro respostas antes que o tempo acabe: acertar vale 100 pontos e até mais 100 pela rapidez.",
        "Depois de cada pergunta aparece a resposta certa, muitas vezes com uma curiosidade.",
        "Jogue sozinho, revezando um celular no modo Festa, ou Online com até 8 pessoas ao mesmo tempo.",
      ],
      tips: [
        "Leia as quatro respostas antes de tocar.",
        "Fale em voz alta: ajuda a lembrar.",
        "Quer de tudo um pouco? A página principal do Quiz de Natal tem todos os temas.",
      ],
      faq: [
        ["Quais são boas perguntas sobre filmes de Natal?", "Para onde voa a família de Kevin em Esqueceram de Mim (Paris), quem faz o Buddy em Um Duende em Nova York (Will Ferrell) e a profissão de Jesper em Klaus (carteiro): todas estão aqui, com mais 21."],
        ["Dá para jogar junto?", "Sim: o modo Festa passa um celular pela mesa, e no Online até 8 pessoas jogam do próprio celular com um link."],
        ["É grátis?", "Sim, grátis no navegador de qualquer celular, tablet ou computador, sem conta nem download."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Charadas de Natal com resposta: 25 charadas do tipo «O que sou eu?» sobre o que se vê no Natal, da árvore e da meia ao boneco de neve, à chaminé e ao calendário do Advento. Quatro respostas para escolher, para crianças e adultos.",
      howTo: [
        "Toque numa das quatro respostas antes que o tempo acabe: acertar vale 100 pontos e até mais 100 pela rapidez.",
        "Depois de cada pergunta aparece a resposta certa, muitas vezes com uma curiosidade.",
        "Jogue sozinho, revezando um celular no modo Festa, ou Online com até 8 pessoas ao mesmo tempo.",
      ],
      tips: [
        "Leia as quatro respostas antes de tocar.",
        "Fale em voz alta: ajuda a lembrar.",
        "Quer de tudo um pouco? A página principal do Quiz de Natal tem todos os temas.",
      ],
      faq: [
        ["Quais charadas de Natal servem para crianças?", "«Tenho cenoura no nariz e carvão nos olhos, e sumo quando o sol aparece» (um boneco de neve) é uma das favoritas. Aqui são 25, cada uma com quatro respostas."],
        ["Dá para jogar junto?", "Sim: o modo Festa passa um celular pela mesa, e no Online até 8 pessoas jogam do próprio celular com um link."],
        ["É grátis?", "Sim, grátis no navegador de qualquer celular, tablet ou computador, sem conta nem download."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "Um quiz de emojis de Natal: adivinhe o filme ou a música de Natal por três ou quatro emojis, como uma casa, um menino e um avião para Esqueceram de Mim. 15 desafios com quatro respostas, sozinho, passando o celular ou online com até 8.",
      howTo: [
        "Toque numa das quatro respostas antes que o tempo acabe: acertar vale 100 pontos e até mais 100 pela rapidez.",
        "Depois de cada pergunta aparece a resposta certa, muitas vezes com uma curiosidade.",
        "Jogue sozinho, revezando um celular no modo Festa, ou Online com até 8 pessoas ao mesmo tempo.",
      ],
      tips: [
        "Leia as quatro respostas antes de tocar.",
        "Fale em voz alta: ajuda a lembrar.",
        "Quer de tudo um pouco? A página principal do Quiz de Natal tem todos os temas.",
      ],
      faq: [
        ["O que é um quiz de emojis de Natal?", "Você vê alguns emojis e adivinha o filme ou a música de Natal. 🔔🔔🛷 é Jingle Bells; 🏠👦🧳✈️ é Esqueceram de Mim."],
        ["Dá para jogar junto?", "Sim: o modo Festa passa um celular pela mesa, e no Online até 8 pessoas jogam do próprio celular com um link."],
        ["É grátis?", "Sim, grátis no navegador de qualquer celular, tablet ou computador, sem conta nem download."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "A Paciência 3 cartas é o Klondike clássico em que o monte vira três cartas por vez e só a de cima pode ser jogada. É o jeito tradicional de jogar e um passo acima da versão de 1 carta. Todas as mãos desta página foram conferidas por um programa, então toda partida tem solução.",
      howTo: [
        "Leve as 52 cartas para as quatro fundações no alto, montando cada naipe do Ás ao Rei.",
        "Nas sete colunas, desça alternando as cores (um 9 vermelho sobre um 10 preto). Uma sequência de cartas viradas para cima se move inteira, e só um Rei pode ocupar uma coluna vazia.",
        "Toque no monte para virar três cartas. Só a de cima das três está livre; ao jogá-la, a de baixo fica livre.",
        "Quando o monte acaba, toque no espaço vazio para virar o descarte de novo e percorrê-lo outra vez, quantas vezes quiser.",
        "Médio traz as mãos de 3 cartas mais tranquilas; Difícil, as que o programa mais demorou para resolver. Desfazer está sempre disponível, e o Me ensina faz o Hops mostrar uma boa jogada e explicar por quê.",
      ],
      tips: [
        "Conheça o monte: virando três por vez você vê uma carta a cada três, e as mesmas aparecem em cada volta até você jogar uma do descarte. Jogar uma só carta do descarte muda toda a ordem e traz outras ao seu alcance.",
        "Antes de virar mais cartas, faça todas as jogadas úteis na mesa. Uma carta liberada numa coluna pode abrir caminho para a carta do descarte que você precisa.",
        "Deixe uma coluna vazia só quando tiver um Rei pronto para ocupá-la.",
        "Não mande as cartas baixas para as fundações cedo demais: um 3 ou um 4 na mesa pode ser o único lugar para uma carta do descarte de outra cor.",
      ],
      faq: [
        ["O que é Paciência 3 cartas?", "É a Paciência Klondike jogada virando três cartas por vez: cada toque no monte vira três e só a de cima pode ser jogada. Também é chamada de Paciência virando três."],
        ["É mais difícil que a de 1 carta?", "Sim. Em cada volta você só alcança uma carta a cada três, então o planejamento conta muito mais. Aqui toda mão de 3 cartas tem solução conferida."],
        ["Quantas vezes posso passar o monte?", "Quantas quiser. Quando o monte esvazia, toque no espaço dele para virar o descarte de novo."],
        ["Onde jogo a de 1 carta?", "Na página principal da Paciência: Fácil e o Diário viram uma carta por vez."],
      ],
    },
    "spider-4-suits": {
      intro:
        "A Paciência Spider com 4 naipes é a versão expert do Spider: os quatro naipes, dois baralhos e dez colunas, e só sequências do mesmo naipe se movem juntas. Pede paciência e muito desfazer, e nem toda mão de 4 naipes tem solução, por isso cada vitória vale tanto.",
      howTo: [
        "São distribuídas 104 cartas: 54 em dez colunas, só a última de cada uma virada para cima, e 50 ficam no monte para mais cinco distribuições.",
        "Coloque qualquer carta sobre uma de valor um acima, seja qual for o naipe. Um 7 de copas pode ir sobre um 8 de paus.",
        "Só uma sequência em ordem do mesmo naipe se move em grupo. Sequências misturadas precisam ser desfeitas carta por carta.",
        "Complete uma sequência do Rei ao Ás de um só naipe e ela sai da mesa. Tire as oito para vencer.",
        "Toque no monte para dar uma carta em cada coluna (não com uma coluna vazia). Os botões de nível trocam entre 1, 2 e 4 naipes quando quiser.",
      ],
      tips: [
        "Monte no mesmo naipe sempre que puder. Uma sequência do mesmo naipe anda; uma misturada fica presa.",
        "Colunas vazias são sua melhor ferramenta: use-as para reorganizar sequências e virar cartas antes de ocupá-las de vez.",
        "Ataque primeiro as colunas com mais cartas viradas para baixo; elas escondem as cartas de que você vai precisar.",
        "Antes de distribuir outra fileira, arrume a mesa: cada distribuição cai sobre todas as colunas e pode cobrir uma sequência quase pronta.",
        "Com 4 naipes, teste uma jogada e desfaça se não der em nada. Aqui o desfazer não tem limite.",
      ],
      faq: [
        ["A Paciência Spider de 4 naipes é muito difícil?", "É o nível mais difícil do Spider. Com quatro naipes quase todas as sequências ficam misturadas e você tem bem menos jogadas. Bons jogadores vencem boa parte das partidas, mas não todas."],
        ["Todas as partidas de 4 naipes têm solução?", "Não. Algumas mãos de 4 naipes não têm solução. Se você travar depois de testar algumas jogadas com o desfazer, comece outra partida."],
        ["Qual a diferença entre 1, 2 e 4 naipes?", "O número de naipes nos dois baralhos. Com 1 naipe todas são de espadas e qualquer sequência se move; com 4 naipes é preciso montar com cuidado no mesmo naipe para mover alguma coisa."],
        ["É grátis?", "Sim. Jogue Paciência Spider 4 naipes grátis no navegador do celular, tablet ou computador, sem download e sem cadastro."],
      ],
    },
    "spider-1-suit": {
      intro:
        "A Paciência Spider com 1 naipe é a versão tranquila do Spider: dois baralhos só de espadas, então qualquer sequência que você montar pode ser movida. É o melhor jeito de aprender o Spider, e quase todas as partidas têm solução.",
      howTo: [
        "São distribuídas 104 cartas de espadas: 54 em dez colunas (só a última virada para cima) e 50 ficam no monte para mais cinco distribuições.",
        "Coloque qualquer carta sobre a de valor um acima. Com um só naipe, toda sequência em ordem se move junta.",
        "Complete uma sequência do Rei ao Ás e ela sai da mesa. Tire as oito para vencer.",
        "Toque no monte para dar uma carta nova em cada coluna. Não dá para distribuir com uma coluna vazia.",
        "Quando quiser mais desafio, mude para 2 ou 4 naipes nos botões de nível.",
      ],
      tips: [
        "Vire primeiro as cartas viradas para baixo: cada uma que aparece dá mais opções.",
        "Uma coluna vazia deixa você dividir uma sequência longa e refazê-la num lugar melhor.",
        "Ponha cada carta sobre a maior possível: um 6 sobre um 7 é melhor do que deixá-lo solto.",
        "Use todas as jogadas antes de distribuir outra fileira; cada distribuição cai sobre todas as colunas.",
      ],
      faq: [
        ["O Spider de 1 naipe é fácil?", "É o nível mais fácil do Spider e o melhor para começar. Ainda é preciso pensar, mas quase todas as partidas têm solução."],
        ["O que significa 1 naipe na Paciência Spider?", "Que os dois baralhos são só de espadas, então você não precisa se preocupar com naipes: qualquer sequência em ordem se move."],
        ["Como se vence a Paciência Spider?", "Completando oito sequências do Rei ao Ás. Cada sequência pronta sai da mesa, e você vence quando a mesa fica vazia."],
        ["Posso jogar as versões mais difíceis?", "Sim. Escolha 2 ou 4 naipes nos botões acima da mesa, ou abra a página da Paciência Spider 4 naipes."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Caça-palavras difícil para quando os normais ficam fáceis demais. O Difícil traz grades de 12×12 com palavras nas oito direções, inclusive de trás para frente; o Expert vai a 14×14 com palavras maiores, letras tiradas das próprias palavras escondidas e iscas que começam uma palavra e depois mudam de rumo.",
      howTo: [
        "Encontre na grade todas as palavras da lista. Elas podem estar na horizontal, na vertical, na diagonal e de trás para frente.",
        "Arraste sobre uma palavra para marcá-la, ou toque na primeira letra e depois na última.",
        "Difícil: grade de 12×12 com 11 palavras. Expert: 14×14 com 12 palavras de quatro letras ou mais.",
        "No Expert, cuidado com as iscas: as primeiras letras de uma palavra de verdade postas em outra direção e interrompidas. Confira a palavra inteira antes de arrastar.",
        "Você tem três dicas por partida, e no Me ensina o Hops explica qual palavra é mais fácil de achar e por quê.",
      ],
      tips: [
        "Procure a letra mais rara da palavra, não a primeira. No Expert as letras da grade vêm das próprias palavras, então as primeiras letras comuns estão por toda parte.",
        "Olhe também de trás para frente: leia as duas últimas letras da palavra como par, porque muitas se escondem da direita para a esquerda ou de baixo para cima.",
        "Percorra a grade com método, linha por linha ou coluna por coluna, em vez de pular de um lado para o outro.",
        "Letras dobradas (como SS ou RR) aparecem mais do que letras soltas. Procure por elas primeiro.",
      ],
      faq: [
        ["O que deixa um caça-palavras difícil?", "Uma grade maior, mais palavras, palavras nas oito direções e de trás para frente, e letras que parecem palavras de verdade. O Expert junta tudo isso."],
        ["Em quantas direções as palavras podem estar?", "Oito: da esquerda para a direita, da direita para a esquerda, para cima, para baixo e as quatro diagonais."],
        ["O que são as iscas?", "No Expert há alguns começos falsos: o início de uma palavra de verdade que é interrompido. Eles tornam muito mais difícil procurar pela primeira letra."],
        ["É grátis?", "Sim. O caça-palavras difícil é grátis no navegador do celular ou do computador, sem download e sem cadastro."],
      ],
    },
    "mapquiz-europe": {"intro": "Jogue grátis o quiz dos países da Europa: toque nos países da Europa no mapa, 46 ao todo, da Rússia e da Turquia aos microestados Vaticano, San Marino, Mônaco, Liechtenstein e Andorra. Comece pelos países grandes e vá descendo até os pequenos, fase por fase, ou passe para o Difícil e escreva o nome do país que se acende.", "howTo": ["O mapa mostra a Europa. O nome de um país aparece acima dele: toque nesse país. Você tem 3 toques por país.", "Cada fase tem 10 países: ache 8 para passar. As primeiras fases usam os maiores países; as seguintes, os pequenos.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para se mover. Países minúsculos têm um círculo em que você pode tocar.", "Difícil: um país se acende e você escreve o nome dele. O Me ensina desenha um anel em volta da área onde procurar."], "tips": ["Aprenda os grandes primeiro: Rússia, Ucrânia, França, Espanha, Suécia, Alemanha, Finlândia, Noruega e Polônia cobrem quase todo o mapa.", "Os Bálcãs são a parte difícil: de noroeste para sul, Eslovênia, Croácia, Bósnia e Herzegovina, Sérvia, Montenegro, Macedônia do Norte e Albânia, e depois a Grécia.", "Dê zoom para os microestados: San Marino e o Vaticano ficam dentro da Itália, Mônaco no litoral francês, Liechtenstein entre a Suíça e a Áustria, Andorra entre a França e a Espanha."], "faq": [["Quantos países há no mapa da Europa?", "46, incluindo a Rússia, a Turquia e Chipre, além de microestados como o Vaticano e Mônaco."], ["Quais são os menores países da Europa?", "Vaticano, Mônaco, San Marino, Liechtenstein, Malta e Andorra. No mapa, eles têm um círculo em que você pode tocar."], ["Posso escrever os nomes em vez de tocar?", "Sim: no Difícil, um país se acende e você escreve o nome dele, com sugestões enquanto digita."]]},
    "mapquiz-africa": {"intro": "Jogue grátis o quiz dos países da África: toque nos 54 países da África no mapa, da Argélia, o maior, às nações insulares de Seicheles, Maurício e Cabo Verde. As fases começam pelos maiores países e passam para os pequenos; no Difícil, um país se acende e você escreve o nome dele.", "howTo": ["O mapa mostra a África. O nome de um país aparece acima dele: toque nesse país. Você tem 3 toques por país.", "Cada fase tem 10 países: ache 8 para passar. As primeiras fases usam os maiores países; as seguintes, os pequenos.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para se mover. Países minúsculos têm um círculo em que você pode tocar.", "Difícil: um país se acende e você escreve o nome dele. O Me ensina desenha um anel em volta da área onde procurar."], "tips": ["Use os litorais: no Mediterrâneo ficam Marrocos, Argélia, Tunísia, Líbia e Egito; no Chifre da África, Eritreia, Djibouti e Somália.", "A África Ocidental tem mais países pequenos lado a lado: siga o litoral do Senegal e da Gâmbia até a Nigéria e Camarões.", "Seis países são ilhas: Cabo Verde, São Tomé e Príncipe, Comores, Madagáscar, Maurício e Seicheles."], "faq": [["Quantos países há na África?", "54, e todos estão neste mapa."], ["Qual é o maior país da África?", "A Argélia, seguida da RD Congo e do Sudão."], ["Que país africano fica dentro de outro?", "O Lesoto é totalmente cercado pela África do Sul, e a Gâmbia é cercada pelo Senegal, a não ser pelo litoral."]]},
    "mapquiz-asia": {"intro": "Jogue grátis o quiz dos países da Ásia: toque nos 48 países da Ásia no mapa, da Turquia e do Oriente Médio à China, à Índia, ao Japão e à Indonésia, além de pequenos como Singapura, Bahrein e Maldivas. Passe fases de 10 ou escreva os nomes no Difícil.", "howTo": ["O mapa mostra a Ásia. O nome de um país aparece acima dele: toque nesse país. Você tem 3 toques por país.", "Cada fase tem 10 países: ache 8 para passar. As primeiras fases usam os maiores países; as seguintes, os pequenos.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para se mover. Países minúsculos têm um círculo em que você pode tocar.", "Difícil: um país se acende e você escreve o nome dele. O Me ensina desenha um anel em volta da área onde procurar."], "tips": ["Use a China, a Índia e a Rússia como âncoras e depois preencha os países em volta delas.", "Os cinco \"-stões\" da Ásia Central ficam juntos ao norte do Afeganistão: Cazaquistão, Uzbequistão, Turcomenistão, Quirguistão e Tadjiquistão.", "O Sudeste Asiático é quase todo penínsulas e ilhas: Mianmar, Tailândia, Laos, Camboja e Vietnã no continente; Malásia, Indonésia, Filipinas, Brunei, Singapura e Timor-Leste no mar."], "faq": [["Quantos países há no mapa da Ásia?", "48, incluindo a Rússia e a Turquia, que ficam em parte na Europa."], ["Quais são os menores países da Ásia?", "Maldivas, Singapura e Bahrein; dê zoom e toque nos círculos deles."], ["Também tem um mapa do Oriente Médio?", "Sim, o Oriente Médio tem um mapa só dele, com 16 países."]]},
    "mapquiz-middle-east": {"intro": "Jogue grátis o quiz do mapa do Oriente Médio: toque nos 16 países do Oriente Médio no mapa, do Egito e da Turquia ao Irã, à Arábia Saudita, ao Iêmen e aos países do Golfo. É um mapa curto, perfeito para fechar em poucos minutos, e o modo Difícil pede que você escreva cada nome.", "howTo": ["O mapa mostra o Oriente Médio. O nome de um país aparece acima dele: toque nesse país. Você tem 3 toques por país.", "Cada fase tem 10 países: ache 8 para passar. As primeiras fases usam os maiores países; as seguintes, os pequenos.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para se mover. Países minúsculos têm um círculo em que você pode tocar.", "Difícil: um país se acende e você escreve o nome dele. O Me ensina desenha um anel em volta da área onde procurar."], "tips": ["Comece pelos quatro grandes: Arábia Saudita, Irã, Egito e Turquia.", "Em volta do Golfo, de norte a sul: Kuwait, Bahrein (uma ilha, dê zoom), Qatar, Emirados Árabes Unidos e Omã.", "No litoral do Mediterrâneo, de norte a sul: Síria, Líbano e Palestina, com a Jordânia no interior."], "faq": [["Quais países estão no mapa do Oriente Médio?", "Arábia Saudita, Bahrein, Chipre, Egito, Emirados Árabes Unidos, Iêmen, Irã, Iraque, Jordânia, Kuwait, Líbano, Omã, Palestina, Qatar, Síria e Turquia."], ["Qual é o menor país do mapa?", "O Bahrein, uma ilha no Golfo; ele tem um círculo em que você pode tocar."], ["Quanto tempo leva uma fase?", "Mais ou menos um minuto: 10 países, 3 toques cada."]]},
    "mapquiz-north-america": {"intro": "Jogue grátis o quiz dos países da América do Norte: toque nos 23 países da América do Norte no mapa, Canadá, Estados Unidos e México, os sete países da América Central e as nações insulares do Caribe. Dê zoom nas ilhas pequenas, passe fases de 10 ou escreva os nomes no Difícil.", "howTo": ["O mapa mostra a América do Norte. O nome de um país aparece acima dele: toque nesse país. Você tem 3 toques por país.", "Cada fase tem 10 países: ache 8 para passar. As primeiras fases usam os maiores países; as seguintes, os pequenos.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para se mover. Países minúsculos têm um círculo em que você pode tocar.", "Difícil: um país se acende e você escreve o nome dele. O Me ensina desenha um anel em volta da área onde procurar."], "tips": ["Canadá, Estados Unidos e México são fáceis; os pontos estão na América Central e no Caribe.", "A América Central vai da Guatemala e de Belize até o Panamá.", "As ilhas do Caribe são minúsculas neste mapa: dê zoom ou jogue o mapa da América Central e Caribe para ver mais de perto."], "faq": [["Quantos países há na América do Norte?", "23 países independentes, do Canadá a Trindade e Tobago."], ["A América Central faz parte da América do Norte?", "Sim, junto com as ilhas do Caribe."], ["A Groenlândia está no mapa?", "Ela aparece, mas não é perguntada, porque faz parte do Reino da Dinamarca."]]},
    "mapquiz-central-america": {"intro": "Jogue grátis o quiz dos países da América Central e do Caribe: toque nos 7 países da América Central e nas 13 nações insulares do Caribe em um mapa aproximado, da Guatemala ao Panamá e das Bahamas a Trindade e Tobago.", "howTo": ["O mapa mostra a América Central e o Caribe. O nome de um país aparece acima dele: toque nesse país. Você tem 3 toques por país.", "Cada fase tem 10 países: ache 8 para passar. As primeiras fases usam os maiores países; as seguintes, os pequenos.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para se mover. Países minúsculos têm um círculo em que você pode tocar.", "Difícil: um país se acende e você escreve o nome dele. O Me ensina desenha um anel em volta da área onde procurar."], "tips": ["A América Central de norte a sul: Guatemala e Belize, El Salvador e Honduras, Nicarágua, Costa Rica, Panamá.", "Primeiro as ilhas grandes: Cuba, Jamaica e Hispaniola, que o Haiti (a oeste) e a República Dominicana (a leste) dividem.", "As ilhas pequenas formam uma corrente para o sudeste: São Cristóvão e Névis, Antígua e Barbuda, Dominica, Santa Lúcia, São Vicente e Granadinas e Granada, com Barbados mais a leste e Trindade e Tobago perto da Venezuela."], "faq": [["Quantos países há na América Central?", "7: Belize, Costa Rica, El Salvador, Guatemala, Honduras, Nicarágua e Panamá."], ["Quantos países insulares há no Caribe?", "13 nações insulares independentes, todas neste mapa."], ["Qual é o maior país do Caribe?", "Cuba."]]},
    "mapquiz-south-america": {"intro": "Jogue grátis o quiz dos países da América do Sul: toque nos 12 países da América do Sul no mapa, da Colômbia e da Venezuela, no norte, ao Chile e à Argentina, no sul. É rápido de aprender, e o modo Difícil pede que você escreva cada nome.", "howTo": ["O mapa mostra a América do Sul. O nome de um país aparece acima dele: toque nesse país. Você tem 3 toques por país.", "Cada fase tem 10 países: ache 8 para passar. As primeiras fases usam os maiores países; as seguintes, os pequenos.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para se mover. Países minúsculos têm um círculo em que você pode tocar.", "Difícil: um país se acende e você escreve o nome dele. O Me ensina desenha um anel em volta da área onde procurar."], "tips": ["Descendo pelo litoral oeste: Colômbia, Equador, Peru, Chile.", "Pelo litoral norte, de oeste para leste: Venezuela, Guiana, Suriname (a Guiana Francesa, ao lado, faz parte da França).", "Bolívia e Paraguai são os dois países sem litoral; o Uruguai fica entre o Brasil e a Argentina."], "faq": [["Quantos países há na América do Sul?", "12 países independentes. A Guiana Francesa é uma região ultramarina da França."], ["Qual é o maior?", "O Brasil, que ocupa cerca de metade do continente."], ["Quais países não têm saída para o mar?", "Bolívia e Paraguai."]]},
    "mapquiz-oceania": {"intro": "Jogue grátis o quiz do mapa da Oceania: toque na Austrália, na Nova Zelândia, em Papua-Nova Guiné e nas nações insulares do Pacífico no mapa, de Palau e Micronésia a Fiji, Samoa, Tonga e Kiribati. A maioria é minúscula, então dê zoom e toque nos círculos.", "howTo": ["O mapa mostra a Oceania. O nome de um país aparece acima dele: toque nesse país. Você tem 3 toques por país.", "Cada fase tem 10 países: ache 8 para passar. As primeiras fases usam os maiores países; as seguintes, os pequenos.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para se mover. Países minúsculos têm um círculo em que você pode tocar.", "Difícil: um país se acende e você escreve o nome dele. O Me ensina desenha um anel em volta da área onde procurar."], "tips": ["Austrália, Nova Zelândia e Papua-Nova Guiné são fáceis; o resto são ilhas.", "Ao norte da linha do Equador: Palau, Micronésia, Ilhas Marshall e Nauru.", "A sudeste de Papua-Nova Guiné: Ilhas Salomão, Vanuatu, Fiji e, mais a leste, Tonga e Samoa."], "faq": [["Quantos países há no mapa da Oceania?", "13: Austrália, Fiji, Ilhas Marshall, Ilhas Salomão, Kiribati, Micronésia, Nauru, Nova Zelândia, Palau, Papua-Nova Guiné, Samoa, Tonga e Vanuatu."], ["Por que alguns países são círculos?", "São ilhas pequenas demais para ver nesse tamanho: toque no círculo ou dê zoom."], ["É difícil?", "As nações insulares são: use o Me ensina para ver a área."]]},
    "mapquiz-us-states": {"intro": "Jogue grátis o quiz dos 50 estados dos EUA: toque em cada estado no mapa, dos grandes como Texas e Califórnia aos pequenos Rhode Island e Delaware. Alasca e Havaí ficam num canto próprio. Passe fases de 10 ou mude para o Difícil e digite o nome do estado que se acende.", "howTo": ["O nome de um estado aparece acima do mapa: toque nele. Você tem 3 toques para cada um e, depois de um toque errado, vê em qual tocou.", "Cada fase tem 10: encontre 8 para passar. As primeiras fases usam os maiores, as seguintes os menores, até você conhecer todos os 50.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. Os muito pequenos têm um círculo que você pode tocar.", "Alasca e Havaí aparecem no canto inferior esquerdo, como na maioria dos mapas dos EUA.", "Difícil: um estado se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."], "tips": ["Comece pelos estados de contorno marcante: Flórida, Texas, Califórnia, Michigan e Maine são fáceis de achar.", "Aprenda os retângulos do Oeste em fileiras: Washington, Oregon, Idaho, Montana; depois Nevada, Utah, Wyoming, Colorado.", "A Nova Inglaterra é minúscula: dê zoom para Connecticut, Rhode Island, Massachusetts, Vermont e Nova Hampshire."], "faq": [["Quantos estados há no mapa?", "Todos os 50. Washington, D.C. é um distrito federal, não um estado, por isso não é perguntado."], ["Qual é o maior estado? E o menor?", "O Alasca é o maior, Rhode Island o menor."], ["Onde ficam o Alasca e o Havaí?", "No canto inferior esquerdo, desenhados menores e mais perto, como na maioria dos mapas dos EUA."]]},
    "mapquiz-es-provinces": {"intro": "Jogue grátis o quiz das províncias da Espanha: toque nas 50 províncias espanholas no mapa, da Corunha e Girona a Cádis e às Ilhas Canárias. As fases começam pelas maiores províncias e passam para as pequenas; no Difícil uma província se acende e você digita o nome.", "howTo": ["O nome de uma província aparece acima do mapa: toque nele. Você tem 3 toques para cada uma e, depois de um toque errado, vê em qual tocou.", "Cada fase tem 10: encontre 8 para passar. As primeiras fases usam as maiores, as seguintes as menores, até você conhecer todas as 50.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. As muito pequenas têm um círculo que você pode tocar.", "As Ilhas Canárias aparecem num quadro no canto inferior esquerdo.", "Difícil: uma província se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."], "tips": ["Aprenda primeiro o litoral: as províncias à beira-mar formam um anel em volta das do interior.", "Agrupe por comunidade autônoma: a Andaluzia tem 8 províncias, Castela e Leão 9, a Catalunha 4, a Galícia 4.", "As Ilhas Canárias (Las Palmas e Santa Cruz de Tenerife) ficam no quadro do canto inferior esquerdo."], "faq": [["Quantas províncias a Espanha tem?", "50, além das cidades autônomas de Ceuta e Melilla, que não estão neste mapa."], ["Qual é a maior província? E a menor?", "Badajoz é a maior, Guipúscoa a menor."], ["Onde ficam as Ilhas Canárias?", "No quadro do canto inferior esquerdo, na mesma escala do continente."]]},
    "mapquiz-tr-provinces": {"intro": "Jogue grátis o jogo do mapa da Turquia: toque nas 81 províncias turcas no mapa, de Edirne no oeste a Hakkâri no leste. As primeiras fases usam as maiores províncias, como Konya e Sivas; as seguintes trazem as pequenas; no Difícil uma província se acende e você digita o nome.", "howTo": ["O nome de uma província aparece acima do mapa: toque nele. Você tem 3 toques para cada uma e, depois de um toque errado, vê em qual tocou.", "Cada fase tem 10: encontre 8 para passar. As primeiras fases usam as maiores, as seguintes as menores, até você conhecer todas as 81.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. As muito pequenas têm um círculo que você pode tocar.", "Difícil: uma província se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."], "tips": ["Use os litorais: as províncias do mar Negro no norte, do Egeu no oeste e do Mediterrâneo no sul.", "Oriente-se pelas grandes cidades: Istambul, Ancara, Esmirna, Bursa e Antália.", "O leste tem muitas províncias médias próximas umas das outras: aprenda-as em volta do lago de Van."], "faq": [["Quantas províncias a Turquia tem?", "81."], ["Qual é a maior província? E a menor?", "Konya é a maior, Yalova a menor."], ["Posso digitar os nomes?", "Sim, no Difícil: uma província se acende e você digita o nome."]]},
    "mapquiz-br-states": {"intro": "Jogue grátis este jogo dos estados do Brasil: toque nos 26 estados e no Distrito Federal no mapa, do enorme Amazonas e do Pará aos pequenos Sergipe e Alagoas. Passe fases de 10 ou mude para o Difícil e digite o nome do estado que se acende.", "howTo": ["O nome de um estado aparece acima do mapa: toque nele. Você tem 3 toques para cada um e, depois de um toque errado, vê em qual tocou.", "Cada fase tem 10: encontre 8 para passar. As primeiras fases usam os maiores, as seguintes os menores, até você conhecer todos os 27.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. Os muito pequenos têm um círculo que você pode tocar.", "Difícil: um estado se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."], "tips": ["Comece pelos gigantes: Amazonas, Pará, Mato Grosso e Minas Gerais.", "O Nordeste tem nove estados no litoral: aprenda-os do Maranhão até a Bahia.", "O Distrito Federal é o pequeno quadrado em volta de Brasília, dentro de Goiás."], "faq": [["Quantos estados o Brasil tem?", "26 estados mais o Distrito Federal, 27 lugares neste mapa."], ["Qual é o maior estado? E o menor?", "O Amazonas é o maior, Sergipe o menor estado."], ["Onde fica Brasília?", "No Distrito Federal, a pequena área cercada por Goiás."]]},
    "mapquiz-fr-departments": {"intro": "Jogue grátis o quiz dos departamentos da França: toque nos 96 departamentos da França continental e da Córsega no mapa, de Norte e Finistère aos Alpes Marítimos e à Córsega do Sul. As primeiras fases usam os maiores departamentos; as seguintes, os pequenos em volta de Paris; no Difícil um departamento se acende e você digita o nome.", "howTo": ["O nome de um departamento aparece acima do mapa: toque nele. Você tem 3 toques para cada um e, depois de um toque errado, vê em qual tocou.", "Cada fase tem 10: encontre 8 para passar. As primeiras fases usam os maiores, as seguintes os menores, até você conhecer todos os 96.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. Os muito pequenos têm um círculo que você pode tocar.", "Difícil: um departamento se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."], "tips": ["Aprenda primeiro o litoral e as fronteiras, depois preencha o meio.", "Os departamentos em volta de Paris são minúsculos: dê zoom para Paris, Altos do Sena, Seine-Saint-Denis e Val-de-Marne.", "Muitos departamentos têm nome de rio: siga o Loire, o Sena ou o Garona."], "faq": [["Quantos departamentos há no mapa?", "96, os departamentos da França continental e da Córsega. Os 5 departamentos ultramarinos não estão neste mapa."], ["Qual é o maior departamento? E o menor?", "No continente, Gironda é o maior e Paris o menor."], ["Posso digitar os nomes?", "Sim, no Difícil: um departamento se acende e você digita o nome."]]},
    "mapquiz-de-states": {"intro": "Jogue grátis o quiz dos estados da Alemanha: toque nos 16 estados alemães no mapa, de Schleswig-Holstein no norte à Baviera no sul, e nas três cidades-estado Berlim, Hamburgo e Bremen. É um mapa rápido de aprender; depois mude para o Difícil e digite cada nome.", "howTo": ["O nome de um estado aparece acima do mapa: toque nele. Você tem 3 toques para cada um e, depois de um toque errado, vê em qual tocou.", "Cada fase tem 10: encontre 8 para passar. As primeiras fases usam os maiores, as seguintes os menores, até você conhecer todos os 16.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. Os muito pequenos têm um círculo que você pode tocar.", "Difícil: um estado se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."], "tips": ["Baviera e Baden-Württemberg dividem o sul; a Baixa Saxônia é a grande do noroeste.", "As três cidades-estado são pequenas: Berlim fica dentro de Brandemburgo, Hamburgo e Bremen no norte.", "O Sarre é o pequeno estado na fronteira com a França."], "faq": [["Quantos estados a Alemanha tem?", "16."], ["Qual é o maior estado? E o menor?", "A Baviera é o maior, Bremen o menor."], ["Quais estados são cidades?", "Berlim, Hamburgo e Bremen."]]},
    "mapquiz-it-regions": {"intro": "Jogue grátis o quiz das regiões da Itália: toque nas 20 regiões italianas no mapa, do Vale de Aosta e da Lombardia no norte à Sicília e à Sardenha. É um mapa rápido de aprender; depois mude para o Difícil e digite o nome de cada região que se acende.", "howTo": ["O nome de uma região aparece acima do mapa: toque nele. Você tem 3 toques para cada uma e, depois de um toque errado, vê em qual tocou.", "Cada fase tem 10: encontre 8 para passar. As primeiras fases usam as maiores, as seguintes as menores, até você conhecer todas as 20.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. As muito pequenas têm um círculo que você pode tocar.", "Difícil: uma região se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."], "tips": ["Aprenda a bota de cima a baixo: o norte, depois o centro (Toscana, Úmbria, Marcas, Lácio), depois o sul.", "As duas grandes ilhas são regiões próprias: Sicília e Sardenha.", "Regiões pequenas: Vale de Aosta, Molise e Ligúria; dê zoom se precisar."], "faq": [["Quantas regiões a Itália tem?", "20."], ["Qual é a maior região? E a menor?", "A Sicília é a maior, o Vale de Aosta a menor."], ["Posso digitar os nomes?", "Sim, no Difícil: uma região se acende e você digita o nome."]]},
    "mapquiz-pl-voivodeships": {"intro": "Jogue grátis o quiz das voivodias da Polônia: toque nas 16 voivodias polonesas no mapa, da Pomerânia Ocidental e da Pomerânia, no Báltico, à Pequena Polônia e à Subcarpácia, no sul. Um mapa rápido de aprender; depois mude para o Difícil e digite cada nome.", "howTo": ["O nome de uma voivodia aparece acima do mapa: toque nele. Você tem 3 toques para cada uma e, depois de um toque errado, vê em qual tocou.", "Cada fase tem 10: encontre 8 para passar. As primeiras fases usam as maiores, as seguintes as menores, até você conhecer todas as 16.", "Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. As muito pequenas têm um círculo que você pode tocar.", "Difícil: uma voivodia se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."], "tips": ["No litoral do Báltico ficam a Pomerânia Ocidental, a Pomerânia e a Vármia-Masúria.", "A Mazóvia, em volta de Varsóvia, é a maior, bem no centro-leste do mapa.", "No sul: Baixa Silésia, Opole, Silésia, Pequena Polônia e Subcarpácia, de oeste para leste."], "faq": [["Quantas voivodias a Polônia tem?", "16."], ["Qual é a maior voivodia? E a menor?", "A Mazóvia é a maior, Opole a menor."], ["Posso digitar os nomes?", "Sim, no Difícil: uma voivodia se acende e você digita o nome."]]},
    "flags-capitals": {"intro": "Jogue grátis o quiz das capitais do mundo: aparece um país com a bandeira e você diz a capital, de Paris e Tóquio a Uagadugu e Ulan Bator. Fácil e Médio dão 4 opções, no Difícil você digita a capital, e cada fase de 10 traz países menos conhecidos.", "howTo": ["Aparece um país com a bandeira: diga a capital. Fácil e Médio dão 4 opções; no Difícil você digita, com sugestões enquanto escreve.", "Cada fase tem 10 países do mundo todo: acerte 8 para passar e liberar a próxima. As primeiras fases usam os países mais conhecidos; as seguintes, os mais difíceis.", "Três erros encerram a fase. Sua fase fica salva, então você pode continuar depois.", "Me ensina mostra a primeira letra da capital e, com 4 opções, tira duas respostas erradas."], "tips": ["Aprenda as capitais que não são a maior cidade: Camberra (não Sydney), Ottawa (não Toronto), Brasília (não Rio), Ancara (não Istambul), Abuja (não Lagos).", "Muitas capitais têm o nome do país: Cidade do México, Cidade da Guatemala, Cidade do Panamá, Cidade do Kuwait, Singapura, Mônaco.", "Aprenda por região: comece pela Europa (experimente a página das capitais da Europa), depois a América do Sul e então a África."], "faq": [["Quantas capitais existem?", "Uma para cada um dos 194 países do quiz; alguns países têm mais de uma, e o quiz também aceita os outros nomes."], ["Posso digitar os nomes em português?", "Sim: digite a capital em português ou em inglês; grafias comuns também valem."], ["Tem uma versão só da Europa?", "Sim, o quiz das capitais da Europa pergunta só países europeus."]]},
    "flags-capitals-europe": {"intro": "Jogue grátis o quiz das capitais da Europa: aparece um país europeu com a bandeira e você diz a capital, de Lisboa e Madri a Moscou, Reykjavík e Valeta. Fácil e Médio dão 4 opções, no Difícil você digita a capital, e cada fase de 10 traz capitais mais difíceis.", "howTo": ["Aparece um país com a bandeira: diga a capital. Fácil e Médio dão 4 opções; no Difícil você digita, com sugestões enquanto escreve.", "Cada fase tem 10 países da Europa: acerte 8 para passar e liberar a próxima. As primeiras fases usam os países mais conhecidos; as seguintes, os mais difíceis.", "Três erros encerram a fase. Sua fase fica salva, então você pode continuar depois.", "Me ensina mostra a primeira letra da capital e, com 4 opções, tira duas respostas erradas."], "tips": ["As mais traiçoeiras: a capital da Suíça é Berna; a da Turquia, Ancara; a de Malta, Valeta; e a de Liechtenstein, Vaduz.", "Aprenda vizinhas em pares: Bratislava e Viena são as capitais mais próximas da Europa, a só uns 55 km uma da outra.", "As capitais bálticas de norte a sul: Tallinn, Riga, Vilnius."], "faq": [["Quais países entram no quiz da Europa?", "Os países da Europa mais a Turquia e a Rússia, como a maioria dos quizzes conta."], ["Qual é a capital da Suíça?", "Berna."], ["Posso digitar os nomes?", "Sim, no Difícil: digite a capital, com sugestões enquanto escreve."]]},
    "wordsearch-kids": {
      intro:
        "Um caça-palavras infantil grátis, com letras grandes, palavras curtas do dia a dia e um desenho ao lado de cada palavra, para que até quem está começando a ler saiba o que procurar. Tem temas de bichinhos, fazenda, frutas, brinquedos, cores e transportes.",
      howTo: [
        "Olhe as palavras embaixo. Cada uma tem um desenho para ajudar.",
        "Ache a palavra no meio das letras e deslize o dedo por cima dela, ou toque na primeira letra e depois na última.",
        "Quando você acha uma palavra, ela se ilumina e é riscada da lista. Encontre todas para vencer!",
        "No 6 × 6 há 4 palavras escondidas que só vão na horizontal, da esquerda para a direita. No 8 × 8 há 6 palavras na horizontal e na vertical.",
        "Travou? Toque em Me ensina e o Hops mostra onde uma palavra começa.",
      ],
      tips: [
        "Comece pela grade de 6 × 6 e passe para a de 8 × 8 quando ficar fácil.",
        "Procure a primeira letra da palavra e depois olhe as letras ao lado dela.",
        "Fale cada palavra em voz alta e aponte para o desenho antes de procurar.",
        "Para os adultos: deixem a criança arrastar e ajudem lendo as palavras juntos.",
      ],
      faq: [
        ["Para que idade é este caça-palavras?", "Para crianças que estão aprendendo a ler, mais ou menos de 5 a 9 anos. A grade de 6 × 6 é para começar e a de 8 × 8 é o passo seguinte."],
        ["Precisa de cadastro?", "Não. Dá para jogar na hora no navegador, sem download e sem cadastro."],
        ["Dá para jogar no tablet ou no celular?", "Sim. A grade foi feita para o toque, com letras grandes e fáceis de arrastar."],
        ["Quais são os temas?", "Bichinhos, fazenda, zoológico, mar, frutas, comidinhas, brinquedos, cores, insetos, o céu e transportes, em oito idiomas."],
      ],
    },
  },
  tr: {
    "xmasquiz-newyear": {
      intro:
        "Parti için ücretsiz yeni yıl bilgi yarışması: dünyanın yeni yılı nasıl karşıladığı (İspanya'da 12 üzüm, Japonya'da 108 çan, Türkiye'de tombala), takvimin nereden geldiği, şans getiren yemekler ve havai fişeklerin kimyası üzerine 40 soru. Televizyona aç ve takım olarak oynayın, telefonu elden ele dolaştırın ya da bir bağlantı gönder, 8 kişiye kadar herkes kendi telefonundan cevaplasın. Küçük bir saat gece yarısına kalan süreyi sayar.",
      howTo: [
        "Süre çubuğu bitmeden dört cevaptan birine dokun: her doğru 100 puan, hız için 100'e kadar ek puan.",
        "Her sorudan sonra doğru cevabı ve ilginç bir bilgiyi görürsün.",
        "Tek başına oyna, Parti modunda telefonu elden ele dolaştır ya da Çevrimiçi'yi seç: 8 kişiye kadar herkes kendi telefonundan aynı anda cevaplar.",
      ],
      tips: [
        "En büyük ekrana aç ve takım olarak oynayın: takımın seçtiği cevaba bir kişi dokunsun.",
        "Gece yarısından yarım saat önce başla: 20 soruluk bir tur geri sayıma tam yetişir.",
        "Çevrimiçi oyunda herkes aynı soruyu aynı anda alır, ilk doğru cevaplar ek puan kazanır.",
      ],
      faq: [
        ["Yeni yıl bilgi yarışması ücretsiz mi?", "Evet. Telefon, tablet, bilgisayar ya da televizyonda tarayıcıda ücretsiz; indirme ya da hesap yok."],
        ["Partide olmayan arkadaşlarla oynayabilir miyiz?", "Evet. Çevrimiçi'yi seç ve bağlantıyı gönder: 8 kişiye kadar herkes aynı soruları aynı anda, kendi dilinde cevaplar."],
        ["Soruları ve cevapları nerede okuyabilirim?", "Yılbaşı bilgi yarışması rehberimizde 40 sorunun hepsi cevaplarıyla birlikte var."],
      ],
    },
    "bingo-newyear": {
      intro:
        "Ücretsiz yeni yıl tombalası: gelemeyen arkadaşlarla çevrimiçi oyna ya da evde çekilişi televizyona yansıtıp yazdırılabilir kartlarla oyna. Altın toplar ve gece mavisi kartlar, 90 top ve çevrimiçi 8 oyuncuya kadar.",
      howTo: [
        "Tek cihazda Hops ve arkadaşlarına karşı oyna ya da Çevrimiçi'yi seçip bağlantıyı gönder (8 oyuncuya kadar).",
        "Çekilen sayıları işaretle; kolayda sayılar kendiliğinden işaretlenir.",
        "Çinko ya da tombala olunca söyle. Parti için çekilişi televizyona aç ve 6 kart yazdır.",
      ],
      tips: [
        "Partide çekilişi en büyük ekrana aç, sayıları ses okusun.",
        "Çinko ve tombala için küçük ödüller herkesi sonuna kadar oyunda tutar.",
        "23.45'te hızlı bir tur oyna, kazanan gece yarısından hemen önce belli olsun.",
      ],
      faq: [
        ["Yeni yıl tombalası ücretsiz mi?", "Evet. Tarayıcıda ücretsiz; para, üyelik ya da indirme yok."],
        ["Kartları yazdırabilir miyim?", "Evet. Çekilişi aç ve Yazdır'ı seç: parti için 6 kart hazır."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Ücretsiz Sevgililer Günü kelime avı: aşk sözlerini, akşam yemeğini, tatlıları ve hediyeleri bul; her harf bir şeker kalbin üstünde. Dört kelime listesi, kolay, orta ve zor tablolar ve her oyunda yeni bir bulmaca.",
      howTo: ["Kolay, orta ya da zor seç: büyük tablolar daha çok kelimeyi daha çok yöne gizler.", "Listedeki bir kelimenin harflerinin üstünden kaydır (ya da ilk ve son harfine dokun).", "Hepsini bulunca bulmaca biter; İpucu bir kelimenin nerede başladığını gösterir."],
      tips: ["Önce seyrek harflere bak: Ğ, Ş ya da çift harf hemen göze çarpar.", "GÜNBATIMI gibi uzun kelimeler OK gibi kısa olanlardan kolay bulunur.", "Zor seviyede kelimeler tersten ve çapraz da gider: her yöne bak."],
      faq: [["Sevgililer Günü kelime avı ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıda ücretsiz; indirme ya da yazdırma yok."], ["Birlikte oynayabilir miyiz?", "Evet. Yan yana oturup sırayla kelime bulun; biri kelimeyi görsün, öbürü işaretlesin."]],
    },
    "wordsearch-newyear": {
      intro:
        "Tarayıcıda ücretsiz yeni yıl kelime avı: geri sayımı, konfetiyi, havai fişekleri ve sofrayı bul. Dört liste (yılbaşı gecesi, havai fişek, yeni yıl ve sofra), kolay, orta ve zor tablolar ve her oyunda yenisi.",
      howTo: [
        "Kolay, orta ya da zor seç: büyük tablolar daha çok kelimeyi daha çok yönde saklar.",
        "Listedeki bir kelimenin harflerinin üzerinden sürükle (ya da ilk ve son harfe dokun).",
        "Bitirmek için hepsini bul; İpucu bir kelimenin nerede başladığını gösterir.",
      ],
      tips: [
        "Önce nadir harfleri ara: bir Ğ, bir Ş ya da çift harf göze çarpar.",
        "GECEYARISI gibi uzun kelimeler kısa olanlardan önce görünür.",
        "Zor'da kelimeler tersten ve çapraz da gider.",
      ],
      faq: [
        ["Yeni yıl kelime avı ücretsiz mi?", "Evet. Telefon, tablet ya da bilgisayarda tarayıcıda ücretsiz; indirme ya da yazdırma yok."],
        ["Çocuklar için uygun mu?", "Evet. Kolay seviyede kelimeler sadece yatay ve dikey giden küçük bir tablo var."],
      ],
    },
    "crossword-valentine": {
      intro:
        "Küpid, güller, çikolata, aşk mektupları ve tatlı sözler üzerine ücretsiz Sevgililer Günü bulmacaları. Her tur yaklaşık 40 kelimeden yeni bir bulmaca kurar, dantelli bir aşk mektubunun üstünde. Kolay, orta ya da zor seç, bir kareye dokun ve yaz.",
      howTo: ["Kolay (5 kelime), orta (8) ya da zor (12) seç.", "Bir kelime seçmek ve ipucunu okumak için kareye dokun; yatay ile dikey arasında geçmek için tekrar dokun.", "Cevabı yaz. Hepsini doldurunca bulmaca biter; takılırsan İpucu bir harf gösterir."],
      tips: ["Kısa kelimelerle başla: MUM ya da KALP gibi cevaplar uzunlar için harf verir.", "İpuçlarının çoğu hediyeler ve tatlı sözler: bir kartın içine ne yazılır, düşün.", "Öğret düğmesi şu an en kolay çözülecek ipucunu gösterir."],
      faq: [["Sevgililer Günü bulmacası ücretsiz mi?", "Evet. Tarayıcıda ücretsiz; üyelik ya da indirme yok, telefonda ve bilgisayarda çalışır."], ["Sevgilimle birlikte çözebilir miyim?", "Evet. Biri ipuçlarını sesli okusun, öbürü yazsın ya da her kelimede yer değiştirin."], ["Her seferinde yeni bulmaca mı var?", "Evet. Her tur Sevgililer Günü listesinden kelime seçip yeni bir bulmaca kurar."]],
    },
    "crossword-christmas": {
      intro:
        "Kızak, hediye, kestane, kardan adam ve yılbaşı gecesi üzerine ipuçlarıyla ücretsiz yılbaşı bulmacaları. Her tur 40'tan fazla kış ve yılbaşı kelimesinden yeni bir bulmaca kurar, yani tekrar tekrar oynayabilirsin. Kolay, orta ya da zor seç, bir kareye dokun ve yaz; indirecek bir şey yok.",
      howTo: [
        "Kolay (5 kelime), orta (8) ya da zor (12) seç.",
        "Bir kelime seçmek ve ipucunu okumak için bir kareye dokun; yatay ile dikey arasında geçmek için tekrar dokun.",
        "Cevabı yaz. Bulmacayı çözmek için tüm kelimeleri tamamla; takılırsan İpucu bir harf gösterir.",
      ],
      tips: [
        "Kısa kelimelerle başla: KAR ya da MUM uzun kelimeler için harf verir.",
        "Boşluklu ipuçları (Ren ___) genelde en hızlısıdır.",
        "Öğret düğmesi, o an çözmesi en kolay ipucunu gösterir.",
      ],
      faq: [
        ["Yılbaşı bulmacası ücretsiz mi?", "Evet. Tarayıcıda ücretsiz; üyelik ya da indirme yok, telefonda ve bilgisayarda çalışır."],
        ["Çocuklar için uygun mu?", "Evet. Kolay seviyede beş kısa kelime var ve ipuçları tüm aile için."],
        ["Her seferinde yeni bulmaca çıkar mı?", "Evet. Her tur listeden kelimeler seçip yeni bir bulmaca kurar."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Sekiz klasik tablodan ücretsiz yılbaşı yapbozları: Bruegel'in Karda Avcılar'ı, Viyana'da bir Noel pazarı, Carl Larsson'un Noel Arifesi, Central Park'ta patenciler, Sessiz Gece ve dahası. Bir tablo ve seviye seç (kolay, orta, zor), parçaları yerine sürükle. Tablonun adı ve ressamı yapbozun altında görünür; indirme yok.",
      howTo: [
        "Resim'e dokunup bir tablo, sonra bir boyut seç: kolay (12 parça), orta (35) ya da zor (63).",
        "Parçaları tepsiden tahtaya sürükle; doğru yerdeki parça kendiliğinden oturur.",
        "Resmi tamamlayınca kazanırsın. Kenarlardan başlamak klasik yoldur.",
      ],
      tips: [
        "Önce kenar parçalarını ayır ve çerçeveyi kur.",
        "Parçaları renge göre grupla: gökyüzü, kar, paltolar, yılbaşı ağacı.",
        "Kolay ve orta seviyede resmin silik bir gölgesi yol gösterir.",
      ],
      faq: [
        ["Bu tablolar serbestçe kullanılabilir mi?", "Evet. Hepsi kamu malı: ressamlar uzun zaman önce öldü ve görseller müzelerin açık koleksiyonlarından ve Wikimedia Commons'tan geliyor."],
        ["Hangi tablolar var?", "Sessiz Gece (Viggo Johansen), Karda Avcılar (Bruegel), Am Hof Noel Pazarı (Zajicek), kışın Central Park (Currier & Ives), Noel Arifesi (Carl Larsson), Avercamp'ın patencileri, Schweitzer'in Strazburg pazarı ve Tidemand'ın Norveç Noeli."],
        ["Bir arkadaşımla yarışabilir miyim?", "Evet. Çevrimiçi'yi seç ve bağlantıyı gönder: ikiniz aynı yapbozu aynı anda kurarsınız."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "Yılbaşı Solitaire, bayram kıyafeti giymiş klasik Klondike: köşelerinde kar olan çam yeşili bir masa ve hediye paketi gibi sarılmış kart arkaları. Dört temeli Astan Papaza kadar diz; ücretsiz, indirme yok. Kolay seviye tek kart, orta ve zor seviye üç kart çeker.",
      howTo: [
        "Kartları sütunlara renkleri değiştirerek, Papazdan Asa doğru diz.",
        "Kart çekmek için desteye dokun; Asları temellere taşı ve her rengi Papaza kadar yükselt.",
        "Bütün kartları temellere taşıyınca kazanırsın. Geri alma her zaman var.",
      ],
      tips: [
        "Önce kapalı kartları aç: ihtiyacın olan kartları saklarlar.",
        "Boş bir sütunu sadece işine yarayacak bir Papazla doldur.",
        "Takıldın mı? Öğret iyi bir hamle gösterir.",
      ],
      faq: [
        ["Normal solitaire ile aynı mı?", "Evet, kurallar klasik Klondike. Sadece masa ve kart arkaları yılbaşı temalı."],
        ["Ücretsiz mi?", "Evet, telefon, tablet ve bilgisayarda tarayıcıda ücretsiz; hesap gerekmez."],
        ["Aile için bir yılbaşı oyunu var mı?", "Yılbaşı Tombalası'nı ya da Yılbaşı Bilgi Yarışması'nı dene: herkes aynı anda, tek telefonda ya da çevrimiçi oynar."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "Yılbaşı Mahjong, taşları bir yılbaşı ağacı gibi dizilmiş, tepesinde altın bir yıldız ve koyu kırmızı örtü üzerinde kırmızı yanlı taşlarla oynanan bir mahjong solitaire. Ağaç boşalana kadar serbest taşları eşleştir. Her dağıtım çözülebilir, ücretsiz ve indirme yok.",
      howTo: [
        "Serbest olan iki aynı taşa dokun: üstünde taş yok ve sağ ya da sol yanı açık.",
        "Herhangi iki çiçek ve herhangi iki mevsim birbiriyle eşleşir.",
        "Bütün ağacı temizleyince kazanırsın. Hamle kalmadı mı? Karıştır kalan taşları karıştırır.",
      ],
      tips: [
        "Ağacın tepesinden aşağı doğru çalış: üst katlar en çok taşı serbest bırakır.",
        "Üç aynı taş serbestse, başka bir taşı açan çifti al.",
        "Kolay seviye henüz alınamayan taşları soluk gösterir; Öğret iyi bir çift gösterir.",
      ],
      faq: [
        ["Normal mahjong solitaire ile aynı mı?", "Evet, kurallar aynı. Taşlar üç boyda bir yılbaşı ağacı gibi, yılbaşı masasında dizili."],
        ["Her tahta çözülebilir mi?", "Evet. Her dağıtım boş bir tahtadan geriye doğru kurulur, bu yüzden her zaman çözülür."],
        ["Ücretsiz mi?", "Evet, telefon, tablet ve bilgisayarda tarayıcıda ücretsiz; hesap gerekmez."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "Ücretsiz bir yılbaşı çizim oyunu: biri yılbaşına ait bir kelimeyi çizer (bir geyik, bir kar küresi, bacada sıkışan Noel Baba), diğerleri bilmek için yarışır. Kalemle oynanan bir yılbaşı pandomimi gibi. Herkes kendi telefonundan çevrimiçi ya da tek telefonu sofrada dolaştırarak oynayın. 2–8 oyuncu.",
      howTo: [
        "Aynı cihaz'ı seçip telefonu dolaştırın ya da Çevrimiçi'yi seçip bağlantıyı aileye gönderin (yılbaşı kelimeleri zaten seçili).",
        "Çizen kişi üç yılbaşı kelimesinden birini seçer: kolay, orta ya da daha çok puanlı zor.",
        "Herkes tahmin yazar; doğru yerdeki harfler boşluklarını doldurur. Kelimeyi ilk yazan turu kazanır, çizen de yarısını alır.",
      ],
      tips: [
        "Önce şekli, sonra ayrıntıları çiz: bir üçgen ve bir yıldız zaten çam ağacı der.",
        "Uzun ifadelerde parçaları sırayla çiz, diğerleri cümleyi kursun.",
        "Tahmin ederken önce en bariz yılbaşı kelimesini, sonra diğer adlarını dene.",
      ],
      faq: [
        ["Yılbaşı çizim oyunu nasıl oynanır?", "Biri harf ya da rakam kullanmadan yılbaşına ait bir kelimeyi çizer, diğerleri tahmin eder. Burada oyun kelimeleri seçer, her çizimi süreler ve puanı tutar; çevrimiçi ya da tek telefonda."],
        ["Yılbaşı pandomimi gibi mi?", "Evet, ama oynamak yerine çiziyorsunuz. Aileyle, görüntülü aramada ve herkesin ayağa kalkmak istemediği partilerde çok iyi gider."],
        ["Uzaktaki aile katılabilir mi?", "Evet. Çevrimiçi'yi seç, bağlantıyı gönder; 8 kişiye kadar kendi telefonundan ya da bilgisayarından çizip tahmin eder."],
      ],
    },
    "scramble-christmas": {
      intro:
        "Ücretsiz yılbaşı anagram oyunu: KIZAK, KESTANE, HEDİYE ve KARDANADAM gibi kelimeleri tek tek çöz. Dört yılbaşı listesi (yılbaşı, kış, sofra ve oyuncak atölyesi), kolaydan zora üç seviye ve her oyunda yeni kelimeler; yazdırmaya gerek yok.",
      howTo: [
        "Kolay, orta ya da zor seç. Her turda bir temadan 6–8 yılbaşı kelimesi var; tema senin ipucun.",
        "Kelimeyi yazmak için harflere sırayla dokun; yerleştirdiğin bir harfe dokunursan geri gider.",
        "Bitirmek için bütün kelimeleri çöz. Hızlı çözmek kombonu sürdürür; ipucu sıradaki harfi yerleştirir.",
      ],
      tips: [
        "Önce -LER, -LAR gibi yaygın ekleri ara.",
        "Harfleri sesli oku: duymak kelimeyi görmeyi kolaylaştırır.",
        "Kolay seviye ilk harfi gösterir, küçükler için idealdir.",
      ],
      faq: [
        ["Yazdırılabilir yılbaşı anagramları var mı?", "Bu oyun ekranda oynanır ve her seferinde yeni kelimeler verir. Cevaplı bir liste için 30 bulmacalı yılbaşı anagramları rehberimize bak."],
        ["Çocuklar için uygun mu?", "Kolay seviye kısa kelimeler kullanır ve ilk harfi gösterir; zor seviyede büyükler için uzun kelimeler var."],
        ["Yarışabilir miyiz?", "Evet. Çevrimiçi'yi seç ve bağlantıyı gönder: herkes aynı kelimeleri aynı anda çözer."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Ücretsiz yılbaşı tombalası: ailenle nerede olursanız olun çevrimiçi oyna, Hops ve arkadaşlarına karşı oyna ya da Torba'yı açıp evde yazdırılabilir kartlarla yılbaşı tombalası çek. 90 ya da 75 top seç, sayıları işaretle ve her ödülü ilk sen bağır.",
      howTo: [
        "90 ya da 75 top ve hızı seç.",
        "Çekilen sayıları işaretle, her ödülü ilk sen al: 1. çinko, 2. çinko ve tombala.",
        "Sofrada oynamak için Torba'yı seç, altı kart yazdır ve tabloyu TV'de göster.",
      ],
      tips: [
        "Torbayı en küçüğe çektir: en sevdiği iş olur.",
        "Her çinkoya küçük bir hediye herkesi tombalaya kadar oyunda tutar.",
      ],
      faq: [
        ["Yılbaşı tombalası nasıl oynanır?", "Her oyuncunun bir kartı olur, torbadan sayılar tek tek çekilir; bir sırayı ilk tamamlayan çinko, tüm kartı ilk dolduran tombala yapar."],
        ["Tombala kartı yazdırabilir miyim?", "Evet. Torba modunda 6 kart yazdır'a dokun ve oyunu telefondan, tabletten ya da TV'den çek."],
      ],
    },
    "bingo-caller": {
      intro:
        "Ücretsiz online tombala torbası: topları tek tek çek, çıkan her sayıyı tabloda gör, sayıları sesli okut ve kartları yazdır. 90 toplu tombala ve 75 toplu bingo için; telefonda, tablette, bilgisayarda ya da TV'de.",
      howTo: [
        "90 ya da 75 top seç.",
        "Her sayı için Sonraki top'a dokun ya da Otomatik çek'i aç ve hızı seç.",
        "Kazanan kartı, çekilen sayıların yandığı tabloyla kontrol et. Yeni oyun torbayı sıfırlar.",
      ],
      tips: [
        "Ekranı TV'ye yansıt, herkes tabloyu görsün.",
        "Sesli oku'yu aç, torbayı çeken de oynasın.",
      ],
      faq: [
        ["Tombala torbası ne işe yarar?", "Sayıları rastgele çeker, tabloda gösterir ve sesli okur; evde, ofiste ya da sınıfta tombala için."],
        ["Kart yazdırmak ücretsiz mi?", "Evet. 6 kart yazdır'a dokun; daha fazlası için tekrarla, her kart farklıdır."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "Çevrimiçi oynanan ücretsiz yılbaşı kelime avı: Noel Baba, kızak, geyik, kestane ve hediye gibi kelimeleri yatay, dikey ve çapraz bul. Dört liste (yılbaşı, kış, yılbaşı sofrası ve oyuncak atölyesi), Kolay'dan Zor'a üç boyut ve her oyunda yeni bir tablo; yazdırmaya gerek yok.",
      howTo: [
        "Kolay, Orta ya da Zor'u seç. Her tabloda bir temadan 8–14 kelime saklı.",
        "Parmağını kelimenin üstünden kaydır ya da ilk ve son harfine dokun. Kelimeler yatay, dikey, çapraz ve Zor'da tersten gider.",
        "Listedeki her kelimeyi bul. Ne kadar hızlı bulursan seri o kadar uzar, puan o kadar artar.",
      ],
      tips: [
        "Önce nadir harflere bak: ŞÖMİNE'deki Ş ve Ö hemen göze çarpar.",
        "KARDANADAM gibi uzun kelimeler başta daha kolay görünür.",
        "Takıldın mı? İpucu, bulmadığın bir kelimenin ilk harfini yakar.",
      ],
      faq: [
        ["Yazdırılabilir yılbaşı kelime avı var mı?", "Bu ekranda oynanır ve her seferinde yeni bir tablo üretir, yani hiç bitmez. Telefonda, tablette ve bilgisayarda ücretsizdir."],
        ["Çocuklar için uygun mu?", "Kolay, küçük bir tabloda kısa kelimeler kullanır; Zor büyükler için gerçek bir meydan okumadır."],
        ["Hangi kelimeler var?", "Yılbaşı (Noel Baba, çam, yıldız), kış (kar, atkı, paten), yılbaşı sofrası (hindi, kestane, mandalina) ve oyuncak atölyesi."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Cevaplı Noel filmleri soruları: Evde Tek Başına ve Elf'ten Kutup Ekspresi, Klaus ve Zor Ölüm'e, herkesin izlediği Noel filmleri üzerine 24 soru. Dört cevap, ek puan veren saat, aileyle Parti modu ya da 8 kişiye kadar çevrimiçi.",
      howTo: [
        "Süre bitmeden dört cevaptan birine dokun: doğru cevap 100 puan, hıza göre 100 puana kadar ek.",
        "Her sorudan sonra doğru cevabı, çoğu zaman ilginç bir bilgiyle görürsün.",
        "Tek başına oyna, Parti modunda telefonu dolaştır ya da 8 kişiye kadar Çevrimiçi oyna.",
      ],
      tips: [
        "Dokunmadan önce dört cevabı da oku.",
        "Sesli düşün: hatırlamaya yardım eder.",
        "Karışık mı istersin? Ana Yılbaşı Bilgi Yarışması sayfasında tüm paketler var.",
      ],
      faq: [
        ["İyi Noel filmi soruları neler?", "Evde Tek Başına'da ailenin nereye uçtuğu (Paris), Elf'te Buddy'yi kimin oynadığı (Will Ferrell) ve Klaus'ta Jesper'ın mesleği (postacı) bu yarışmada; 21 soru daha var."],
        ["Birlikte oynayabilir miyiz?", "Evet: Parti modunda telefon sofrada dolaşır, Çevrimiçi'de 8 kişiye kadar herkes kendi telefonundan bağlantıyla katılır."],
        ["Ücretsiz mi?", "Evet, her telefon, tablet ve bilgisayarda tarayıcıda ücretsiz; hesap ve indirme yok."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Cevaplı kış ve yılbaşı bilmeceleri: ağaçtan çoraba, kardan adamdan bacaya ve advent takvimine, yılbaşında gördüğün şeyler üzerine 25 'Ben neyim?' bilmecesi. Dört cevaptan birini seç; çocuklar ve büyükler için.",
      howTo: [
        "Süre bitmeden dört cevaptan birine dokun: doğru cevap 100 puan, hıza göre 100 puana kadar ek.",
        "Her sorudan sonra doğru cevabı, çoğu zaman ilginç bir bilgiyle görürsün.",
        "Tek başına oyna, Parti modunda telefonu dolaştır ya da 8 kişiye kadar Çevrimiçi oyna.",
      ],
      tips: [
        "Dokunmadan önce dört cevabı da oku.",
        "Sesli düşün: hatırlamaya yardım eder.",
        "Karışık mı istersin? Ana Yılbaşı Bilgi Yarışması sayfasında tüm paketler var.",
      ],
      faq: [
        ["Çocuklar için kış bilmeceleri neler?", "'Burnum havuç, gözlerim kömür; güneş çıkınca kaybolurum' (kardan adam) en sevilenlerden. Burada dört cevaplı 25 bilmece var."],
        ["Birlikte oynayabilir miyiz?", "Evet: Parti modunda telefon sofrada dolaşır, Çevrimiçi'de 8 kişiye kadar herkes kendi telefonundan bağlantıyla katılır."],
        ["Ücretsiz mi?", "Evet, her telefon, tablet ve bilgisayarda tarayıcıda ücretsiz; hesap ve indirme yok."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "Yılbaşı emoji yarışması: üç dört emojiden Noel filmini ya da şarkısını tahmin et; ev, çocuk ve uçak Evde Tek Başına gibi. Dört cevaplı 15 bulmaca; tek başına, telefonu dolaştırarak ya da 8 kişiye kadar çevrimiçi.",
      howTo: [
        "Süre bitmeden dört cevaptan birine dokun: doğru cevap 100 puan, hıza göre 100 puana kadar ek.",
        "Her sorudan sonra doğru cevabı, çoğu zaman ilginç bir bilgiyle görürsün.",
        "Tek başına oyna, Parti modunda telefonu dolaştır ya da 8 kişiye kadar Çevrimiçi oyna.",
      ],
      tips: [
        "Dokunmadan önce dört cevabı da oku.",
        "Sesli düşün: hatırlamaya yardım eder.",
        "Karışık mı istersin? Ana Yılbaşı Bilgi Yarışması sayfasında tüm paketler var.",
      ],
      faq: [
        ["Emoji yarışması nedir?", "Birkaç emoji görür ve hangi Noel filmi ya da şarkısı olduğunu tahmin edersin. 🔔🔔🛷 Jingle Bells'tir; 🏠👦🧳✈️ Evde Tek Başına'dır."],
        ["Birlikte oynayabilir miyiz?", "Evet: Parti modunda telefon sofrada dolaşır, Çevrimiçi'de 8 kişiye kadar herkes kendi telefonundan bağlantıyla katılır."],
        ["Ücretsiz mi?", "Evet, her telefon, tablet ve bilgisayarda tarayıcıda ücretsiz; hesap ve indirme yok."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "Solitaire 3 kart, desteden aynı anda üç kartın açıldığı ve yalnızca en üsttekinin oynanabildiği klasik Klondike'tır. Geleneksel oynanış budur ve tek kartlı sürüme göre gerçek bir adım yukarıdır. Bu sayfadaki her el bir çözücüyle kontrol edildi, yani başladığın her oyun kazanılabilir.",
      howTo: [
        "52 kartın hepsini yukarıdaki dört temele taşı; her türü As'tan Papaz'a doğru diz.",
        "Yedi sütunda renkleri değiştirerek aşağı doğru diz (siyah 10'un üstüne kırmızı 9). Açık kartlardan oluşan bir dizi tek seferde taşınabilir ve boş sütuna yalnızca Papaz konabilir.",
        "Üç kart açmak için desteye dokun. Üçünden yalnızca en üstteki oynanabilir; onu oynayınca alttaki serbest kalır.",
        "Deste bitince boş yere dokunarak açılan kartları yeniden çevir ve istediğin kadar tekrar geç.",
        "Orta, üç kartlı ellerin daha kolay olanlarıdır; Zor ise çözücüyü en çok uğraştıranlar. Geri al her zaman var, Öğret ile de Hops iyi bir hamleyi gösterip nedenini anlatır.",
      ],
      tips: [
        "Desteyi tanı: üçer açınca her üç karttan birini görürsün ve açık destden bir kart oynayana kadar her turda aynı kartlar gelir. Tek bir kart oynamak tüm sırayı kaydırır ve yeni kartları ulaşılabilir yapar.",
        "Desteyi çevirmeden önce masadaki tüm faydalı hamleleri yap. Bir sütunda serbest kalan kart, ihtiyacın olan açık kartın yolunu açabilir.",
        "Bir sütunu ancak içine girecek bir Papaz hazırsa boş bırak.",
        "Küçük kartları temele erken gönderme: masadaki bir 3 ya da 4, diğer renkteki bir kartın gidebileceği tek yer olabilir.",
      ],
      faq: [
        ["Solitaire 3 kart nedir?", "Klondike Solitaire'in desteden üçer kart çekilerek oynanan hâlidir: desteye her dokunuşta üç kart açılır ve yalnızca en üstteki oynanabilir."],
        ["Tek karttan daha mı zor?", "Evet. Her turda yalnızca her üç karttan birine ulaşabildiğin için plan yapmak çok daha önemli. Burada her üç kartlı elin bir çözümü olduğu önceden kontrol edildi."],
        ["Desteyi kaç kez çevirebilirim?", "İstediğin kadar. Deste boşalınca yerine dokunup açılan kartları yeniden çevir."],
        ["Tek kartlı sürümü nerede oynarım?", "Ana Solitaire sayfasında: Kolay ve Günlük, kartları birer birer açar."],
      ],
    },
    "spider-4-suits": {
      intro:
        "4 renkli Spider Solitaire, Spider'ın uzman sürümüdür: dört renk, iki deste ve on sütun; yalnızca aynı renkteki diziler birlikte taşınabilir. Sabır ve bolca geri alma ister, üstelik her 4 renkli elin çözümü yoktur; kazanmanın tadı da buradan gelir.",
      howTo: [
        "104 kart dağıtılır: 54'ü on sütuna (her sütunun yalnızca en alttaki kartı açık), 50'si de beş dağıtım daha için destede kalır.",
        "Herhangi bir kartı, rengi ne olursa olsun bir büyük kartın üstüne koy. Kupa 7'li, sinek 8'linin üstüne gidebilir.",
        "Yalnızca aynı renkten sıralı bir dizi grup hâlinde taşınır. Karışık diziler kart kart sökülmeli.",
        "Tek renkten Papaz'dan As'a kadar bir diziyi tamamla, masadan kalkar. Kazanmak için sekiz diziyi de kaldır.",
        "Her sütuna bir kart dağıtmak için desteye dokun (boş sütun varken olmaz). Seviye düğmeleriyle istediğin an 1, 2 ve 4 renk arasında geçiş yapabilirsin.",
      ],
      tips: [
        "Seçim şansın varsa hep aynı renkte diz. Aynı renkteki dizi taşınır, karışık olan takılır kalır.",
        "Boş sütunlar en iyi aracındır: kalıcı olarak doldurmadan önce dizileri yer değiştirmek ve kapalı kartları açmak için kullan.",
        "Önce en çok kapalı kartı olan sütunlara yönel; sonra lazım olacak kartları onlar saklıyor.",
        "Yeni sıra dağıtmadan önce masayı topla: her dağıtım her sütuna bir kart bırakır ve bitmek üzere olan bir diziyi örtebilir.",
        "4 renkte bir yol dene, bir yere varmıyorsa geri al. Burada geri alma sınırsız.",
      ],
      faq: [
        ["4 renkli Spider ne kadar zor?", "Spider'ın en zor seviyesidir. Dört renkte dizilerin çoğu karışık olur ve çok daha az hamlen kalır. İyi oyuncular oyunların önemli bir kısmını kazanır, ama hepsini değil."],
        ["4 renkli her oyun kazanılabilir mi?", "Hayır. Bazı 4 renkli ellerin hiç çözümü yoktur. Geri al ile birkaç yol denedikten sonra tıkandıysan yeni oyun başlat."],
        ["1, 2 ve 4 renk arasındaki fark ne?", "İki destedeki renk sayısı. 1 renkte bütün kartlar maçadır ve her dizi taşınır; 4 renkte bir şey taşımak için aynı renkte dikkatle dizmen gerekir."],
        ["Ücretsiz mi?", "Evet. 4 renkli Spider Solitaire'i telefonda, tablette ya da bilgisayarda tarayıcıdan ücretsiz oyna; indirme ve üyelik yok."],
      ],
    },
    "spider-1-suit": {
      intro:
        "Tek renkli Spider Solitaire, Spider'ın rahat sürümüdür: yalnızca maçalardan oluşan iki deste, yani kurduğun her dizi taşınabilir. Spider'ı öğrenmenin en iyi yolu budur ve oyunların neredeyse hepsi kazanılabilir.",
      howTo: [
        "104 maça dağıtılır: 54'ü on sütuna (yalnızca en alttaki açık), 50'si de beş dağıtım daha için destede kalır.",
        "Herhangi bir kartı bir büyük kartın üstüne koy. Tek renkte her sıralı dizi birlikte taşınır.",
        "Papaz'dan As'a kadar bir diziyi tamamla, masadan kalkar. Kazanmak için sekiz diziyi de kaldır.",
        "Her sütuna yeni bir kart dağıtmak için desteye dokun. Boş sütun varken dağıtamazsın.",
        "Daha fazlasına hazır olunca seviye düğmeleriyle 2 ya da 4 renge geç.",
      ],
      tips: [
        "Önce kapalı kartları aç; açtığın her kart sana yeni seçenekler verir.",
        "Boş bir sütun, uzun bir diziyi bölüp daha iyi bir yere yeniden kurmanı sağlar.",
        "Her kartı mümkün olan en büyük kartın üstüne koy: 6'yı 7'nin üstüne koymak, onu açıkta bırakmaktan iyidir.",
        "Yeni sıra dağıtmadan önce bütün hamlelerini yap; her dağıtım tüm sütunların üstüne düşer.",
      ],
      faq: [
        ["Tek renkli Spider kolay mı?", "Spider'ın en kolay seviyesidir ve başlamak için en iyisidir. Biraz düşünmek gerekir ama oyunların neredeyse hepsi kazanılabilir."],
        ["Spider Solitaire'de tek renk ne demek?", "İki destenin de yalnızca maçalardan oluşması; renklerle uğraşmazsın, her sıralı dizi taşınır."],
        ["Spider Solitaire nasıl kazanılır?", "Papaz'dan As'a sekiz dizi tamamlayarak. Biten her dizi masadan kalkar; masa boşalınca kazanırsın."],
        ["Daha zor sürümleri oynayabilir miyim?", "Evet. Masanın üstündeki düğmelerden 2 ya da 4 rengi seç ya da 4 renkli Spider Solitaire sayfasını aç."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Normal bulmacalar kolay gelmeye başladıysa zor kelime avı tam sana göre. Zor seviyesinde, tersten de dahil sekiz yönde kelimeler olan 12×12 tablolar var; Uzman ise 14×14'e çıkar, daha uzun kelimeler, saklı kelimelerin kendi harflerinden oluşan bir tablo ve bir kelimeye başlayıp yön değiştiren tuzaklar getirir.",
      howTo: [
        "Listedeki bütün kelimeleri tabloda bul. Kelimeler yatay, dikey, çapraz ve tersten gidebilir.",
        "İşaretlemek için kelimenin üstünden sürükle ya da ilk harfine, sonra son harfine dokun.",
        "Zor: 12×12 tablo, 11 kelime. Uzman: 14×14 tablo, dört harf ve üzeri 12 kelime.",
        "Uzman'da tuzaklara dikkat: gerçek bir kelimenin ilk harfleri başka bir yöne yazılıp yarıda kesilmiş. Sürüklemeden önce kelimenin tamamını kontrol et.",
        "Her oyunda üç ipucun var, Öğret ile de Hops hangi kelimenin bulunmasının en kolay olduğunu ve nedenini anlatır.",
      ],
      tips: [
        "Kelimenin ilk harfine değil, en nadir harfine bak. Uzman'da tablo saklı kelimelerin harflerinden yapıldığı için sık görülen ilk harfler her yerde.",
        "Tersten de bak: kelimenin son iki harfini çift olarak oku, çünkü çoğu sağdan sola ya da aşağıdan yukarı saklanır.",
        "Tabloyu bir düzenle tara, satır satır ya da sütun sütun; oradan oraya atlama.",
        "Çift harfler (LL, KK gibi) tek harflerden daha kolay göze çarpar. Önce onları ara.",
      ],
      faq: [
        ["Bir kelime avını zor yapan nedir?", "Daha büyük tablo, daha çok kelime, tersten dahil sekiz yöndeki kelimeler ve gerçek kelimeye benzeyen harfler. Uzman bunların hepsini bir araya getirir."],
        ["Kelimeler kaç yönde olabilir?", "Sekiz: soldan sağa, sağdan sola, yukarı, aşağı ve dört çapraz."],
        ["Tuzaklar nedir?", "Uzman'da tabloya birkaç sahte başlangıç yerleştirilir: gerçek bir kelimenin yarıda kesilen başı. İlk harfe göre aramayı çok zorlaştırır."],
        ["Ücretsiz mi?", "Evet. Zor kelime avı telefonda ya da bilgisayarda tarayıcıdan ücretsiz; indirme ve üyelik yok."],
      ],
    },
    "mapquiz-europe": {"intro": "Avrupa haritası oyununu ücretsiz oyna: Avrupa haritasında toplam 46 ülkeye dokun, Rusya ve Türkiye'den Vatikan, San Marino, Monako, Liechtenstein ve Andorra gibi mikro devletlere kadar. Büyük ülkelerle başla, seviye seviye küçüklere in ya da Zor moda geçip yanan ülkenin adını yaz.", "howTo": ["Harita Avrupa'yı gösterir. Haritanın üstünde bir ülke adı çıkar: o ülkeye dokun. Her ülke için 3 dokunma hakkın var.", "Her seviyede 10 ülke var: geçmek için 8'ini bul. İlk seviyelerde en büyük ülkeler, sonrakilerde küçükler gelir.", "İki parmakla, fare tekerleğiyle ya da + ve − ile yakınlaştır, kaydırmak için sürükle. Minik ülkelerin dokunabileceğin bir dairesi var.", "Zor: bir ülke yanar ve adını yazarsın. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Önce büyükleri öğren: Rusya, Ukrayna, Fransa, İspanya, İsveç, Almanya, Finlandiya, Norveç ve Polonya haritanın çoğunu kaplar.", "Zor kısım Balkanlar: kuzeybatıdan güneye Slovenya, Hırvatistan, Bosna Hersek, Sırbistan, Karadağ, Kuzey Makedonya ve Arnavutluk, ardından Yunanistan.", "Mikro devletler için yakınlaştır: San Marino ve Vatikan İtalya'nın içinde, Monako Fransa kıyısında, Liechtenstein İsviçre ile Avusturya arasında, Andorra ise Fransa ile İspanya arasında."], "faq": [["Avrupa haritasında kaç ülke var?", "46; Rusya, Türkiye ve Kıbrıs ile Vatikan ve Monako gibi mikro devletler de dahil."], ["Avrupa'nın en küçük ülkeleri hangileri?", "Vatikan, Monako, San Marino, Liechtenstein, Malta ve Andorra. Haritada dokunabileceğin bir daireleri var."], ["Adları yazarak da oynayabilir miyim?", "Evet: Zor modda bir ülke yanar ve adını yazarsın, yazarken öneriler çıkar."]]},
    "mapquiz-africa": {"intro": "Afrika haritası oyununu ücretsiz oyna: Afrika haritasında 54 ülkenin hepsine dokun, en büyüğü Cezayir'den Seyşeller, Mauritius ve Yeşil Burun Adaları gibi ada ülkelerine kadar. Seviyeler en büyük ülkelerle başlar ve küçüklere geçer; Zor modda bir ülke yanar ve adını yazarsın.", "howTo": ["Harita Afrika'yı gösterir. Haritanın üstünde bir ülke adı çıkar: o ülkeye dokun. Her ülke için 3 dokunma hakkın var.", "Her seviyede 10 ülke var: geçmek için 8'ini bul. İlk seviyelerde en büyük ülkeler, sonrakilerde küçükler gelir.", "İki parmakla, fare tekerleğiyle ya da + ve − ile yakınlaştır, kaydırmak için sürükle. Minik ülkelerin dokunabileceğin bir dairesi var.", "Zor: bir ülke yanar ve adını yazarsın. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Kıyıları kullan: Akdeniz'de Fas, Cezayir, Tunus, Libya ve Mısır; Afrika Boynuzu'nda Eritre, Cibuti ve Somali var.", "Yan yana en çok küçük ülke Batı Afrika'da: Senegal ve Gambiya'dan Nijerya ve Kamerun'a kadar kıyıyı takip et.", "Altı ülke adadır: Yeşil Burun Adaları, São Tomé ve Príncipe, Komorlar, Madagaskar, Mauritius ve Seyşeller."], "faq": [["Afrika'da kaç ülke var?", "54 ve hepsi bu haritada."], ["Afrika'nın en büyük ülkesi hangisi?", "Cezayir; ardından Kongo Demokratik Cumhuriyeti ve Sudan gelir."], ["Hangi Afrika ülkesi başka bir ülkenin içinde?", "Lesoto'nun her yanı Güney Afrika ile çevrilidir; Gambiya ise kıyısı dışında Senegal ile çevrilidir."]]},
    "mapquiz-asia": {"intro": "Asya haritası oyununu ücretsiz oyna: Asya haritasında 48 ülkeye dokun, Türkiye ve Orta Doğu'dan Çin, Hindistan, Japonya ve Endonezya'ya, Singapur, Bahreyn ve Maldivler gibi küçük ülkelere kadar. 10'arlı seviyeleri geç ya da Zor'da adları yaz.", "howTo": ["Harita Asya'yı gösterir. Haritanın üstünde bir ülke adı çıkar: o ülkeye dokun. Her ülke için 3 dokunma hakkın var.", "Her seviyede 10 ülke var: geçmek için 8'ini bul. İlk seviyelerde en büyük ülkeler, sonrakilerde küçükler gelir.", "İki parmakla, fare tekerleğiyle ya da + ve − ile yakınlaştır, kaydırmak için sürükle. Minik ülkelerin dokunabileceğin bir dairesi var.", "Zor: bir ülke yanar ve adını yazarsın. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Çin, Hindistan ve Rusya'yı dayanak al, sonra çevrelerindeki ülkeleri doldur.", "Orta Asya'nın beş \"-istan\"ı Afganistan'ın kuzeyinde yan yanadır: Kazakistan, Özbekistan, Türkmenistan, Kırgızistan ve Tacikistan.", "Güneydoğu Asya çoğunlukla yarımadalar ve adalardan oluşur: anakarada Myanmar, Tayland, Laos, Kamboçya ve Vietnam; denizde Malezya, Endonezya, Filipinler, Brunei, Singapur ve Doğu Timor."], "faq": [["Asya haritasında kaç ülke var?", "48; bir kısmı Avrupa'da kalan Rusya ve Türkiye de dahil."], ["Asya'nın en küçük ülkeleri hangileri?", "Maldivler, Singapur ve Bahreyn; yakınlaştır ve dairelerine dokun."], ["Ayrı bir Orta Doğu haritası da var mı?", "Evet, Orta Doğu'nun 16 ülkelik kendi haritası var."]]},
    "mapquiz-middle-east": {"intro": "Orta Doğu haritası oyununu ücretsiz oyna: Orta Doğu ülkelerinin 16'sına da haritada dokun, Mısır ve Türkiye'den İran, Suudi Arabistan, Yemen ve Körfez ülkelerine kadar. Birkaç dakikada bitirebileceğin kısa bir harita; Zor mod ise her adı yazmanı ister.", "howTo": ["Harita Orta Doğu'yu gösterir. Haritanın üstünde bir ülke adı çıkar: o ülkeye dokun. Her ülke için 3 dokunma hakkın var.", "Her seviyede 10 ülke var: geçmek için 8'ini bul. İlk seviyelerde en büyük ülkeler, sonrakilerde küçükler gelir.", "İki parmakla, fare tekerleğiyle ya da + ve − ile yakınlaştır, kaydırmak için sürükle. Minik ülkelerin dokunabileceğin bir dairesi var.", "Zor: bir ülke yanar ve adını yazarsın. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Büyük dörtlüyle başla: Suudi Arabistan, İran, Mısır ve Türkiye.", "Körfez çevresinde kuzeyden güneye: Kuveyt, Bahreyn (bir ada, yakınlaştır), Katar, Birleşik Arap Emirlikleri ve Umman.", "Akdeniz kıyısında kuzeyden güneye: Suriye, Lübnan ve Filistin; Ürdün ise içeride."], "faq": [["Orta Doğu haritasında hangi ülkeler var?", "Bahreyn, Birleşik Arap Emirlikleri, Filistin, Irak, İran, Katar, Kıbrıs, Kuveyt, Lübnan, Mısır, Suriye, Suudi Arabistan, Türkiye, Umman, Ürdün ve Yemen."], ["Haritadaki en küçük ülke hangisi?", "Körfez'de bir ada olan Bahreyn; dokunabileceğin bir dairesi var."], ["Bir seviye ne kadar sürer?", "Yaklaşık bir dakika: 10 ülke, her biri için 3 dokunma."]]},
    "mapquiz-north-america": {"intro": "Kuzey Amerika haritası oyununu ücretsiz oyna: Kuzey Amerika haritasında 23 ülkeye dokun; Kanada, Amerika Birleşik Devletleri ve Meksika, Orta Amerika'nın yedi ülkesi ve Karayipler'in ada ülkeleri. Küçük adalarda yakınlaştır, 10'arlı seviyeleri geç ya da Zor'da adları yaz.", "howTo": ["Harita Kuzey Amerika'yı gösterir. Haritanın üstünde bir ülke adı çıkar: o ülkeye dokun. Her ülke için 3 dokunma hakkın var.", "Her seviyede 10 ülke var: geçmek için 8'ini bul. İlk seviyelerde en büyük ülkeler, sonrakilerde küçükler gelir.", "İki parmakla, fare tekerleğiyle ya da + ve − ile yakınlaştır, kaydırmak için sürükle. Minik ülkelerin dokunabileceğin bir dairesi var.", "Zor: bir ülke yanar ve adını yazarsın. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Kanada, ABD ve Meksika kolay; puanlar Orta Amerika ve Karayipler'de.", "Orta Amerika, Guatemala ve Belize'den Panama'ya kadar uzanır.", "Karayip adaları bu haritada çok küçük: yakınlaştır ya da daha yakın bir görünüm için Orta Amerika ve Karayipler haritasını oyna."], "faq": [["Kuzey Amerika'da kaç ülke var?", "Kanada'dan Trinidad ve Tobago'ya kadar 23 bağımsız ülke."], ["Orta Amerika, Kuzey Amerika'nın parçası mı?", "Evet, Karayip adalarıyla birlikte."], ["Grönland haritada var mı?", "Gösteriliyor ama sorulmuyor, çünkü Danimarka Krallığı'nın bir parçası."]]},
    "mapquiz-central-america": {"intro": "Orta Amerika ve Karayipler haritası oyununu ücretsiz oyna: yakın plan bir haritada Orta Amerika ülkelerinin 7'sine ve Karayipler'in 13 ada ülkesine dokun, Guatemala'dan Panama'ya, Bahamalar'dan Trinidad ve Tobago'ya kadar.", "howTo": ["Harita Orta Amerika'yı ve Karayipler'i gösterir. Haritanın üstünde bir ülke adı çıkar: o ülkeye dokun. Her ülke için 3 dokunma hakkın var.", "Her seviyede 10 ülke var: geçmek için 8'ini bul. İlk seviyelerde en büyük ülkeler, sonrakilerde küçükler gelir.", "İki parmakla, fare tekerleğiyle ya da + ve − ile yakınlaştır, kaydırmak için sürükle. Minik ülkelerin dokunabileceğin bir dairesi var.", "Zor: bir ülke yanar ve adını yazarsın. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Kuzeyden güneye Orta Amerika: Guatemala ve Belize, El Salvador ve Honduras, Nikaragua, Kosta Rika, Panama.", "Önce büyük adalar: Küba, Jamaika ve Haiti (batı) ile Dominik Cumhuriyeti'nin (doğu) paylaştığı Hispanyola.", "Küçük adalar güneydoğuya doğru bir zincir oluşturur: Saint Kitts ve Nevis, Antigua ve Barbuda, Dominika, Saint Lucia, Saint Vincent ve Grenadinler ve Grenada; Barbados biraz doğuda, Trinidad ve Tobago ise Venezuela'nın yakınında."], "faq": [["Orta Amerika'da kaç ülke var?", "7: Belize, El Salvador, Guatemala, Honduras, Kosta Rika, Nikaragua ve Panama."], ["Karayipler'de kaç ada ülkesi var?", "13 bağımsız ada ülkesi; hepsi bu haritada."], ["Karayipler'in en büyük ülkesi hangisi?", "Küba."]]},
    "mapquiz-south-america": {"intro": "Güney Amerika haritası oyununu ücretsiz oyna: Güney Amerika haritasında 12 ülkeye dokun, kuzeyde Kolombiya ve Venezuela'dan güneyde Şili ve Arjantin'e kadar. Öğrenmesi çabuk; Zor mod ise her adı yazmanı ister.", "howTo": ["Harita Güney Amerika'yı gösterir. Haritanın üstünde bir ülke adı çıkar: o ülkeye dokun. Her ülke için 3 dokunma hakkın var.", "Her seviyede 10 ülke var: geçmek için 8'ini bul. İlk seviyelerde en büyük ülkeler, sonrakilerde küçükler gelir.", "İki parmakla, fare tekerleğiyle ya da + ve − ile yakınlaştır, kaydırmak için sürükle. Minik ülkelerin dokunabileceğin bir dairesi var.", "Zor: bir ülke yanar ve adını yazarsın. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Batı kıyısı boyunca aşağı: Kolombiya, Ekvador, Peru, Şili.", "Kuzey kıyısında batıdan doğuya: Venezuela, Guyana, Surinam (yanındaki Fransız Guyanası Fransa'ya ait).", "Bolivya ve Paraguay denize kıyısı olmayan iki ülkedir; Uruguay ise Brezilya ile Arjantin arasında."], "faq": [["Güney Amerika'da kaç ülke var?", "12 bağımsız ülke. Fransız Guyanası, Fransa'nın denizaşırı bölgesidir."], ["En büyüğü hangisi?", "Kıtanın yaklaşık yarısını kaplayan Brezilya."], ["Hangi ülkelerin denize kıyısı yok?", "Bolivya ve Paraguay."]]},
    "mapquiz-oceania": {"intro": "Okyanusya haritası oyununu ücretsiz oyna: haritada Avustralya'ya, Yeni Zelanda'ya, Papua Yeni Gine'ye ve Pasifik'in ada ülkelerine dokun, Palau ve Mikronezya'dan Fiji, Samoa, Tonga ve Kiribati'ye kadar. Çoğu minicik, o yüzden yakınlaştır ve dairelerine dokun.", "howTo": ["Harita Okyanusya'yı gösterir. Haritanın üstünde bir ülke adı çıkar: o ülkeye dokun. Her ülke için 3 dokunma hakkın var.", "Her seviyede 10 ülke var: geçmek için 8'ini bul. İlk seviyelerde en büyük ülkeler, sonrakilerde küçükler gelir.", "İki parmakla, fare tekerleğiyle ya da + ve − ile yakınlaştır, kaydırmak için sürükle. Minik ülkelerin dokunabileceğin bir dairesi var.", "Zor: bir ülke yanar ve adını yazarsın. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Avustralya, Yeni Zelanda ve Papua Yeni Gine kolay; gerisi ada.", "Ekvatorun kuzeyinde: Palau, Mikronezya, Marshall Adaları ve Nauru.", "Papua Yeni Gine'nin güneydoğusunda: Solomon Adaları, Vanuatu, Fiji, daha doğuda da Tonga ve Samoa."], "faq": [["Okyanusya haritasında kaç ülke var?", "13: Avustralya, Fiji, Kiribati, Marshall Adaları, Mikronezya, Nauru, Palau, Papua Yeni Gine, Samoa, Solomon Adaları, Tonga, Vanuatu ve Yeni Zelanda."], ["Bazı ülkeler neden daire olarak gösteriliyor?", "Bu boyutta görünemeyecek kadar küçük adalar: daireye dokun ya da yakınlaştır."], ["Zor mu?", "Ada ülkeleri zor: bölgeyi görmek için Öğret'i kullan."]]},
    "mapquiz-us-states": {"intro": "ABD eyaletleri oyununu ücretsiz oyna: Teksas ve Kaliforniya gibi büyüklerden küçük Rhode Island ve Delaware'e kadar Amerika Birleşik Devletleri'nin 50 eyaletinin hepsine haritada dokun. Alaska ve Hawaii kendi köşelerinde durur. 10'luk seviyeleri geç ya da Zor moda geçip yanan eyaletin adını yaz.", "howTo": ["Haritanın üstünde bir eyalet adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.", "Her seviyede 10 eyalet var: geçmek için 8'ini bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 50'sini de öğrenirsin.", "İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.", "Alaska ve Hawaii, çoğu ABD haritasında olduğu gibi sol alt köşede gösterilir.", "Zor: bir eyalet yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Şekli belirgin eyaletlerle başla: Florida, Teksas, Kaliforniya, Michigan ve Maine kolayca göze çarpar.", "Batıdaki dikdörtgenleri sıra sıra öğren: Washington, Oregon, Idaho, Montana; sonra Nevada, Utah, Wyoming, Colorado.", "New England çok küçüktür: Connecticut, Rhode Island, Massachusetts, Vermont ve New Hampshire için yakınlaştır."], "faq": [["Haritada kaç eyalet var?", "50'sinin hepsi. Washington, D.C. bir eyalet değil, federal bölge olduğu için sorulmaz."], ["En büyük eyalet hangisi? En küçüğü?", "En büyüğü Alaska, en küçüğü Rhode Island."], ["Alaska ve Hawaii nerede?", "Çoğu ABD haritasında olduğu gibi sol alt köşede, daha küçük ve daha yakın çizilmiş halde."]]},
    "mapquiz-es-provinces": {"intro": "İspanya illeri oyununu ücretsiz oyna: A Coruña ve Girona'dan Cádiz'e ve Kanarya Adaları'na kadar İspanya'nın 50 ilinin hepsine haritada dokun. Seviyeler en büyük illerle başlar, sonra küçüklere geçer; Zor modda bir il yanar, sen de adını yazarsın.", "howTo": ["Haritanın üstünde bir il adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.", "Her seviyede 10 il var: geçmek için 8'ini bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 50'sini de öğrenirsin.", "İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.", "Kanarya Adaları sol alttaki bir kutuda gösterilir.", "Zor: bir il yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Önce kıyıyı öğren: denize kıyısı olan iller, iç kesimdekilerin etrafında bir halka oluşturur.", "İlleri özerk topluluklara göre grupla: Endülüs'te 8, Kastilya ve León'da 9, Katalonya'da 4, Galiçya'da 4 il var.", "Kanarya Adaları (Las Palmas ve Santa Cruz de Tenerife) sol alttaki kutudadır."], "faq": [["İspanya'nın kaç ili var?", "50. Bunlara ek olarak Ceuta ve Melilla özerk şehirleri var, ama bu haritada yer almıyorlar."], ["En büyük il hangisi? En küçüğü?", "En büyüğü Badajoz, en küçüğü Gipuzkoa."], ["Kanarya Adaları nerede?", "Sol alttaki kutuda, anakarayla aynı ölçekte."]]},
    "mapquiz-tr-provinces": {"intro": "Türkiye haritası oyununu ücretsiz oyna: batıda Edirne'den doğuda Hakkâri'ye kadar Türkiye'nin 81 ilinin hepsine haritada dokun. İlk seviyelerde Konya ve Sivas gibi en büyük iller gelir, sonrakilerde küçükler; Zor modda bir il yanar, sen de adını yazarsın. İller bitince aynı harita oyunu ile dünyayı da öğrenebilirsin.", "howTo": ["Haritanın üstünde bir il adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.", "Her seviyede 10 il var: geçmek için 8'ini bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 81'ini de öğrenirsin.", "İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.", "Zor: bir il yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Kıyılardan yararlan: kuzeyde Karadeniz, batıda Ege, güneyde Akdeniz illeri.", "Büyük şehirleri dayanak noktası yap: İstanbul, Ankara, İzmir, Bursa ve Antalya.", "Doğuda birbirine yakın çok sayıda orta büyüklükte il var: onları Van Gölü'nün çevresinden başlayarak öğren."], "faq": [["Türkiye'nin kaç ili var?", "81."], ["En büyük il hangisi? En küçüğü?", "En büyüğü Konya, en küçüğü Yalova."], ["İl adlarını yazabilir miyim?", "Evet, Zor modda: bir il yanar, sen de adını yazarsın."]]},
    "mapquiz-br-states": {"intro": "Brezilya eyaletleri oyununu ücretsiz oyna: dev Amazonas ve Pará'dan küçük Sergipe ve Alagoas'a kadar Brezilya'nın 26 eyaletine ve Federal Bölge'ye haritada dokun. 10'luk seviyeleri geç ya da Zor moda geçip yanan eyaletin adını yaz.", "howTo": ["Haritanın üstünde bir eyalet adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.", "Her seviyede 10 eyalet var: geçmek için 8'ini bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 27'sini de öğrenirsin.", "İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.", "Zor: bir eyalet yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Devlerle başla: Amazonas, Pará, Mato Grosso ve Minas Gerais.", "Kuzeydoğuda kıyı boyunca dokuz eyalet var: Maranhão'dan Bahia'ya doğru sırayla öğren.", "Federal Bölge, Goiás'ın içinde, Brasília'nın çevresindeki küçük karedir."], "faq": [["Brezilya'nın kaç eyaleti var?", "26 eyalet ve Federal Bölge; bu haritada toplam 27 yer."], ["En büyük eyalet hangisi? En küçüğü?", "En büyük eyalet Amazonas, en küçüğü Sergipe."], ["Brasília nerede?", "Federal Bölge'de, yani Goiás'ın çevrelediği küçük alanda."]]},
    "mapquiz-fr-departments": {"intro": "Fransa departmanları oyununu ücretsiz oyna: Nord ve Finistère'den Alpes-Maritimes ve Corse-du-Sud'a kadar anakara Fransa ve Korsika'nın 96 departmanına haritada dokun. İlk seviyelerde en büyük departmanlar gelir, sonrakilerde Paris çevresindeki küçükler; Zor modda bir departman yanar, sen de adını yazarsın.", "howTo": ["Haritanın üstünde bir departman adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.", "Her seviyede 10 departman var: geçmek için 8'ini bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 96'sını da öğrenirsin.", "İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.", "Zor: bir departman yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Önce kıyıyı ve sınırları öğren, sonra ortayı doldur.", "Paris çevresindeki departmanlar minicik: Paris, Hauts-de-Seine, Seine-Saint-Denis ve Val-de-Marne için yakınlaştır.", "Birçok departman adını nehirlerden alır: Loire, Seine ya da Garonne'u takip et."], "faq": [["Haritada kaç departman var?", "96: anakara Fransa ve Korsika'nın departmanları. 5 denizaşırı departman bu haritada yok."], ["En büyük departman hangisi? En küçüğü?", "Anakarada en büyüğü Gironde, en küçüğü Paris."], ["Adları yazabilir miyim?", "Evet, Zor modda: bir departman yanar, sen de adını yazarsın."]]},
    "mapquiz-de-states": {"intro": "Almanya eyaletleri oyununu ücretsiz oyna: kuzeyde Schleswig-Holstein'dan güneyde Bavyera'ya kadar Almanya'nın 16 eyaletine ve üç şehir eyaleti Berlin, Hamburg ve Bremen'e haritada dokun. Çabuk öğrenilen bir harita; sonra Zor moda geçip her adı yaz.", "howTo": ["Haritanın üstünde bir eyalet adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.", "Her seviyede 10 eyalet var: geçmek için 8'ini bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 16'sını da öğrenirsin.", "İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.", "Zor: bir eyalet yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Bavyera ile Baden-Württemberg güneyi paylaşır; Aşağı Saksonya kuzeybatıdaki büyük eyalettir.", "Üç şehir eyaleti küçüktür: Berlin, Brandenburg'un içindedir; Hamburg ve Bremen kuzeydedir.", "Saarland, Fransa sınırındaki küçük eyalettir."], "faq": [["Almanya'nın kaç eyaleti var?", "16."], ["En büyük eyalet hangisi? En küçüğü?", "En büyüğü Bavyera, en küçüğü Bremen."], ["Hangi eyaletler şehirdir?", "Berlin, Hamburg ve Bremen."]]},
    "mapquiz-it-regions": {"intro": "İtalya bölgeleri oyununu ücretsiz oyna: kuzeyde Aosta Vadisi ve Lombardiya'dan Sicilya ve Sardinya'ya kadar İtalya'nın 20 bölgesine haritada dokun. Çabuk öğrenilen bir harita; sonra Zor moda geçip yanan her bölgenin adını yaz.", "howTo": ["Haritanın üstünde bir bölge adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.", "Her seviyede 10 bölge var: geçmek için 8'ini bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 20'sini de öğrenirsin.", "İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.", "Zor: bir bölge yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Çizmeyi tepeden burnuna öğren: önce kuzey, sonra orta kesim (Toskana, Umbria, Marche, Lazio), sonra güney.", "İki büyük ada kendi başına birer bölgedir: Sicilya ve Sardinya.", "Küçük bölgeler: Aosta Vadisi, Molise ve Liguria; gerekirse yakınlaştır."], "faq": [["İtalya'nın kaç bölgesi var?", "20."], ["En büyük bölge hangisi? En küçüğü?", "En büyüğü Sicilya, en küçüğü Aosta Vadisi."], ["Adları yazabilir miyim?", "Evet, Zor modda: bir bölge yanar, sen de adını yazarsın."]]},
    "mapquiz-pl-voivodeships": {"intro": "Polonya voyvodalıkları oyununu ücretsiz oyna: Baltık kıyısındaki Batı Pomeranya ve Pomeranya'dan güneydeki Küçük Polonya ve Alt Karpatya'ya kadar Polonya'nın 16 voyvodalığına haritada dokun. Çabuk öğrenilen bir harita; sonra Zor moda geçip her adı yaz.", "howTo": ["Haritanın üstünde bir voyvodalık adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.", "Her seviyede 10 voyvodalık var: geçmek için 8'ini bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 16'sını da öğrenirsin.", "İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.", "Zor: bir voyvodalık yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."], "tips": ["Baltık kıyısında Batı Pomeranya, Pomeranya ve Varmiya-Mazurya var.", "Varşova'nın çevresindeki Mazovya en büyüğüdür; haritanın orta-doğusunda yer alır.", "Güneyde batıdan doğuya: Aşağı Silezya, Opole, Silezya, Küçük Polonya ve Alt Karpatya."], "faq": [["Polonya'nın kaç voyvodalığı var?", "16."], ["En büyük voyvodalık hangisi? En küçüğü?", "En büyüğü Mazovya, en küçüğü Opole."], ["Adları yazabilir miyim?", "Evet, Zor modda: bir voyvodalık yanar, sen de adını yazarsın."]]},
    "flags-capitals": {"intro": "Dünya başkentleri oyununu ücretsiz oyna: bir ülke ve bayrağı çıkar, sen de başkentini söylersin; Paris ve Tokyo'dan Vagadugu ve Ulan Batur'a kadar. Kolay ve Orta'da 4 şık var, Zor'da başkenti yazarsın ve 10 soruluk her seviye daha az tanıdık ülkeler getirir.", "howTo": ["Bir ülke ve bayrağı çıkar: başkentini bul. Kolay ve Orta'da 4 şık var; Zor'da yazarsın, yazarken öneriler çıkar.", "Her seviyede dünyanın dört bir yanından 10 ülke var: seviyeyi geçmek ve sonrakini açmak için 8'ini bil. İlk seviyelerde en bilinen ülkeler, sonrakilerde daha zor olanlar gelir.", "Üç hata seviyeyi bitirir. Seviyen kaydedilir, sonra kaldığın yerden devam edebilirsin.", "Öğret, başkentin ilk harfini verir ve 4 şıklı oyunda iki yanlış cevabı eler."], "tips": ["En büyük şehir olmayan başkentleri öğren: Kanberra (Sidney değil), Ottava (Toronto değil), Brasilia (Rio değil), Ankara (İstanbul değil), Abuja (Lagos değil).", "Birçok başkent ülkesiyle aynı adı taşır: Meksiko, Guatemala, Panama, Kuveyt, Singapur, Monako.", "Bölge bölge öğren: önce Avrupa (Avrupa başkentleri sayfasını dene), sonra Güney Amerika, sonra Afrika."], "faq": [["Kaç başkent var?", "Oyundaki 194 ülkenin her biri için bir tane; birkaç ülkenin birden fazla başkenti var ve oyun öbür adları da kabul eder."], ["Adları Türkçe yazabilir miyim?", "Evet: başkenti Türkçe ya da İngilizce yaz; yaygın yazımlar da kabul edilir."], ["Yalnızca Avrupa'yı soran bir sürüm var mı?", "Evet, Avrupa başkentleri oyunu yalnızca Avrupa ülkelerini sorar."]]},
    "flags-capitals-europe": {"intro": "Avrupa başkentleri oyununu ücretsiz oyna: bir Avrupa ülkesi ve bayrağı çıkar, sen de başkentini söylersin; Lizbon ve Madrid'den Moskova, Reykjavik ve Valletta'ya kadar. Kolay ve Orta'da 4 şık var, Zor'da başkenti yazarsın ve 10 soruluk her seviye daha zorlarını getirir.", "howTo": ["Bir ülke ve bayrağı çıkar: başkentini bul. Kolay ve Orta'da 4 şık var; Zor'da yazarsın, yazarken öneriler çıkar.", "Her seviyede Avrupa'dan 10 ülke var: seviyeyi geçmek ve sonrakini açmak için 8'ini bil. İlk seviyelerde en bilinen ülkeler, sonrakilerde daha zor olanlar gelir.", "Üç hata seviyeyi bitirir. Seviyen kaydedilir, sonra kaldığın yerden devam edebilirsin.", "Öğret, başkentin ilk harfini verir ve 4 şıklı oyunda iki yanlış cevabı eler."], "tips": ["Şaşırtanlar: İsviçre'nin başkenti Bern, Türkiye'nin Ankara, Malta'nın Valletta, Lihtenştayn'ın Vaduz.", "Komşuları birlikte öğren: Bratislava ile Viyana, Avrupa'nın birbirine en yakın başkentleridir; aralarında yalnızca 55 km kadar var.", "Kuzeyden güneye Baltık başkentleri: Tallinn, Riga, Vilnius."], "faq": [["Avrupa oyununda hangi ülkeler var?", "Avrupa ülkeleri ve çoğu bilgi yarışmasında olduğu gibi Türkiye ile Rusya."], ["İsviçre'nin başkenti neresi?", "Bern."], ["Adları yazabilir miyim?", "Evet, Zor'da: başkenti yaz, yazarken öneriler çıkar."]]},
    "wordsearch-kids": {
      intro:
        "Çocuklar için ücretsiz bir kelime avı: büyük harfler, günlük hayattan kısa kelimeler ve her kelimenin yanında bir resim. Böylece okumayı yeni öğrenenler bile ne arayacaklarını bilir. Evcil hayvanlar, çiftlik, meyveler, oyuncaklar, renkler ve taşıtlar gibi temalar var.",
      howTo: [
        "Aşağıdaki kelimelere bak. Her birinin yanında yardımcı bir resim var.",
        "Kelimeyi harflerin arasında bul, sonra parmağını üstünden kaydır ya da ilk harfine, sonra son harfine dokun.",
        "Bir kelimeyi bulunca parlar ve listeden çizilir. Hepsini bul, kazan!",
        "6 × 6'da yalnızca yatay, soldan sağa giden 4 kelime saklı. 8 × 8'de yatay ve dikey 6 kelime var.",
        "Takıldın mı? Öğret'e dokun, kaplumbağa Hops bir kelimenin nerede başladığını göstersin.",
      ],
      tips: [
        "6 × 6 tabloyla başla, kolay gelince 8 × 8'e geç.",
        "Önce kelimenin ilk harfini bul, sonra yanındaki harflere bak.",
        "Aramadan önce her kelimeyi yüksek sesle söyle ve resmini göster.",
        "Büyükler için: sürüklemeyi çocuğa bırakın, kelimeleri birlikte okuyarak yardım edin.",
      ],
      faq: [
        ["Bu kelime avı kaç yaş için?", "Okumayı öğrenen çocuklar için, aşağı yukarı 5 ile 9 yaş arası. 6 × 6 başlangıç için, 8 × 8 bir sonraki adım."],
        ["Üyelik gerekiyor mu?", "Hayır. Tarayıcıda hemen oynanır; indirme ve kayıt yok."],
        ["Tablette ya da telefonda oynanır mı?", "Evet. Tablo dokunmatik ekran için yapıldı, büyük harfleri sürüklemek kolay."],
        ["Hangi temalar var?", "Evcil hayvanlar, çiftlik, hayvanat bahçesi, deniz, meyveler, lezzetler, oyuncaklar, renkler, böcekler, gökyüzü ve taşıtlar; sekiz dilde."],
      ],
    },
  },
  fr: {
    "xmasquiz-newyear": {
      intro:
        "Un quiz du Nouvel An gratuit pour la soirée : 40 questions sur la façon dont le monde fête la nouvelle année (12 raisins en Espagne, 108 coups de cloche au Japon, assiettes cassées au Danemark), l'origine du calendrier, les porte-bonheur à table et la chimie des feux d'artifice. Mettez-le sur la télé et jouez en équipes, passez un téléphone, ou envoyez un lien pour que jusqu'à 8 amis répondent sur leur téléphone. Une petite horloge compte le temps jusqu'à votre minuit.",
      howTo: [
        "Touchez une des quatre réponses avant la fin de la barre : chaque bonne réponse vaut 100, plus jusqu'à 100 pour la rapidité.",
        "Après chaque question, la bonne réponse s'affiche avec une anecdote.",
        "Jouez en solo, passez le téléphone en mode Fête, ou choisissez En ligne pour que jusqu'à 8 personnes répondent en même temps sur leur téléphone.",
      ],
      tips: [
        "Affichez-le sur le plus grand écran et jouez en équipes : une personne touche la réponse choisie par l'équipe.",
        "Commencez une demi-heure avant minuit : une manche de 20 questions finit pile pour le compte à rebours.",
        "En ligne, tout le monde reçoit la même question en même temps, et les premières bonnes réponses rapportent un bonus.",
      ],
      faq: [
        ["Le quiz du Nouvel An est-il gratuit ?", "Oui. Gratuit dans le navigateur, sur mobile, tablette, ordinateur ou télé, sans téléchargement ni compte."],
        ["Peut-on jouer avec des amis qui ne sont pas là ?", "Oui. Choisissez En ligne et envoyez le lien : jusqu'à 8 personnes répondent en même temps, chacune dans sa langue."],
        ["Où lire les questions et les réponses ?", "Notre guide du quiz du Nouvel An a les 40 questions avec réponses, prêtes à lire à voix haute."],
      ],
    },
    "bingo-newyear": {
      intro:
        "Loto du Nouvel An gratuit : jouez en ligne avec ceux qui ne peuvent pas venir, ou organisez le tirage au réveillon avec l'annonce sur la télé et des cartons à imprimer. Boules dorées et cartons bleu nuit, 90 ou 75 boules et jusqu'à 8 joueurs en ligne.",
      howTo: [
        "Jouez contre Hops et des amis sur un appareil, ou choisissez En ligne et envoyez le lien (jusqu'à 8 joueurs).",
        "Cochez les numéros au fil du tirage ; en facile ils se cochent tout seuls.",
        "Criez quine ou carton plein. Pour la fête, mettez le tirage sur la télé et imprimez 6 cartons.",
      ],
      tips: [
        "En soirée, affichez le tirage sur le plus grand écran et laissez la voix annoncer les numéros.",
        "De petits lots pour la quine et le carton plein gardent tout le monde dans le jeu.",
        "Lancez une partie rapide à 23 h 45 pour couronner le gagnant juste avant minuit.",
      ],
      faq: [
        ["Le loto du Nouvel An est-il gratuit ?", "Oui. Gratuit dans le navigateur, sans argent, sans inscription ni téléchargement."],
        ["Peut-on imprimer des cartons ?", "Oui. Ouvrez le tirage et choisissez Imprimer : 6 cartons prêts pour la fête."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Des mots mêlés de la Saint-Valentin gratuits dans le navigateur : trouvez les mots doux, le dîner à deux, les douceurs et les cadeaux, chaque lettre sur un cœur en sucre. Quatre listes, des grilles facile, moyenne et difficile et une nouvelle à chaque partie.",
      howTo: ["Choisissez facile, moyen ou difficile : les grandes grilles cachent plus de mots dans plus de sens.", "Glissez sur les lettres d'un mot de la liste (ou touchez sa première et sa dernière lettre).", "Trouvez-les tous pour finir ; Indice montre où un mot commence."],
      tips: ["Cherchez d'abord les lettres rares : un Q, un Z ou une lettre double se repère vite.", "Les mots longs comme TENDRESSE se voient plus vite que les courts comme BAGUE.", "En difficile, les mots vont aussi à l'envers et en diagonale : regardez dans tous les sens."],
      faq: [["Les mots mêlés de la Saint-Valentin sont-ils gratuits ?", "Oui. C'est gratuit dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans téléchargement ni impression."], ["Peut-on jouer à deux ?", "Oui. Asseyez-vous côte à côte et cherchez chacun votre tour: l'un repère le mot, l'autre le trace."]],
    },
    "wordsearch-newyear": {
      intro:
        "Mots mêlés du Nouvel An gratuits dans le navigateur : trouvez minuit, les cotillons, le feu d'artifice et le repas. Quatre listes (réveillon, feu d'artifice, nouvelle année et repas), grilles facile, moyenne et difficile, et une nouvelle à chaque partie.",
      howTo: [
        "Choisissez facile, moyen ou difficile : les grandes grilles cachent plus de mots dans plus de directions.",
        "Glissez sur les lettres d'un mot de la liste (ou touchez la première et la dernière).",
        "Trouvez-les tous pour finir ; Indice montre où un mot commence.",
      ],
      tips: [
        "Cherchez d'abord les lettres rares : un Z, un X ou une lettre double se repère vite.",
        "Les mots longs comme COTILLONS se voient avant les courts.",
        "En difficile, les mots vont aussi à l'envers et en diagonale.",
      ],
      faq: [
        ["Les mots mêlés du Nouvel An sont-ils gratuits ?", "Oui. Gratuits dans le navigateur, sur mobile, tablette ou ordinateur, sans téléchargement ni impression."],
        ["Est-ce adapté aux enfants ?", "Oui. Facile a une petite grille avec des mots seulement à l'horizontale et à la verticale."],
      ],
    },
    "crossword-valentine": {
      intro:
        "Des mots croisés de la Saint-Valentin gratuits, avec des définitions sur Cupidon, les roses, les chocolats, les lettres d'amour et les petits noms. Chaque partie crée une grille neuve à partir d'une quarantaine de mots, sur une lettre d'amour en papier dentelle. Choisissez facile, moyen ou difficile, touchez une case et tapez.",
      howTo: ["Choisissez facile (5 mots), moyen (8) ou difficile (12).", "Touchez une case pour choisir un mot et lire sa définition ; touchez encore pour passer de l'horizontal au vertical.", "Tapez la réponse. Remplissez tout pour finir ; Indice montre une lettre si vous bloquez."],
      tips: ["Commencez par les mots courts : BISOU ou LUNE vous donnent des lettres pour les longs.", "Beaucoup de définitions parlent de cadeaux et de petits noms : pensez à ce qu'on écrit dans une carte.", "Apprends-moi montre la définition la plus facile à trouver maintenant."],
      faq: [["Les mots croisés de la Saint-Valentin sont-ils gratuits ?", "Oui. C'est gratuit dans le navigateur, sans inscription ni téléchargement, sur téléphone et ordinateur."], ["Peut-on les faire à deux ?", "Oui. L'un lit les définitions à voix haute et l'autre tape, ou échangez à chaque mot."], ["Y a-t-il une nouvelle grille à chaque fois ?", "Oui. Chaque partie choisit des mots de la liste de la Saint-Valentin et crée une grille neuve."]],
    },
    "crossword-christmas": {
      intro:
        "Mots croisés de Noël gratuits avec des définitions sur les rennes, la crèche, la bûche, le réveillon et le père Noël. Chaque partie construit une nouvelle grille avec plus de 40 mots de Noël, pour rejouer encore et encore. Choisissez facile, moyen ou difficile, touchez une case et tapez ; rien à télécharger.",
      howTo: [
        "Choisissez facile (5 mots), moyen (8) ou difficile (12).",
        "Touchez une case pour choisir un mot et lire sa définition ; touchez-la encore pour passer de horizontal à vertical.",
        "Tapez la réponse. Complétez tous les mots pour finir la grille ; Indice montre une lettre si vous bloquez.",
      ],
      tips: [
        "Commencez par les mots courts : GUI ou HOUX donnent des lettres pour les longs.",
        "Les définitions à trou (Bonhomme de ___) sont souvent les plus rapides.",
        "Apprends-moi montre la définition la plus facile à trouver à ce moment.",
      ],
      faq: [
        ["Les mots croisés de Noël sont-ils gratuits ?", "Oui. Ils sont gratuits dans le navigateur, sans inscription ni téléchargement, sur mobile et ordinateur."],
        ["Est-ce adapté aux enfants ?", "Oui. Facile compte cinq mots courts et les définitions conviennent à toute la famille."],
        ["Ai-je une nouvelle grille à chaque fois ?", "Oui. Chaque partie choisit des mots dans la liste de Noël et construit une grille neuve."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Des puzzles de Noël gratuits à partir de huit tableaux classiques : Les Chasseurs dans la neige de Bruegel, un marché de Noël à Vienne, le Réveillon de Carl Larsson, des patineurs à Central Park, Douce nuit et d'autres. Choisissez un tableau et un niveau (facile, moyen, difficile), puis glissez les pièces. Le titre et le peintre s'affichent sous le puzzle ; rien à télécharger.",
      howTo: [
        "Touchez Image pour choisir un tableau, puis une taille : facile (12 pièces), moyen (35) ou difficile (63).",
        "Glissez les pièces du plateau vers le puzzle ; une pièce bien placée s'emboîte seule.",
        "Terminez l'image pour gagner. Commencer par les bords, c'est la méthode classique.",
      ],
      tips: [
        "Triez d'abord les pièces de bord et montez le cadre.",
        "Regroupez par couleur : ciel, neige, manteaux, sapin de Noël.",
        "En facile et moyen, une ombre de l'image guide le placement.",
      ],
      faq: [
        ["Ces tableaux sont-ils libres d'usage ?", "Oui. Ils sont tous dans le domaine public : les peintres sont morts depuis longtemps et les images viennent des collections en accès libre des musées et de Wikimedia Commons."],
        ["Quels tableaux de Noël y a-t-il ?", "Douce nuit (Viggo Johansen), Les Chasseurs dans la neige (Bruegel), le marché de Noël Am Hof (Zajicek), Central Park en hiver (Currier & Ives), le Réveillon (Carl Larsson), les patineurs d'Avercamp, la foire de Noël de Strasbourg de Schweitzer et le Noël norvégien de Tidemand."],
        ["Peut-on faire la course avec un ami ?", "Oui. Choisissez En ligne et envoyez le lien : vous faites le même puzzle en même temps."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "Le Solitaire de Noël, c'est le Klondike classique en tenue de fête : une table vert sapin avec de la neige dans les coins et des dos de cartes emballés comme des cadeaux. Montez les quatre familles de l'As au Roi, gratuitement et sans téléchargement. Facile retourne une carte à la fois, moyen et difficile trois.",
      howTo: [
        "Placez les cartes sur les colonnes en alternant les couleurs, du Roi à l'As.",
        "Touchez la pioche pour retourner des cartes ; posez les As sur les fondations et montez chaque famille jusqu'au Roi.",
        "Gagnez en envoyant toutes les cartes sur les fondations. Annuler est toujours possible.",
      ],
      tips: [
        "Retournez d'abord les cartes face cachée : elles cachent celles qu'il vous faut.",
        "Ne remplissez une colonne vide qu'avec un Roi utile.",
        "Bloqué ? Apprends-moi montre un bon coup.",
      ],
      faq: [
        ["Est-ce le même jeu que le solitaire normal ?", "Oui, les règles sont celles du Klondike classique. Seuls la table et les dos des cartes sont aux couleurs de Noël."],
        ["Est-ce gratuit ?", "Oui, gratuit dans le navigateur sur téléphone, tablette et ordinateur, sans compte."],
        ["Y a-t-il un jeu de Noël pour toute la famille ?", "Essayez le Loto de Noël ou le Quiz de Noël : tout le monde joue en même temps, sur un téléphone ou en ligne."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "Le Mahjong de Noël, c'est le mahjong solitaire avec les tuiles empilées en sapin de Noël, une étoile dorée au sommet et des tranches rouges sur une nappe rouge. Associez les tuiles libres par paires jusqu'à ce que le sapin soit vide. Chaque partie peut être gagnée, c'est gratuit et rien à télécharger.",
      howTo: [
        "Touchez deux tuiles identiques libres : rien dessus et un côté libre à gauche ou à droite.",
        "Deux fleurs quelconques vont ensemble, de même que deux saisons.",
        "Videz tout le sapin pour gagner. Plus de coups ? Mélanger rebat les tuiles restantes.",
      ],
      tips: [
        "Travaillez du haut du sapin vers le bas : les étages supérieurs libèrent le plus de tuiles.",
        "Quand trois tuiles identiques sont libres, prenez la paire qui en libère une autre.",
        "Facile assombrit les tuiles qu'on ne peut pas encore prendre ; Apprends-moi montre une bonne paire.",
      ],
      faq: [
        ["Est-ce le même jeu que le mahjong solitaire normal ?", "Oui, les règles sont identiques. Les tuiles forment un sapin de Noël en trois tailles, sur une table de Noël."],
        ["Toutes les parties peuvent-elles être gagnées ?", "Oui. Chaque partie est construite à l'envers à partir d'un plateau vide, elle a donc toujours une solution."],
        ["Est-ce gratuit ?", "Oui, gratuit dans le navigateur sur téléphone, tablette et ordinateur, sans compte."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "Un jeu de dessin de Noël gratuit : quelqu'un dessine un mot de Noël (un renne, une boule à neige, le Père Noël coincé dans la cheminée) et les autres se dépêchent de deviner. Des mimes de Noël, mais avec un crayon. En ligne, chacun sur son téléphone, ou en se passant un téléphone à table. De 2 à 8 joueurs.",
      howTo: [
        "Choisissez Même appareil et passez-vous le téléphone, ou En ligne et envoyez le lien à la famille (les mots de Noël sont déjà choisis).",
        "Le dessinateur choisit un des trois mots de Noël : facile, moyen ou difficile, qui rapporte plus.",
        "Tout le monde tape ses propositions ; les lettres bien placées remplissent vos cases. Le premier à taper le mot gagne le tour, le dessinateur marque la moitié.",
      ],
      tips: [
        "Dessinez d'abord la forme, puis les détails : un triangle et une étoile disent déjà sapin de Noël.",
        "Pour les expressions longues, dessinez les parties dans l'ordre et laissez les autres reconstituer la phrase.",
        "Pour deviner, essayez d'abord le mot de Noël le plus évident, puis ses autres noms.",
      ],
      faq: [
        ["Comment jouer à un jeu de dessin de Noël ?", "Une personne dessine un mot de Noël sans lettres ni chiffres, les autres devinent. Ici le jeu choisit les mots, chronomètre chaque dessin et compte les points, en ligne ou sur un téléphone."],
        ["Est-ce comme les mimes de Noël ?", "Oui, mais on dessine au lieu de mimer. Idéal en famille, en visio et dans les soirées où tout le monde ne veut pas se lever."],
        ["La famille éloignée peut-elle jouer ?", "Oui. Choisissez En ligne, envoyez le lien, et jusqu'à 8 personnes dessinent et devinent depuis leur téléphone ou leur ordinateur."],
      ],
    },
    "scramble-christmas": {
      intro:
        "Un jeu gratuit de mots mélangés de Noël : remettez dans l'ordre des mots comme SAPIN, BUCHE, TRAINEAU et GUIRLANDE, un par un. Quatre listes de Noël (Noël, hiver, réveillon et atelier du Père Noël), trois niveaux de facile à difficile et de nouveaux mots à chaque partie, rien à imprimer.",
      howTo: [
        "Choisissez facile, moyen ou difficile. Chaque manche a 6 à 8 mots de Noël d'un même thème, et le thème est votre indice.",
        "Touchez les lettres dans l'ordre pour former le mot ; touchez une lettre placée pour la renvoyer.",
        "Trouvez tous les mots pour finir. Aller vite garde le combo ; un indice place la lettre suivante.",
      ],
      tips: [
        "Cherchez d'abord les fins courantes comme -EAU, -ES ou -ON.",
        "Lisez les lettres à voix haute : les entendre aide à voir le mot.",
        "Le niveau facile montre la première lettre, idéal pour les petits.",
      ],
      faq: [
        ["Existe-t-il des mots mélangés de Noël à imprimer ?", "Ce jeu se joue à l'écran et donne de nouveaux mots à chaque fois. Pour une liste avec solutions, voyez notre guide de mots mélangés de Noël avec 30 énigmes."],
        ["Est-ce adapté aux enfants ?", "Le niveau facile utilise des mots courts et montre la première lettre ; le difficile a de longs mots pour les grands."],
        ["Peut-on faire la course ?", "Oui. Choisissez En ligne et envoyez le lien : tout le monde remet les mêmes mots en ordre en même temps."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Loto de Noël gratuit : jouez en ligne en famille où que vous soyez, contre Hops et ses amis, ou ouvrez le Tirage pour un loto de Noël à la maison avec des cartons à imprimer. Choisissez 90 ou 75 boules, marquez les numéros et criez le premier à chaque gain.",
      howTo: [
        "Choisissez 90 ou 75 boules et la vitesse.",
        "Marquez les numéros tirés et criez le premier chaque gain : quine, double quine, carton plein.",
        "Pour jouer à table, choisissez Tirage, imprimez six cartons de Noël et affichez le tableau sur la télé.",
      ],
      tips: [
        "Laissez le plus jeune toucher Boule suivante : c'est son rôle préféré.",
        "De petits lots pour chaque quine gardent tout le monde en jeu jusqu'au carton plein.",
      ],
      faq: [
        ["Comment jouer au loto de Noël ?", "Comme un loto classique : chacun son carton, on tire les boules une à une et le premier à faire une quine ou carton plein gagne. Ici aux couleurs de Noël, en ligne ou à la maison."],
        ["Peut-on imprimer des cartons de loto de Noël ?", "Oui. En mode Tirage, touchez Imprimer 6 cartons et animez la partie depuis le téléphone, la tablette ou la télé."],
      ],
    },
    "bingo-caller": {
      intro:
        "Tirage de loto en ligne gratuit : tirez les boules une à une, voyez tous les numéros sortis sur le tableau, faites lire chaque numéro à voix haute et imprimez des cartons. Pour le loto à 90 boules et le bingo à 75, sur téléphone, tablette, ordinateur ou télé.",
      howTo: [
        "Choisissez 90 ou 75 boules.",
        "Touchez Boule suivante à chaque tirage, ou activez Tirage auto et la vitesse.",
        "Vérifiez le carton gagnant sur le tableau où les numéros sortis sont allumés. Nouvelle partie remet les boules.",
      ],
      tips: [
        "Affichez l'écran sur la télé pour que tous voient le tableau.",
        "Activez Lire à voix haute pour que l'animateur joue aussi.",
      ],
      faq: [
        ["À quoi sert un tirage de loto en ligne ?", "Il tire les numéros au hasard, les affiche sur un tableau et les annonce à voix haute, pour un loto en famille, en classe ou en association."],
        ["Les cartons sont-ils gratuits ?", "Oui. Touchez Imprimer 6 cartons ; recommencez pour en avoir plus, chaque carton est différent."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "Des mots mêlés de Noël gratuits en ligne : trouvez des mots de Noël comme traîneau, renne, bûche, guirlande et réveillon cachés à l'horizontale, à la verticale et en diagonale. Quatre listes (Noël, hiver, repas de Noël et atelier du Père Noël), trois tailles de Facile à Difficile et une nouvelle grille à chaque partie, sans rien imprimer.",
      howTo: [
        "Choisissez Facile, Moyen ou Difficile. Chaque grille cache 8 à 14 mots d'un thème de Noël.",
        "Glissez sur un mot, ou touchez sa première et sa dernière lettre. Les mots vont à l'horizontale, à la verticale, en diagonale et, en Difficile, à l'envers.",
        "Trouvez tous les mots de la liste. Plus vous êtes rapide, plus la série dure et plus vous marquez.",
      ],
      tips: [
        "Cherchez d'abord les lettres rares : le Q de PAQUET ou le double S de CHAUSSETTE ressortent.",
        "Les mots longs comme GUIRLANDE se repèrent mieux au début.",
        "Bloqué ? Un indice allume la première lettre d'un mot manquant.",
      ],
      faq: [
        ["Existe-t-il des mots mêlés de Noël à imprimer ?", "Ceux-ci se jouent à l'écran et une nouvelle grille est créée à chaque fois, donc on n'en manque jamais. Gratuit sur téléphone, tablette et ordinateur."],
        ["Est-ce adapté aux enfants ?", "Facile utilise des mots courts sur une petite grille, parfait pour les enfants ; Difficile est un vrai défi pour les adultes."],
        ["Quels mots de Noël y trouve-t-on ?", "Noël (sapin, étoile, lutin), l'hiver (neige, écharpe, luge), le repas de Noël (bûche, dinde, papillote) et l'atelier du Père Noël."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Quiz films de Noël avec réponses : 24 questions sur les films de Noël que tout le monde regarde, de Maman, j'ai raté l'avion et Elfe au Pôle Express, Klaus ou Piège de cristal. Quatre réponses, un chrono pour les bonus, mode Soirée en famille ou en ligne jusqu'à 8.",
      howTo: [
        "Touchez l'une des quatre réponses avant la fin du chrono : 100 points par bonne réponse, plus jusqu'à 100 pour la vitesse.",
        "Après chaque question, la bonne réponse s'affiche, souvent avec une anecdote.",
        "Jouez en solo, à tour de rôle sur un téléphone en mode Soirée, ou En ligne jusqu'à 8 en même temps.",
      ],
      tips: [
        "Lisez les quatre réponses avant de toucher.",
        "Dites-le à voix haute : ça aide la mémoire.",
        "Envie de tout ? La page principale du Quiz de Noël a tous les thèmes.",
      ],
      faq: [
        ["Quelles sont de bonnes questions sur les films de Noël ?", "Où s'envole la famille de Kevin dans Maman, j'ai raté l'avion (Paris), qui joue Buddy dans Elfe (Will Ferrell), le métier de Jesper dans Klaus (facteur) : elles sont toutes ici, avec 21 autres."],
        ["Peut-on jouer ensemble ?", "Oui : le mode Soirée fait passer un téléphone autour de la table, et En ligne jusqu'à 8 personnes jouent depuis leur téléphone avec un lien."],
        ["Est-ce gratuit ?", "Oui, gratuit dans le navigateur de tout téléphone, tablette ou ordinateur, sans compte ni téléchargement."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Devinettes de Noël avec réponses : 25 devinettes « Qui suis-je ? » sur ce qu'on voit à Noël, du sapin et de la chaussette au bonhomme de neige, à la cheminée et au calendrier de l'Avent. Quatre réponses au choix, pour petits et grands.",
      howTo: [
        "Touchez l'une des quatre réponses avant la fin du chrono : 100 points par bonne réponse, plus jusqu'à 100 pour la vitesse.",
        "Après chaque question, la bonne réponse s'affiche, souvent avec une anecdote.",
        "Jouez en solo, à tour de rôle sur un téléphone en mode Soirée, ou En ligne jusqu'à 8 en même temps.",
      ],
      tips: [
        "Lisez les quatre réponses avant de toucher.",
        "Dites-le à voix haute : ça aide la mémoire.",
        "Envie de tout ? La page principale du Quiz de Noël a tous les thèmes.",
      ],
      faq: [
        ["Quelles devinettes de Noël pour les enfants ?", "« J'ai une carotte pour nez, du charbon pour yeux, et je disparais quand le soleil revient » (un bonhomme de neige) est une favorite. Il y en a 25 ici, à quatre réponses."],
        ["Peut-on jouer ensemble ?", "Oui : le mode Soirée fait passer un téléphone autour de la table, et En ligne jusqu'à 8 personnes jouent depuis leur téléphone avec un lien."],
        ["Est-ce gratuit ?", "Oui, gratuit dans le navigateur de tout téléphone, tablette ou ordinateur, sans compte ni téléchargement."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "Un quiz emoji de Noël : devinez le film ou la chanson de Noël à partir de trois ou quatre emojis, comme une maison, un garçon et un avion pour Maman, j'ai raté l'avion. 15 énigmes à quatre réponses, en solo, à plusieurs sur un téléphone ou en ligne jusqu'à 8.",
      howTo: [
        "Touchez l'une des quatre réponses avant la fin du chrono : 100 points par bonne réponse, plus jusqu'à 100 pour la vitesse.",
        "Après chaque question, la bonne réponse s'affiche, souvent avec une anecdote.",
        "Jouez en solo, à tour de rôle sur un téléphone en mode Soirée, ou En ligne jusqu'à 8 en même temps.",
      ],
      tips: [
        "Lisez les quatre réponses avant de toucher.",
        "Dites-le à voix haute : ça aide la mémoire.",
        "Envie de tout ? La page principale du Quiz de Noël a tous les thèmes.",
      ],
      faq: [
        ["Qu'est-ce qu'un quiz emoji de Noël ?", "On voit quelques emojis et on devine le film ou la chanson de Noël. 🔔🔔🛷, c'est Jingle Bells ; 🏠👦🧳✈️, c'est Maman, j'ai raté l'avion."],
        ["Peut-on jouer ensemble ?", "Oui : le mode Soirée fait passer un téléphone autour de la table, et En ligne jusqu'à 8 personnes jouent depuis leur téléphone avec un lien."],
        ["Est-ce gratuit ?", "Oui, gratuit dans le navigateur de tout téléphone, tablette ou ordinateur, sans compte ni téléchargement."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "Le solitaire 3 cartes, c'est le Klondike classique où la pioche retourne trois cartes à la fois et où seule celle du dessus se joue. C'est la façon traditionnelle de jouer, et un vrai cran au-dessus du tirage par une. Jouez gratuitement, sans inscription ni téléchargement, sur téléphone ou ordinateur : chaque donne de cette page a été vérifiée par un solveur, toutes les parties sont gagnables.",
      howTo: [
        "Montez les 52 cartes sur les quatre fondations en haut, de l'As au Roi, couleur par couleur.",
        "Sur les sept colonnes, descendez en alternant les couleurs (un 9 rouge sur un 10 noir). Une suite de cartes visibles se déplace d'un bloc, et seul un Roi peut occuper une colonne vide.",
        "Touchez la pioche pour retourner trois cartes. Seule celle du dessus est jouable ; une fois jouée, celle d'en dessous se libère.",
        "Quand la pioche est vide, touchez son emplacement pour retourner le talon et repasser autant de fois que vous voulez.",
        "Moyen propose les donnes en tirage par trois les plus abordables ; Difficile, celles qui ont donné le plus de fil à retordre au solveur. L'annulation est toujours là, et Apprends-moi demande à Hops un bon coup et son explication.",
      ],
      tips: [
        "Apprenez la pioche : en tirant par trois, vous voyez une carte sur trois, et les mêmes reviennent à chaque passage tant que vous n'en jouez pas une du talon. Jouer une seule carte du talon décale tout l'ordre et rend d'autres cartes accessibles.",
        "Avant de retourner la pioche, jouez tous les coups utiles sur la table. Une carte libérée dans une colonne peut accueillir la carte du talon qu'il vous faut.",
        "Ne videz une colonne que si un Roi est prêt à s'y installer.",
        "N'envoyez pas les petites cartes aux fondations trop vite : un 3 ou un 4 sur la table est parfois la seule place pour une carte du talon de l'autre couleur.",
        "Retournez en priorité les cartes cachées des colonnes les plus longues : c'est là que dorment le plus de cartes bloquées.",
        "Avec deux Rois au choix pour une colonne vide, prenez celui qui libère le plus de cartes, ou celui dont la Dame de l'autre couleur est déjà visible.",
      ],
      faq: [
        ["Qu'est-ce que le solitaire 3 cartes ?", "C'est le Klondike joué avec un tirage par trois : chaque touche sur la pioche retourne trois cartes, et seule celle du dessus est jouable. On dit aussi solitaire tirage 3."],
        ["Est-ce plus difficile que le tirage par une ?", "Oui. À chaque passage, vous n'atteignez qu'une carte sur trois, donc il faut bien plus planifier. Ici, chaque donne en tirage par trois a été résolue par un ordinateur avant de vous être proposée."],
        ["Combien de fois peut-on repasser la pioche ?", "Autant que vous voulez. Quand la pioche est vide, touchez son emplacement pour retourner le talon."],
        ["Où jouer au tirage par une ?", "Sur la page principale du Solitaire : Facile et la partie du jour retournent une carte à la fois."],
        ["Le solitaire 3 cartes est-il gratuit ?", "Oui, entièrement gratuit et sans inscription. Il se joue dans le navigateur d'un téléphone, d'une tablette ou d'un ordinateur, sans rien télécharger."],
        ["Qu'est-ce que le triple solitaire ?", "Certains sites appellent ainsi le solitaire 3 cartes, parce que la pioche retourne trois cartes à la fois. Les règles sont celles du Klondike : quatre fondations, sept colonnes et des suites en couleurs alternées."],
        ["Toutes les parties de solitaire 3 cartes sont-elles gagnables ?", "Pas dans un jeu mélangé au hasard : certaines donnes en tirage par trois sont impossibles. Ici, chaque donne est d'abord résolue par un ordinateur, donc une solution existe toujours."],
      ],
    },
    "spider-4-suits": {
      intro:
        "Le Spider Solitaire 4 couleurs est la version experte du Spider : les quatre couleurs, deux jeux, dix colonnes, et seules les suites d'une même couleur se déplacent ensemble. Il faut de la patience et beaucoup d'annulations, et toutes les donnes à 4 couleurs ne sont pas gagnables : c'est ce qui rend chaque victoire si savoureuse.",
      howTo: [
        "On distribue 104 cartes : 54 sur dix colonnes, avec seulement la dernière de chacune visible, et 50 restent dans la pioche pour cinq distributions de plus.",
        "Posez n'importe quelle carte sur une carte de valeur juste au-dessus, quelle que soit sa couleur. Un 7 de cœur peut aller sur un 8 de trèfle.",
        "Seule une suite ordonnée d'une même couleur se déplace en bloc. Les suites mélangées se défont carte par carte.",
        "Complétez une suite du Roi à l'As dans une seule couleur et elle quitte la table. Retirez les huit pour gagner.",
        "Touchez la pioche pour donner une carte sur chaque colonne (impossible s'il y a une colonne vide). Les boutons de niveau passent de 1 à 2 ou 4 couleurs à tout moment.",
      ],
      tips: [
        "Construisez dans la même couleur dès que vous avez le choix. Une suite de même couleur se déplace ; une suite mélangée reste bloquée.",
        "Les colonnes vides sont votre meilleur outil : servez-vous-en pour déplacer des suites et retourner des cartes avant de les remplir pour de bon.",
        "Attaquez d'abord les colonnes qui cachent le plus de cartes retournées ; elles gardent celles dont vous aurez besoin.",
        "Avant de distribuer une nouvelle rangée, rangez la table : chaque distribution pose une carte sur chaque colonne et peut recouvrir une suite presque finie.",
        "À 4 couleurs, tentez une piste et annulez si elle ne mène nulle part. Ici, l'annulation est illimitée.",
      ],
      faq: [
        ["Le Spider 4 couleurs est-il difficile ?", "C'est le niveau le plus dur du Spider. Avec quatre couleurs, la plupart des suites sont mélangées et vous avez beaucoup moins de coups. Les bons joueurs gagnent une bonne partie des donnes, mais pas toutes."],
        ["Toutes les parties à 4 couleurs sont-elles gagnables ?", "Non. Certaines donnes à 4 couleurs n'ont aucune solution. Si vous êtes bloqué après avoir essayé plusieurs pistes avec l'annulation, lancez une nouvelle partie."],
        ["Quelle différence entre 1, 2 et 4 couleurs ?", "Le nombre de couleurs dans les deux jeux. À 1 couleur, toutes les cartes sont des piques et chaque suite se déplace ; à 4 couleurs, il faut construire avec soin dans la même couleur pour déplacer quoi que ce soit."],
        ["Est-ce gratuit ?", "Oui. Jouez au Spider Solitaire 4 couleurs gratuitement dans le navigateur, sur mobile, tablette ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    "spider-1-suit": {
      intro:
        "Le Spider Solitaire 1 couleur est la version détente du Spider : deux jeux composés uniquement de piques, donc chaque suite que vous construisez peut se déplacer. C'est la meilleure façon d'apprendre le Spider, et presque toutes les parties sont gagnables.",
      howTo: [
        "On distribue 104 piques : 54 sur dix colonnes (seule la dernière est visible) et 50 restent dans la pioche pour cinq distributions de plus.",
        "Posez n'importe quelle carte sur la carte de valeur juste au-dessus. Avec une seule couleur, chaque suite ordonnée se déplace d'un bloc.",
        "Complétez une suite du Roi à l'As et elle quitte la table. Retirez les huit pour gagner.",
        "Touchez la pioche pour donner une nouvelle carte sur chaque colonne. Impossible tant qu'une colonne est vide.",
        "Quand vous voulez plus de défi, passez à 2 ou 4 couleurs avec les boutons de niveau.",
      ],
      tips: [
        "Libérez d'abord les cartes retournées : chacune que vous découvrez vous ouvre de nouvelles options.",
        "Une colonne vide vous permet de couper une longue suite et de la reconstruire à un meilleur endroit.",
        "Posez chaque carte sur la plus haute possible : un 6 sur un 7 vaut mieux qu'un 6 qui traîne.",
        "Jouez tous vos coups avant de distribuer une nouvelle rangée ; chaque distribution tombe sur toutes les colonnes.",
      ],
      faq: [
        ["Le Spider 1 couleur est-il facile ?", "C'est le niveau le plus facile du Spider et le meilleur pour débuter. Il faut quand même réfléchir, mais presque toutes les parties se gagnent."],
        ["Que veut dire 1 couleur au Spider Solitaire ?", "Que les deux jeux ne contiennent que des piques : pas besoin de surveiller les couleurs, toute suite ordonnée se déplace."],
        ["Comment gagner au Spider Solitaire ?", "En complétant huit suites du Roi à l'As. Chaque suite terminée quitte la table, et vous gagnez quand la table est vide."],
        ["Puis-je jouer aux versions plus difficiles ?", "Oui. Choisissez 2 ou 4 couleurs avec les boutons au-dessus de la table, ou ouvrez la page du Spider Solitaire 4 couleurs."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Des mots mêlés difficiles, pour quand les grilles habituelles ne suffisent plus. Difficile propose des grilles de 12×12 avec des mots dans les huit directions, y compris à l'envers ; Expert passe à 14×14, avec des mots plus longs, une grille faite des lettres des mots cachés eux-mêmes et des leurres qui commencent un mot puis partent ailleurs.",
      howTo: [
        "Trouvez dans la grille tous les mots de la liste. Ils peuvent être horizontaux, verticaux, en diagonale et à l'envers.",
        "Faites glisser le doigt sur un mot pour l'entourer, ou touchez sa première lettre puis la dernière.",
        "Difficile : grille de 12×12, 11 mots. Expert : 14×14, 12 mots de quatre lettres ou plus.",
        "En Expert, méfiez-vous des leurres : les premières lettres d'un vrai mot, posées dans une autre direction puis interrompues. Vérifiez le mot entier avant de glisser.",
        "Vous avez trois indices par partie, et Apprends-moi fait expliquer à Hops quel mot est le plus facile à repérer, et pourquoi.",
      ],
      tips: [
        "Cherchez la lettre la plus rare du mot, pas la première. En Expert, la grille est faite des lettres des mots cachés, donc les premières lettres courantes sont partout.",
        "Pensez à l'envers : lisez les deux dernières lettres d'un mot comme une paire, car beaucoup se cachent de droite à gauche ou de bas en haut.",
        "Balayez la grille avec méthode, ligne par ligne ou colonne par colonne, au lieu de sauter d'un coin à l'autre.",
        "Les lettres doubles (comme LL, SS ou EE) se repèrent mieux que les lettres seules. Commencez par elles.",
      ],
      faq: [
        ["Qu'est-ce qui rend des mots mêlés difficiles ?", "Une grille plus grande, plus de mots, des mots dans les huit directions et à l'envers, et des lettres qui ressemblent à de vrais mots. Le niveau Expert cumule tout cela."],
        ["Dans combien de directions vont les mots ?", "Huit : de gauche à droite, de droite à gauche, vers le haut, vers le bas et les quatre diagonales."],
        ["Que sont les leurres ?", "En Expert, quelques faux départs sont glissés dans la grille : le début d'un vrai mot, interrompu. Ils rendent la recherche par la première lettre bien plus dure."],
        ["Est-ce gratuit ?", "Oui. Les mots mêlés difficiles sont gratuits dans le navigateur, sur mobile ou ordinateur, sans téléchargement ni compte."],
      ],
    },
    "mapquiz-europe": {"intro": "Jouez gratuitement au quiz des pays d'Europe : touchez les 46 pays d'Europe sur la carte, de la Russie et la Turquie jusqu'aux micro-États, le Vatican, Saint-Marin, Monaco, le Liechtenstein et Andorre. Commencez par les grands pays et descendez vers les petits, niveau par niveau, ou passez en Difficile et tapez le nom du pays qui s'allume.", "howTo": ["La carte montre l'Europe. Le nom d'un pays s'affiche au-dessus : touchez ce pays. Vous avez 3 essais par pays.", "Chaque niveau compte 10 pays : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands pays, les suivants les plus petits.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les tout petits pays ont un cercle à toucher.", "Difficile : un pays s'allume et vous tapez son nom. Apprends-moi trace un cercle autour de la zone où chercher."], "tips": ["Apprenez d'abord les grands : la Russie, l'Ukraine, la France, l'Espagne, la Suède, l'Allemagne, la Finlande, la Norvège et la Pologne couvrent l'essentiel de la carte.", "Les Balkans sont la partie difficile : du nord-ouest vers le sud, la Slovénie, la Croatie, la Bosnie-Herzégovine, la Serbie, le Monténégro, la Macédoine du Nord et l'Albanie, puis la Grèce.", "Zoomez pour les micro-États : Saint-Marin et le Vatican sont à l'intérieur de l'Italie, Monaco sur la côte française, le Liechtenstein entre la Suisse et l'Autriche, Andorre entre la France et l'Espagne."], "faq": [["Combien de pays compte la carte de l'Europe ?", "46, dont la Russie, la Turquie et Chypre, ainsi que les micro-États comme le Vatican et Monaco."], ["Quels sont les plus petits pays d'Europe ?", "Le Vatican, Monaco, Saint-Marin, le Liechtenstein, Malte et Andorre. Sur la carte, ils ont un cercle à toucher."], ["Peut-on taper les noms à la place ?", "Oui : en Difficile, un pays s'allume et vous tapez son nom, avec des suggestions pendant la saisie."]]},
    "mapquiz-africa": {"intro": "Jouez gratuitement au quiz des pays d'Afrique : touchez les 54 pays d'Afrique sur la carte, de l'Algérie, la plus grande, aux États insulaires des Seychelles, de Maurice et du Cap-Vert. Les niveaux commencent par les plus grands pays et passent ensuite aux petits ; en Difficile, un pays s'allume et vous tapez son nom.", "howTo": ["La carte montre l'Afrique. Le nom d'un pays s'affiche au-dessus : touchez ce pays. Vous avez 3 essais par pays.", "Chaque niveau compte 10 pays : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands pays, les suivants les plus petits.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les tout petits pays ont un cercle à toucher.", "Difficile : un pays s'allume et vous tapez son nom. Apprends-moi trace un cercle autour de la zone où chercher."], "tips": ["Servez-vous des côtes : sur la Méditerranée, le Maroc, l'Algérie, la Tunisie, la Libye et l'Égypte ; dans la Corne de l'Afrique, l'Érythrée, Djibouti et la Somalie.", "L'Afrique de l'Ouest concentre le plus de petits pays côte à côte : suivez la côte du Sénégal et de la Gambie jusqu'au Nigéria et au Cameroun.", "Six pays sont des îles : le Cap-Vert, Sao Tomé-et-Principe, les Comores, Madagascar, Maurice et les Seychelles."], "faq": [["Combien y a-t-il de pays en Afrique ?", "54, et ils sont tous sur cette carte."], ["Quel est le plus grand pays d'Afrique ?", "L'Algérie, suivie de la RD Congo et du Soudan."], ["Quel pays africain se trouve à l'intérieur d'un autre ?", "Le Lesotho est entièrement entouré par l'Afrique du Sud, et la Gambie est entourée par le Sénégal, à l'exception de sa côte."]]},
    "mapquiz-asia": {"intro": "Jouez gratuitement au quiz des pays d'Asie : touchez les 48 pays d'Asie sur la carte, de la Turquie et du Moyen-Orient à la Chine, l'Inde, le Japon et l'Indonésie, sans oublier les petits comme Singapour, Bahreïn et les Maldives. Réussissez des niveaux de 10 pays ou tapez les noms en Difficile.", "howTo": ["La carte montre l'Asie. Le nom d'un pays s'affiche au-dessus : touchez ce pays. Vous avez 3 essais par pays.", "Chaque niveau compte 10 pays : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands pays, les suivants les plus petits.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les tout petits pays ont un cercle à toucher.", "Difficile : un pays s'allume et vous tapez son nom. Apprends-moi trace un cercle autour de la zone où chercher."], "tips": ["Prenez vos repères avec la Chine, l'Inde et la Russie, puis placez les pays autour.", "Les cinq pays en « -stan » d'Asie centrale sont regroupés au nord de l'Afghanistan : le Kazakhstan, l'Ouzbékistan, le Turkménistan, le Kirghizistan et le Tadjikistan.", "L'Asie du Sud-Est, ce sont surtout des péninsules et des îles : le Myanmar, la Thaïlande, le Laos, le Cambodge et le Vietnam sur le continent ; la Malaisie, l'Indonésie, les Philippines, Brunei, Singapour et le Timor oriental en mer."], "faq": [["Combien de pays compte la carte de l'Asie ?", "48, dont la Russie et la Turquie, qui se trouvent en partie en Europe."], ["Quels sont les plus petits pays d'Asie ?", "Les Maldives, Singapour et Bahreïn ; zoomez et touchez leur cercle."], ["Y a-t-il aussi une carte du Moyen-Orient ?", "Oui, le Moyen-Orient a sa propre carte avec 16 pays."]]},
    "mapquiz-middle-east": {"intro": "Jouez gratuitement avec la carte du Moyen-Orient : touchez les 16 pays du Moyen-Orient, de l'Égypte et de la Turquie à l'Iran, l'Arabie saoudite, le Yémen et les pays du Golfe. C'est une carte courte, idéale pour être bouclée en quelques minutes, et le mode Difficile vous demande de taper chaque nom.", "howTo": ["La carte montre le Moyen-Orient. Le nom d'un pays s'affiche au-dessus : touchez ce pays. Vous avez 3 essais par pays.", "Chaque niveau compte 10 pays : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands pays, les suivants les plus petits.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les tout petits pays ont un cercle à toucher.", "Difficile : un pays s'allume et vous tapez son nom. Apprends-moi trace un cercle autour de la zone où chercher."], "tips": ["Commencez par les quatre grands : l'Arabie saoudite, l'Iran, l'Égypte et la Turquie.", "Autour du Golfe, du nord au sud : le Koweït, Bahreïn (une île, zoomez), le Qatar, les Émirats arabes unis et Oman.", "Le long de la côte méditerranéenne, du nord au sud : la Syrie, le Liban et la Palestine, avec la Jordanie à l'intérieur des terres."], "faq": [["Quels pays figurent sur la carte du Moyen-Orient ?", "L'Arabie saoudite, Bahreïn, Chypre, l'Égypte, les Émirats arabes unis, l'Irak, l'Iran, la Jordanie, le Koweït, le Liban, Oman, la Palestine, le Qatar, la Syrie, la Turquie et le Yémen."], ["Quel est le plus petit pays de la carte ?", "Bahreïn, une île du Golfe ; il a un cercle à toucher."], ["Combien de temps dure un niveau ?", "Environ une minute : 10 pays, 3 essais chacun."]]},
    "mapquiz-north-america": {"intro": "Jouez gratuitement avec la carte de l'Amérique du Nord : touchez les 23 pays d'Amérique du Nord, le Canada, les États-Unis et le Mexique, les sept pays d'Amérique centrale et les États insulaires des Caraïbes. Zoomez sur les petites îles, réussissez des niveaux de 10 pays ou tapez les noms en Difficile.", "howTo": ["La carte montre l'Amérique du Nord. Le nom d'un pays s'affiche au-dessus : touchez ce pays. Vous avez 3 essais par pays.", "Chaque niveau compte 10 pays : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands pays, les suivants les plus petits.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les tout petits pays ont un cercle à toucher.", "Difficile : un pays s'allume et vous tapez son nom. Apprends-moi trace un cercle autour de la zone où chercher."], "tips": ["Le Canada, les États-Unis et le Mexique sont faciles ; les points se gagnent en Amérique centrale et dans les Caraïbes.", "L'Amérique centrale va du Guatemala et du Belize jusqu'au Panama.", "Les îles des Caraïbes sont minuscules sur cette carte : zoomez, ou jouez avec la carte Amérique centrale et Caraïbes pour les voir de plus près."], "faq": [["Combien y a-t-il de pays en Amérique du Nord ?", "23 pays indépendants, du Canada à Trinité-et-Tobago."], ["L'Amérique centrale fait-elle partie de l'Amérique du Nord ?", "Oui, avec les îles des Caraïbes."], ["Le Groenland est-il sur la carte ?", "Il est affiché, mais jamais demandé, car il fait partie du royaume du Danemark."]]},
    "mapquiz-central-america": {"intro": "Jouez gratuitement avec la carte de l'Amérique centrale et des Caraïbes : touchez les 7 pays d'Amérique centrale et les 13 États insulaires des Caraïbes sur une carte rapprochée, du Guatemala au Panama et des Bahamas à Trinité-et-Tobago.", "howTo": ["La carte montre l'Amérique centrale et les Caraïbes. Le nom d'un pays s'affiche au-dessus : touchez ce pays. Vous avez 3 essais par pays.", "Chaque niveau compte 10 pays : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands pays, les suivants les plus petits.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les tout petits pays ont un cercle à toucher.", "Difficile : un pays s'allume et vous tapez son nom. Apprends-moi trace un cercle autour de la zone où chercher."], "tips": ["L'Amérique centrale du nord au sud : le Guatemala et le Belize, El Salvador et le Honduras, le Nicaragua, le Costa Rica, le Panama.", "Les grandes îles d'abord : Cuba, la Jamaïque et Hispaniola, que se partagent Haïti (à l'ouest) et la République dominicaine (à l'est).", "Les petites îles forment une chaîne vers le sud-est : Saint-Christophe-et-Niévès, Antigua-et-Barbuda, la Dominique, Sainte-Lucie, Saint-Vincent-et-les-Grenadines et la Grenade, avec la Barbade un peu à l'est et Trinité-et-Tobago près du Venezuela."], "faq": [["Combien y a-t-il de pays en Amérique centrale ?", "7 : le Belize, le Costa Rica, El Salvador, le Guatemala, le Honduras, le Nicaragua et le Panama."], ["Combien y a-t-il de pays insulaires dans les Caraïbes ?", "13 États insulaires indépendants, tous sur cette carte."], ["Quel est le plus grand pays des Caraïbes ?", "Cuba."]]},
    "mapquiz-south-america": {"intro": "Jouez gratuitement au quiz des pays d'Amérique du Sud : touchez les 12 pays d'Amérique du Sud sur la carte, de la Colombie et du Venezuela au nord jusqu'au Chili et à l'Argentine au sud. Ils s'apprennent vite, et le mode Difficile vous demande de taper chaque nom.", "howTo": ["La carte montre l'Amérique du Sud. Le nom d'un pays s'affiche au-dessus : touchez ce pays. Vous avez 3 essais par pays.", "Chaque niveau compte 10 pays : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands pays, les suivants les plus petits.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les tout petits pays ont un cercle à toucher.", "Difficile : un pays s'allume et vous tapez son nom. Apprends-moi trace un cercle autour de la zone où chercher."], "tips": ["En descendant la côte ouest : la Colombie, l'Équateur, le Pérou, le Chili.", "Le long de la côte nord, d'ouest en est : le Venezuela, le Guyana, le Suriname (la Guyane, juste à côté, est française).", "La Bolivie et le Paraguay sont les deux pays sans accès à la mer ; l'Uruguay se trouve entre le Brésil et l'Argentine."], "faq": [["Combien y a-t-il de pays en Amérique du Sud ?", "12 pays indépendants. La Guyane est une région d'outre-mer française."], ["Quel est le plus grand ?", "Le Brésil, qui couvre environ la moitié du continent."], ["Quels pays n'ont pas d'accès à la mer ?", "La Bolivie et le Paraguay."]]},
    "mapquiz-oceania": {"intro": "Jouez gratuitement avec la carte de l'Océanie : touchez l'Australie, la Nouvelle-Zélande, la Papouasie-Nouvelle-Guinée et les États insulaires du Pacifique, des Palaos et de la Micronésie aux Fidji, aux Samoa, aux Tonga et à Kiribati. La plupart sont minuscules : zoomez et touchez leur cercle.", "howTo": ["La carte montre l'Océanie. Le nom d'un pays s'affiche au-dessus : touchez ce pays. Vous avez 3 essais par pays.", "Chaque niveau compte 10 pays : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands pays, les suivants les plus petits.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les tout petits pays ont un cercle à toucher.", "Difficile : un pays s'allume et vous tapez son nom. Apprends-moi trace un cercle autour de la zone où chercher."], "tips": ["L'Australie, la Nouvelle-Zélande et la Papouasie-Nouvelle-Guinée sont faciles ; tout le reste, ce sont des îles.", "Au nord de l'équateur : les Palaos, la Micronésie, les Îles Marshall et Nauru.", "Au sud-est de la Papouasie-Nouvelle-Guinée : les Îles Salomon, le Vanuatu, les Fidji, puis les Tonga et les Samoa plus à l'est."], "faq": [["Combien de pays compte la carte de l'Océanie ?", "13 : l'Australie, les Fidji, Kiribati, les Îles Marshall, les Îles Salomon, la Micronésie, Nauru, la Nouvelle-Zélande, les Palaos, la Papouasie-Nouvelle-Guinée, les Samoa, les Tonga et le Vanuatu."], ["Pourquoi certains pays sont-ils des cercles ?", "Ce sont des îles trop petites pour être vues à cette échelle : touchez le cercle ou zoomez."], ["Est-ce difficile ?", "Les États insulaires, oui : utilisez Apprends-moi pour voir la zone."]]},
    "mapquiz-us-states": {"intro": "Jouez gratuitement au quiz des 50 États américains : touchez chaque État des États-Unis sur la carte, des plus grands comme le Texas et la Californie aux petits Rhode Island et Delaware. L'Alaska et Hawaï ont leur propre coin. Réussissez des niveaux de 10, ou passez en Difficile et tapez le nom de l'État qui s'allume.", "howTo": ["Le nom d'un État s'affiche au-dessus de la carte : touchez-le. Vous avez 3 essais par État ; après une erreur, vous voyez lequel vous avez touché.", "Chaque niveau en compte 10 : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands, les suivants les plus petits, jusqu'à ce que vous connaissiez les 50.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petits ont un cercle que vous pouvez toucher.", "L'Alaska et Hawaï sont affichés dans le coin en bas à gauche, comme sur la plupart des cartes des États-Unis.", "Difficile : un État s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."], "tips": ["Commencez par les États à la forme reconnaissable : la Floride, le Texas, la Californie, le Michigan et le Maine se repèrent facilement.", "Apprenez les rectangles de l'Ouest par rangées : Washington, Oregon, Idaho, Montana ; puis Nevada, Utah, Wyoming, Colorado.", "La Nouvelle-Angleterre est minuscule : zoomez pour le Connecticut, le Rhode Island, le Massachusetts, le Vermont et le New Hampshire."], "faq": [["Combien d'États y a-t-il sur la carte ?", "Les 50. Washington D.C. est un district fédéral, pas un État : il n'est donc pas demandé."], ["Quel est le plus grand État ? Et le plus petit ?", "L'Alaska est le plus grand, le Rhode Island le plus petit."], ["Où sont l'Alaska et Hawaï ?", "Dans le coin en bas à gauche, dessinés plus petits et plus proches, comme sur la plupart des cartes des États-Unis."]]},
    "mapquiz-es-provinces": {"intro": "Jouez gratuitement au quiz des provinces d'Espagne : touchez les 50 provinces espagnoles sur la carte, de La Corogne et Gérone à Cadix et aux Canaries. Les niveaux commencent par les plus grandes provinces et passent ensuite aux petites ; en Difficile, une province s'allume et vous tapez son nom.", "howTo": ["Le nom d'une province s'affiche au-dessus de la carte : touchez-la. Vous avez 3 essais par province ; après une erreur, vous voyez laquelle vous avez touché.", "Chaque niveau en compte 10 : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grandes, les suivants les plus petites, jusqu'à ce que vous connaissiez les 50.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petites ont un cercle que vous pouvez toucher.", "Les Canaries sont affichées dans un encadré en bas à gauche.", "Difficile : une province s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."], "tips": ["Apprenez d'abord la côte : les provinces du littoral forment un anneau autour de celles de l'intérieur.", "Regroupez-les par communauté autonome : l'Andalousie compte 8 provinces, la Castille-et-León 9, la Catalogne 4 et la Galice 4.", "Les Canaries (Las Palmas et Santa Cruz de Ténérife) sont dans l'encadré en bas à gauche."], "faq": [["Combien de provinces compte l'Espagne ?", "50, plus les villes autonomes de Ceuta et Melilla, qui ne figurent pas sur cette carte."], ["Quelle est la plus grande province ? Et la plus petite ?", "Badajoz est la plus grande, Guipuscoa la plus petite."], ["Où sont les Canaries ?", "Dans l'encadré en bas à gauche, à la même échelle que la péninsule."]]},
    "mapquiz-tr-provinces": {"intro": "Jouez gratuitement à ce jeu de carte de la Turquie : touchez les 81 provinces turques sur la carte, d'Edirne à l'ouest jusqu'à Hakkari à l'est. Les premiers niveaux proposent les plus grandes provinces, comme Konya et Sivas, les suivants ajoutent les petites ; en Difficile, une province s'allume et vous tapez son nom.", "howTo": ["Le nom d'une province s'affiche au-dessus de la carte : touchez-la. Vous avez 3 essais par province ; après une erreur, vous voyez laquelle vous avez touché.", "Chaque niveau en compte 10 : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grandes, les suivants les plus petites, jusqu'à ce que vous connaissiez les 81.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petites ont un cercle que vous pouvez toucher.", "Difficile : une province s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."], "tips": ["Servez-vous des côtes : les provinces de la mer Noire au nord, de la mer Égée à l'ouest et de la Méditerranée au sud.", "Prenez vos repères avec les grandes villes : Istanbul, Ankara, Izmir, Bursa et Antalya.", "L'Est compte beaucoup de provinces moyennes serrées les unes contre les autres : apprenez-les autour du lac de Van."], "faq": [["Combien de provinces compte la Turquie ?", "81."], ["Quelle est la plus grande province ? Et la plus petite ?", "Konya est la plus grande, Yalova la plus petite."], ["Peut-on taper les noms ?", "Oui, en Difficile : une province s'allume et vous tapez son nom."]]},
    "mapquiz-br-states": {"intro": "Jouez gratuitement au quiz des États du Brésil : touchez les 26 États brésiliens et le District fédéral sur la carte, des immenses Amazonas et Pará aux petits Sergipe et Alagoas. Réussissez des niveaux de 10, ou passez en Difficile et tapez le nom de l'État qui s'allume.", "howTo": ["Le nom d'un État s'affiche au-dessus de la carte : touchez-le. Vous avez 3 essais par État ; après une erreur, vous voyez lequel vous avez touché.", "Chaque niveau en compte 10 : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands, les suivants les plus petits, jusqu'à ce que vous connaissiez les 27.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petits ont un cercle que vous pouvez toucher.", "Difficile : un État s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."], "tips": ["Commencez par les géants : l'Amazonas, le Pará, le Mato Grosso et le Minas Gerais.", "Le Nordeste compte neuf États sur la côte : apprenez-les en faisant le tour, du Maranhão jusqu'à Bahia.", "Le District fédéral est le petit carré autour de Brasília, à l'intérieur du Goiás."], "faq": [["Combien d'États compte le Brésil ?", "26 États plus le District fédéral, soit 27 zones sur cette carte."], ["Quel est le plus grand État ? Et le plus petit ?", "L'Amazonas est le plus grand, le Sergipe le plus petit État."], ["Où se trouve Brasília ?", "Dans le District fédéral, la petite zone entourée par le Goiás."]]},
    "mapquiz-fr-departments": {"intro": "Jouez gratuitement au quiz des départements de France : touchez sur la carte les 96 départements de France métropolitaine et de Corse, du Nord et du Finistère aux Alpes-Maritimes et à la Corse-du-Sud. Les premiers niveaux proposent les plus grands départements, les suivants les petits autour de Paris ; en Difficile, un département s'allume et vous tapez son nom.", "howTo": ["Le nom d'un département s'affiche au-dessus de la carte : touchez-le. Vous avez 3 essais par département ; après une erreur, vous voyez lequel vous avez touché.", "Chaque niveau en compte 10 : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands, les suivants les plus petits, jusqu'à ce que vous connaissiez les 96.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petits ont un cercle que vous pouvez toucher.", "Difficile : un département s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."], "tips": ["Apprenez d'abord les côtes et les frontières, puis remplissez le centre.", "Les départements autour de Paris sont minuscules : zoomez pour Paris, les Hauts-de-Seine, la Seine-Saint-Denis et le Val-de-Marne.", "Beaucoup de départements portent le nom d'un fleuve ou d'une rivière : suivez la Loire, la Seine ou la Garonne."], "faq": [["Combien de départements y a-t-il sur la carte ?", "96, les départements de France métropolitaine et de Corse. Les 5 départements d'outre-mer ne figurent pas sur cette carte."], ["Quel est le plus grand département ? Et le plus petit ?", "En métropole, la Gironde est le plus grand et Paris le plus petit."], ["Peut-on taper les noms ?", "Oui, en Difficile : un département s'allume et vous tapez son nom."]]},
    "mapquiz-de-states": {"intro": "Jouez gratuitement au quiz des Länder allemands : touchez les 16 Länder d'Allemagne sur la carte, du Schleswig-Holstein au nord à la Bavière au sud, ainsi que les trois villes-États, Berlin, Hambourg et Brême. La carte s'apprend vite ; passez ensuite en Difficile et tapez chaque nom.", "howTo": ["Le nom d'un Land s'affiche au-dessus de la carte : touchez-le. Vous avez 3 essais par Land ; après une erreur, vous voyez lequel vous avez touché.", "Chaque niveau en compte 10 : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands, les suivants les plus petits, jusqu'à ce que vous connaissiez les 16.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petits ont un cercle que vous pouvez toucher.", "Difficile : un Land s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."], "tips": ["La Bavière et le Bade-Wurtemberg se partagent le sud ; la Basse-Saxe est le grand Land du nord-ouest.", "Les trois villes-États sont petites : Berlin se trouve au milieu du Brandebourg, Hambourg et Brême au nord.", "La Sarre est le petit Land à la frontière française."], "faq": [["Combien de Länder compte l'Allemagne ?", "16."], ["Quel est le plus grand Land ? Et le plus petit ?", "La Bavière est le plus grand, Brême le plus petit."], ["Quels Länder sont des villes ?", "Berlin, Hambourg et Brême."]]},
    "mapquiz-it-regions": {"intro": "Jouez gratuitement au quiz des régions d'Italie : touchez les 20 régions italiennes sur la carte, de la Vallée d'Aoste et la Lombardie au nord jusqu'à la Sicile et la Sardaigne. La carte s'apprend vite ; passez ensuite en Difficile et tapez le nom de chaque région qui s'allume.", "howTo": ["Le nom d'une région s'affiche au-dessus de la carte : touchez-la. Vous avez 3 essais par région ; après une erreur, vous voyez laquelle vous avez touché.", "Chaque niveau en compte 10 : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grandes, les suivants les plus petites, jusqu'à ce que vous connaissiez les 20.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petites ont un cercle que vous pouvez toucher.", "Difficile : une région s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."], "tips": ["Apprenez la botte de haut en bas : le nord, puis le centre (Toscane, Ombrie, Marches, Latium), puis le sud.", "Les deux grandes îles sont des régions à part entière : la Sicile et la Sardaigne.", "Petites régions : la Vallée d'Aoste, le Molise et la Ligurie ; zoomez si besoin."], "faq": [["Combien de régions compte l'Italie ?", "20."], ["Quelle est la plus grande région ? Et la plus petite ?", "La Sicile est la plus grande, la Vallée d'Aoste la plus petite."], ["Peut-on taper les noms ?", "Oui, en Difficile : une région s'allume et vous tapez son nom."]]},
    "mapquiz-pl-voivodeships": {"intro": "Jouez gratuitement au quiz des voïvodies de Pologne : touchez les 16 voïvodies polonaises sur la carte, de la Poméranie occidentale et la Poméranie, sur la Baltique, à la Petite-Pologne et aux Basses-Carpates, au sud. La carte s'apprend vite ; passez ensuite en Difficile et tapez chaque nom.", "howTo": ["Le nom d'une voïvodie s'affiche au-dessus de la carte : touchez-la. Vous avez 3 essais par voïvodie ; après une erreur, vous voyez laquelle vous avez touché.", "Chaque niveau en compte 10 : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grandes, les suivants les plus petites, jusqu'à ce que vous connaissiez les 16.", "Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petites ont un cercle que vous pouvez toucher.", "Difficile : une voïvodie s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."], "tips": ["Sur la côte de la Baltique : la Poméranie occidentale, la Poméranie et la Varmie-Mazurie.", "La Mazovie, autour de Varsovie, est la plus grande, au centre-est de la carte.", "Au sud, d'ouest en est : la Basse-Silésie, Opole, la Silésie, la Petite-Pologne et les Basses-Carpates."], "faq": [["Combien de voïvodies compte la Pologne ?", "16."], ["Quelle est la plus grande voïvodie ? Et la plus petite ?", "La Mazovie est la plus grande, Opole la plus petite."], ["Peut-on taper les noms ?", "Oui, en Difficile : une voïvodie s'allume et vous tapez son nom."]]},
    "flags-capitals": {"intro": "Jouez gratuitement au quiz des capitales du monde : un pays et son drapeau s'affichent, et vous donnez sa capitale, de Paris et Tokyo à Ouagadougou et Oulan-Bator. Facile et Moyen proposent 4 choix, Difficile vous demande de taper la capitale, et chaque niveau de 10 apporte des pays moins connus.", "howTo": ["Un pays et son drapeau s'affichent : donnez sa capitale. En Facile et Moyen, 4 choix ; en Difficile, vous la tapez, avec des suggestions pendant la saisie.", "Chaque niveau compte 10 pays du monde entier : trouvez-en 8 pour le réussir et débloquer le suivant. Les premiers niveaux utilisent les pays les plus connus, les suivants les plus difficiles.", "Trois erreurs mettent fin au niveau. Votre niveau est enregistré : vous pouvez reprendre plus tard.", "Apprends-moi donne la première lettre de la capitale et, avec 4 choix, retire deux mauvaises réponses."], "tips": ["Retenez les capitales qui ne sont pas la plus grande ville : Canberra (pas Sydney), Ottawa (pas Toronto), Brasilia (pas Rio), Ankara (pas Istanbul), Abuja (pas Lagos).", "Beaucoup de capitales portent le nom de leur pays : Mexico, Guatemala, Panama, Koweït, Singapour, Monaco.", "Apprenez par région : commencez par l'Europe (essayez la page des capitales d'Europe), puis l'Amérique du Sud, puis l'Afrique."], "faq": [["Combien y a-t-il de capitales ?", "Une pour chacun des 194 pays du quiz ; quelques pays en ont plusieurs, et le quiz accepte aussi les autres noms."], ["Puis-je taper les noms en français ?", "Oui : tapez la capitale en français ou en anglais ; les orthographes courantes fonctionnent aussi."], ["Existe-t-il une version Europe seulement ?", "Oui, le quiz des capitales d'Europe ne demande que des pays européens."]]},
    "flags-capitals-europe": {"intro": "Jouez gratuitement au quiz des capitales d'Europe : un pays européen et son drapeau s'affichent, et vous donnez sa capitale, de Lisbonne et Madrid à Moscou, Reykjavik et La Valette. Facile et Moyen proposent 4 choix, Difficile vous demande de taper la capitale, et chaque niveau de 10 apporte des capitales plus difficiles.", "howTo": ["Un pays et son drapeau s'affichent : donnez sa capitale. En Facile et Moyen, 4 choix ; en Difficile, vous la tapez, avec des suggestions pendant la saisie.", "Chaque niveau compte 10 pays d'Europe : trouvez-en 8 pour le réussir et débloquer le suivant. Les premiers niveaux utilisent les pays les plus connus, les suivants les plus difficiles.", "Trois erreurs mettent fin au niveau. Votre niveau est enregistré : vous pouvez reprendre plus tard.", "Apprends-moi donne la première lettre de la capitale et, avec 4 choix, retire deux mauvaises réponses."], "tips": ["Les pièges : la capitale de la Suisse est Berne, celle de la Turquie Ankara, celle de Malte La Valette, celle du Liechtenstein Vaduz.", "Associez les voisines : Bratislava et Vienne sont les capitales les plus proches d'Europe, à environ 55 km l'une de l'autre.", "Les capitales baltes du nord au sud : Tallinn, Riga, Vilnius."], "faq": [["Quels pays sont dans le quiz Europe ?", "Les pays d'Europe, plus la Turquie et la Russie, comme dans la plupart des quiz."], ["Quelle est la capitale de la Suisse ?", "Berne."], ["Puis-je taper les noms ?", "Oui, en Difficile : tapez la capitale, avec des suggestions pendant la saisie."]]},
    "wordsearch-kids": {
      intro:
        "Des mots mêlés pour enfants gratuits, avec de grandes lettres, des mots courts de tous les jours et une image à côté de chaque mot, pour que même les tout jeunes lecteurs sachent quoi chercher. Les thèmes : animaux de compagnie, la ferme, les fruits, les jouets, les couleurs, les véhicules et bien d'autres.",
      howTo: [
        "Regarde les mots en bas. Chacun a une image pour t'aider.",
        "Trouve le mot dans les lettres, puis fais glisser ton doigt dessus, ou touche sa première lettre puis la dernière.",
        "Quand tu trouves un mot, il s'allume et se barre dans la liste. Trouve-les tous pour gagner !",
        "En 6 × 6, 4 mots sont cachés, seulement à l'horizontale, de gauche à droite. En 8 × 8, 6 mots vont à l'horizontale et à la verticale.",
        "Bloqué ? Touche Apprends-moi et Hops la tortue te montre où commence un mot.",
      ],
      tips: [
        "Commence par la grille de 6 × 6, puis passe au 8 × 8 quand ça devient facile.",
        "Cherche la première lettre du mot, puis regarde les lettres d'à côté.",
        "Dis chaque mot à voix haute et montre son image avant de le chercher.",
        "Pour les parents : laissez l'enfant faire glisser son doigt et aidez-le en lisant les mots ensemble.",
      ],
      faq: [
        ["À partir de quel âge ?", "Pour les enfants qui apprennent à lire, environ de 5 à 9 ans. La grille de 6 × 6 est faite pour débuter, celle de 8 × 8 est l'étape suivante."],
        ["Faut-il un compte ?", "Non. On joue tout de suite dans le navigateur, sans téléchargement ni inscription."],
        ["Peut-on jouer sur tablette ou téléphone ?", "Oui. La grille est pensée pour le doigt, avec de grandes lettres faciles à faire glisser."],
        ["Quels sont les thèmes ?", "Animaux de compagnie, la ferme, le zoo, la mer, les fruits, les bonnes choses à manger, les jouets, les couleurs, les petites bêtes, le ciel et les véhicules, en huit langues."],
      ],
    },
  },
  de: {
    "xmasquiz-newyear": {
      intro:
        "Ein kostenloses Silvester-Quiz für die Party: 40 Fragen dazu, wie die Welt das neue Jahr begrüßt (12 Trauben in Spanien, 108 Glockenschläge in Japan, Dinner for One bei uns), woher der Kalender kommt, Glücksessen und die Chemie des Feuerwerks. Leg es auf den Fernseher und spielt in Teams, reicht ein Handy herum oder schick einen Link, damit bis zu 8 Freunde am eigenen Handy antworten. Eine kleine Uhr zählt bis zu deiner Mitternacht.",
      howTo: [
        "Tippe eine der vier Antworten an, bevor der Zeitbalken leer ist: Jede richtige gibt 100 Punkte, plus bis zu 100 fürs Tempo.",
        "Nach jeder Frage siehst du die richtige Antwort mit einem Fun Fact.",
        "Spiel allein, reich im Party-Modus ein Handy herum oder wähle Online: bis zu 8 Leute antworten gleichzeitig am eigenen Handy.",
      ],
      tips: [
        "Leg es auf den größten Bildschirm und spielt in Teams: Eine Person tippt die Antwort, auf die sich das Team einigt.",
        "Fangt eine halbe Stunde vor Mitternacht an: Eine Runde mit 20 Fragen endet genau zum Countdown.",
        "Online bekommen alle dieselbe Frage gleichzeitig, und die ersten richtigen Antworten bekommen einen Bonus.",
      ],
      faq: [
        ["Ist das Silvester-Quiz kostenlos?", "Ja. Es ist kostenlos im Browser auf Handy, Tablet, Computer oder Fernseher, ohne Download und ohne Konto."],
        ["Können Freunde mitspielen, die nicht da sind?", "Ja. Wähle Online und schick den Link: Bis zu 8 Leute beantworten dieselben Fragen gleichzeitig, jeder in seiner Sprache."],
        ["Wo kann ich die Fragen mit Antworten lesen?", "Unser Ratgeber zum Silvester-Quiz hat alle 40 mit Antworten, fertig zum Vorlesen."],
      ],
    },
    "bingo-newyear": {
      intro:
        "Kostenloses Silvester-Bingo: online mit Freunden, die nicht kommen können, oder auf der Party mit der Ziehung auf dem Fernseher und Bingokarten zum Ausdrucken. Goldene Kugeln und mitternachtsblaue Karten, 75 oder 90 Kugeln und bis zu 8 Spieler online.",
      howTo: [
        "Spiel gegen Hops und Freunde an einem Gerät oder wähle Online und schick den Link (bis zu 8 Spieler).",
        "Markiere die gezogenen Zahlen; bei leicht passiert das automatisch.",
        "Ruf Bingo, wenn eine Reihe voll ist. Für die Party: Ziehung auf den Fernseher und 6 Karten ausdrucken.",
      ],
      tips: [
        "Auf der Party die Ziehung auf den größten Bildschirm legen und die Stimme die Zahlen ansagen lassen.",
        "Kleine Preise für Reihe und volle Karte halten alle bis zum Schluss im Spiel.",
        "Spielt um 23:45 eine schnelle Runde, damit der Sieger kurz vor Mitternacht feststeht.",
      ],
      faq: [
        ["Ist Silvester-Bingo kostenlos?", "Ja. Es ist kostenlos im Browser, ohne Geld, ohne Anmeldung und ohne Download."],
        ["Kann ich Bingokarten ausdrucken?", "Ja. Öffne die Ziehung und wähle Drucken: 6 Karten für die Party."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Kostenlose Valentinstag-Suchsel im Browser: finde liebe Worte, ein Date, Pralinen und kleine Geschenke, jeder Buchstabe auf einem Zuckerherz. Vier Wortlisten, leichte, mittlere und schwere Gitter und in jedem Spiel ein neues Rätsel.",
      howTo: ["Wähle leicht, mittel oder schwer: größere Gitter verstecken mehr Wörter in mehr Richtungen.", "Zieh über die Buchstaben eines Worts aus der Liste (oder tippe auf den ersten und letzten Buchstaben).", "Finde alle Wörter, um das Rätsel zu lösen; der Tipp zeigt, wo ein Wort anfängt."],
      tips: ["Such zuerst die seltenen Buchstaben: ein Ä, ein Ü oder ein doppelter Buchstabe fällt auf.", "Lange Wörter wie SCHOKOLADE findest du schneller als kurze wie RING.", "Auf schwer laufen Wörter auch rückwärts und schräg: schau in alle Richtungen."],
      faq: [["Ist das Valentinstag-Suchsel kostenlos?", "Ja. Es ist kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Ausdrucken."], ["Können wir zu zweit spielen?", "Ja. Setzt euch nebeneinander und sucht abwechselnd: einer entdeckt das Wort, der andere zieht es nach."]],
    },
    "wordsearch-newyear": {
      intro:
        "Kostenlose Silvester-Suchsel im Browser: finde Countdown, Konfetti, Raketen und das Buffet. Vier Wortlisten (Silvester, Feuerwerk, neues Jahr und Buffet), leichte, mittlere und schwere Gitter und jedes Spiel ein neues Rätsel.",
      howTo: [
        "Wähle leicht, mittel oder schwer: Größere Gitter verstecken mehr Wörter in mehr Richtungen.",
        "Zieh über die Buchstaben eines Worts aus der Liste (oder tipp den ersten und letzten Buchstaben an).",
        "Finde alle, um das Rätsel zu lösen; Tipp zeigt, wo ein Wort beginnt.",
      ],
      tips: [
        "Such zuerst seltene Buchstaben: ein Ü, ein Z oder ein Doppelbuchstabe fällt auf.",
        "Lange Wörter wie COUNTDOWN findest du schneller als kurze.",
        "Bei schwer laufen Wörter auch rückwärts und diagonal.",
      ],
      faq: [
        ["Ist das Silvester-Suchsel kostenlos?", "Ja. Es ist kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Ausdrucken."],
        ["Ist es für Kinder geeignet?", "Ja. Leicht hat ein kleines Gitter mit Wörtern nur waagerecht und senkrecht."],
      ],
    },
    "crossword-valentine": {
      intro:
        "Kostenlose Valentinstag-Kreuzworträtsel mit Fragen zu Amor, Rosen, Pralinen, Liebesbriefen und Kosenamen. Jede Runde baut aus rund 40 Wörtern ein neues Gitter, auf einem Liebesbrief aus Spitzenpapier. Wähle leicht, mittel oder schwer, tippe auf ein Feld und schreib los.",
      howTo: ["Wähle leicht (5 Wörter), mittel (8) oder schwer (12).", "Tippe auf ein Feld, um ein Wort und seine Frage zu sehen; tippe noch einmal, um zwischen waagerecht und senkrecht zu wechseln.", "Gib die Antwort ein. Füll alle Wörter aus, um das Rätsel zu lösen; der Tipp zeigt einen Buchstaben."],
      tips: ["Fang mit den kurzen Wörtern an: KUSS oder HERZ geben dir Buchstaben für die langen.", "Viele Fragen drehen sich um Geschenke und Kosenamen: denk an das, was in einer Karte steht.", "Zeig's mir zeigt die Frage, die gerade am leichtesten zu lösen ist."],
      faq: [["Ist das Valentinstag-Kreuzworträtsel kostenlos?", "Ja. Es ist kostenlos im Browser, ohne Anmeldung und ohne Download, auf Handy und Computer."], ["Können Paare es zusammen lösen?", "Ja. Einer liest die Fragen vor und der andere tippt, oder ihr wechselt nach jedem Wort."], ["Gibt es jedes Mal ein neues Rätsel?", "Ja. Jede Runde wählt Wörter aus der Valentinstag-Liste und baut ein neues Gitter."]],
    },
    "crossword-christmas": {
      intro:
        "Kostenlose Weihnachts-Kreuzworträtsel mit Fragen zu Rentier, Krippe, Lebkuchen, Glühwein und Heiligabend. Jede Runde baut aus über 40 Weihnachtswörtern ein neues Gitter, du kannst also immer wieder spielen. Wähle leicht, mittel oder schwer, tippe auf ein Feld und schreib los; nichts herunterzuladen.",
      howTo: [
        "Wähle leicht (5 Wörter), mittel (8) oder schwer (12).",
        "Tippe auf ein Feld, um ein Wort und seine Frage zu wählen; nochmal tippen wechselt zwischen waagerecht und senkrecht.",
        "Schreib die Lösung. Löse alle Wörter, um das Rätsel zu schaffen; Tipp zeigt einen Buchstaben, wenn du feststeckst.",
      ],
      tips: [
        "Fang mit den kurzen Wörtern an: GANS oder ZIMT liefern Buchstaben für die langen.",
        "Lückenfragen (Die Heiligen Drei ___) gehen meist am schnellsten.",
        "Zeig's mir zeigt die Frage, die gerade am leichtesten zu lösen ist.",
      ],
      faq: [
        ["Ist das Weihnachts-Kreuzworträtsel kostenlos?", "Ja. Es ist kostenlos im Browser, ohne Anmeldung und ohne Download, auf Handy und Computer."],
        ["Ist es für Kinder geeignet?", "Ja. Leicht hat fünf kurze Wörter und die Fragen passen für die ganze Familie."],
        ["Gibt es jedes Mal ein neues Rätsel?", "Ja. Jede Runde wählt Wörter aus der Weihnachtsliste und baut ein neues Gitter."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Kostenlose Weihnachtspuzzle aus acht klassischen Gemälden: Bruegels Jäger im Schnee, ein Wiener Christkindlmarkt, Carl Larssons Heiligabend, Eisläufer im Central Park, Stille Nacht und mehr. Wähle ein Bild und eine Stufe (leicht, mittel, schwer) und zieh die Teile an ihren Platz. Titel und Maler stehen unter dem Puzzle; nichts zum Herunterladen.",
      howTo: [
        "Tippe auf Bild, wähle ein Gemälde und dann eine Größe: leicht (12 Teile), mittel (35) oder schwer (63).",
        "Zieh Teile aus der Ablage aufs Brett; an der richtigen Stelle rastet ein Teil ein.",
        "Vervollständige das Bild, um zu gewinnen. Mit dem Rand anzufangen ist der Klassiker.",
      ],
      tips: [
        "Sortier zuerst die Randteile aus und bau den Rahmen.",
        "Gruppier nach Farben: Himmel, Schnee, Mäntel, der Weihnachtsbaum.",
        "Auf leicht und mittel zeigt ein blasser Schatten des Bildes, wohin die Teile gehören.",
      ],
      faq: [
        ["Darf man diese Gemälde frei nutzen?", "Ja. Alle sind gemeinfrei: Die Maler sind lange tot, und die Bilder stammen aus offenen Museumssammlungen und von Wikimedia Commons."],
        ["Welche Weihnachtsbilder gibt es?", "Stille Nacht (Viggo Johansen), Die Jäger im Schnee (Bruegel), Christkindlmarkt Am Hof (Zajicek), Central Park im Winter (Currier & Ives), Heiligabend (Carl Larsson), Avercamps Eisläufer, Schweitzers Straßburger Weihnachtsmarkt und Tidemands norwegische Weihnacht."],
        ["Kann ich gegen Freunde puzzeln?", "Ja. Wähle Online und schick den Link: Ihr legt dasselbe Puzzle gleichzeitig."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "Weihnachts-Solitär ist das klassische Klondike im Festtagskleid: ein tannengrüner Tisch mit Schnee in den Ecken und Kartenrücken wie eingepackte Geschenke. Leg die vier Farben vom Ass bis zum König ab, kostenlos und ohne Download. Leicht zieht eine Karte, mittel und schwer ziehen drei.",
      howTo: [
        "Leg Karten abwechselnd rot und schwarz auf die Reihen, vom König abwärts bis zum Ass.",
        "Tippe auf den Stapel, um Karten aufzudecken; leg Asse auf die Ablagen und baue jede Farbe bis zum König auf.",
        "Wenn alle Karten auf den Ablagen liegen, hast du gewonnen. Rückgängig geht immer.",
      ],
      tips: [
        "Deck zuerst verdeckte Karten auf: Sie verstecken die Karten, die du brauchst.",
        "Füll eine leere Reihe nur mit einem König, der dir hilft.",
        "Festgefahren? Zeig's mir schlägt einen guten Zug vor.",
      ],
      faq: [
        ["Ist es dasselbe wie normales Solitär?", "Ja, die Regeln sind klassisches Klondike. Nur der Tisch und die Kartenrücken sind weihnachtlich."],
        ["Ist es kostenlos?", "Ja, kostenlos im Browser auf Handy, Tablet und Computer, ohne Konto."],
        ["Gibt es ein Weihnachtsspiel für die ganze Familie?", "Probier Weihnachtsbingo oder das Weihnachtsquiz: Alle spielen gleichzeitig, an einem Handy oder online."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "Weihnachts-Mahjong ist Mahjong-Solitär mit Steinen, die als Weihnachtsbaum gestapelt sind, mit goldenem Stern auf der Spitze und roten Steinkanten auf einem tiefroten Tuch. Räume freie Paare ab, bis der Baum leer ist. Jedes Spiel ist lösbar, kostenlos und ohne Download.",
      howTo: [
        "Tippe zwei gleiche Steine an, die frei sind: nichts darauf und links oder rechts eine offene Seite.",
        "Zwei beliebige Blumen passen zusammen, ebenso zwei beliebige Jahreszeiten.",
        "Räum den ganzen Baum ab, um zu gewinnen. Keine Züge mehr? Mischen verteilt die restlichen Steine neu.",
      ],
      tips: [
        "Arbeite dich von der Baumspitze nach unten: Die oberen Lagen geben die meisten Steine frei.",
        "Sind drei gleiche Steine frei, nimm das Paar, das einen weiteren Stein freigibt.",
        "Leicht dunkelt Steine ab, die du noch nicht nehmen kannst; Zeig's mir zeigt ein gutes Paar.",
      ],
      faq: [
        ["Ist es dasselbe wie normales Mahjong-Solitär?", "Ja, die Regeln sind gleich. Die Steine bilden einen Weihnachtsbaum in drei Größen auf einem Weihnachtstisch."],
        ["Ist jedes Spiel lösbar?", "Ja. Jedes Spiel wird rückwärts von einem leeren Brett aufgebaut, darum geht es immer auf."],
        ["Ist es kostenlos?", "Ja, kostenlos im Browser auf Handy, Tablet und Computer, ohne Konto."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "Ein kostenloses Weihnachts-Zeichenspiel: Einer zeichnet ein Weihnachtswort (ein Rentier, eine Schneekugel, den Weihnachtsmann im Kamin), alle anderen raten um die Wette. Wie Pantomime zu Weihnachten, nur mit Stift. Online, jeder am eigenen Handy, oder reihum an einem Handy am Tisch. 2 bis 8 Spieler.",
      howTo: [
        "Wähle Ein Gerät und gebt das Handy herum, oder Online und schick den Link an die Familie (die Weihnachtswörter sind schon ausgewählt).",
        "Wer zeichnet, wählt eines von drei Weihnachtswörtern: leicht, mittel oder schwer für mehr Punkte.",
        "Alle tippen Vorschläge; Buchstaben an der richtigen Stelle füllen deine Lücken. Wer das Wort zuerst tippt, gewinnt die Runde, der Zeichner bekommt die Hälfte.",
      ],
      tips: [
        "Erst die Form, dann die Details: Ein Dreieck mit Stern sagt schon Tannenbaum.",
        "Bei langen Begriffen die Teile der Reihe nach zeichnen und die anderen den Satz bauen lassen.",
        "Beim Raten erst das naheliegende Weihnachtswort versuchen, dann andere Namen dafür.",
      ],
      faq: [
        ["Wie spielt man ein Weihnachts-Zeichenspiel?", "Einer zeichnet ein Weihnachtswort ohne Buchstaben oder Zahlen, die anderen raten. Hier wählt das Spiel die Wörter, stoppt die Zeit und zählt die Punkte, online oder an einem Handy."],
        ["Ist es wie Weihnachts-Pantomime?", "Ja, nur dass man zeichnet statt vorspielt. Gut für Familien, Videoanrufe und Feiern, bei denen nicht jeder aufstehen will."],
        ["Können Verwandte in der Ferne mitspielen?", "Ja. Wähle Online, schick den Link, und bis zu 8 Leute zeichnen und raten vom eigenen Handy oder Computer."],
      ],
    },
    "scramble-christmas": {
      intro:
        "Ein kostenloser Weihnachts-Buchstabensalat zum Online-Spielen: Bring Weihnachtswörter wie SCHLITTEN, STOLLEN, KRIPPE und LAMETTA wieder in Ordnung, eins nach dem anderen. Vier Weihnachtslisten (Weihnachten, Winter, Weihnachtsessen und Wichtelwerkstatt), drei Stufen von leicht bis schwer und in jedem Spiel neue Wörter, ganz ohne Ausdrucken.",
      howTo: [
        "Wähle leicht, mittel oder schwer. Jede Runde hat 6 bis 8 Weihnachtswörter aus einem Thema, und das Thema ist dein Hinweis.",
        "Tippe die Buchstaben der Reihe nach an; tippe einen gesetzten Buchstaben an, um ihn zurückzuschicken.",
        "Löse alle Wörter, um fertig zu werden. Schnelles Lösen hält die Kombo; ein Tipp setzt den nächsten Buchstaben.",
      ],
      tips: [
        "Such zuerst nach häufigen Endungen wie -EN, -ER oder -CHEN.",
        "Lies die Buchstaben laut: Hören hilft, das Wort zu sehen.",
        "Leicht zeigt den ersten Buchstaben, gut für jüngere Kinder.",
      ],
      faq: [
        ["Gibt es einen Weihnachts-Buchstabensalat zum Ausdrucken?", "Dieses Spiel läuft am Bildschirm und mischt jedes Mal neue Wörter. Eine Liste mit Lösungen gibt es in unserem Ratgeber Buchstabensalat zu Weihnachten mit 30 Rätseln."],
        ["Ist es für Kinder geeignet?", "Leicht nutzt kurze Wörter und zeigt den ersten Buchstaben; schwer hat lange Wörter für Erwachsene."],
        ["Können wir gegeneinander spielen?", "Ja. Wähle Online und schick den Link: Alle lösen dieselben Wörter gleichzeitig."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Weihnachtsbingo kostenlos: online mit der Familie spielen, egal wo sie ist, gegen Hops und seine Freunde antreten oder die Ziehung für ein Weihnachtsbingo zu Hause öffnen und Karten ausdrucken. Wähl 90 oder 75 Kugeln, markiere die Zahlen und ruf bei jedem Gewinn als Erster.",
      howTo: [
        "Wähle 90 oder 75 Kugeln und das Tempo.",
        "Markiere die gezogenen Zahlen und hol dir jeden Gewinn zuerst: eine Reihe, zwei Reihen, volle Karte.",
        "Für den Familientisch wähle Ziehen, druck sechs Weihnachtskarten und zeig die Tafel auf dem Fernseher.",
      ],
      tips: [
        "Lass das jüngste Kind auf Nächste Kugel tippen: Das macht es am liebsten.",
        "Kleine Preise für jede Reihe halten alle bis zur vollen Karte im Spiel.",
      ],
      faq: [
        ["Wie spielt man Weihnachtsbingo?", "Wie normales Bingo: Jeder hat eine Karte, die Kugeln werden einzeln gezogen, und wer zuerst eine Reihe oder die volle Karte hat, gewinnt. Hier in Weihnachtsfarben, online oder zu Hause."],
        ["Kann ich Weihnachtsbingo-Karten ausdrucken?", "Ja. Tippe im Modus Ziehen auf 6 Karten drucken und leite das Spiel am Handy, Tablet oder Fernseher."],
      ],
    },
    "bingo-caller": {
      intro:
        "Kostenlose Bingo-Ziehung online: Kugeln einzeln ziehen, alle gezogenen Zahlen auf einer Tafel sehen, jede Zahl vorlesen lassen und Karten ausdrucken. Für Bingo mit 90 und 75 Kugeln, auf Handy, Tablet, Laptop oder Fernseher.",
      howTo: [
        "Wähle 90 oder 75 Kugeln.",
        "Tippe für jede Zahl auf Nächste Kugel oder schalte Automatisch und das Tempo ein.",
        "Prüfe die Gewinnerkarte an der Tafel, auf der alle gezogenen Zahlen leuchten. Neues Spiel setzt alles zurück.",
      ],
      tips: [
        "Spiegle den Bildschirm auf den Fernseher, damit alle die Tafel sehen.",
        "Schalte Vorlesen ein, dann spielt auch, wer zieht, mit.",
      ],
      faq: [
        ["Was macht eine Bingo-Ziehung?", "Sie zieht die Zahlen zufällig, zeigt sie auf einer Tafel und liest sie vor, für Bingo zu Hause, in der Schule oder im Verein."],
        ["Sind die Karten kostenlos?", "Ja. Tippe auf 6 Karten drucken; für mehr einfach wiederholen, jede Karte ist anders."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "Ein kostenloses Weihnachts-Suchsel zum Spielen online: Finde Weihnachtswörter wie Christkind, Schlitten, Lametta, Lebkuchen und Stollen waagerecht, senkrecht und diagonal. Vier Wortlisten (Weihnachten, Winter, Weihnachtsessen und Wichtelwerkstatt), drei Größen von Leicht bis Schwer und in jedem Spiel ein neues Gitter, ganz ohne Ausdrucken.",
      howTo: [
        "Wähle Leicht, Mittel oder Schwer. Jedes Gitter versteckt 8 bis 14 Wörter eines Weihnachtsthemas.",
        "Fahr über ein Wort oder tippe auf seinen ersten und letzten Buchstaben. Die Wörter laufen waagerecht, senkrecht, diagonal und auf Schwer auch rückwärts.",
        "Finde alle Wörter der Liste. Je schneller, desto länger die Serie und desto mehr Punkte.",
      ],
      tips: [
        "Such zuerst seltene Buchstaben: das Ü in GLÜHWEIN oder das Z in ZIMTSTERN fallen auf.",
        "Lange Wörter wie CHRISTKIND sieht man am Anfang am leichtesten.",
        "Festgefahren? Ein Tipp lässt den ersten Buchstaben eines fehlenden Wortes leuchten.",
      ],
      faq: [
        ["Gibt es ein Weihnachts-Suchsel zum Ausdrucken?", "Dieses wird am Bildschirm gespielt und erzeugt jedes Mal ein neues Gitter, es geht also nie aus. Kostenlos auf Handy, Tablet und Computer."],
        ["Ist es für Kinder geeignet?", "Leicht nutzt kurze Wörter auf einem kleinen Gitter, ideal für Kinder; Schwer ist eine echte Herausforderung für Erwachsene."],
        ["Welche Wörter sind dabei?", "Weihnachten (Engel, Krippe, Stern), Winter (Schnee, Schal, Rodeln), Weihnachtsessen (Stollen, Lebkuchen, Gans) und die Wichtelwerkstatt."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Weihnachtsfilme-Quiz mit Antworten: 24 Fragen zu den Weihnachtsfilmen, die alle kennen, von Kevin – Allein zu Haus und Buddy über den Polarexpress bis Klaus und Stirb langsam. Vier Antworten, eine Uhr für Bonuspunkte, Party-Modus oder online mit bis zu 8.",
      howTo: [
        "Tippe vor Ablauf der Zeit auf eine der vier Antworten: Richtig gibt 100 Punkte, plus bis zu 100 fürs Tempo.",
        "Nach jeder Frage siehst du die richtige Antwort, oft mit einem Fakt.",
        "Spiel allein, reihum an einem Handy im Party-Modus oder Online mit bis zu 8 Leuten gleichzeitig.",
      ],
      tips: [
        "Lies alle vier Antworten, bevor du tippst.",
        "Sag es laut: Das hilft dem Gedächtnis.",
        "Lust auf alles? Die Hauptseite des Weihnachtsquiz hat alle Pakete.",
      ],
      faq: [
        ["Welche Fragen eignen sich für ein Weihnachtsfilme-Quiz?", "Wohin Kevins Familie fliegt (Paris), wer Buddy spielt (Will Ferrell) und welchen Beruf Jesper in Klaus hat (Postbote): Alles ist hier dabei, mit 21 weiteren Fragen."],
        ["Können wir zusammen spielen?", "Ja: Im Party-Modus geht ein Handy reihum, und Online spielen bis zu 8 Leute mit einem Link vom eigenen Handy."],
        ["Ist es kostenlos?", "Ja, kostenlos im Browser auf jedem Handy, Tablet oder Computer, ohne Konto und ohne Download."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Weihnachtsrätsel mit Lösungen: 25 „Was bin ich?“-Rätsel über Dinge, die man an Weihnachten sieht, vom Tannenbaum und Strumpf bis zum Schneemann, Schornstein und Adventskalender. Je vier Antworten zur Auswahl, für Kinder und Erwachsene.",
      howTo: [
        "Tippe vor Ablauf der Zeit auf eine der vier Antworten: Richtig gibt 100 Punkte, plus bis zu 100 fürs Tempo.",
        "Nach jeder Frage siehst du die richtige Antwort, oft mit einem Fakt.",
        "Spiel allein, reihum an einem Handy im Party-Modus oder Online mit bis zu 8 Leuten gleichzeitig.",
      ],
      tips: [
        "Lies alle vier Antworten, bevor du tippst.",
        "Sag es laut: Das hilft dem Gedächtnis.",
        "Lust auf alles? Die Hauptseite des Weihnachtsquiz hat alle Pakete.",
      ],
      faq: [
        ["Welche Weihnachtsrätsel gibt es für Kinder?", "„Ich habe eine Karottennase und Kohleaugen und verschwinde, wenn die Sonne kommt“ (ein Schneemann) ist ein Liebling. Hier gibt es 25, je mit vier Antworten."],
        ["Können wir zusammen spielen?", "Ja: Im Party-Modus geht ein Handy reihum, und Online spielen bis zu 8 Leute mit einem Link vom eigenen Handy."],
        ["Ist es kostenlos?", "Ja, kostenlos im Browser auf jedem Handy, Tablet oder Computer, ohne Konto und ohne Download."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "Ein Weihnachts-Emoji-Quiz: Errate den Weihnachtsfilm oder das Lied aus drei oder vier Emojis, etwa Haus, Junge und Flugzeug für Kevin – Allein zu Haus. 15 Rätsel mit vier Antworten, allein, reihum am Handy oder online mit bis zu 8.",
      howTo: [
        "Tippe vor Ablauf der Zeit auf eine der vier Antworten: Richtig gibt 100 Punkte, plus bis zu 100 fürs Tempo.",
        "Nach jeder Frage siehst du die richtige Antwort, oft mit einem Fakt.",
        "Spiel allein, reihum an einem Handy im Party-Modus oder Online mit bis zu 8 Leuten gleichzeitig.",
      ],
      tips: [
        "Lies alle vier Antworten, bevor du tippst.",
        "Sag es laut: Das hilft dem Gedächtnis.",
        "Lust auf alles? Die Hauptseite des Weihnachtsquiz hat alle Pakete.",
      ],
      faq: [
        ["Was ist ein Weihnachts-Emoji-Quiz?", "Du siehst ein paar Emojis und errätst den Weihnachtsfilm oder das Lied dahinter. 🔔🔔🛷 ist Jingle Bells; 🏠👦🧳✈️ ist Kevin – Allein zu Haus."],
        ["Können wir zusammen spielen?", "Ja: Im Party-Modus geht ein Handy reihum, und Online spielen bis zu 8 Leute mit einem Link vom eigenen Handy."],
        ["Ist es kostenlos?", "Ja, kostenlos im Browser auf jedem Handy, Tablet oder Computer, ohne Konto und ohne Download."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "Solitär mit 3 Karten ist klassisches Klondike, bei dem der Stapel drei Karten auf einmal aufdeckt und nur die oberste gespielt werden darf. So wird traditionell gespielt, und es ist ein echter Schritt über die Variante mit einer Karte. Jedes Spiel auf dieser Seite hat ein Löser geprüft: Jedes Spiel, das du startest, ist lösbar.",
      howTo: [
        "Lege alle 52 Karten auf die vier Ablagestapel oben, jede Farbe vom Ass bis zum König.",
        "In den sieben Spalten baust du abwärts mit wechselnden Farben (eine rote 9 auf eine schwarze 10). Eine Reihe offener Karten zieht man am Stück, und nur ein König darf in eine leere Spalte.",
        "Tippe auf den Stapel, um drei Karten aufzudecken. Nur die oberste der drei ist frei; spielst du sie, wird die darunter frei.",
        "Ist der Stapel leer, tippe auf seinen Platz, um den Ablagestapel umzudrehen und noch einmal durchzugehen, so oft du willst.",
        "Mittel sind die freundlicheren Spiele mit drei Karten, Schwer die, an denen der Löser am längsten saß. Rückgängig geht immer, und bei Zeig's mir zeigt Hops einen guten Zug und erklärt ihn.",
      ],
      tips: [
        "Lerne den Stapel kennen: Mit drei Karten siehst du jede dritte, und bei jedem Durchgang kommen dieselben, bis du eine vom Ablagestapel spielst. Eine einzige gespielte Karte verschiebt die ganze Reihenfolge und bringt neue Karten in Reichweite.",
        "Mach alle sinnvollen Züge auf dem Tisch, bevor du weiter aufdeckst. Eine frei gewordene Karte in einer Spalte kann genau die Karte vom Stapel aufnehmen, die du brauchst.",
        "Räume eine Spalte nur leer, wenn ein König bereitsteht.",
        "Schick niedrige Karten nicht zu früh auf die Ablage: Eine 3 oder 4 auf dem Tisch ist manchmal der einzige Platz für eine Stapelkarte der anderen Farbe.",
      ],
      faq: [
        ["Was ist Solitär mit 3 Karten?", "Klondike-Solitär, bei dem man drei Karten zieht: Jedes Tippen auf den Stapel deckt drei Karten auf, und nur die oberste ist spielbar."],
        ["Ist es schwerer als mit einer Karte?", "Ja. Pro Durchgang kommst du nur an jede dritte Karte, also zählt die Planung viel mehr. Hier hat ein Computer jedes Spiel mit drei Karten vorher gelöst, es gibt also immer einen Weg."],
        ["Wie oft darf ich den Stapel durchgehen?", "So oft du willst. Ist der Stapel leer, tippe auf seinen Platz, um den Ablagestapel umzudrehen."],
        ["Wo spiele ich mit einer Karte?", "Auf der Hauptseite von Solitär: Leicht und das Tagesspiel decken eine Karte nach der anderen auf."],
      ],
    },
    "spider-4-suits": {
      intro:
        "Spider Solitär mit 4 Farben ist die Profi-Version von Spider: alle vier Farben, zwei Decks und zehn Spalten, und nur Reihen in einer Farbe lassen sich zusammen verschieben. Es braucht Geduld und viel Rückgängig, und nicht jedes Spiel mit 4 Farben ist lösbar. Genau deshalb fühlt sich ein Sieg so gut an.",
      howTo: [
        "104 Karten werden ausgeteilt: 54 auf zehn Spalten, nur die unterste jeder Spalte offen, und 50 bleiben im Stapel für fünf weitere Runden.",
        "Lege jede Karte auf eine um eins höhere, egal welche Farbe. Eine Herz-7 darf auf eine Kreuz-8.",
        "Nur eine geordnete Reihe in einer Farbe zieht man als Gruppe. Gemischte Reihen musst du Karte für Karte abbauen.",
        "Baust du eine Reihe vom König bis zum Ass in einer Farbe, verlässt sie den Tisch. Räume alle acht ab, um zu gewinnen.",
        "Tippe auf den Stapel, um auf jede Spalte eine Karte zu geben (nicht, solange eine Spalte leer ist). Mit den Stufen-Knöpfen wechselst du jederzeit zwischen 1, 2 und 4 Farben.",
      ],
      tips: [
        "Baue in einer Farbe, wann immer du die Wahl hast. Eine einfarbige Reihe kann wandern, eine gemischte steckt fest.",
        "Leere Spalten sind dein bestes Werkzeug: Nutze sie, um Reihen umzuschichten und verdeckte Karten aufzudecken, bevor du sie endgültig belegst.",
        "Nimm dir zuerst die Spalten mit den meisten verdeckten Karten vor; dort liegen die Karten, die du später brauchst.",
        "Räum auf, bevor du neu austeilst: Jede Runde legt eine Karte auf jede Spalte und kann eine fast fertige Reihe verschütten.",
        "Bei 4 Farben: Probier einen Weg aus und nimm ihn zurück, wenn er ins Leere führt. Rückgängig ist hier unbegrenzt.",
      ],
      faq: [
        ["Wie schwer ist Spider mit 4 Farben?", "Es ist die schwerste Spider-Stufe. Mit vier Farben sind die meisten Reihen gemischt, und du hast viel weniger Züge. Gute Spieler gewinnen einen ordentlichen Teil der Spiele, aber nicht alle."],
        ["Ist jedes Spiel mit 4 Farben lösbar?", "Nein. Manche Spiele mit 4 Farben haben gar keine Lösung. Wenn du nach ein paar Versuchen mit Rückgängig festhängst, starte ein neues Spiel."],
        ["Was ist der Unterschied zwischen 1, 2 und 4 Farben?", "Die Zahl der Farben in den beiden Decks. Mit 1 Farbe ist jede Karte Pik und jede Reihe beweglich; mit 4 Farben musst du sorgfältig in einer Farbe bauen, um überhaupt etwas zu bewegen."],
        ["Ist es kostenlos?", "Ja. Spiele Spider Solitär mit 4 Farben kostenlos im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung."],
      ],
    },
    "spider-1-suit": {
      intro:
        "Spider Solitär mit 1 Farbe ist die entspannte Spider-Version: zwei Decks nur aus Pik, also lässt sich jede Reihe, die du baust, verschieben. So lernt man Spider am besten, und fast jedes Spiel ist zu gewinnen.",
      howTo: [
        "104 Pik-Karten werden ausgeteilt: 54 auf zehn Spalten (nur die unterste offen) und 50 bleiben im Stapel für fünf weitere Runden.",
        "Lege jede Karte auf die um eins höhere. Mit nur einer Farbe zieht jede geordnete Reihe zusammen.",
        "Baust du eine Reihe vom König bis zum Ass, verlässt sie den Tisch. Räume alle acht ab, um zu gewinnen.",
        "Tippe auf den Stapel, um auf jede Spalte eine neue Karte zu geben. Solange eine Spalte leer ist, geht das nicht.",
        "Wenn du mehr willst, wechsle mit den Stufen-Knöpfen zu 2 oder 4 Farben.",
      ],
      tips: [
        "Deck zuerst verdeckte Karten auf: Jede aufgedeckte Karte gibt dir mehr Möglichkeiten.",
        "Mit einer leeren Spalte kannst du eine lange Reihe teilen und an besserer Stelle neu aufbauen.",
        "Leg jede Karte auf die höchstmögliche: eine 6 auf eine 7 ist besser als eine lose 6.",
        "Spiel alle Züge, bevor du neu austeilst; jede Runde landet auf allen Spalten.",
      ],
      faq: [
        ["Ist Spider mit 1 Farbe leicht?", "Es ist die leichteste Spider-Stufe und ideal zum Einstieg. Etwas planen musst du trotzdem, aber fast jedes Spiel ist lösbar."],
        ["Was bedeutet 1 Farbe bei Spider Solitär?", "Beide Decks bestehen nur aus Pik. Du musst also nicht auf Farben achten: Jede geordnete Reihe ist beweglich."],
        ["Wie gewinnt man Spider Solitär?", "Indem man acht Reihen vom König bis zum Ass baut. Jede fertige Reihe verlässt den Tisch, und wenn er leer ist, hast du gewonnen."],
        ["Kann ich die schwereren Versionen spielen?", "Ja. Wähle 2 oder 4 Farben mit den Knöpfen über dem Tisch oder öffne die Seite Spider Solitär 4 Farben."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Schwere Suchsel für alle, denen die üblichen Gitter zu leicht sind. Schwer bietet 12×12-Gitter mit Wörtern in alle acht Richtungen, auch rückwärts; Experte geht auf 14×14, mit längeren Wörtern, einem Gitter aus den Buchstaben der versteckten Wörter selbst und Ködern, die ein Wort beginnen und dann abbiegen.",
      howTo: [
        "Finde alle Wörter der Liste im Gitter. Sie können waagerecht, senkrecht, diagonal und rückwärts stehen.",
        "Zieh über ein Wort, um es einzukreisen, oder tippe erst den ersten und dann den letzten Buchstaben an.",
        "Schwer: 12×12-Gitter, 11 Wörter. Experte: 14×14, 12 Wörter mit mindestens vier Buchstaben.",
        "Bei Experte Vorsicht vor Ködern: die ersten Buchstaben eines echten Worts, in eine andere Richtung gelegt und abgebrochen. Prüf das ganze Wort, bevor du ziehst.",
        "Du hast drei Hinweise pro Spiel, und bei Zeig's mir erklärt Hops, welches Wort du am leichtesten findest und warum.",
      ],
      tips: [
        "Such den seltensten Buchstaben eines Worts, nicht den ersten. Bei Experte besteht das Gitter aus den Buchstaben der versteckten Wörter, häufige Anfangsbuchstaben sind also überall.",
        "Denk auch rückwärts: Lies die letzten zwei Buchstaben eines Worts als Paar, denn viele verstecken sich von rechts nach links oder von unten nach oben.",
        "Geh das Gitter mit System durch, Zeile für Zeile oder Spalte für Spalte, statt hin und her zu springen.",
        "Doppelbuchstaben (wie EE, LL oder SS) fallen schneller auf als einzelne Buchstaben. Such sie zuerst.",
      ],
      faq: [
        ["Was macht ein Suchsel schwer?", "Ein größeres Gitter, mehr Wörter, Wörter in alle acht Richtungen und rückwärts, und Buchstaben, die wie echte Wörter aussehen. Experte vereint all das."],
        ["In wie viele Richtungen laufen die Wörter?", "In acht: von links nach rechts, von rechts nach links, nach oben, nach unten und in die vier Diagonalen."],
        ["Was sind Köder?", "Bei Experte stecken ein paar falsche Anfänge im Gitter: der Beginn eines echten Worts, der abbricht. Damit wird die Suche nach dem ersten Buchstaben viel schwerer."],
        ["Ist es kostenlos?", "Ja. Das schwere Suchsel ist kostenlos im Browser auf Handy oder Computer, ohne Download und ohne Anmeldung."],
      ],
    },
    "mapquiz-europe": {"intro": "Spiel das Europa-Länder-Quiz kostenlos: Tippe die Länder Europas auf der Karte an, 46 insgesamt, von Russland und der Türkei bis zu den Zwergstaaten Vatikanstadt, San Marino, Monaco, Liechtenstein und Andorra. Fang mit den großen Ländern an und arbeite dich Level für Level zu den kleinen vor, oder wechsle auf Schwer und tipp den Namen des Landes ein, das aufleuchtet.", "howTo": ["Die Karte zeigt Europa. Über der Karte erscheint ein Ländername: Tippe das Land an. Du hast 3 Versuche pro Land.", "Jedes Level hat 10 Länder: Finde 8, um es zu schaffen. Die ersten Level nehmen die größten Länder, spätere die kleinen.", "Zoome mit zwei Fingern, dem Mausrad oder + und −, und zieh die Karte, um sie zu verschieben. Winzige Länder haben einen Kreis zum Antippen.", "Schwer: Ein Land leuchtet auf und du tippst seinen Namen ein. Zeig's mir zeichnet einen Ring um die Gegend, in der du suchen musst."], "tips": ["Lerne zuerst die großen: Russland, die Ukraine, Frankreich, Spanien, Schweden, Deutschland, Finnland, Norwegen und Polen bedecken den Großteil der Karte.", "Der Balkan ist der schwierige Teil: von Nordwesten nach Süden Slowenien, Kroatien, Bosnien und Herzegowina, Serbien, Montenegro, Nordmazedonien und Albanien, dann Griechenland.", "Zoome für die Zwergstaaten hinein: San Marino und die Vatikanstadt liegen mitten in Italien, Monaco an der französischen Küste, Liechtenstein zwischen der Schweiz und Österreich, Andorra zwischen Frankreich und Spanien."], "faq": [["Wie viele Länder sind auf der Europakarte?", "46, darunter Russland, die Türkei und Zypern sowie Zwergstaaten wie die Vatikanstadt und Monaco."], ["Was sind die kleinsten Länder Europas?", "Vatikanstadt, Monaco, San Marino, Liechtenstein, Malta und Andorra. Auf der Karte haben sie einen Kreis zum Antippen."], ["Kann ich die Namen stattdessen eintippen?", "Ja: Auf Schwer leuchtet ein Land auf und du tippst seinen Namen ein, mit Vorschlägen beim Tippen."]]},
    "mapquiz-africa": {"intro": "Spiel das Afrika-Länder-Quiz kostenlos: Tippe alle 54 Länder Afrikas auf der Karte an, von Algerien, dem größten, bis zu den Inselstaaten Seychellen, Mauritius und Kap Verde. Die Level beginnen mit den größten Ländern und gehen dann zu den kleinen über; auf Schwer leuchtet ein Land auf und du tippst seinen Namen ein.", "howTo": ["Die Karte zeigt Afrika. Über der Karte erscheint ein Ländername: Tippe das Land an. Du hast 3 Versuche pro Land.", "Jedes Level hat 10 Länder: Finde 8, um es zu schaffen. Die ersten Level nehmen die größten Länder, spätere die kleinen.", "Zoome mit zwei Fingern, dem Mausrad oder + und −, und zieh die Karte, um sie zu verschieben. Winzige Länder haben einen Kreis zum Antippen.", "Schwer: Ein Land leuchtet auf und du tippst seinen Namen ein. Zeig's mir zeichnet einen Ring um die Gegend, in der du suchen musst."], "tips": ["Nutze die Küsten: Am Mittelmeer liegen Marokko, Algerien, Tunesien, Libyen und Ägypten; am Horn von Afrika Eritrea, Dschibuti und Somalia.", "In Westafrika liegen die meisten kleinen Länder dicht beieinander: Folge der Küste von Senegal und Gambia bis Nigeria und Kamerun.", "Sechs Länder sind Inseln: Kap Verde, São Tomé und Príncipe, die Komoren, Madagaskar, Mauritius und die Seychellen."], "faq": [["Wie viele Länder hat Afrika?", "54, und alle sind auf dieser Karte."], ["Was ist das größte Land Afrikas?", "Algerien, gefolgt von der DR Kongo und dem Sudan."], ["Welches afrikanische Land liegt in einem anderen?", "Lesotho ist vollständig von Südafrika umschlossen, und Gambia ist bis auf seine Küste von Senegal umgeben."]]},
    "mapquiz-asia": {"intro": "Spiel das Asien-Länder-Quiz kostenlos: Tippe die 48 Länder Asiens auf der Karte an, von der Türkei und dem Nahen Osten bis China, Indien, Japan und Indonesien, dazu kleine Länder wie Singapur, Bahrain und die Malediven. Schaffe Level mit je 10 Ländern oder tipp die Namen auf Schwer ein.", "howTo": ["Die Karte zeigt Asien. Über der Karte erscheint ein Ländername: Tippe das Land an. Du hast 3 Versuche pro Land.", "Jedes Level hat 10 Länder: Finde 8, um es zu schaffen. Die ersten Level nehmen die größten Länder, spätere die kleinen.", "Zoome mit zwei Fingern, dem Mausrad oder + und −, und zieh die Karte, um sie zu verschieben. Winzige Länder haben einen Kreis zum Antippen.", "Schwer: Ein Land leuchtet auf und du tippst seinen Namen ein. Zeig's mir zeichnet einen Ring um die Gegend, in der du suchen musst."], "tips": ["Orientiere dich an China, Indien und Russland und füll dann die Länder drumherum aus.", "Die fünf „-stan“-Länder Zentralasiens liegen zusammen nördlich von Afghanistan: Kasachstan, Usbekistan, Turkmenistan, Kirgisistan und Tadschikistan.", "Südostasien besteht vor allem aus Halbinseln und Inseln: Myanmar, Thailand, Laos, Kambodscha und Vietnam auf dem Festland, Malaysia, Indonesien, die Philippinen, Brunei, Singapur und Osttimor auf dem Meer."], "faq": [["Wie viele Länder sind auf der Asienkarte?", "48, darunter Russland und die Türkei, die zum Teil in Europa liegen."], ["Was sind die kleinsten Länder Asiens?", "Die Malediven, Singapur und Bahrain; zoome hinein und tippe ihre Kreise an."], ["Gibt es auch eine Karte vom Nahen Osten?", "Ja, der Nahe Osten hat eine eigene Karte mit 16 Ländern."]]},
    "mapquiz-middle-east": {"intro": "Spiel das Quiz zur Karte vom Nahen Osten kostenlos: Tippe die 16 Länder des Nahen Ostens auf der Karte an, von Ägypten und der Türkei bis Iran, Saudi-Arabien, Jemen und die Golfstaaten. Die Karte ist kurz und in wenigen Minuten geschafft, und auf Schwer tippst du jeden Namen ein.", "howTo": ["Die Karte zeigt den Nahen Osten. Über der Karte erscheint ein Ländername: Tippe das Land an. Du hast 3 Versuche pro Land.", "Jedes Level hat 10 Länder: Finde 8, um es zu schaffen. Die ersten Level nehmen die größten Länder, spätere die kleinen.", "Zoome mit zwei Fingern, dem Mausrad oder + und −, und zieh die Karte, um sie zu verschieben. Winzige Länder haben einen Kreis zum Antippen.", "Schwer: Ein Land leuchtet auf und du tippst seinen Namen ein. Zeig's mir zeichnet einen Ring um die Gegend, in der du suchen musst."], "tips": ["Fang mit den großen vier an: Saudi-Arabien, Iran, Ägypten und die Türkei.", "Rund um den Persischen Golf, von Norden nach Süden: Kuwait, Bahrain (eine Insel, zoome hinein), Katar, die Vereinigten Arabischen Emirate und Oman.", "An der Mittelmeerküste, von Norden nach Süden: Syrien, der Libanon und Palästina, dahinter im Landesinneren Jordanien."], "faq": [["Welche Länder sind auf der Karte vom Nahen Osten?", "Ägypten, Bahrain, Irak, Iran, Jemen, Jordanien, Katar, Kuwait, Libanon, Oman, Palästina, Saudi-Arabien, Syrien, die Türkei, die Vereinigten Arabischen Emirate und Zypern."], ["Welches ist das kleinste Land darauf?", "Bahrain, eine Insel im Persischen Golf; es hat einen Kreis zum Antippen."], ["Wie lange dauert ein Level?", "Etwa eine Minute: 10 Länder mit je 3 Versuchen."]]},
    "mapquiz-north-america": {"intro": "Spiel das Quiz zur Nordamerika-Karte kostenlos: Tippe die 23 Länder Nordamerikas auf der Karte an, Kanada, die USA und Mexiko, die sieben Länder Mittelamerikas und die Inselstaaten der Karibik. Zoome bei den kleinen Inseln hinein, schaffe Level mit je 10 Ländern oder tipp die Namen auf Schwer ein.", "howTo": ["Die Karte zeigt Nordamerika. Über der Karte erscheint ein Ländername: Tippe das Land an. Du hast 3 Versuche pro Land.", "Jedes Level hat 10 Länder: Finde 8, um es zu schaffen. Die ersten Level nehmen die größten Länder, spätere die kleinen.", "Zoome mit zwei Fingern, dem Mausrad oder + und −, und zieh die Karte, um sie zu verschieben. Winzige Länder haben einen Kreis zum Antippen.", "Schwer: Ein Land leuchtet auf und du tippst seinen Namen ein. Zeig's mir zeichnet einen Ring um die Gegend, in der du suchen musst."], "tips": ["Kanada, die USA und Mexiko sind leicht; die Punkte holst du in Mittelamerika und der Karibik.", "Mittelamerika reicht von Guatemala und Belize hinunter bis Panama.", "Die Karibikinseln sind auf dieser Karte winzig: Zoome hinein oder spiel die Karte Mittelamerika & Karibik für eine nähere Ansicht."], "faq": [["Wie viele Länder hat Nordamerika?", "23 unabhängige Länder, von Kanada bis Trinidad und Tobago."], ["Gehört Mittelamerika zu Nordamerika?", "Ja, zusammen mit den Karibikinseln."], ["Ist Grönland auf der Karte?", "Es wird gezeigt, aber nicht abgefragt, weil es zum Königreich Dänemark gehört."]]},
    "mapquiz-central-america": {"intro": "Spiel das Quiz zur Karte von Mittelamerika und der Karibik kostenlos: Tippe die 7 Länder Mittelamerikas und die 13 Inselstaaten der Karibik auf einer Nahkarte an, von Guatemala bis Panama und von den Bahamas bis Trinidad und Tobago.", "howTo": ["Die Karte zeigt Mittelamerika und die Karibik. Über der Karte erscheint ein Ländername: Tippe das Land an. Du hast 3 Versuche pro Land.", "Jedes Level hat 10 Länder: Finde 8, um es zu schaffen. Die ersten Level nehmen die größten Länder, spätere die kleinen.", "Zoome mit zwei Fingern, dem Mausrad oder + und −, und zieh die Karte, um sie zu verschieben. Winzige Länder haben einen Kreis zum Antippen.", "Schwer: Ein Land leuchtet auf und du tippst seinen Namen ein. Zeig's mir zeichnet einen Ring um die Gegend, in der du suchen musst."], "tips": ["Mittelamerika von Norden nach Süden: Guatemala und Belize, El Salvador und Honduras, Nicaragua, Costa Rica, Panama.", "Zuerst die großen Inseln: Kuba, Jamaika und Hispaniola, das sich Haiti (Westen) und die Dominikanische Republik (Osten) teilen.", "Die kleinen Inseln bilden eine Kette nach Südosten: St. Kitts und Nevis, Antigua und Barbuda, Dominica, St. Lucia, St. Vincent und die Grenadinen und Grenada, dazu Barbados weiter östlich und Trinidad und Tobago nahe Venezuela."], "faq": [["Wie viele Länder hat Mittelamerika?", "7: Belize, Costa Rica, El Salvador, Guatemala, Honduras, Nicaragua und Panama."], ["Wie viele Inselstaaten gibt es in der Karibik?", "13 unabhängige Inselstaaten, alle auf dieser Karte."], ["Welches ist das größte Land der Karibik?", "Kuba."]]},
    "mapquiz-south-america": {"intro": "Spiel das Südamerika-Länder-Quiz kostenlos: Tippe die 12 Länder Südamerikas auf der Karte an, von Kolumbien und Venezuela im Norden bis Chile und Argentinien im Süden. Die Karte ist schnell gelernt, und auf Schwer tippst du jeden Namen ein.", "howTo": ["Die Karte zeigt Südamerika. Über der Karte erscheint ein Ländername: Tippe das Land an. Du hast 3 Versuche pro Land.", "Jedes Level hat 10 Länder: Finde 8, um es zu schaffen. Die ersten Level nehmen die größten Länder, spätere die kleinen.", "Zoome mit zwei Fingern, dem Mausrad oder + und −, und zieh die Karte, um sie zu verschieben. Winzige Länder haben einen Kreis zum Antippen.", "Schwer: Ein Land leuchtet auf und du tippst seinen Namen ein. Zeig's mir zeichnet einen Ring um die Gegend, in der du suchen musst."], "tips": ["Die Westküste hinunter: Kolumbien, Ecuador, Peru, Chile.", "An der Nordküste, von Westen nach Osten: Venezuela, Guyana, Suriname (Französisch-Guayana daneben gehört zu Frankreich).", "Bolivien und Paraguay sind die beiden Länder ohne Küste; Uruguay liegt zwischen Brasilien und Argentinien."], "faq": [["Wie viele Länder hat Südamerika?", "12 unabhängige Länder. Französisch-Guayana ist ein Überseegebiet Frankreichs."], ["Welches ist das größte?", "Brasilien, das etwa die Hälfte des Kontinents einnimmt."], ["Welche Länder haben keinen Zugang zum Meer?", "Bolivien und Paraguay."]]},
    "mapquiz-oceania": {"intro": "Spiel das Quiz zur Ozeanien-Karte kostenlos: Tippe Australien, Neuseeland, Papua-Neuguinea und die Inselstaaten des Pazifiks auf der Karte an, von Palau und Mikronesien bis Fidschi, Samoa, Tonga und Kiribati. Die meisten sind winzig, also zoome hinein und tippe ihre Kreise an.", "howTo": ["Die Karte zeigt Ozeanien. Über der Karte erscheint ein Ländername: Tippe das Land an. Du hast 3 Versuche pro Land.", "Jedes Level hat 10 Länder: Finde 8, um es zu schaffen. Die ersten Level nehmen die größten Länder, spätere die kleinen.", "Zoome mit zwei Fingern, dem Mausrad oder + und −, und zieh die Karte, um sie zu verschieben. Winzige Länder haben einen Kreis zum Antippen.", "Schwer: Ein Land leuchtet auf und du tippst seinen Namen ein. Zeig's mir zeichnet einen Ring um die Gegend, in der du suchen musst."], "tips": ["Australien, Neuseeland und Papua-Neuguinea sind leicht; der Rest sind Inseln.", "Nördlich des Äquators: Palau, Mikronesien, die Marshallinseln und Nauru.", "Südöstlich von Papua-Neuguinea: die Salomonen, Vanuatu, Fidschi, dann weiter östlich Tonga und Samoa."], "faq": [["Wie viele Länder sind auf der Ozeanien-Karte?", "13: Australien, Fidschi, Kiribati, die Marshallinseln, Mikronesien, Nauru, Neuseeland, Palau, Papua-Neuguinea, die Salomonen, Samoa, Tonga und Vanuatu."], ["Warum sind manche Länder Kreise?", "Es sind Inseln, die in dieser Größe zu klein zum Sehen sind: Tippe den Kreis an oder zoome hinein."], ["Ist es schwer?", "Die Inselstaaten schon: Nutze Zeig's mir, um die Gegend zu sehen."]]},
    "mapquiz-us-states": {"intro": "Spiel das US-Bundesstaaten-Quiz kostenlos: Tippe jeden Bundesstaat der USA auf der Karte an, von großen wie Texas und Kalifornien bis zu den kleinen Rhode Island und Delaware. Alaska und Hawaii haben ihre eigene Ecke. Schaff Level mit je 10 Staaten oder wechsle auf Schwer und tippe den Namen des Staats ein, der aufleuchtet.", "howTo": ["Über der Karte erscheint der Name eines Bundesstaats: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.", "Jedes Level hat 10 Namen: Finde 8, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 50 kennst.", "Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.", "Alaska und Hawaii stehen unten links in der Ecke, wie auf den meisten Karten der USA.", "Schwer: Ein Bundesstaat leuchtet auf und du tippst seinen Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."], "tips": ["Fang mit den markanten Umrissen an: Florida, Texas, Kalifornien, Michigan und Maine erkennst du sofort.", "Lerne die Rechtecke im Westen in Reihen: Washington, Oregon, Idaho, Montana; dann Nevada, Utah, Wyoming, Colorado.", "Neuengland ist winzig: Zoom hinein für Connecticut, Rhode Island, Massachusetts, Vermont und New Hampshire."], "faq": [["Wie viele Bundesstaaten sind auf der Karte?", "Alle 50. Washington, D.C. ist ein Bundesdistrikt und kein Bundesstaat, deshalb wird er nicht abgefragt."], ["Welcher Bundesstaat ist der größte, welcher der kleinste?", "Alaska ist der größte, Rhode Island der kleinste."], ["Wo sind Alaska und Hawaii?", "Unten links in der Ecke, kleiner und näher gezeichnet, wie auf den meisten Karten der USA."]]},
    "mapquiz-es-provinces": {"intro": "Spiel das Spanien-Provinzen-Quiz kostenlos: Tippe alle 50 Provinzen Spaniens auf der Karte an, von A Coruña und Girona bis Cádiz und zu den Kanarischen Inseln. Die Level beginnen mit den größten Provinzen und gehen dann zu den kleinen über; auf Schwer leuchtet eine Provinz auf und du tippst ihren Namen ein.", "howTo": ["Über der Karte erscheint der Name einer Provinz: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.", "Jedes Level hat 10 Namen: Finde 8, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 50 kennst.", "Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.", "Die Kanarischen Inseln stehen in einem Kasten unten links.", "Schwer: Eine Provinz leuchtet auf und du tippst ihren Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."], "tips": ["Lerne zuerst die Küste: Die Provinzen am Meer bilden einen Ring um die Provinzen im Landesinneren.", "Ordne sie nach autonomen Gemeinschaften: Andalusien hat 8 Provinzen, Kastilien und León 9, Katalonien 4, Galicien 4.", "Die Kanarischen Inseln (Las Palmas und Santa Cruz de Tenerife) liegen im Kasten unten links."], "faq": [["Wie viele Provinzen hat Spanien?", "50, dazu die autonomen Städte Ceuta und Melilla, die nicht auf dieser Karte sind."], ["Welche Provinz ist die größte, welche die kleinste?", "Badajoz ist die größte, Gipuzkoa die kleinste."], ["Wo sind die Kanarischen Inseln?", "Im Kasten unten links, im selben Maßstab wie das Festland."]]},
    "mapquiz-tr-provinces": {"intro": "Spiel das Türkei-Kartenspiel kostenlos: Tippe alle 81 Provinzen der Türkei auf der Karte an, von Edirne im Westen bis Hakkâri im Osten. Die ersten Level bringen die größten Provinzen wie Konya und Sivas, spätere die kleinen; auf Schwer leuchtet eine Provinz auf und du tippst ihren Namen ein.", "howTo": ["Über der Karte erscheint der Name einer Provinz: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.", "Jedes Level hat 10 Namen: Finde 8, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 81 kennst.", "Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.", "Schwer: Eine Provinz leuchtet auf und du tippst ihren Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."], "tips": ["Nutze die Küsten: die Schwarzmeerprovinzen im Norden, die Ägäis im Westen und das Mittelmeer im Süden.", "Orientiere dich an den großen Städten: Istanbul, Ankara, Izmir, Bursa und Antalya.", "Im Osten liegen viele mittelgroße Provinzen dicht beieinander: Lerne sie rund um den Vansee."], "faq": [["Wie viele Provinzen hat die Türkei?", "81."], ["Welche Provinz ist die größte, welche die kleinste?", "Konya ist die größte, Yalova die kleinste."], ["Kann ich die Namen eintippen?", "Ja, auf Schwer: Eine Provinz leuchtet auf und du tippst ihren Namen ein."]]},
    "mapquiz-br-states": {"intro": "Spiel das Brasilien-Bundesstaaten-Quiz kostenlos: Tippe die 26 Bundesstaaten Brasiliens und den Bundesdistrikt auf der Karte an, vom riesigen Amazonas und Pará bis zu den kleinen Sergipe und Alagoas. Schaff Level mit je 10 Gebieten oder wechsle auf Schwer und tippe den Namen des Staats ein, der aufleuchtet.", "howTo": ["Über der Karte erscheint der Name eines Bundesstaats: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.", "Jedes Level hat 10 Namen: Finde 8, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 27 kennst.", "Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.", "Schwer: Ein Bundesstaat leuchtet auf und du tippst seinen Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."], "tips": ["Fang mit den Riesen an: Amazonas, Pará, Mato Grosso und Minas Gerais.", "Der Nordosten hat neun Staaten an der Küste: Lerne sie der Reihe nach von Maranhão bis Bahia.", "Der Bundesdistrikt ist das kleine Viereck um Brasília, mitten in Goiás."], "faq": [["Wie viele Bundesstaaten hat Brasilien?", "26 Bundesstaaten und dazu den Bundesdistrikt, also 27 Gebiete auf dieser Karte."], ["Welcher Bundesstaat ist der größte, welcher der kleinste?", "Amazonas ist der größte, Sergipe der kleinste Bundesstaat."], ["Wo liegt Brasília?", "Im Bundesdistrikt, dem kleinen Gebiet, das von Goiás umgeben ist."]]},
    "mapquiz-fr-departments": {"intro": "Spiel das Frankreich-Départements-Quiz kostenlos: Tippe die 96 Départements des französischen Festlands und Korsikas auf der Karte an, von Nord und Finistère bis Alpes-Maritimes und Corse-du-Sud. Die ersten Level bringen die größten Départements, spätere die kleinen rund um Paris; auf Schwer leuchtet ein Département auf und du tippst seinen Namen ein.", "howTo": ["Über der Karte erscheint der Name eines Départements: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.", "Jedes Level hat 10 Namen: Finde 8, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 96 kennst.", "Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.", "Schwer: Ein Département leuchtet auf und du tippst seinen Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."], "tips": ["Lerne zuerst die Küste und die Grenzen, dann füll die Mitte auf.", "Die Départements um Paris sind winzig: Zoom hinein für Paris, Hauts-de-Seine, Seine-Saint-Denis und Val-de-Marne.", "Viele Départements sind nach Flüssen benannt: Folge der Loire, der Seine oder der Garonne."], "faq": [["Wie viele Départements sind auf der Karte?", "96, die Départements des französischen Festlands und Korsikas. Die 5 Überseedépartements sind nicht auf dieser Karte."], ["Welches Département ist das größte, welches das kleinste?", "Auf dem Festland ist Gironde das größte und Paris das kleinste."], ["Kann ich die Namen eintippen?", "Ja, auf Schwer: Ein Département leuchtet auf und du tippst seinen Namen ein."]]},
    "mapquiz-de-states": {"intro": "Spiel das Bundesländer-Quiz kostenlos: Tippe alle 16 Bundesländer Deutschlands auf der Karte an, von Schleswig-Holstein im Norden bis Bayern im Süden, dazu die drei Stadtstaaten Berlin, Hamburg und Bremen. Die Karte lernst du schnell; danach wechselst du auf Schwer und tippst jeden Namen ein.", "howTo": ["Über der Karte erscheint der Name eines Bundeslands: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.", "Jedes Level hat 10 Namen: Finde 8, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 16 kennst.", "Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.", "Schwer: Ein Bundesland leuchtet auf und du tippst seinen Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."], "tips": ["Bayern und Baden-Württemberg teilen sich den Süden; Niedersachsen ist das große Land im Nordwesten.", "Die drei Stadtstaaten sind klein: Berlin liegt mitten in Brandenburg, Hamburg und Bremen im Norden.", "Das Saarland ist das kleine Bundesland an der Grenze zu Frankreich."], "faq": [["Wie viele Bundesländer hat Deutschland?", "16."], ["Welches Bundesland ist das größte, welches das kleinste?", "Bayern ist das größte, Bremen das kleinste."], ["Welche Bundesländer sind Städte?", "Berlin, Hamburg und Bremen."]]},
    "mapquiz-it-regions": {"intro": "Spiel das Italien-Regionen-Quiz kostenlos: Tippe alle 20 Regionen Italiens auf der Karte an, vom Aostatal und der Lombardei im Norden bis Sizilien und Sardinien. Die Karte lernst du schnell; danach wechselst du auf Schwer und tippst den Namen jeder Region ein, die aufleuchtet.", "howTo": ["Über der Karte erscheint der Name einer Region: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.", "Jedes Level hat 10 Namen: Finde 8, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 20 kennst.", "Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.", "Schwer: Eine Region leuchtet auf und du tippst ihren Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."], "tips": ["Lerne den Stiefel von oben bis zur Spitze: erst den Norden, dann die Mitte (Toskana, Umbrien, Marken, Latium), dann den Süden.", "Die zwei großen Inseln sind eigene Regionen: Sizilien und Sardinien.", "Kleine Regionen: Aostatal, Molise und Ligurien; zoom bei Bedarf hinein."], "faq": [["Wie viele Regionen hat Italien?", "20."], ["Welche Region ist die größte, welche die kleinste?", "Sizilien ist die größte, das Aostatal die kleinste."], ["Kann ich die Namen eintippen?", "Ja, auf Schwer: Eine Region leuchtet auf und du tippst ihren Namen ein."]]},
    "mapquiz-pl-voivodeships": {"intro": "Spiel das Polen-Woiwodschaften-Quiz kostenlos: Tippe alle 16 Woiwodschaften Polens auf der Karte an, von Westpommern und Pommern an der Ostsee bis Kleinpolen und Karpatenvorland im Süden. Die Karte lernst du schnell; danach wechselst du auf Schwer und tippst jeden Namen ein.", "howTo": ["Über der Karte erscheint der Name einer Woiwodschaft: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.", "Jedes Level hat 10 Namen: Finde 8, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 16 kennst.", "Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.", "Schwer: Eine Woiwodschaft leuchtet auf und du tippst ihren Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."], "tips": ["An der Ostseeküste liegen Westpommern, Pommern und Ermland-Masuren.", "Masowien rund um Warschau ist die größte, mitten im Osten der Karte.", "Im Süden, von West nach Ost: Niederschlesien, Opole, Schlesien, Kleinpolen und Karpatenvorland."], "faq": [["Wie viele Woiwodschaften hat Polen?", "16."], ["Welche Woiwodschaft ist die größte, welche die kleinste?", "Masowien ist die größte, Opole die kleinste."], ["Kann ich die Namen eintippen?", "Ja, auf Schwer: Eine Woiwodschaft leuchtet auf und du tippst ihren Namen ein."]]},
    "flags-capitals": {"intro": "Spiel das Hauptstädte-Quiz gratis: Ein Land und seine Flagge erscheinen, und du nennst die Hauptstadt, von Paris und Tokio bis Ouagadougou und Ulaanbaatar. Leicht und Mittel geben 4 Antworten vor, auf Schwer tippst du die Hauptstadt selbst, und jedes Level mit 10 Ländern bringt weniger bekannte Länder.", "howTo": ["Ein Land und seine Flagge erscheinen: Nenne die Hauptstadt. Leicht und Mittel geben 4 Antworten vor; auf Schwer tippst du sie, mit Vorschlägen beim Tippen.", "Jedes Level hat 10 Länder aus aller Welt: Schaffe 8, um es zu bestehen und das nächste freizuschalten. Die ersten Level nutzen die bekanntesten Länder, spätere die schwierigeren.", "Nach drei Fehlern ist das Level vorbei. Dein Level wird gespeichert, du kannst also später weitermachen.", "Zeig's mir verrät den ersten Buchstaben der Hauptstadt und streicht bei 4 Antworten zwei falsche."], "tips": ["Lerne die Hauptstädte, die nicht die größte Stadt sind: Canberra (nicht Sydney), Ottawa (nicht Toronto), Brasília (nicht Rio), Ankara (nicht Istanbul), Abuja (nicht Lagos).", "Viele Hauptstädte tragen den Namen ihres Landes: Mexiko-Stadt, Guatemala-Stadt, Panama-Stadt, Kuwait-Stadt, Singapur, Monaco.", "Lerne nach Regionen: zuerst Europa (probier die Seite mit Europas Hauptstädten), dann Südamerika, dann Afrika."], "faq": [["Wie viele Hauptstädte gibt es?", "Eine für jedes der 194 Länder im Quiz; ein paar Länder haben mehr als eine, und das Quiz nimmt auch die anderen Namen an."], ["Kann ich die Namen auf Deutsch tippen?", "Ja: Tippe die Hauptstadt auf Deutsch oder Englisch; gängige Schreibweisen klappen auch."], ["Gibt es eine Version nur mit Europa?", "Ja, das Quiz zu Europas Hauptstädten fragt nur europäische Länder ab."]]},
    "flags-capitals-europe": {"intro": "Spiel das Hauptstädte-Quiz Europa gratis: Ein europäisches Land und seine Flagge erscheinen, und du nennst die Hauptstadt, von Lissabon und Madrid bis Moskau, Reykjavík und Valletta. Leicht und Mittel geben 4 Antworten vor, auf Schwer tippst du die Hauptstadt selbst, und jedes Level mit 10 Ländern wird schwerer.", "howTo": ["Ein Land und seine Flagge erscheinen: Nenne die Hauptstadt. Leicht und Mittel geben 4 Antworten vor; auf Schwer tippst du sie, mit Vorschlägen beim Tippen.", "Jedes Level hat 10 Länder aus Europa: Schaffe 8, um es zu bestehen und das nächste freizuschalten. Die ersten Level nutzen die bekanntesten Länder, spätere die schwierigeren.", "Nach drei Fehlern ist das Level vorbei. Dein Level wird gespeichert, du kannst also später weitermachen.", "Zeig's mir verrät den ersten Buchstaben der Hauptstadt und streicht bei 4 Antworten zwei falsche."], "tips": ["Die kniffligen: Die Hauptstadt der Schweiz ist Bern, die der Türkei Ankara, die von Malta Valletta und die von Liechtenstein Vaduz.", "Lerne Nachbarn als Paar: Bratislava und Wien sind die am nächsten beieinander liegenden Hauptstädte Europas, nur etwa 55 km voneinander entfernt.", "Die baltischen Hauptstädte von Nord nach Süd: Tallinn, Riga, Vilnius."], "faq": [["Welche Länder sind im Europa-Quiz?", "Die Länder Europas plus die Türkei und Russland, so wie die meisten Quiz sie zählen."], ["Was ist die Hauptstadt der Schweiz?", "Bern."], ["Kann ich die Namen tippen?", "Ja, auf Schwer: Tippe die Hauptstadt, mit Vorschlägen beim Tippen."]]},
    "wordsearch-kids": {
      intro:
        "Ein kostenloses Suchsel für Kinder, mit großen Buchstaben, kurzen Alltagswörtern und einem Bild neben jedem Wort, damit auch Leseanfänger wissen, wonach sie suchen. Es gibt Themen wie Haustiere, Bauernhof, Obst, Spielzeug, Farben und Fahrzeuge.",
      howTo: [
        "Schau dir die Wörter unten an. Neben jedem steht ein Bild, das hilft.",
        "Finde das Wort zwischen den Buchstaben und fahr mit dem Finger darüber, oder tippe erst den ersten und dann den letzten Buchstaben an.",
        "Hast du ein Wort gefunden, leuchtet es auf und wird in der Liste durchgestrichen. Finde alle, dann hast du gewonnen!",
        "Bei 6 × 6 sind 4 Wörter versteckt, die nur waagerecht von links nach rechts laufen. Bei 8 × 8 sind es 6 Wörter, waagerecht und senkrecht.",
        "Kommst du nicht weiter? Tippe auf Zeig's mir, und Hops, die Schildkröte, zeigt dir, wo ein Wort anfängt.",
      ],
      tips: [
        "Fang mit dem 6 × 6-Gitter an und nimm das 8 × 8-Gitter, wenn es dir leicht fällt.",
        "Such zuerst den ersten Buchstaben des Worts und schau dann auf die Buchstaben daneben.",
        "Sag jedes Wort laut und zeig auf sein Bild, bevor du es suchst.",
        "Für Eltern: Lassen Sie Ihr Kind selbst über die Wörter fahren und helfen Sie, indem Sie die Wörter gemeinsam lesen.",
      ],
      faq: [
        ["Für welches Alter ist das Suchsel?", "Für Kinder, die lesen lernen, etwa von 5 bis 9 Jahren. Das 6 × 6-Gitter ist für den Einstieg, das 8 × 8-Gitter der nächste Schritt."],
        ["Braucht man ein Konto?", "Nein. Es läuft sofort im Browser, ohne Download und ohne Anmeldung."],
        ["Kann man auf Tablet oder Handy spielen?", "Ja. Das Gitter ist für Finger gemacht, mit großen Buchstaben, über die man leicht fahren kann."],
        ["Welche Themen gibt es?", "Haustiere, Bauernhof, Zoo, Meer, Obst, Leckeres, Spielzeug, Farben, Krabbeltiere, Himmel und Fahrzeuge, in acht Sprachen."],
      ],
    },
  },
  it: {
    "xmasquiz-newyear": {
      intro:
        "Un quiz di Capodanno gratis per la festa: 40 domande su come il mondo accoglie l'anno nuovo (lenticchie e intimo rosso in Italia, 12 acini in Spagna, 108 rintocchi in Giappone), sull'origine del calendario, sul cibo portafortuna e sulla chimica dei fuochi d'artificio. Mettilo sulla TV e giocate a squadre, passatevi un telefono o manda un link così fino a 8 amici rispondono dal loro telefono. Un piccolo orologio conta il tempo fino alla tua mezzanotte.",
      howTo: [
        "Tocca una delle quattro risposte prima che finisca la barra: ogni risposta giusta vale 100, più fino a 100 per la velocità.",
        "Dopo ogni domanda vedi la risposta giusta con una curiosità.",
        "Gioca da solo, passa il telefono in modalità Festa o scegli Online: fino a 8 persone rispondono insieme, ognuna dal suo telefono.",
      ],
      tips: [
        "Mettilo sullo schermo più grande e giocate a squadre: una persona tocca la risposta scelta dalla squadra.",
        "Cominciate mezz'ora prima di mezzanotte: una manche da 20 domande finisce giusto per il conto alla rovescia.",
        "Online tutti ricevono la stessa domanda insieme e le prime risposte giuste prendono un bonus.",
      ],
      faq: [
        ["Il quiz di Capodanno è gratis?", "Sì. È gratis nel browser di telefono, tablet, computer o TV, senza download e senza account."],
        ["Possiamo giocare con amici che non sono alla festa?", "Sì. Scegli Online e manda il link: fino a 8 persone rispondono insieme, ognuna nella sua lingua."],
        ["Dove leggo domande e risposte?", "La nostra guida al quiz di Capodanno ha tutte le 40 domande con le risposte, pronte da leggere ad alta voce."],
      ],
    },
    "bingo-newyear": {
      intro:
        "Tombola di Capodanno gratis: online con chi non può esserci o al veglione con il tabellone sulla TV e le cartelle da stampare. Palline dorate e cartelle blu notte, 90 numeri e fino a 8 giocatori online.",
      howTo: [
        "Gioca contro Hops e gli amici su un dispositivo o scegli Online e manda il link (fino a 8 giocatori).",
        "Segna i numeri estratti; in facile si segnano da soli.",
        "Grida ambo, terno, cinquina o tombola. Per la festa, metti il tabellone sulla TV e stampa 6 cartelle.",
      ],
      tips: [
        "Al veglione metti il tabellone sullo schermo più grande e lascia che la voce chiami i numeri.",
        "Piccoli premi per ambo, terno e tombola tengono tutti in gioco fino alla fine.",
        "Fate una partita veloce alle 23:45 per incoronare il vincitore prima del brindisi.",
      ],
      faq: [
        ["La tombola di Capodanno è gratis?", "Sì. È gratis nel browser, senza soldi, registrazione o download."],
        ["Posso stampare le cartelle?", "Sì. Apri il tabellone e scegli Stampa: 6 cartelle pronte per la festa."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Cerca parole di San Valentino gratis nel browser: trova parole d'amore, una serata a due, dolcetti e regali, ogni lettera su un cuore di zucchero. Quattro liste, griglie facile, media e difficile e una nuova a ogni partita.",
      howTo: ["Scegli facile, medio o difficile: le griglie grandi nascondono più parole in più direzioni.", "Trascina sulle lettere di una parola della lista (o tocca la prima e l'ultima lettera).", "Trovale tutte per finire; Aiuto mostra dove comincia una parola."],
      tips: ["Cerca prima le lettere rare: una Z, una Q o una doppia saltano all'occhio.", "Le parole lunghe come CIOCCOLATO si vedono prima di quelle corte come ROSE.", "In difficile le parole vanno anche al contrario e in diagonale: guarda in ogni direzione."],
      faq: [["Il cerca parole di San Valentino è gratis?", "Sì. È gratis nel browser di telefono, tablet o computer, senza download e senza stampare."], ["Possiamo giocare in coppia?", "Sì. Sedetevi vicini e cercate a turno: uno trova la parola, l'altro la segna."]],
    },
    "wordsearch-newyear": {
      intro:
        "Cerca parole di Capodanno gratis nel browser: trova la mezzanotte, i coriandoli, i fuochi d'artificio e il cenone. Quattro liste (Capodanno, fuochi, anno nuovo e cenone), griglie facili, medie e difficili e una nuova a ogni partita.",
      howTo: [
        "Scegli facile, medio o difficile: le griglie grandi nascondono più parole in più direzioni.",
        "Trascina sulle lettere di una parola della lista (o tocca la prima e l'ultima).",
        "Trovale tutte per finire; Suggerimento mostra dove inizia una parola.",
      ],
      tips: [
        "Cerca prima le lettere rare: una Z, una Q o una doppia saltano all'occhio.",
        "Le parole lunghe come MEZZANOTTE si trovano prima di quelle corte.",
        "In difficile le parole vanno anche al contrario e in diagonale.",
      ],
      faq: [
        ["Il cerca parole di Capodanno è gratis?", "Sì. È gratis nel browser di telefono, tablet o computer, senza download e senza stampare."],
        ["Va bene per i bambini?", "Sì. Facile ha una griglia piccola con parole solo in orizzontale e verticale."],
      ],
    },
    "crossword-valentine": {
      intro:
        "Cruciverba di San Valentino gratis con definizioni su Cupido, rose, cioccolatini, lettere d'amore e nomi teneri. Ogni partita crea una griglia nuova da una quarantina di parole, su una lettera d'amore di carta merlettata. Scegli facile, medio o difficile, tocca una casella e scrivi.",
      howTo: ["Scegli facile (5 parole), medio (8) o difficile (12).", "Tocca una casella per scegliere una parola e leggere la definizione; tocca ancora per passare da orizzontale a verticale.", "Scrivi la risposta. Completa tutte le parole per finire; Aiuto mostra una lettera se ti blocchi."],
      tips: ["Comincia dalle parole corte: BACIO o LUNA ti danno lettere per quelle lunghe.", "Molte definizioni parlano di regali e nomi teneri: pensa a cosa si scrive in un biglietto.", "Insegnami indica la definizione più facile da risolvere adesso."],
      faq: [["Il cruciverba di San Valentino è gratis?", "Sì. È gratis nel browser, senza registrazione né download, su telefono e computer."], ["Si può risolvere in coppia?", "Sì. Uno legge le definizioni ad alta voce e l'altro scrive, oppure vi date il cambio a ogni parola."], ["C'è un cruciverba nuovo ogni volta?", "Sì. Ogni partita sceglie parole dalla lista di San Valentino e crea una griglia nuova."]],
    },
    "crossword-christmas": {
      intro:
        "Cruciverba di Natale gratis con definizioni su renne, presepe, panettone, Befana e cenone della Vigilia. Ogni partita costruisce una griglia nuova con più di 40 parole natalizie, così puoi giocare ancora e ancora. Scegli facile, medio o difficile, tocca una casella e scrivi; niente da scaricare.",
      howTo: [
        "Scegli facile (5 parole), medio (8) o difficile (12).",
        "Tocca una casella per scegliere una parola e leggerne la definizione; toccala di nuovo per passare da orizzontale a verticale.",
        "Scrivi la risposta. Completa tutte le parole per risolvere il cruciverba; Suggerimento mostra una lettera se ti blocchi.",
      ],
      tips: [
        "Parti dalle parole corte: NEVE o MAGI ti danno lettere per quelle lunghe.",
        "Le definizioni con lo spazio (Pupazzo di ___) sono di solito le più veloci.",
        "Insegnami indica la definizione più facile da risolvere in quel momento.",
      ],
      faq: [
        ["Il cruciverba di Natale è gratis?", "Sì. È gratis nel browser, senza registrazione né download, su telefono e computer."],
        ["Va bene per i bambini?", "Sì. Facile ha cinque parole corte e le definizioni sono adatte a tutta la famiglia."],
        ["Ogni volta c'è un cruciverba nuovo?", "Sì. Ogni partita sceglie parole dalla lista di Natale e costruisce una griglia nuova."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Puzzle di Natale gratis da otto dipinti classici: i Cacciatori nella neve di Bruegel, un mercatino di Natale a Vienna, la Vigilia di Carl Larsson, pattinatori a Central Park, Notte silenziosa e altri. Scegli un dipinto e un livello (facile, medio, difficile) e trascina i pezzi al loro posto. Titolo e pittore compaiono sotto il puzzle; niente da scaricare.",
      howTo: [
        "Tocca Immagine per scegliere un dipinto, poi una misura: facile (12 pezzi), medio (35) o difficile (63).",
        "Trascina i pezzi dal vassoio al tavolo; al posto giusto il pezzo si incastra da solo.",
        "Completa l'immagine per vincere. Partire dai bordi è il metodo classico.",
      ],
      tips: [
        "Separa prima i pezzi del bordo e costruisci la cornice.",
        "Raggruppa per colore: cielo, neve, cappotti, l'albero di Natale.",
        "In facile e medio un'ombra dell'immagine ti guida.",
      ],
      faq: [
        ["Questi dipinti si possono usare liberamente?", "Sì. Sono tutti di pubblico dominio: i pittori sono morti da tempo e le immagini vengono dalle collezioni aperte dei musei e da Wikimedia Commons."],
        ["Quali dipinti di Natale ci sono?", "Notte silenziosa (Viggo Johansen), Cacciatori nella neve (Bruegel), il mercatino Am Hof (Zajicek), Central Park d'inverno (Currier & Ives), la Vigilia (Carl Larsson), i pattinatori di Avercamp, il mercatino di Strasburgo di Schweitzer e il Natale norvegese di Tidemand."],
        ["Posso sfidare un amico?", "Sì. Scegli Online e manda il link: fate lo stesso puzzle nello stesso momento."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "Il Solitario di Natale è il classico Klondike vestito a festa: un tavolo verde abete con la neve negli angoli e i dorsi delle carte incartati come regali. Costruisci i quattro semi dall'Asso al Re, gratis e senza download. Facile gira una carta alla volta, medio e difficile tre.",
      howTo: [
        "Metti le carte sulle colonne alternando i colori, dal Re all'Asso.",
        "Tocca il mazzo per girare le carte; porta gli Assi sulle basi e fai salire ogni seme fino al Re.",
        "Vinci portando tutte le carte sulle basi. Puoi sempre annullare.",
      ],
      tips: [
        "Scopri prima le carte coperte: nascondono quelle che ti servono.",
        "Riempi una colonna vuota solo con un Re che ti serve.",
        "Bloccato? Insegnami mostra una buona mossa.",
      ],
      faq: [
        ["È uguale al solitario normale?", "Sì, le regole sono quelle del Klondike classico. Solo il tavolo e i dorsi sono natalizi."],
        ["È gratis?", "Sì, gratis nel browser su telefono, tablet e computer, senza account."],
        ["C'è un gioco di Natale per tutta la famiglia?", "Prova la Tombola di Natale o il Quiz di Natale: giocano tutti insieme, su un telefono o online."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "Il Mahjong di Natale è il mahjong solitario con le tessere impilate come un albero di Natale, una stella dorata in cima e i lati rossi su una tovaglia rossa. Abbina le tessere libere a coppie finché l'albero è vuoto. Ogni partita si può risolvere, è gratis e non c'è niente da scaricare.",
      howTo: [
        "Tocca due tessere uguali libere: niente sopra e un lato aperto a sinistra o a destra.",
        "Due fiori qualsiasi si abbinano, e così due stagioni qualsiasi.",
        "Svuota tutto l'albero per vincere. Niente mosse? Mescola rimescola le tessere rimaste.",
      ],
      tips: [
        "Lavora dalla cima dell'albero verso il basso: gli strati alti liberano più tessere.",
        "Se tre tessere uguali sono libere, prendi la coppia che ne libera un'altra.",
        "Facile scurisce le tessere che non puoi ancora prendere; Insegnami mostra una buona coppia.",
      ],
      faq: [
        ["È uguale al mahjong solitario normale?", "Sì, le regole sono le stesse. Le tessere formano un albero di Natale in tre misure, su un tavolo natalizio."],
        ["Ogni partita si può risolvere?", "Sì. Ogni partita è costruita al contrario partendo da un tavolo vuoto, quindi ha sempre una soluzione."],
        ["È gratis?", "Sì, gratis nel browser su telefono, tablet e computer, senza account."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "Un gioco di disegno di Natale gratis: uno disegna una parola di Natale (una renna, una palla di neve, Babbo Natale incastrato nel camino) e gli altri fanno a gara per indovinarla. Come il mimo di Natale, ma con la matita. Online, ognuno dal suo telefono, oppure passando un telefono a tavola. Da 2 a 8 giocatori.",
      howTo: [
        "Scegli Stesso dispositivo e passatevi il telefono, oppure Online e manda il link alla famiglia (le parole di Natale sono già scelte).",
        "Chi disegna sceglie una di tre parole di Natale: facile, media o difficile, che vale di più.",
        "Tutti scrivono le risposte; le lettere al posto giusto riempiono i tuoi spazi. Il primo a scrivere la parola vince il turno, e chi disegna prende la metà.",
      ],
      tips: [
        "Disegna prima la forma e poi i dettagli: un triangolo e una stella dicono già albero di Natale.",
        "Per le frasi lunghe disegna le parti in ordine e lascia che gli altri compongano la frase.",
        "Per indovinare prova prima la parola di Natale più ovvia, poi gli altri nomi.",
      ],
      faq: [
        ["Come si gioca a un gioco di disegno di Natale?", "Uno disegna una parola di Natale senza lettere né numeri, gli altri indovinano. Qui il gioco sceglie le parole, cronometra ogni disegno e tiene i punti, online o su un telefono."],
        ["È come il mimo di Natale?", "Sì, ma si disegna invece di recitare. Va benissimo in famiglia, in videochiamata e alle feste dove non tutti vogliono alzarsi."],
        ["Possono giocare i parenti lontani?", "Sì. Scegli Online, manda il link e fino a 8 persone disegnano e indovinano dal proprio telefono o computer."],
      ],
    },
    "scramble-christmas": {
      intro:
        "Un gioco gratis di parole mescolate di Natale: rimetti in ordine parole come SLITTA, PANETTONE, PRESEPE e FESTONE, una alla volta. Quattro liste di Natale (Natale, inverno, cenone e laboratorio dei giocattoli), tre livelli da facile a difficile e parole nuove a ogni partita, senza stampare nulla.",
      howTo: [
        "Scegli facile, medio o difficile. Ogni manche ha da 6 a 8 parole di Natale di un tema, e il tema è il tuo indizio.",
        "Tocca le lettere in ordine per formare la parola; tocca una lettera già messa per rimandarla indietro.",
        "Risolvi tutte le parole per finire. Andare veloce tiene la combo; un aiuto mette la lettera successiva.",
      ],
      tips: [
        "Cerca prima finali comuni come -ONE, -INO o -ETTA.",
        "Leggi le lettere ad alta voce: sentirle aiuta a vedere la parola.",
        "Il livello facile mostra la prima lettera, adatto ai più piccoli.",
      ],
      faq: [
        ["Ci sono parole mescolate di Natale da stampare?", "Questo gioco è sullo schermo e dà parole nuove ogni volta, quindi non finiscono mai."],
        ["Va bene per i bambini?", "Il facile usa parole corte e mostra la prima lettera; il difficile ha parole lunghe per i grandi."],
        ["Possiamo sfidarci?", "Sì. Scegli Online e manda il link: tutti riordinano le stesse parole nello stesso momento."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Tombola di Natale gratis: gioca online con la famiglia ovunque sia, contro Hops e i suoi amici, oppure apri il Tabellone per la tombola di Natale in casa con le cartelle da stampare. Scegli 90 o 75 numeri, segna i numeri e grida per primo ogni premio.",
      howTo: [
        "Scegli 90 o 75 numeri e la velocità.",
        "Segna i numeri estratti e prendi per primo ogni premio: cinquina, doppia cinquina e tombola.",
        "Per giocare a tavola scegli Tabellone, stampa sei cartelle di Natale e mostra il tabellone sulla TV.",
      ],
      tips: [
        "Fai premere Prossimo numero al più piccolo: è il suo compito preferito.",
        "Piccoli premi per ogni cinquina tengono tutti in gioco fino alla tombola.",
      ],
      faq: [
        ["Come si gioca alla tombola di Natale?", "Come la tombola di sempre: ognuno con la sua cartella, si estraggono i numeri e vince chi fa per primo cinquina o tombola. Qui con i colori del Natale, online o a casa."],
        ["Posso stampare le cartelle della tombola?", "Sì. Nel Tabellone tocca Stampa 6 cartelle e guida la partita da telefono, tablet o TV."],
      ],
    },
    "bingo-caller": {
      intro:
        "Tabellone della tombola online gratis: estrai i numeri uno alla volta, vedi tutti i numeri usciti sul tabellone, falli leggere ad alta voce e stampa le cartelle. Per la tombola con 90 numeri e il bingo a 75, su telefono, tablet, portatile o TV.",
      howTo: [
        "Scegli 90 o 75 numeri.",
        "Tocca Prossimo numero a ogni estrazione, oppure attiva l'estrazione automatica e la velocità.",
        "Controlla la cartella vincente sul tabellone, dove i numeri usciti sono accesi. Nuova partita riparte da capo.",
      ],
      tips: [
        "Proietta lo schermo sulla TV così tutti vedono il tabellone.",
        "Attiva Leggi ad alta voce e anche chi estrae può giocare.",
      ],
      faq: [
        ["A cosa serve il tabellone online?", "Estrae i numeri a caso, li mostra sul tabellone e li legge ad alta voce, per la tombola di Natale in famiglia, a scuola o in oratorio."],
        ["Le cartelle sono gratis?", "Sì. Tocca Stampa 6 cartelle; ripeti per averne altre, ognuna è diversa."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "Un cerca parole di Natale gratis da giocare online: trova parole natalizie come presepe, renna, panettone, zampogna e befana in orizzontale, verticale e diagonale. Quattro liste (Natale, inverno, cenone di Natale e laboratorio dei giocattoli), tre misure da Facile a Difficile e una griglia nuova a ogni partita, senza stampare.",
      howTo: [
        "Scegli Facile, Medio o Difficile. Ogni griglia nasconde da 8 a 14 parole di un tema natalizio.",
        "Scorri su una parola o tocca la prima e l'ultima lettera. Le parole vanno in orizzontale, verticale, diagonale e, in Difficile, al contrario.",
        "Trova tutte le parole dell'elenco. Più sei veloce, più dura la serie e più punti fai.",
      ],
      tips: [
        "Cerca prima le lettere rare: la Z di ZAMPOGNA o la doppia C di GHIACCIO saltano all'occhio.",
        "Le parole lunghe come LENTICCHIE si vedono meglio all'inizio.",
        "Bloccato? Un aiuto illumina la prima lettera di una parola mancante.",
      ],
      faq: [
        ["C'è un cerca parole di Natale da stampare?", "Questo si gioca sullo schermo e crea una griglia nuova ogni volta, quindi non finisce mai. Gratis su telefono, tablet e computer."],
        ["Va bene per i bambini?", "Facile usa parole corte su una griglia piccola, ideale per i più piccoli; Difficile è una vera sfida per gli adulti."],
        ["Quali parole di Natale ci sono?", "Natale (presepe, stella, befana), inverno (neve, sciarpa, slittino), cenone (panettone, torrone, lenticchie) e il laboratorio dei giocattoli."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Quiz sui film di Natale con risposte: 24 domande sui film di Natale che guardano tutti, da Mamma, ho perso l'aereo ed Elf a Polar Express, Klaus e Trappola di cristallo. Quattro risposte, un timer per i bonus, modalità Festa o online fino a 8.",
      howTo: [
        "Tocca una delle quattro risposte prima che scada il tempo: la risposta giusta vale 100 punti, più fino a 100 per la velocità.",
        "Dopo ogni domanda vedi la risposta giusta, spesso con una curiosità.",
        "Gioca da solo, a turno su un telefono in modalità Festa, oppure Online fino a 8 persone insieme.",
      ],
      tips: [
        "Leggi tutte e quattro le risposte prima di toccare.",
        "Dillo ad alta voce: aiuta la memoria.",
        "Vuoi un po' di tutto? La pagina principale del Quiz di Natale ha tutti i temi.",
      ],
      faq: [
        ["Quali sono belle domande sui film di Natale?", "Dove vola la famiglia di Kevin in Mamma, ho perso l'aereo (Parigi), chi interpreta Buddy in Elf (Will Ferrell) e che lavoro fa Jesper in Klaus (il postino): sono tutte qui, con altre 21."],
        ["Possiamo giocare insieme?", "Sì: la modalità Festa fa girare un telefono intorno al tavolo, e Online fino a 8 persone giocano dal proprio telefono con un link."],
        ["È gratis?", "Sì, gratis nel browser di qualsiasi telefono, tablet o computer, senza account né download."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Indovinelli di Natale con risposte: 25 indovinelli «Chi sono?» sulle cose che si vedono a Natale, dall'albero e la calza al pupazzo di neve, il camino e il calendario dell'Avvento. Quattro risposte tra cui scegliere, per grandi e piccoli.",
      howTo: [
        "Tocca una delle quattro risposte prima che scada il tempo: la risposta giusta vale 100 punti, più fino a 100 per la velocità.",
        "Dopo ogni domanda vedi la risposta giusta, spesso con una curiosità.",
        "Gioca da solo, a turno su un telefono in modalità Festa, oppure Online fino a 8 persone insieme.",
      ],
      tips: [
        "Leggi tutte e quattro le risposte prima di toccare.",
        "Dillo ad alta voce: aiuta la memoria.",
        "Vuoi un po' di tutto? La pagina principale del Quiz di Natale ha tutti i temi.",
      ],
      faq: [
        ["Quali indovinelli di Natale per bambini?", "«Ho una carota per naso e il carbone per occhi, e sparisco quando esce il sole» (un pupazzo di neve) è uno dei preferiti. Qui ce ne sono 25, con quattro risposte."],
        ["Possiamo giocare insieme?", "Sì: la modalità Festa fa girare un telefono intorno al tavolo, e Online fino a 8 persone giocano dal proprio telefono con un link."],
        ["È gratis?", "Sì, gratis nel browser di qualsiasi telefono, tablet o computer, senza account né download."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "Un quiz con le emoji di Natale: indovina il film o la canzone di Natale da tre o quattro emoji, come una casa, un bambino e un aereo per Mamma, ho perso l'aereo. 15 enigmi con quattro risposte, da solo, passandovi il telefono o online fino a 8.",
      howTo: [
        "Tocca una delle quattro risposte prima che scada il tempo: la risposta giusta vale 100 punti, più fino a 100 per la velocità.",
        "Dopo ogni domanda vedi la risposta giusta, spesso con una curiosità.",
        "Gioca da solo, a turno su un telefono in modalità Festa, oppure Online fino a 8 persone insieme.",
      ],
      tips: [
        "Leggi tutte e quattro le risposte prima di toccare.",
        "Dillo ad alta voce: aiuta la memoria.",
        "Vuoi un po' di tutto? La pagina principale del Quiz di Natale ha tutti i temi.",
      ],
      faq: [
        ["Cos'è un quiz con le emoji di Natale?", "Vedi alcune emoji e indovini il film o la canzone di Natale. 🔔🔔🛷 è Jingle Bells; 🏠👦🧳✈️ è Mamma, ho perso l'aereo."],
        ["Possiamo giocare insieme?", "Sì: la modalità Festa fa girare un telefono intorno al tavolo, e Online fino a 8 persone giocano dal proprio telefono con un link."],
        ["È gratis?", "Sì, gratis nel browser di qualsiasi telefono, tablet o computer, senza account né download."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "Il Solitario Klondike a 3 carte è il Solitario classico in cui il mazzo si gira tre carte alla volta e si può giocare solo quella in cima. È il modo tradizionale di giocare e un bel salto rispetto alla versione a 1 carta. Ogni distribuzione è stata controllata da un risolutore, quindi ogni partita che avvii si può vincere.",
      howTo: [
        "Porta tutte le 52 carte sulle quattro basi in alto, costruendo ogni seme dall'Asso al Re.",
        "Sulle sette colonne costruisci in ordine decrescente alternando i colori (un 9 rosso su un 10 nero). Una sequenza intera di carte scoperte si sposta in blocco e solo un Re può occupare una colonna vuota.",
        "Tocca il mazzo per girare tre carte. Solo la carta in cima alle tre è libera da giocare; quando la giochi, si libera quella sotto.",
        "Quando il mazzo finisce, tocca lo spazio vuoto per rigirare gli scarti e ripassarli, quante volte ti serve.",
        "Le distribuzioni Medio sono le più gentili con la pesca a 3; quelle Difficile sono state le più lunghe da risolvere per il nostro risolutore. Annulla è sempre a portata di mano, e con Insegnami Hops ti indica una buona mossa e ti spiega perché.",
      ],
      tips: [
        "Impara a memoria il mazzo: con tre carte alla volta vedi una carta ogni tre, quindi a ogni giro escono sempre le stesse carte finché non ne giochi una dagli scarti. Giocare una sola carta dagli scarti cambia tutto l'ordine e porta nuove carte a portata di mano.",
        "Prima di girare il mazzo, fai tutte le mosse utili sul tavolo. Una carta liberata in una colonna può sbloccare la carta degli scarti che ti serve.",
        "Tieni vuota una colonna solo quando hai un Re pronto da metterci.",
        "Non mandare a casa le carte basse troppo in fretta. Un 3 o un 4 sul tavolo può essere l'unico posto dove far andare una carta degli scarti dell'altro colore.",
      ],
      faq: [
        ["Cos'è il Klondike a 3 carte?", "È il Solitario Klondike giocato con la pesca a tre: a ogni tocco sul mazzo si girano tre carte e solo quella in cima si può giocare. Si chiama anche pesca a 3 o Solitario a 3 carte."],
        ["Il Solitario a 3 carte è più difficile di quello a 1 carta?", "Sì. A ogni giro puoi raggiungere solo una carta ogni tre, quindi pianificare conta molto di più. Su GameLake ogni distribuzione a 3 carte è stata risolta prima da un computer, quindi esiste sempre un modo per vincere."],
        ["Quante volte posso ripassare il mazzo?", "Quante volte vuoi. Quando il mazzo è vuoto, tocca il suo spazio per rigirare gli scarti."],
        ["Dove posso giocare a quello a 1 carta?", "Nella pagina principale del Solitario: Facile e la partita del giorno girano una carta alla volta."],
      ],
    },
    "spider-4-suits": {
      intro:
        "Il Solitario Spider a 4 semi è la versione da esperti dello Spider: tutti e quattro i semi, due mazzi e dieci colonne, e solo le sequenze di un unico seme si spostano insieme. Servono pazienza e tanti Annulla, e non tutte le distribuzioni a 4 semi si possono vincere: è proprio questo che rende la vittoria così bella.",
      howTo: [
        "Vengono distribuite 104 carte: 54 in dieci colonne, con solo l'ultima carta di ognuna scoperta, e 50 restano nel mazzo per altre cinque distribuzioni.",
        "Metti qualsiasi carta su una carta di valore immediatamente superiore, di qualunque seme. Un 7 di cuori può andare su un 8 di fiori.",
        "Solo una sequenza dello stesso seme, in ordine, si sposta in blocco. Le sequenze miste vanno smontate una carta alla volta.",
        "Completa una sequenza dal Re all'Asso in un solo seme e lascia il tavolo. Elimina tutte e otto le sequenze per vincere.",
        "Tocca il mazzo per distribuire una carta su ogni colonna (non se una colonna è vuota). I pulsanti dei livelli passano da 1 a 2 a 4 semi in qualsiasi momento.",
      ],
      tips: [
        "Costruisci per seme ogni volta che puoi scegliere. Una sequenza dello stesso seme si può spostare; una mista resta bloccata finché non la sbrogli.",
        "Le colonne vuote sono il tuo strumento migliore. Usane una per spostare le sequenze e girare le carte coperte prima di riempirla definitivamente.",
        "Parti dalle colonne con più carte coperte: nascondono le carte che ti serviranno dopo.",
        "Prima di distribuire una nuova riga, fai ordine: ogni distribuzione mette una carta su ogni colonna e può seppellire una sequenza che stavi per completare.",
        "Con 4 semi, prova una strada e usa Annulla se non porta da nessuna parte. Qui Annulla non ha limiti.",
      ],
      faq: [
        ["Quanto è difficile lo Spider a 4 semi?", "È il livello più difficile dello Spider. Con quattro semi la maggior parte delle sequenze finisce mista, quindi hai molte meno mosse. I giocatori bravi vincono una buona parte delle partite, ma non tutte."],
        ["Si possono vincere tutte le partite di Spider a 4 semi?", "No. Alcune distribuzioni a 4 semi non hanno proprio soluzione. Se sei bloccato dopo aver provato qualche strada con Annulla, inizia una nuova partita."],
        ["Che differenza c'è tra 1, 2 e 4 semi?", "Il numero di semi nei due mazzi. Con 1 seme tutte le carte sono picche, quindi ogni sequenza si può spostare; con 2 semi circa la metà; con 4 semi devi costruire con attenzione per seme per riuscire a spostare qualcosa."],
        ["È gratis?", "Sì. Gioca gratis al Solitario Spider a 4 semi nel browser, su telefono, tablet o computer, senza scaricare nulla e senza account."],
      ],
    },
    "spider-1-suit": {
      intro:
        "Il Solitario Spider a 1 seme è la versione rilassata dello Spider: due mazzi di sole picche, così ogni sequenza che costruisci si può spostare. È il modo migliore per imparare come funziona lo Spider e la maggior parte delle partite si può vincere.",
      howTo: [
        "Vengono distribuite 104 picche: 54 in dieci colonne (solo l'ultima carta scoperta) e 50 restano nel mazzo per altre cinque distribuzioni.",
        "Metti qualsiasi carta su una carta di valore immediatamente superiore. Con un solo seme, ogni sequenza in ordine si sposta in blocco.",
        "Costruisci una sequenza completa dal Re all'Asso e lascia il tavolo. Elimina tutte e otto le sequenze per vincere.",
        "Tocca il mazzo per distribuire una nuova carta su ogni colonna. Non puoi distribuire se una colonna è vuota.",
        "Quando vuoi qualcosa di più impegnativo, passa a 2 o 4 semi con i pulsanti dei livelli.",
      ],
      tips: [
        "Libera prima le carte coperte. Ognuna che giri ti dà più scelte.",
        "Una colonna vuota ti permette di spezzare una sequenza lunga e ricostruirla in un posto migliore.",
        "Metti le carte sulla carta più alta possibile: un 6 su un 7 è meglio che lasciarlo da solo.",
        "Sfrutta le mosse che hai prima di distribuire una nuova riga; ogni distribuzione finisce sopra a tutte le colonne.",
      ],
      faq: [
        ["Lo Spider a 1 seme è facile?", "È il livello più facile dello Spider e un ottimo punto di partenza. Devi comunque pianificare, ma quasi tutte le partite si possono vincere."],
        ["Cosa significa 1 seme nel Solitario Spider?", "Entrambi i mazzi usano solo picche, quindi non devi mai preoccuparti di abbinare i semi: qualsiasi sequenza in ordine si può spostare."],
        ["Come si vince al Solitario Spider?", "Completa otto sequenze dal Re all'Asso. Ogni sequenza finita lascia il tavolo e la partita è vinta quando il tavolo è libero."],
        ["Posso giocare le versioni più difficili?", "Sì. Scegli 2 o 4 semi con i pulsanti sopra il tavolo, oppure apri la pagina del Solitario Spider a 4 semi."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Cerca parole difficili per quando le solite griglie sono troppo facili. Difficile ti dà griglie 12×12 con parole in tutte e otto le direzioni, anche al contrario; Esperto sale a 14×14 con parole più lunghe, lettere prese dalle stesse parole nascoste e false piste che iniziano una parola e poi si perdono.",
      howTo: [
        "Trova tutte le parole dell'elenco nascoste nella griglia. Le parole possono andare in orizzontale, in verticale, in diagonale e al contrario.",
        "Trascina il dito su una parola per cerchiarla, oppure tocca la prima lettera e poi l'ultima.",
        "Difficile: griglia 12×12, 11 parole. Esperto: griglia 14×14, 12 parole di quattro lettere o più.",
        "In Esperto, attenzione alle false piste: le prime lettere di una parola vera, disposte in un'altra direzione e poi interrotte. Controlla tutta la parola prima di trascinare.",
        "Hai tre suggerimenti a partita, e con Insegnami Hops ti spiega qual è la parola più facile da individuare e perché.",
      ],
      tips: [
        "Cerca la lettera più rara di una parola, non la prima. In Esperto la griglia è costruita con le lettere delle parole nascoste, quindi le iniziali comuni sono ovunque.",
        "Controlla anche al contrario: leggi le ultime due lettere di una parola come una coppia, perché molte parole si nascondono da destra a sinistra o dal basso verso l'alto.",
        "Scorri la griglia con un criterio, riga per riga o colonna per colonna, invece di saltare qua e là.",
        "Le doppie (come LL, SS o EE) si notano più facilmente delle lettere singole. Cercale per prime.",
      ],
      faq: [
        ["Cosa rende difficile un cerca parole?", "Una griglia più grande, più parole, parole in tutte e otto le direzioni anche al contrario e lettere che sembrano parole vere. Esperto le aggiunge tutte."],
        ["In quante direzioni possono andare le parole?", "Otto: da sinistra a destra, da destra a sinistra, in su, in giù e le quattro diagonali."],
        ["Cosa sono le false piste?", "In Esperto, nella griglia sono piazzati alcuni falsi inizi: l'inizio di una parola vera che si interrompe. Rendono molto più difficile cercare le lettere iniziali."],
        ["È gratis?", "Sì. Il cerca parole difficile è gratis nel browser, su telefono o computer, senza scaricare nulla e senza account."],
      ],
    },
    "mapquiz-europe": {"intro": "Gioca gratis al quiz sulla cartina muta dell’Europa: tocca gli stati europei sulla cartina, 46 in tutto, da Russia e Turchia fino ai microstati Città del Vaticano, San Marino, Monaco, Liechtenstein e Andorra. Parti dai paesi grandi e scendi a quelli piccoli, livello dopo livello, oppure passa a Difficile e scrivi il nome dello stato che si illumina.", "howTo": ["La cartina mostra l’Europa. Sopra appare il nome di uno stato: toccalo. Hai 3 tocchi per ogni stato.", "Ogni livello ha 10 stati: trovane 8 per superarlo. I primi livelli usano gli stati più grandi, quelli dopo i più piccoli.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Gli stati minuscoli hanno un cerchio da toccare.", "Difficile: si illumina uno stato e ne scrivi il nome. Insegnami disegna un cerchio intorno alla zona in cui cercare."], "tips": ["Impara prima i grandi: Russia, Ucraina, Francia, Spagna, Svezia, Germania, Finlandia, Norvegia e Polonia coprono gran parte della cartina.", "I Balcani sono la parte difficile: da nord-ovest a sud trovi Slovenia, Croazia, Bosnia ed Erzegovina, Serbia, Montenegro, Macedonia del Nord e Albania, poi la Grecia.", "Fai zoom per i microstati: San Marino e la Città del Vaticano stanno dentro l’Italia, Monaco sulla costa francese, il Liechtenstein tra Svizzera e Austria, Andorra tra Francia e Spagna."], "faq": [["Quanti stati ci sono sulla cartina dell’Europa?", "46, compresi Russia, Turchia e Cipro e i microstati come la Città del Vaticano e Monaco."], ["Quali sono gli stati più piccoli d’Europa?", "Città del Vaticano, Monaco, San Marino, Liechtenstein, Malta e Andorra. Sulla cartina hanno un cerchio che puoi toccare."], ["Posso scrivere i nomi invece di toccare?", "Sì: in Difficile si illumina uno stato e ne scrivi il nome, con i suggerimenti mentre digiti."]]},
    "mapquiz-africa": {"intro": "Gioca gratis al quiz sulla cartina dell’Africa: tocca tutti i 54 stati africani sulla cartina, dall’Algeria, il più grande, fino agli stati insulari di Seychelles, Mauritius e Capo Verde. I livelli partono dai paesi più grandi e passano poi ai piccoli; in Difficile si illumina uno stato e ne scrivi il nome.", "howTo": ["La cartina mostra l’Africa. Sopra appare il nome di uno stato: toccalo. Hai 3 tocchi per ogni stato.", "Ogni livello ha 10 stati: trovane 8 per superarlo. I primi livelli usano gli stati più grandi, quelli dopo i più piccoli.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Gli stati minuscoli hanno un cerchio da toccare.", "Difficile: si illumina uno stato e ne scrivi il nome. Insegnami disegna un cerchio intorno alla zona in cui cercare."], "tips": ["Usa le coste: sul Mediterraneo ci sono Marocco, Algeria, Tunisia, Libia ed Egitto; nel Corno d’Africa Eritrea, Gibuti e Somalia.", "L’Africa occidentale ha più stati piccoli vicini tra loro: segui la costa dal Senegal e dal Gambia fino a Nigeria e Camerun.", "Sei stati sono isole: Capo Verde, São Tomé e Príncipe, Comore, Madagascar, Mauritius e Seychelles."], "faq": [["Quanti stati ci sono in Africa?", "54, tutti su questa cartina."], ["Qual è lo stato più grande dell’Africa?", "L’Algeria, seguita dalla Repubblica Democratica del Congo e dal Sudan."], ["Quale stato africano si trova dentro un altro?", "Il Lesotho è completamente circondato dal Sudafrica, e il Gambia è circondato dal Senegal tranne che sulla costa."]]},
    "mapquiz-asia": {"intro": "Gioca gratis al quiz sulla cartina dell’Asia: tocca i 48 stati asiatici sulla cartina, dalla Turchia e dal Medio Oriente fino a Cina, India, Giappone e Indonesia, più quelli piccoli come Singapore, Bahrain e Maldive. Supera livelli da 10 o scrivi i nomi in Difficile.", "howTo": ["La cartina mostra l’Asia. Sopra appare il nome di uno stato: toccalo. Hai 3 tocchi per ogni stato.", "Ogni livello ha 10 stati: trovane 8 per superarlo. I primi livelli usano gli stati più grandi, quelli dopo i più piccoli.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Gli stati minuscoli hanno un cerchio da toccare.", "Difficile: si illumina uno stato e ne scrivi il nome. Insegnami disegna un cerchio intorno alla zona in cui cercare."], "tips": ["Orientati con Cina, India e Russia, poi aggiungi gli stati intorno.", "I cinque stati in \"-stan\" dell’Asia centrale stanno insieme a nord dell’Afghanistan: Kazakistan, Uzbekistan, Turkmenistan, Kirghizistan e Tagikistan.", "Il Sud-est asiatico è fatto soprattutto di penisole e isole: Myanmar, Thailandia, Laos, Cambogia e Vietnam sul continente; Malesia, Indonesia, Filippine, Brunei, Singapore e Timor Est sul mare."], "faq": [["Quanti stati ci sono sulla cartina dell’Asia?", "48, compresi Russia e Turchia, che si trovano in parte in Europa."], ["Quali sono gli stati più piccoli dell’Asia?", "Maldive, Singapore e Bahrain: fai zoom e tocca i loro cerchi."], ["C’è anche una cartina del Medio Oriente?", "Sì, il Medio Oriente ha una cartina tutta sua con 16 stati."]]},
    "mapquiz-middle-east": {"intro": "Gioca gratis al quiz sulla cartina del Medio Oriente: tocca i 16 stati mediorientali sulla cartina, da Egitto e Turchia fino a Iran, Arabia Saudita, Yemen e gli stati del Golfo. È una cartina breve, perfetta da completare in pochi minuti, e in Difficile devi scrivere ogni nome.", "howTo": ["La cartina mostra il Medio Oriente. Sopra appare il nome di uno stato: toccalo. Hai 3 tocchi per ogni stato.", "Ogni livello ha 10 stati: trovane 8 per superarlo. I primi livelli usano gli stati più grandi, quelli dopo i più piccoli.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Gli stati minuscoli hanno un cerchio da toccare.", "Difficile: si illumina uno stato e ne scrivi il nome. Insegnami disegna un cerchio intorno alla zona in cui cercare."], "tips": ["Parti dai quattro grandi: Arabia Saudita, Iran, Egitto e Turchia.", "Intorno al Golfo, da nord a sud: Kuwait, Bahrain (un’isola, fai zoom), Qatar, Emirati Arabi Uniti e Oman.", "Lungo la costa del Mediterraneo, da nord a sud: Siria, Libano e Palestina, con la Giordania nell’entroterra."], "faq": [["Quali stati ci sono sulla cartina del Medio Oriente?", "Arabia Saudita, Bahrain, Cipro, Egitto, Emirati Arabi Uniti, Giordania, Iran, Iraq, Kuwait, Libano, Oman, Palestina, Qatar, Siria, Turchia e Yemen."], ["Qual è lo stato più piccolo?", "Il Bahrain, un’isola nel Golfo: ha un cerchio che puoi toccare."], ["Quanto dura un livello?", "Circa un minuto: 10 stati, 3 tocchi ciascuno."]]},
    "mapquiz-north-america": {"intro": "Gioca gratis al quiz sulla cartina dell’America del Nord: tocca i 23 stati nordamericani sulla cartina, cioè Canada, Stati Uniti e Messico, i sette stati dell’America Centrale e gli stati insulari dei Caraibi. Fai zoom sulle isole piccole, supera livelli da 10 o scrivi i nomi in Difficile.", "howTo": ["La cartina mostra l’America del Nord. Sopra appare il nome di uno stato: toccalo. Hai 3 tocchi per ogni stato.", "Ogni livello ha 10 stati: trovane 8 per superarlo. I primi livelli usano gli stati più grandi, quelli dopo i più piccoli.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Gli stati minuscoli hanno un cerchio da toccare.", "Difficile: si illumina uno stato e ne scrivi il nome. Insegnami disegna un cerchio intorno alla zona in cui cercare."], "tips": ["Canada, Stati Uniti e Messico sono facili: i punti si fanno in America Centrale e nei Caraibi.", "L’America Centrale va da Guatemala e Belize fino a Panama.", "Su questa cartina le isole dei Caraibi sono minuscole: fai zoom oppure gioca la cartina dell’America Centrale e dei Caraibi per vederle più da vicino."], "faq": [["Quanti stati ci sono in America del Nord?", "23 stati indipendenti, dal Canada a Trinidad e Tobago."], ["L’America Centrale fa parte dell’America del Nord?", "Sì, insieme alle isole dei Caraibi."], ["C’è la Groenlandia sulla cartina?", "Si vede, ma non viene chiesta, perché fa parte del Regno di Danimarca."]]},
    "mapquiz-central-america": {"intro": "Gioca gratis al quiz sulla cartina dell’America Centrale e dei Caraibi: tocca i 7 stati centroamericani e i 13 stati insulari dei Caraibi su una cartina ravvicinata, dal Guatemala a Panama e dalle Bahamas a Trinidad e Tobago.", "howTo": ["La cartina mostra l’America Centrale e i Caraibi. Sopra appare il nome di uno stato: toccalo. Hai 3 tocchi per ogni stato.", "Ogni livello ha 10 stati: trovane 8 per superarlo. I primi livelli usano gli stati più grandi, quelli dopo i più piccoli.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Gli stati minuscoli hanno un cerchio da toccare.", "Difficile: si illumina uno stato e ne scrivi il nome. Insegnami disegna un cerchio intorno alla zona in cui cercare."], "tips": ["L’America Centrale da nord a sud: Guatemala e Belize, El Salvador e Honduras, Nicaragua, Costa Rica, Panama.", "Prima le isole grandi: Cuba, Giamaica ed Hispaniola, divisa tra Haiti (a ovest) e Repubblica Dominicana (a est).", "Le isole piccole formano una catena verso sud-est: Saint Kitts e Nevis, Antigua e Barbuda, Dominica, Santa Lucia, Saint Vincent e Grenadine e Grenada, con Barbados più a est e Trinidad e Tobago vicino al Venezuela."], "faq": [["Quanti stati ci sono in America Centrale?", "7: Belize, Costa Rica, El Salvador, Guatemala, Honduras, Nicaragua e Panama."], ["Quanti stati insulari ci sono nei Caraibi?", "13 stati insulari indipendenti, tutti su questa cartina."], ["Qual è lo stato più grande dei Caraibi?", "Cuba."]]},
    "mapquiz-south-america": {"intro": "Gioca gratis al quiz sulla cartina dell’America del Sud: tocca i 12 stati sudamericani sulla cartina, da Colombia e Venezuela a nord fino a Cile e Argentina a sud. Si impara in fretta, e in Difficile devi scrivere ogni nome.", "howTo": ["La cartina mostra l’America del Sud. Sopra appare il nome di uno stato: toccalo. Hai 3 tocchi per ogni stato.", "Ogni livello ha 10 stati: trovane 8 per superarlo. I primi livelli usano gli stati più grandi, quelli dopo i più piccoli.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Gli stati minuscoli hanno un cerchio da toccare.", "Difficile: si illumina uno stato e ne scrivi il nome. Insegnami disegna un cerchio intorno alla zona in cui cercare."], "tips": ["Lungo la costa ovest: Colombia, Ecuador, Perù, Cile.", "Lungo la costa nord, da ovest a est: Venezuela, Guyana, Suriname (la Guyana francese, lì accanto, fa parte della Francia).", "Bolivia e Paraguay sono gli unici due stati senza sbocco sul mare; l’Uruguay sta tra Brasile e Argentina."], "faq": [["Quanti stati ci sono in America del Sud?", "12 stati indipendenti. La Guyana francese è una regione d’oltremare della Francia."], ["Qual è il più grande?", "Il Brasile, che occupa circa metà del continente."], ["Quali stati non hanno sbocco sul mare?", "Bolivia e Paraguay."]]},
    "mapquiz-oceania": {"intro": "Gioca gratis al quiz sulla cartina dell’Oceania: tocca Australia, Nuova Zelanda, Papua Nuova Guinea e gli stati insulari del Pacifico sulla cartina, da Palau e Micronesia fino a Figi, Samoa, Tonga e Kiribati. Quasi tutti sono minuscoli: fai zoom e tocca i loro cerchi.", "howTo": ["La cartina mostra l’Oceania. Sopra appare il nome di uno stato: toccalo. Hai 3 tocchi per ogni stato.", "Ogni livello ha 10 stati: trovane 8 per superarlo. I primi livelli usano gli stati più grandi, quelli dopo i più piccoli.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Gli stati minuscoli hanno un cerchio da toccare.", "Difficile: si illumina uno stato e ne scrivi il nome. Insegnami disegna un cerchio intorno alla zona in cui cercare."], "tips": ["Australia, Nuova Zelanda e Papua Nuova Guinea sono facili; tutti gli altri sono isole.", "A nord dell’equatore: Palau, Micronesia, Isole Marshall e Nauru.", "A sud-est della Papua Nuova Guinea: Isole Salomone, Vanuatu, Figi, poi Tonga e Samoa più a est."], "faq": [["Quanti stati ci sono sulla cartina dell’Oceania?", "13: Australia, Figi, Isole Marshall, Isole Salomone, Kiribati, Micronesia, Nauru, Nuova Zelanda, Palau, Papua Nuova Guinea, Samoa, Tonga e Vanuatu."], ["Perché alcuni stati sono dei cerchi?", "Sono isole troppo piccole per vederle a questa scala: tocca il cerchio o fai zoom."], ["È difficile?", "Gli stati insulari sì: usa Insegnami per vedere la zona."]]},
    "mapquiz-us-states": {"intro": "Gioca gratis al quiz degli stati USA: tocca ogni stato degli Stati Uniti sulla cartina, dai giganti come Texas e California ai piccoli Rhode Island e Delaware. Alaska e Hawaii stanno in un riquadro a parte. Supera i livelli da 10, oppure passa a Difficile e scrivi il nome dello stato che si illumina.", "howTo": ["Sopra la cartina appare il nome di uno stato: toccalo. Hai 3 tocchi per ognuno e, se sbagli, vedi cosa hai toccato.", "Ogni livello ne ha 10: trovane 8 per superarlo. I primi livelli usano i più grandi, quelli dopo i più piccoli, finché non li conosci tutti e 50.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. I più piccoli hanno un cerchio che puoi toccare.", "Alaska e Hawaii sono in basso a sinistra, come nella maggior parte delle cartine degli USA.", "Difficile: si illumina uno stato e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."], "tips": ["Parti dagli stati dalla forma riconoscibile: Florida, Texas, California, Michigan e Maine si trovano subito.", "Impara i rettangoli dell’Ovest a file: Washington, Idaho, Montana; poi Nevada, Utah, Wyoming, Colorado.", "Il New England è minuscolo: fai zoom per Connecticut, Rhode Island, Massachusetts, Vermont e New Hampshire."], "faq": [["Quanti stati ci sono sulla cartina?", "Tutti e 50. Washington D.C. è un distretto federale, non uno stato, quindi non viene chiesto."], ["Qual è lo stato più grande? E il più piccolo?", "Il più grande è l’Alaska, il più piccolo il Rhode Island."], ["Dove sono l’Alaska e le Hawaii?", "In basso a sinistra, disegnate più piccole e più vicine, come nella maggior parte delle cartine degli USA."]]},
    "mapquiz-es-provinces": {"intro": "Gioca gratis al quiz delle province spagnole: tocca tutte le 50 province della Spagna sulla cartina, da La Coruña e Girona fino a Cadice e alle Canarie. I livelli partono dalle province più grandi e passano poi alle più piccole; in Difficile si illumina una provincia e ne scrivi il nome.", "howTo": ["Sopra la cartina appare il nome di una provincia: toccalo. Hai 3 tocchi per ognuno e, se sbagli, vedi cosa hai toccato.", "Ogni livello ne ha 10: trovane 8 per superarlo. I primi livelli usano i più grandi, quelli dopo i più piccoli, finché non li conosci tutti e 50.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. I più piccoli hanno un cerchio che puoi toccare.", "Le Isole Canarie sono in un riquadro in basso a sinistra.", "Difficile: si illumina una provincia e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."], "tips": ["Impara prima la costa: le province sul mare formano un anello intorno a quelle dell’interno.", "Raggruppale per comunità autonoma: l’Andalusia ha 8 province, Castiglia e León 9, la Catalogna 4, la Galizia 4.", "Le Canarie (Las Palmas e Santa Cruz de Tenerife) sono nel riquadro in basso a sinistra."], "faq": [["Quante province ha la Spagna?", "50, più le città autonome di Ceuta e Melilla, che non sono su questa cartina."], ["Qual è la provincia più grande? E la più piccola?", "La più grande è Badajoz, la più piccola Gipuzkoa."], ["Dove sono le Canarie?", "Nel riquadro in basso a sinistra, alla stessa scala della penisola."]]},
    "mapquiz-tr-provinces": {"intro": "Gioca gratis al quiz sulla cartina della Turchia: tocca tutte le 81 province turche, da Edirne a ovest fino a Hakkâri a est. I primi livelli usano le province più grandi, come Konya e Sivas; poi arrivano le più piccole; in Difficile si illumina una provincia e ne scrivi il nome.", "howTo": ["Sopra la cartina appare il nome di una provincia: toccalo. Hai 3 tocchi per ognuno e, se sbagli, vedi cosa hai toccato.", "Ogni livello ne ha 10: trovane 8 per superarlo. I primi livelli usano i più grandi, quelli dopo i più piccoli, finché non li conosci tutti e 81.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. I più piccoli hanno un cerchio che puoi toccare.", "Difficile: si illumina una provincia e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."], "tips": ["Sfrutta le coste: le province del Mar Nero a nord, dell’Egeo a ovest e del Mediterraneo a sud.", "Orientati con le grandi città: Istanbul, Ankara, Smirne, Bursa e Antalya.", "L’est ha tante province di media grandezza vicine tra loro: imparale partendo dal lago di Van."], "faq": [["Quante province ha la Turchia?", "81."], ["Qual è la provincia più grande? E la più piccola?", "La più grande è Konya, la più piccola Yalova."], ["Posso scrivere i nomi?", "Sì, in Difficile: si illumina una provincia e ne scrivi il nome."]]},
    "mapquiz-br-states": {"intro": "Gioca gratis al quiz degli stati del Brasile: tocca i 26 stati brasiliani e il Distretto Federale sulla cartina, dagli enormi Amazonas e Pará ai piccoli Sergipe e Alagoas. Supera i livelli da 10, oppure passa a Difficile e scrivi il nome dello stato che si illumina.", "howTo": ["Sopra la cartina appare il nome di uno stato: toccalo. Hai 3 tocchi per ognuno e, se sbagli, vedi cosa hai toccato.", "Ogni livello ne ha 10: trovane 8 per superarlo. I primi livelli usano i più grandi, quelli dopo i più piccoli, finché non li conosci tutti e 27.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. I più piccoli hanno un cerchio che puoi toccare.", "Difficile: si illumina uno stato e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."], "tips": ["Parti dai giganti: Amazonas, Pará, Mato Grosso e Minas Gerais.", "Il Nordest ha nove stati lungo la costa: imparali in ordine dal Maranhão fino a Bahia.", "Il Distretto Federale è il piccolo quadrato intorno a Brasília, dentro il Goiás."], "faq": [["Quanti stati ha il Brasile?", "26 stati più il Distretto Federale: 27 zone su questa cartina."], ["Qual è lo stato più grande? E il più piccolo?", "Il più grande è l’Amazonas, il più piccolo il Sergipe."], ["Dov’è Brasília?", "Nel Distretto Federale, la piccola zona circondata dal Goiás."]]},
    "mapquiz-fr-departments": {"intro": "Gioca gratis al quiz dei dipartimenti francesi: tocca sulla cartina i 96 dipartimenti della Francia metropolitana e della Corsica, dal Nord e dal Finistère fino alle Alpi Marittime e alla Corsica del Sud. I primi livelli usano i dipartimenti più grandi, quelli dopo i piccoli intorno a Parigi; in Difficile si illumina un dipartimento e ne scrivi il nome.", "howTo": ["Sopra la cartina appare il nome di un dipartimento: toccalo. Hai 3 tocchi per ognuno e, se sbagli, vedi cosa hai toccato.", "Ogni livello ne ha 10: trovane 8 per superarlo. I primi livelli usano i più grandi, quelli dopo i più piccoli, finché non li conosci tutti e 96.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. I più piccoli hanno un cerchio che puoi toccare.", "Difficile: si illumina un dipartimento e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."], "tips": ["Impara prima la costa e i confini, poi riempi il centro.", "I dipartimenti intorno a Parigi sono minuscoli: fai zoom per Parigi, Hauts-de-Seine, Senna-Saint-Denis e Valle della Marna.", "Molti dipartimenti prendono il nome dai fiumi: segui la Loira, la Senna o la Garonna."], "faq": [["Quanti dipartimenti ci sono sulla cartina?", "96: i dipartimenti della Francia metropolitana e della Corsica. I 5 dipartimenti d’oltremare non sono su questa cartina."], ["Qual è il dipartimento più grande? E il più piccolo?", "Nella Francia metropolitana il più grande è la Gironda, il più piccolo Parigi."], ["Posso scrivere i nomi?", "Sì, in Difficile: si illumina un dipartimento e ne scrivi il nome."]]},
    "mapquiz-de-states": {"intro": "Gioca gratis al quiz dei Länder tedeschi: tocca tutti i 16 stati federati della Germania sulla cartina, dallo Schleswig-Holstein a nord alla Baviera a sud, più le tre città-stato Berlino, Amburgo e Brema. È una cartina che si impara in fretta; poi passa a Difficile e scrivi ogni nome.", "howTo": ["Sopra la cartina appare il nome di un Land: toccalo. Hai 3 tocchi per ognuno e, se sbagli, vedi cosa hai toccato.", "Ogni livello ne ha 10: trovane 8 per superarlo. I primi livelli usano i più grandi, quelli dopo i più piccoli, finché non li conosci tutti e 16.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. I più piccoli hanno un cerchio che puoi toccare.", "Difficile: si illumina un Land e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."], "tips": ["Baviera e Baden-Württemberg si dividono il sud; la Bassa Sassonia è quello grande a nord-ovest.", "Le tre città-stato sono piccole: Berlino sta dentro il Brandeburgo, Amburgo e Brema sono a nord.", "Il Saarland è il piccolo Land al confine con la Francia."], "faq": [["Quanti Länder ha la Germania?", "16."], ["Qual è il Land più grande? E il più piccolo?", "Il più grande è la Baviera, il più piccolo Brema."], ["Quali Länder sono città?", "Berlino, Amburgo e Brema."]]},
    "mapquiz-it-regions": {"intro": "Gioca gratis al quiz sulle regioni italiane: tocca tutte le 20 regioni d’Italia sulla cartina, dalla Valle d'Aosta e dalla Lombardia al nord fino a Sicilia e Sardegna. È una cartina che si impara in fretta; poi passa a Difficile e scrivi il nome di ogni regione che si illumina.", "howTo": ["Sopra la cartina appare il nome di una regione: toccalo. Hai 3 tocchi per ognuno e, se sbagli, vedi cosa hai toccato.", "Ogni livello ne ha 10: trovane 8 per superarlo. I primi livelli usano i più grandi, quelli dopo i più piccoli, finché non li conosci tutti e 20.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. I più piccoli hanno un cerchio che puoi toccare.", "Difficile: si illumina una regione e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."], "tips": ["Impara lo stivale dall’alto in basso: prima il nord, poi il centro (Toscana, Umbria, Marche, Lazio), poi il sud.", "Le due isole maggiori sono regioni a sé: Sicilia e Sardegna.", "Regioni piccole: Valle d'Aosta, Molise e Liguria; fai zoom se ti serve."], "faq": [["Quante regioni ha l’Italia?", "20."], ["Qual è la regione più grande? E la più piccola?", "La più grande è la Sicilia, la più piccola la Valle d'Aosta."], ["Posso scrivere i nomi?", "Sì, in Difficile: si illumina una regione e ne scrivi il nome."]]},
    "mapquiz-pl-voivodeships": {"intro": "Gioca gratis al quiz dei voivodati polacchi: tocca tutti i 16 voivodati della Polonia sulla cartina, dalla Pomerania Occidentale e dalla Pomerania sul Baltico fino alla Piccola Polonia e alla Precarpazia a sud. Una cartina che si impara in fretta; poi passa a Difficile e scrivi ogni nome.", "howTo": ["Sopra la cartina appare il nome di un voivodato: toccalo. Hai 3 tocchi per ognuno e, se sbagli, vedi cosa hai toccato.", "Ogni livello ne ha 10: trovane 8 per superarlo. I primi livelli usano i più grandi, quelli dopo i più piccoli, finché non li conosci tutti e 16.", "Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. I più piccoli hanno un cerchio che puoi toccare.", "Difficile: si illumina un voivodato e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."], "tips": ["Sulla costa del Baltico ci sono la Pomerania Occidentale, la Pomerania e la Varmia-Masuria.", "La Masovia, intorno a Varsavia, è il più grande, proprio nel centro-est della cartina.", "A sud, da ovest a est: Bassa Slesia, Opole, Slesia, Piccola Polonia e Precarpazia."], "faq": [["Quanti voivodati ha la Polonia?", "16."], ["Qual è il voivodato più grande? E il più piccolo?", "Il più grande è la Masovia, il più piccolo Opole."], ["Posso scrivere i nomi?", "Sì, in Difficile: si illumina un voivodato e ne scrivi il nome."]]},
    "flags-capitals": {"intro": "Gioca gratis al quiz sulle capitali del mondo: compaiono un paese e la sua bandiera, e tu indovini la capitale, da Parigi e Tokyo a Ouagadougou e Ulan Bator. Facile e Medio danno 4 opzioni, in Difficile scrivi la capitale, e ogni livello da 10 porta paesi meno noti.", "howTo": ["Compaiono un paese e la sua bandiera: indovina la capitale. Facile e Medio danno 4 opzioni; in Difficile la scrivi, con suggerimenti mentre digiti.", "Ogni livello ha 10 paesi di tutto il mondo: indovinane 8 per superarlo e sbloccare il successivo. I primi livelli usano i paesi più noti, i successivi quelli più difficili.", "Con tre errori il livello finisce. Il tuo livello viene salvato, così puoi continuare più tardi.", "Insegnami ti dà la prima lettera della capitale e, con 4 opzioni, toglie due risposte sbagliate."], "tips": ["Impara le capitali che non sono la città più grande: Canberra (non Sydney), Ottawa (non Toronto), Brasilia (non Rio), Ankara (non Istanbul), Abuja (non Lagos).", "Molte capitali hanno il nome del paese: Città del Messico, Città del Guatemala, Città di Panama, Kuwait City, Singapore, Monaco.", "Impara per regioni: prima l'Europa (prova la pagina delle capitali europee), poi il Sud America, poi l'Africa."], "faq": [["Quante capitali ci sono?", "Una per ciascuno dei 194 paesi del quiz; alcuni paesi ne hanno più di una, e il quiz accetta anche gli altri nomi."], ["Posso scrivere i nomi in italiano?", "Sì: scrivi la capitale in italiano o in inglese; vanno bene anche le grafie più comuni."], ["C'è una versione solo con l'Europa?", "Sì, il quiz sulle capitali europee chiede solo paesi europei."]]},
    "flags-capitals-europe": {"intro": "Gioca gratis al quiz sulle capitali europee: compaiono un paese europeo e la sua bandiera, e tu indovini la capitale, da Lisbona e Madrid a Mosca, Reykjavík e La Valletta. Facile e Medio danno 4 opzioni, in Difficile scrivi la capitale, e ogni livello da 10 porta capitali più difficili.", "howTo": ["Compaiono un paese e la sua bandiera: indovina la capitale. Facile e Medio danno 4 opzioni; in Difficile la scrivi, con suggerimenti mentre digiti.", "Ogni livello ha 10 paesi d'Europa: indovinane 8 per superarlo e sbloccare il successivo. I primi livelli usano i paesi più noti, i successivi quelli più difficili.", "Con tre errori il livello finisce. Il tuo livello viene salvato, così puoi continuare più tardi.", "Insegnami ti dà la prima lettera della capitale e, con 4 opzioni, toglie due risposte sbagliate."], "tips": ["Le più insidiose: la capitale della Svizzera è Berna, quella della Turchia Ankara, quella di Malta La Valletta, quella del Liechtenstein Vaduz.", "Abbina le vicine: Bratislava e Vienna sono le capitali più vicine d'Europa, a soli 55 km circa l'una dall'altra.", "Le capitali baltiche da nord a sud: Tallinn, Riga, Vilnius."], "faq": [["Quali paesi ci sono nel quiz sull'Europa?", "I paesi d'Europa più Turchia e Russia, come li conta la maggior parte dei quiz."], ["Qual è la capitale della Svizzera?", "Berna."], ["Posso scrivere i nomi?", "Sì, in Difficile: scrivi la capitale, con suggerimenti mentre digiti."]]},
    "wordsearch-kids": {
      intro:
        "Un cerca parole gratis per bambini, con lettere grandi, parole brevi di tutti i giorni e un'immagine accanto a ogni parola, così anche chi sta imparando a leggere sa cosa cercare. I temi sono animali domestici, animali della fattoria, frutta, giocattoli, colori e mezzi di trasporto.",
      howTo: [
        "Guarda le parole in basso. Ognuna ha un'immagine che ti aiuta.",
        "Trova la parola tra le lettere, poi fai scorrere il dito su di essa, oppure tocca la prima lettera e poi l'ultima.",
        "Quando trovi una parola, si illumina e viene cancellata dall'elenco. Trovale tutte per vincere!",
        "6 × 6 nasconde 4 parole che vanno solo in orizzontale, da sinistra a destra. 8 × 8 nasconde 6 parole che vanno in orizzontale e in verticale.",
        "Sei bloccato? Tocca Insegnami e Hops la tartaruga ti mostra dove inizia una parola.",
      ],
      tips: [
        "Inizia con la griglia 6 × 6, poi prova la 8 × 8 quando ti sembra facile.",
        "Cerca la prima lettera di una parola, poi controlla le lettere vicine.",
        "Dì ogni parola a voce alta e indica la sua immagine prima di cercarla.",
        "Per i grandi: lascia che il bambino faccia scorrere il dito e aiutalo leggendo le parole insieme.",
      ],
      faq: [
        ["Per che età è questo cerca parole?", "Per i bambini che stanno imparando a leggere, più o meno dai 5 ai 9 anni. La griglia 6 × 6 è adatta ai principianti e la 8 × 8 è un passo avanti."],
        ["I bambini hanno bisogno di un account?", "No. Si gioca subito nel browser, senza niente da scaricare e senza registrazione."],
        ["I bambini possono giocare su tablet o telefono?", "Sì. La griglia è pensata per il touch, con lettere grandi facili da trascinare."],
        ["Quali temi ci sono?", "Animali domestici, animali della fattoria, zoo, mare, frutta, cibo, giocattoli, colori, insetti, cielo e mezzi di trasporto, in otto lingue."],
      ],
    },
  },
  pl: {
    "xmasquiz-newyear": {
      intro:
        "Darmowy quiz sylwestrowy na imprezę: 40 pytań o to, jak świat wita Nowy Rok (12 winogron w Hiszpanii, 108 uderzeń dzwonu w Japonii, tłuczone talerze w Danii), skąd się wziął kalendarz, jedzenie na szczęście i chemię fajerwerków. Puść go na telewizorze i grajcie drużynami, podawajcie sobie telefon albo wyślij link, żeby do 8 znajomych odpowiadało ze swoich telefonów. Mały zegar odlicza czas do twojej północy.",
      howTo: [
        "Dotknij jednej z czterech odpowiedzi, zanim skończy się pasek: dobra odpowiedź to 100 punktów plus do 100 za szybkość.",
        "Po każdym pytaniu widzisz dobrą odpowiedź z ciekawostką.",
        "Graj sam, podawaj telefon w trybie Imprezy albo wybierz Online: do 8 osób odpowiada naraz, każda na swoim telefonie.",
      ],
      tips: [
        "Puść go na największym ekranie i grajcie drużynami: jedna osoba dotyka odpowiedzi, na którą zgodzi się drużyna.",
        "Zacznijcie pół godziny przed północą: runda 20 pytań kończy się akurat na odliczanie.",
        "Online wszyscy dostają to samo pytanie naraz, a pierwsze dobre odpowiedzi dostają bonus.",
      ],
      faq: [
        ["Czy quiz sylwestrowy jest darmowy?", "Tak. Jest darmowy w przeglądarce na telefonie, tablecie, komputerze i telewizorze, bez pobierania i konta."],
        ["Czy mogą grać znajomi, których nie ma na imprezie?", "Tak. Wybierz Online i wyślij link: do 8 osób odpowiada na te same pytania naraz, każda w swoim języku."],
        ["Gdzie przeczytam pytania i odpowiedzi?", "Nasz poradnik z pytaniami do quizu sylwestrowego ma wszystkie 40 z odpowiedziami, gotowe do czytania na głos."],
      ],
    },
    "bingo-newyear": {
      intro:
        "Darmowe bingo sylwestrowe: graj online z tymi, którzy nie dotrą, albo zrób zabawę w domu z losowaniem na telewizorze i kartami do druku. Złote kule i granatowe karty, 75 lub 90 kul i do 8 graczy online.",
      howTo: [
        "Graj z Hopsem i znajomymi na jednym urządzeniu albo wybierz Online i wyślij link (do 8 graczy).",
        "Zaznaczaj wylosowane liczby; na łatwym zaznaczają się same.",
        "Krzyknij bingo, gdy masz linię. Na imprezę: losowanie na telewizor i 6 kart do druku.",
      ],
      tips: [
        "Na imprezie puść losowanie na największym ekranie i niech głos czyta liczby.",
        "Drobne nagrody za linię i pełną kartę trzymają wszystkich w grze do końca.",
        "Zagrajcie szybką rundę o 23:45, żeby zwycięzca był znany tuż przed północą.",
      ],
      faq: [
        ["Czy bingo sylwestrowe jest darmowe?", "Tak. Jest darmowe w przeglądarce, bez pieniędzy, rejestracji i pobierania."],
        ["Mogę wydrukować karty?", "Tak. Otwórz losowanie i wybierz Drukuj: 6 kart gotowych na imprezę."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Darmowe wykreślanki walentynkowe w przeglądarce: znajdź czułe słówka, randkę, słodkości i prezenty, każda litera na cukrowym serduszku. Cztery listy słów, łatwe, średnie i trudne diagramy i nowa łamigłówka w każdej grze.",
      howTo: ["Wybierz łatwy, średni albo trudny: większe diagramy kryją więcej słów w więcej kierunkach.", "Przeciągnij po literach słowa z listy (albo dotknij pierwszej i ostatniej litery).", "Znajdź wszystkie, żeby skończyć; Podpowiedź pokazuje, gdzie słowo się zaczyna."],
      tips: ["Szukaj najpierw rzadkich liter: Ś, Ż albo podwójna litera od razu się wyróżniają.", "Długie słowa jak CZEKOLADA znajdziesz szybciej niż krótkie jak LIST.", "Na trudnym słowa biegną też wspak i po skosie: patrz w każdą stronę."],
      faq: [["Czy wykreślanka walentynkowa jest darmowa?", "Tak. Jest darmowa w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i drukowania."], ["Możemy grać we dwoje?", "Tak. Usiądźcie obok siebie i szukajcie na zmianę: jedno wypatruje słowo, drugie je zaznacza."]],
    },
    "wordsearch-newyear": {
      intro:
        "Darmowa wykreślanka sylwestrowa w przeglądarce: znajdź odliczanie, konfetti, fajerwerki i potrawy. Cztery listy (sylwester, fajerwerki, Nowy Rok i stół), diagramy łatwe, średnie i trudne, a w każdej grze nowy.",
      howTo: [
        "Wybierz łatwy, średni albo trudny: większe diagramy chowają więcej słów w więcej kierunków.",
        "Przeciągnij po literach słowa z listy (albo dotknij pierwszej i ostatniej litery).",
        "Znajdź wszystkie, żeby skończyć; Podpowiedź pokazuje, gdzie zaczyna się słowo.",
      ],
      tips: [
        "Najpierw szukaj rzadkich liter: Ź, Ż albo podwójna litera rzucają się w oczy.",
        "Długie słowa jak ODLICZANIE widać szybciej niż krótkie.",
        "Na trudnym słowa biegną też wspak i po skosie.",
      ],
      faq: [
        ["Czy wykreślanka sylwestrowa jest darmowa?", "Tak. Jest darmowa w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i drukowania."],
        ["Czy nadaje się dla dzieci?", "Tak. Łatwy ma mały diagram ze słowami tylko poziomo i pionowo."],
      ],
    },
    "crossword-valentine": {
      intro:
        "Darmowe krzyżówki walentynkowe z pytaniami o Amora, róże, czekoladki, listy miłosne i czułe słówka. Każda runda układa nową krzyżówkę z około 40 słów, na liście miłosnym z koronkowego papieru. Wybierz łatwą, średnią albo trudną, dotknij kratki i pisz.",
      howTo: ["Wybierz łatwą (5 słów), średnią (8) albo trudną (12).", "Dotknij kratki, żeby wybrać słowo i przeczytać pytanie; dotknij jeszcze raz, żeby zmienić poziomo na pionowo.", "Wpisz odpowiedź. Uzupełnij wszystkie słowa, żeby skończyć; Podpowiedź pokazuje jedną literę."],
      tips: ["Zacznij od krótkich słów: LIST albo PARA dają litery do długich.", "Wiele pytań dotyczy prezentów i czułych słówek: pomyśl, co pisze się w kartce.", "Naucz mnie wskazuje pytanie, które najłatwiej teraz rozwiązać."],
      faq: [["Czy krzyżówka walentynkowa jest darmowa?", "Tak. Jest darmowa w przeglądarce, bez rejestracji i pobierania, na telefonie i komputerze."], ["Czy pary mogą ją rozwiązywać razem?", "Tak. Jedno czyta pytania na głos, drugie wpisuje, albo zamieniajcie się po każdym słowie."], ["Czy za każdym razem jest nowa krzyżówka?", "Tak. Każda runda wybiera słowa z listy walentynkowej i układa nową krzyżówkę."]],
    },
    "crossword-christmas": {
      intro:
        "Darmowe świąteczne krzyżówki z hasłami o reniferach, opłatku, kolędach, Wigilii i Mikołaju. Każda runda układa nową krzyżówkę z ponad 40 świątecznych słów, więc możesz grać wiele razy. Wybierz łatwą, średnią albo trudną, dotknij pola i pisz; nic nie trzeba pobierać.",
      howTo: [
        "Wybierz łatwą (5 słów), średnią (8) albo trudną (12).",
        "Dotknij pola, żeby wybrać słowo i przeczytać hasło; dotknij jeszcze raz, żeby przełączyć poziomo i pionowo.",
        "Wpisz odpowiedź. Uzupełnij wszystkie słowa, żeby rozwiązać krzyżówkę; Podpowiedź pokaże jedną literę, gdy utkniesz.",
      ],
      tips: [
        "Zacznij od krótkich słów: KARP albo ZIMA dają litery do długich.",
        "Hasła z luką (Kompot ___ suszu) zwykle idą najszybciej.",
        "Naucz mnie wskaże hasło, które teraz najłatwiej rozwiązać.",
      ],
      faq: [
        ["Czy świąteczna krzyżówka jest darmowa?", "Tak. Jest darmowa w przeglądarce, bez rejestracji i pobierania, na telefonie i komputerze."],
        ["Czy nadaje się dla dzieci?", "Tak. Łatwa ma pięć krótkich słów, a hasła są dla całej rodziny."],
        ["Czy za każdym razem jest nowa krzyżówka?", "Tak. Każda runda wybiera słowa ze świątecznej listy i układa nową krzyżówkę."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Darmowe puzzle świąteczne z ośmiu klasycznych obrazów: Myśliwi na śniegu Bruegla, jarmark świąteczny w Wiedniu, Wigilia Carla Larssona, łyżwiarze w Central Parku, Cicha noc i inne. Wybierz obraz i poziom (łatwy, średni, trudny) i przeciągaj elementy na miejsce. Tytuł i malarz są pod puzzlami; nic nie trzeba pobierać.",
      howTo: [
        "Dotknij Obraz, wybierz obraz, a potem rozmiar: łatwy (12 elementów), średni (35) albo trudny (63).",
        "Przeciągaj elementy z tacy na planszę; we właściwym miejscu element sam się dopasuje.",
        "Ułóż cały obraz, żeby wygrać. Klasycznie zaczyna się od brzegów.",
      ],
      tips: [
        "Najpierw wybierz elementy brzegowe i ułóż ramkę.",
        "Grupuj według kolorów: niebo, śnieg, płaszcze, choinka.",
        "Na łatwym i średnim poziomie blady cień obrazu podpowiada, gdzie co pasuje.",
      ],
      faq: [
        ["Czy te obrazy można swobodnie wykorzystywać?", "Tak. Wszystkie są w domenie publicznej: malarze zmarli dawno temu, a obrazy pochodzą z otwartych zbiorów muzeów i z Wikimedia Commons."],
        ["Jakie obrazy świąteczne są w grze?", "Cicha noc (Viggo Johansen), Myśliwi na śniegu (Bruegel), jarmark Am Hof (Zajicek), Central Park zimą (Currier & Ives), Wigilia (Carl Larsson), łyżwiarze Avercampa, jarmark w Strasburgu Schweitzera i norweskie święta Tidemanda."],
        ["Czy mogę ścigać się z przyjacielem?", "Tak. Wybierz Online i wyślij link: oboje układacie te same puzzle jednocześnie."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "Pasjans świąteczny to klasyczny Klondike w odświętnym wydaniu: zielony jak choinka stół ze śniegiem w rogach i rewersy kart zapakowane jak prezenty. Ułóż cztery kolory od asa do króla, za darmo i bez pobierania. Łatwy odkrywa po jednej karcie, średni i trudny po trzy.",
      howTo: [
        "Układaj karty w kolumnach na przemian kolorami, od króla do asa.",
        "Dotknij talii, żeby odkryć karty; przenoś asy na stosy końcowe i buduj każdy kolor aż do króla.",
        "Wygrywasz, gdy wszystkie karty trafią na stosy końcowe. Cofanie jest zawsze dostępne.",
      ],
      tips: [
        "Najpierw odkrywaj zakryte karty: chowają te, których potrzebujesz.",
        "Pustą kolumnę zajmuj tylko królem, który się przyda.",
        "Utknąłeś? Naucz mnie pokaże dobry ruch.",
      ],
      faq: [
        ["Czy to ten sam pasjans co zwykle?", "Tak, zasady to klasyczny Klondike. Tylko stół i rewersy są świąteczne."],
        ["Czy jest darmowy?", "Tak, za darmo w przeglądarce na telefonie, tablecie i komputerze, bez konta."],
        ["Czy jest świąteczna gra dla całej rodziny?", "Spróbuj bingo świątecznego albo quizu świątecznego: wszyscy grają naraz, na jednym telefonie lub online."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "Mahjong świąteczny to mahjong solitaire z kamieniami ułożonymi w choinkę, ze złotą gwiazdą na czubku i czerwonymi bokami kamieni na ciemnoczerwonym obrusie. Zdejmuj pary wolnych kamieni, aż choinka będzie pusta. Każde rozdanie da się ukończyć, gra jest darmowa i nic nie trzeba pobierać.",
      howTo: [
        "Dotknij dwóch takich samych wolnych kamieni: nic na nich nie leży, a lewy lub prawy bok jest wolny.",
        "Dowolne dwa kwiaty pasują do siebie, tak samo dowolne dwie pory roku.",
        "Wyczyść całą choinkę, żeby wygrać. Brak ruchów? Tasuj miesza pozostałe kamienie.",
      ],
      tips: [
        "Pracuj od czubka choinki w dół: górne warstwy uwalniają najwięcej kamieni.",
        "Gdy wolne są trzy takie same kamienie, weź parę, która uwolni kolejny.",
        "Poziom łatwy przyciemnia kamienie, których jeszcze nie możesz wziąć; Naucz mnie pokazuje dobrą parę.",
      ],
      faq: [
        ["Czy to ten sam mahjong solitaire co zwykle?", "Tak, zasady są takie same. Kamienie tworzą choinkę w trzech rozmiarach, na świątecznym stole."],
        ["Czy każde rozdanie da się ukończyć?", "Tak. Każde rozdanie jest budowane od końca z pustej planszy, więc zawsze ma rozwiązanie."],
        ["Czy jest darmowy?", "Tak, za darmo w przeglądarce na telefonie, tablecie i komputerze, bez konta."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "Darmowa świąteczna gra w rysowanie: jedna osoba rysuje świąteczne słowo (renifera, śnieżną kulę, Mikołaja w kominie), a reszta ściga się, kto pierwszy zgadnie. Jak świąteczne kalambury, tylko z ołówkiem. Grajcie online, każdy na swoim telefonie, albo podawajcie sobie jeden telefon przy stole. Od 2 do 8 graczy.",
      howTo: [
        "Wybierz Jedno urządzenie i podawajcie sobie telefon albo Online i wyślij link rodzinie (świąteczne słowa są już wybrane).",
        "Rysujący wybiera jedno z trzech świątecznych słów: łatwe, średnie albo trudne, za więcej punktów.",
        "Wszyscy wpisują odpowiedzi; litery na dobrym miejscu wypełniają twoje luki. Kto pierwszy wpisze słowo, wygrywa turę, a rysujący dostaje połowę.",
      ],
      tips: [
        "Najpierw kształt, potem szczegóły: trójkąt i gwiazda to już choinka.",
        "Przy długich hasłach rysuj części po kolei i pozwól innym złożyć zdanie.",
        "Zgadując, wpisz najpierw najbardziej oczywiste świąteczne słowo, a potem inne nazwy.",
      ],
      faq: [
        ["Jak grać w świąteczną grę w rysowanie?", "Jedna osoba rysuje świąteczne słowo bez liter i cyfr, reszta zgaduje. Tu gra wybiera słowa, mierzy czas i liczy punkty, online albo na jednym telefonie."],
        ["Czy to jak świąteczne kalambury?", "Tak, tylko rysujesz zamiast pokazywać. Sprawdza się w rodzinie, przez wideorozmowę i na imprezach, gdzie nie każdy chce wstawać."],
        ["Czy rodzina z daleka może dołączyć?", "Tak. Wybierz Online, wyślij link, a maksymalnie 8 osób rysuje i zgaduje ze swoich telefonów lub komputerów."],
      ],
    },
    "scramble-christmas": {
      intro:
        "Darmowa gra w świąteczne anagramy: ułóż z rozsypanych liter słowa takie jak SANIE, KARP, CHOINKA i OPŁATEK, jedno po drugim. Cztery świąteczne listy (święta, zima, Wigilia i warsztat Mikołaja), trzy poziomy od łatwego do trudnego i nowe słowa w każdej grze, bez drukowania.",
      howTo: [
        "Wybierz poziom łatwy, średni lub trudny. Każda runda ma od 6 do 8 świątecznych słów z jednego tematu, a temat jest twoją wskazówką.",
        "Dotykaj liter po kolei, żeby ułożyć słowo; dotknij postawionej litery, żeby ją cofnąć.",
        "Rozwiąż wszystkie słowa, żeby skończyć. Szybkie rozwiązania podtrzymują combo; podpowiedź stawia kolejną literę.",
      ],
      tips: [
        "Najpierw szukaj typowych końcówek, jak -KA, -EK czy -IE.",
        "Czytaj litery na głos: słysząc je, łatwiej zobaczyć słowo.",
        "Poziom łatwy pokazuje pierwszą literę, dobry dla młodszych dzieci.",
      ],
      faq: [
        ["Czy są świąteczne anagramy do druku?", "Ta gra działa na ekranie i za każdym razem daje nowe słowa, więc nigdy się nie kończą."],
        ["Czy nadaje się dla dzieci?", "Poziom łatwy ma krótkie słowa i pokazuje pierwszą literę; trudny ma długie słowa dla dorosłych."],
        ["Czy możemy się ścigać?", "Tak. Wybierz Online i wyślij link: wszyscy układają te same słowa jednocześnie."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Bingo świąteczne za darmo: graj online z rodziną, gdziekolwiek jest, z Hopsem i jego przyjaciółmi albo otwórz Losowanie i poprowadź świąteczne bingo w domu z kartami do druku. Wybierz 90 lub 75 kul, zaznaczaj liczby i jako pierwszy wołaj przy każdej nagrodzie.",
      howTo: [
        "Wybierz 90 lub 75 kul i tempo.",
        "Zaznaczaj wylosowane liczby i zgarniaj nagrody jako pierwszy: linia, dwie linie, pełna karta.",
        "Do gry przy stole wybierz Losowanie, wydrukuj sześć świątecznych kart i pokaż tablicę na telewizorze.",
      ],
      tips: [
        "Niech najmłodszy naciska Następna kula: to jego ulubione zadanie.",
        "Drobne nagrody za każdą linię trzymają wszystkich w grze do pełnej karty.",
      ],
      faq: [
        ["Jak grać w bingo świąteczne?", "Jak w zwykłe bingo: każdy ma kartę, kule losuje się po jednej, a kto pierwszy ma linię lub pełną kartę, wygrywa. Tu w świątecznych kolorach, online albo w domu."],
        ["Czy mogę wydrukować świąteczne karty do bingo?", "Tak. W trybie Losowanie dotknij Wydrukuj 6 kart i prowadź grę z telefonu, tabletu albo telewizora."],
      ],
    },
    "bingo-caller": {
      intro:
        "Darmowe losowanie bingo online: losuj kule po jednej, oglądaj wszystkie wylosowane liczby na tablicy, słuchaj ich na głos i drukuj karty. Do bingo na 90 i 75 kul, na telefonie, tablecie, laptopie albo telewizorze.",
      howTo: [
        "Wybierz 90 lub 75 kul.",
        "Dotykaj Następna kula przy każdej liczbie albo włącz Losuj samo i wybierz tempo.",
        "Sprawdź kartę zwycięzcy na tablicy, gdzie świecą wylosowane liczby. Nowa gra zaczyna od nowa.",
      ],
      tips: [
        "Wyświetl ekran na telewizorze, żeby wszyscy widzieli tablicę.",
        "Włącz Czytaj na głos, a prowadzący też może grać.",
      ],
      faq: [
        ["Do czego służy losowanie bingo?", "Losuje liczby, pokazuje je na tablicy i czyta na głos: do bingo w domu, w klasie albo na imprezie."],
        ["Czy karty są darmowe?", "Tak. Dotknij Wydrukuj 6 kart; powtórz, by mieć więcej, każda karta jest inna."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "Darmowa wykreślanka świąteczna online: znajdź świąteczne słowa, takie jak choinka, opłatek, renifer, pierogi i kolęda, ukryte poziomo, pionowo i po skosie. Cztery listy (Boże Narodzenie, zima, wigilijny stół i pracownia Mikołaja), trzy rozmiary od łatwej do trudnej i nowa plansza w każdej grze, bez drukowania.",
      howTo: [
        "Wybierz poziom łatwy, średni albo trudny. Każda plansza ukrywa od 8 do 14 słów z jednego tematu.",
        "Przesuń palcem po słowie albo dotknij pierwszej i ostatniej litery. Słowa biegną poziomo, pionowo, po skosie, a na trudnym także od tyłu.",
        "Znajdź wszystkie słowa z listy. Im szybciej, tym dłuższa seria i więcej punktów.",
      ],
      tips: [
        "Najpierw szukaj rzadkich liter: Ł w BAŁWAN czy Ś w ŚLEDŹ od razu rzucają się w oczy.",
        "Długie słowa, jak MANDARYNKA, najłatwiej dostrzec na początku.",
        "Utknąłeś? Podpowiedź podświetli pierwszą literę brakującego słowa.",
      ],
      faq: [
        ["Czy jest wykreślanka świąteczna do druku?", "Ta działa na ekranie i za każdym razem tworzy nową planszę, więc nigdy się nie kończy. Za darmo na telefonie, tablecie i komputerze."],
        ["Czy nadaje się dla dzieci?", "Poziom łatwy ma krótkie słowa na małej planszy, idealne dla dzieci; trudny to prawdziwe wyzwanie dla dorosłych."],
        ["Jakie świąteczne słowa w niej są?", "Boże Narodzenie (choinka, opłatek, szopka), zima (śnieg, sanki, łyżwy), wigilijny stół (barszcz, pierogi, karp) i pracownia Mikołaja."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Quiz o filmach świątecznych z odpowiedziami: 24 pytania o świąteczne filmy, które oglądają wszyscy, od Kevina samego w domu i Elfa po Ekspres polarny, Klausa i Szklaną pułapkę. Cztery odpowiedzi, zegar z punktami bonusowymi, tryb Impreza albo online do 8 osób.",
      howTo: [
        "Dotknij jednej z czterech odpowiedzi, zanim skończy się czas: dobra odpowiedź to 100 punktów i do 100 więcej za szybkość.",
        "Po każdym pytaniu widzisz dobrą odpowiedź, często z ciekawostką.",
        "Graj solo, po kolei na jednym telefonie w trybie Impreza albo Online do 8 osób naraz.",
      ],
      tips: [
        "Przeczytaj wszystkie cztery odpowiedzi, zanim dotkniesz.",
        "Mów na głos: to pomaga przypomnieć sobie.",
        "Chcesz wszystkiego po trochu? Główna strona quizu świątecznego ma wszystkie zestawy.",
      ],
      faq: [
        ["Jakie są dobre pytania o filmy świąteczne?", "Dokąd leci rodzina Kevina (do Paryża), kto gra Buddy'ego w filmie Elf (Will Ferrell) i kim z zawodu jest Jesper w Klausie (listonoszem): wszystko jest tutaj, razem z 21 innymi pytaniami."],
        ["Czy możemy grać razem?", "Tak: w trybie Impreza telefon krąży przy stole, a Online gra do 8 osób na własnych telefonach przez link."],
        ["Czy to jest darmowe?", "Tak, za darmo w przeglądarce na każdym telefonie, tablecie i komputerze, bez konta i pobierania."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Zagadki świąteczne z odpowiedziami: 25 zagadek „Kim jestem?” o rzeczach, które widać w święta, od choinki i skarpety po bałwana, komin i kalendarz adwentowy. Cztery odpowiedzi do wyboru, dla dzieci i dorosłych.",
      howTo: [
        "Dotknij jednej z czterech odpowiedzi, zanim skończy się czas: dobra odpowiedź to 100 punktów i do 100 więcej za szybkość.",
        "Po każdym pytaniu widzisz dobrą odpowiedź, często z ciekawostką.",
        "Graj solo, po kolei na jednym telefonie w trybie Impreza albo Online do 8 osób naraz.",
      ],
      tips: [
        "Przeczytaj wszystkie cztery odpowiedzi, zanim dotkniesz.",
        "Mów na głos: to pomaga przypomnieć sobie.",
        "Chcesz wszystkiego po trochu? Główna strona quizu świątecznego ma wszystkie zestawy.",
      ],
      faq: [
        ["Jakie zagadki świąteczne dla dzieci?", "„Mam nos z marchewki i oczy z węgla, a znikam, gdy wyjdzie słońce” (bałwan) to jedna z ulubionych. Tu jest ich 25, każda z czterema odpowiedziami."],
        ["Czy możemy grać razem?", "Tak: w trybie Impreza telefon krąży przy stole, a Online gra do 8 osób na własnych telefonach przez link."],
        ["Czy to jest darmowe?", "Tak, za darmo w przeglądarce na każdym telefonie, tablecie i komputerze, bez konta i pobierania."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "Świąteczny quiz emoji: zgadnij świąteczny film lub piosenkę z trzech, czterech emoji, np. dom, chłopiec i samolot to Kevin sam w domu. 15 zagadek z czterema odpowiedziami, solo, z jednym telefonem albo online do 8 osób.",
      howTo: [
        "Dotknij jednej z czterech odpowiedzi, zanim skończy się czas: dobra odpowiedź to 100 punktów i do 100 więcej za szybkość.",
        "Po każdym pytaniu widzisz dobrą odpowiedź, często z ciekawostką.",
        "Graj solo, po kolei na jednym telefonie w trybie Impreza albo Online do 8 osób naraz.",
      ],
      tips: [
        "Przeczytaj wszystkie cztery odpowiedzi, zanim dotkniesz.",
        "Mów na głos: to pomaga przypomnieć sobie.",
        "Chcesz wszystkiego po trochu? Główna strona quizu świątecznego ma wszystkie zestawy.",
      ],
      faq: [
        ["Czym jest świąteczny quiz emoji?", "Widzisz kilka emoji i zgadujesz, jaki to świąteczny film lub piosenka. 🔔🔔🛷 to Jingle Bells; 🏠👦🧳✈️ to Kevin sam w domu."],
        ["Czy możemy grać razem?", "Tak: w trybie Impreza telefon krąży przy stole, a Online gra do 8 osób na własnych telefonach przez link."],
        ["Czy to jest darmowe?", "Tak, za darmo w przeglądarce na każdym telefonie, tablecie i komputerze, bez konta i pobierania."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "Pasjans Klondike z dobieraniem po trzy karty to klasyczny pasjans, w którym talia odkrywa trzy karty naraz, a zagrać można tylko wierzchnią. To tradycyjny sposób gry i spory skok trudności po wersji z jedną kartą. Każde rozdanie sprawdził solver, więc każdą grę da się wygrać.",
      howTo: [
        "Przenieś wszystkie 52 karty na cztery stosy końcowe u góry, układając każdy kolor od asa do króla.",
        "W siedmiu kolumnach układaj karty malejąco, na przemian czerwona i czarna (czerwona 9 na czarnej 10). Całą sekwencję odkrytych kart możesz przenosić razem, a puste miejsce zajmie tylko król.",
        "Stuknij talię, żeby odkryć trzy karty. Wolna jest tylko wierzchnia z tych trzech. Zagraj ją, a ta pod spodem się uwolni.",
        "Gdy talia się skończy, stuknij puste miejsce, żeby odwrócić odrzucone karty i przejść je jeszcze raz, ile razy chcesz.",
        "Średnie rozdania to łatwiejsze gry z dobieraniem po 3, a nasz solver najdłużej łamał te Trudne. Cofnij jest zawsze pod ręką, a w trybie Naucz mnie Hops pokaże dobry ruch i wyjaśni dlaczego.",
      ],
      tips: [
        "Naucz się talii: przy dobieraniu po trzy widzisz co trzecią kartę, więc w każdym przejściu wracają te same karty, dopóki nie zagrasz jednej z odrzuconych. Zagranie jednej karty zmienia cały układ i daje dostęp do nowych.",
        "Zanim dobierzesz karty, wykonaj wszystkie użyteczne ruchy na stole. Karta uwolniona w kolumnie może otworzyć drogę do tej, której potrzebujesz.",
        "Puste miejsce w kolumnie zostawiaj tylko wtedy, gdy masz króla gotowego, żeby tam trafił.",
        "Nie odsyłaj niskich kart na stos za szybko. Trójka lub czwórka na stole bywa jedynym miejscem dla karty z talii w drugim kolorze.",
      ],
      faq: [
        ["Czym jest Klondike z dobieraniem po 3?", "To Pasjans Klondike z dobieraniem po trzy karty: każde stuknięcie talii odkrywa trzy karty, a zagrać można tylko wierzchnią. Nazywa się go też pasjansem z trzema kartami."],
        ["Czy wersja z trzema kartami jest trudniejsza?", "Tak. W każdym przejściu dosięgniesz tylko co trzeciej karty, więc planowanie ma dużo większe znaczenie. Na GameLake każde rozdanie najpierw rozwiązuje komputer, więc zawsze da się wygrać."],
        ["Ile razy mogę przejść talię?", "Tyle, ile chcesz. Gdy talia jest pusta, stuknij jej miejsce, żeby odwrócić odrzucone karty."],
        ["Gdzie zagram w wersję z jedną kartą?", "Na głównej stronie Pasjansa: poziom Łatwy i tryb Codziennie dobierają po jednej karcie."],
      ],
    },
    "spider-4-suits": {
      intro:
        "Pasjans Pająk z 4 kolorami to wersja dla ekspertów: wszystkie cztery kolory, dwie talie i dziesięć kolumn, a razem przenosić można tylko sekwencje jednego koloru. Potrzeba cierpliwości i sporo Cofnij, a nie każde rozdanie z 4 kolorami da się wygrać. Właśnie dlatego wygrana smakuje tak dobrze.",
      howTo: [
        "Rozdaje się 104 karty: 54 do dziesięciu kolumn, z odkrytą tylko dolną kartą w każdej, a 50 zostaje w talii na pięć kolejnych rozdań.",
        "Połóż dowolną kartę na karcie o jedną wartość wyższej, niezależnie od koloru. Siódemka kier może trafić na ósemkę trefl.",
        "Jako grupa przenosi się tylko sekwencja jednego koloru, po kolei. Mieszane sekwencje trzeba rozbierać po jednej karcie.",
        "Ułóż sekwencję od króla do asa w jednym kolorze, a zniknie ze stołu. Usuń wszystkie osiem sekwencji, żeby wygrać.",
        "Stuknij talię, żeby rozdać po jednej karcie na każdą kolumnę (nie przy pustej kolumnie). Przyciski poziomów w każdej chwili przełączają między 1, 2 i 4 kolorami.",
      ],
      tips: [
        "Gdy możesz wybierać, układaj w jednym kolorze. Sekwencję jednego koloru da się przenieść, a mieszana stoi w miejscu, dopóki jej nie rozplączesz.",
        "Puste kolumny to twoje najlepsze narzędzie. Wykorzystaj jedną, żeby poprzestawiać sekwencje i odkryć zakryte karty, zanim ją ostatecznie zapełnisz.",
        "Zacznij od kolumn z największą liczbą zakrytych kart. Chowają te, których będziesz potrzebować później.",
        "Zanim rozdasz nowy rząd, posprzątaj: każde rozdanie kładzie kartę na każdą kolumnę i może przykryć sekwencję, którą zaraz miałeś skończyć.",
        "Przy 4 kolorach próbuj różnych wariantów i cofaj, jeśli nic z nich nie wynika. Cofnij nie ma tu limitu.",
      ],
      faq: [
        ["Jak trudny jest Pasjans Pająk z 4 kolorami?", "To najtrudniejszy poziom Pająka. Przy czterech kolorach większość sekwencji wychodzi mieszana, więc masz dużo mniej ruchów. Dobrzy gracze wygrywają sporo partii, ale nie wszystkie."],
        ["Czy każdą grę w Pająka z 4 kolorami da się wygrać?", "Nie. Niektóre rozdania z 4 kolorami w ogóle nie mają rozwiązania. Jeśli po kilku próbach z Cofnij nadal utknąłeś, zacznij nową grę."],
        ["Czym różnią się 1, 2 i 4 kolory?", "Liczbą kolorów w dwóch taliach. Przy 1 kolorze wszystkie karty to piki, więc każdą sekwencję da się przenosić. Przy 2 kolorach mniej więcej połowę, a przy 4 trzeba uważnie budować w jednym kolorze, żeby ruszyć cokolwiek."],
        ["Czy to jest za darmo?", "Tak. Pasjans Pająk 4 kolory za darmo zagrasz w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i bez konta."],
      ],
    },
    "spider-1-suit": {
      intro:
        "Pasjans Pająk z 1 kolorem to spokojna wersja Pająka: dwie talie samych pików, więc każdą ułożoną sekwencję można przenosić. To najlepszy sposób, żeby poznać zasady Pająka, a większość gier da się wygrać.",
      howTo: [
        "Rozdaje się 104 piki: 54 do dziesięciu kolumn (odkryta tylko dolna karta) i 50 zostaje w talii na pięć kolejnych rozdań.",
        "Połóż dowolną kartę na karcie o jedną wartość wyższej. Przy jednym kolorze każda uporządkowana sekwencja przenosi się razem.",
        "Ułóż pełną sekwencję od króla do asa, a zniknie ze stołu. Usuń wszystkie osiem sekwencji, żeby wygrać.",
        "Stuknij talię, żeby rozdać po jednej nowej karcie na każdą kolumnę. Nie da się rozdawać przy pustej kolumnie.",
        "Gdy będziesz gotowy na więcej, przełącz się na 2 lub 4 kolory przyciskami poziomów.",
      ],
      tips: [
        "Najpierw odsłaniaj zakryte karty. Każda odkryta daje ci więcej możliwości.",
        "Pusta kolumna pozwala rozdzielić długą sekwencję i ułożyć ją w lepszym miejscu.",
        "Kładź karty na najwyższą możliwą kartę: szóstka na siódemce jest lepsza niż luzem.",
        "Wykorzystaj dostępne ruchy, zanim rozdasz nowy rząd. Każde rozdanie ląduje na wierzchu wszystkich kolumn.",
      ],
      faq: [
        ["Czy Pająk z 1 kolorem jest łatwy?", "To najłatwiejszy poziom Pająka i dobry początek. Nadal trzeba planować, ale prawie każdą grę da się wygrać."],
        ["Co znaczy 1 kolor w Pasjansie Pająk?", "Obie talie to same piki, więc nie musisz się martwić o dopasowanie kolorów: każdą uporządkowaną sekwencję da się przenieść."],
        ["Jak wygrać w Pasjansa Pająka?", "Ułóż osiem sekwencji od króla do asa. Każda skończona znika ze stołu, a gra jest wygrana, gdy stół jest pusty."],
        ["Czy mogę zagrać w trudniejsze wersje?", "Tak. Wybierz 2 lub 4 kolory przyciskami nad stołem albo otwórz stronę Pasjansa Pająka z 4 kolorami."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Trudne wykreślanki na wypadek, gdy zwykłe siatki są za łatwe. Poziom Trudny to siatki 12×12 ze słowami we wszystkich ośmiu kierunkach, także od tyłu. Ekspert to 14×14, dłuższe słowa, litery losowane z ukrytych słów i pułapki, które zaczynają słowo, a potem się urywają.",
      howTo: [
        "Znajdź w siatce wszystkie słowa z listy. Mogą biec w poziomie, w pionie, po przekątnej i od tyłu.",
        "Przeciągnij palcem po słowie, żeby je zakreślić, albo stuknij jego pierwszą, a potem ostatnią literę.",
        "Trudny: siatka 12×12, 11 słów. Ekspert: siatka 14×14, 12 słów od czterech liter.",
        "Na poziomie Ekspert uważaj na pułapki: początek prawdziwego słowa, ułożony w innym kierunku i urwany. Sprawdź całe słowo, zanim przeciągniesz.",
        "Masz trzy podpowiedzi na grę, a w trybie Naucz mnie Hops wyjaśni, które słowo najłatwiej wypatrzyć jako następne i dlaczego.",
      ],
      tips: [
        "Szukaj najrzadszej litery w słowie, nie pierwszej. Na poziomie Ekspert siatka jest zbudowana z liter ukrytych słów, więc popularne pierwsze litery są wszędzie.",
        "Sprawdzaj też od tyłu: przeczytaj ostatnie dwie litery słowa jako parę, bo wiele słów ukrywa się od prawej do lewej albo od dołu do góry.",
        "Przeszukuj siatkę według schematu, wiersz po wierszu albo kolumna po kolumnie, zamiast skakać po całej planszy.",
        "Podwójne litery (jak LL, SS czy EE) łatwiej wypatrzyć niż pojedyncze. Zacznij od nich.",
      ],
      faq: [
        ["Co sprawia, że wykreślanka jest trudna?", "Większa siatka, więcej słów, słowa we wszystkich ośmiu kierunkach, także od tyłu, i litery układające się w pozornie prawdziwe słowa. Ekspert ma to wszystko."],
        ["W ilu kierunkach mogą biec słowa?", "W ośmiu: od lewej do prawej, od prawej do lewej, w górę, w dół i po czterech przekątnych."],
        ["Czym są pułapki?", "Na poziomie Ekspert w siatce ukryto kilka fałszywych tropów: początek prawdziwego słowa, który się urywa. Bardzo utrudniają szukanie po pierwszych literach."],
        ["Czy to jest za darmo?", "Tak. Trudna wykreślanka jest za darmo w przeglądarce na telefonie i komputerze, bez pobierania i bez konta."],
      ],
    },
    "mapquiz-europe": {"intro": "Mapa Europy quiz za darmo: wskaż na mapie państwa Europy, w sumie 46, od Rosji i Turcji po miniaturowe państwa: Watykan, San Marino, Monako, Liechtenstein i Andorę. Zacznij od dużych państw i schodź do małych, poziom po poziomie, albo przełącz na tryb Trudny i wpisuj nazwę państwa, które się podświetla.", "howTo": ["Mapa pokazuje Europę. Nad nią pojawia się nazwa państwa: dotknij go. Na każde państwo masz 3 próby.", "Każdy poziom to 10 państw: znajdź 8, by go przejść. Pierwsze poziomy to największe państwa, kolejne coraz mniejsze.", "Przybliżaj dwoma palcami, kółkiem myszy albo + i −, a przeciągaj, by przesuwać. Maleńkie państwa mają kółko, które możesz dotknąć.", "Trudny: podświetla się państwo, a ty wpisujesz jego nazwę. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Najpierw duże: Rosja, Ukraina, Francja, Hiszpania, Szwecja, Niemcy, Finlandia, Norwegia i Polska zajmują większość mapy.", "Najtrudniejsze są Bałkany: od północnego zachodu na południe Słowenia, Chorwacja, Bośnia i Hercegowina, Serbia, Czarnogóra, Macedonia Północna i Albania, a potem Grecja.", "Miniaturowe państwa wymagają przybliżenia: San Marino i Watykan leżą wewnątrz Włoch, Monako na wybrzeżu Francji, Liechtenstein między Szwajcarią a Austrią, Andora między Francją a Hiszpanią."], "faq": [["Ile państw jest na mapie Europy?", "46, w tym Rosja, Turcja i Cypr oraz miniaturowe państwa, takie jak Watykan i Monako."], ["Jakie są najmniejsze państwa Europy?", "Watykan, Monako, San Marino, Liechtenstein, Malta i Andora. Na mapie mają kółko, które możesz dotknąć."], ["Czy mogę zamiast tego wpisywać nazwy?", "Tak: w trybie Trudnym podświetla się państwo, a ty wpisujesz jego nazwę, z podpowiedziami w trakcie pisania."]]},
    "mapquiz-africa": {"intro": "Mapa Afryki quiz za darmo: wskaż na mapie wszystkie 54 państwa Afryki, od Algierii, największej, po wyspiarskie Seszele, Mauritius i Republikę Zielonego Przylądka. Poziomy zaczynają się od największych państw i przechodzą do małych; w trybie Trudnym podświetla się państwo, a ty wpisujesz jego nazwę.", "howTo": ["Mapa pokazuje Afrykę. Nad nią pojawia się nazwa państwa: dotknij go. Na każde państwo masz 3 próby.", "Każdy poziom to 10 państw: znajdź 8, by go przejść. Pierwsze poziomy to największe państwa, kolejne coraz mniejsze.", "Przybliżaj dwoma palcami, kółkiem myszy albo + i −, a przeciągaj, by przesuwać. Maleńkie państwa mają kółko, które możesz dotknąć.", "Trudny: podświetla się państwo, a ty wpisujesz jego nazwę. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Korzystaj z wybrzeży: nad Morzem Śródziemnym leżą Maroko, Algieria, Tunezja, Libia i Egipt, a na Rogu Afryki Erytrea, Dżibuti i Somalia.", "Najwięcej małych państw obok siebie ma Afryka Zachodnia: idź wzdłuż wybrzeża od Senegalu i Gambii po Nigerię i Kamerun.", "Sześć państw to wyspy: Republika Zielonego Przylądka, Wyspy Świętego Tomasza i Książęca, Komory, Madagaskar, Mauritius i Seszele."], "faq": [["Ile państw jest w Afryce?", "54 i wszystkie są na tej mapie."], ["Jakie jest największe państwo Afryki?", "Algieria, a za nią Demokratyczna Republika Konga i Sudan."], ["Które państwo Afryki leży wewnątrz innego?", "Lesotho jest w całości otoczone przez Republikę Południowej Afryki, a Gambia przez Senegal, z wyjątkiem wybrzeża."]]},
    "mapquiz-asia": {"intro": "Mapa Azji quiz za darmo: wskaż na mapie 48 państw Azji, od Turcji i Bliskiego Wschodu po Chiny, Indie, Japonię i Indonezję, a do tego małe państwa, takie jak Singapur, Bahrajn i Malediwy. Przechodź poziomy po 10 państw albo wpisuj nazwy w trybie Trudnym.", "howTo": ["Mapa pokazuje Azję. Nad nią pojawia się nazwa państwa: dotknij go. Na każde państwo masz 3 próby.", "Każdy poziom to 10 państw: znajdź 8, by go przejść. Pierwsze poziomy to największe państwa, kolejne coraz mniejsze.", "Przybliżaj dwoma palcami, kółkiem myszy albo + i −, a przeciągaj, by przesuwać. Maleńkie państwa mają kółko, które możesz dotknąć.", "Trudny: podświetla się państwo, a ty wpisujesz jego nazwę. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Zaczep się o Chiny, Indie i Rosję, a potem uzupełniaj państwa wokół nich.", "Pięć „-stanów” Azji Środkowej leży razem na północ od Afganistanu: Kazachstan, Uzbekistan, Turkmenistan, Kirgistan i Tadżykistan.", "Azja Południowo-Wschodnia to głównie półwyspy i wyspy: na lądzie Mjanma, Tajlandia, Laos, Kambodża i Wietnam, na morzu Malezja, Indonezja, Filipiny, Brunei, Singapur i Timor Wschodni."], "faq": [["Ile państw jest na mapie Azji?", "48, w tym Rosja i Turcja, które leżą częściowo w Europie."], ["Jakie są najmniejsze państwa Azji?", "Malediwy, Singapur i Bahrajn; przybliż mapę i dotknij ich kółek."], ["Czy jest też mapa Bliskiego Wschodu?", "Tak, Bliski Wschód ma własną mapę z 16 państwami."]]},
    "mapquiz-middle-east": {"intro": "Mapa Bliskiego Wschodu quiz za darmo: wskaż na mapie 16 państw Bliskiego Wschodu, od Egiptu i Turcji po Iran, Arabię Saudyjską, Jemen i państwa Zatoki Perskiej. To krótka mapa, idealna do przejścia w kilka minut, a w trybie Trudnym wpisujesz każdą nazwę.", "howTo": ["Mapa pokazuje Bliski Wschód. Nad nią pojawia się nazwa państwa: dotknij go. Na każde państwo masz 3 próby.", "Każdy poziom to 10 państw: znajdź 8, by go przejść. Pierwsze poziomy to największe państwa, kolejne coraz mniejsze.", "Przybliżaj dwoma palcami, kółkiem myszy albo + i −, a przeciągaj, by przesuwać. Maleńkie państwa mają kółko, które możesz dotknąć.", "Trudny: podświetla się państwo, a ty wpisujesz jego nazwę. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Zacznij od wielkiej czwórki: Arabii Saudyjskiej, Iranu, Egiptu i Turcji.", "Nad Zatoką Perską, z północy na południe: Kuwejt, Bahrajn (wyspa, przybliż mapę), Katar, Zjednoczone Emiraty Arabskie i Oman.", "Wzdłuż wybrzeża Morza Śródziemnego, z północy na południe: Syria, Liban i Palestyna, a w głębi lądu Jordania."], "faq": [["Jakie państwa są na mapie Bliskiego Wschodu?", "Arabia Saudyjska, Bahrajn, Cypr, Egipt, Irak, Iran, Jemen, Jordania, Katar, Kuwejt, Liban, Oman, Palestyna, Syria, Turcja i Zjednoczone Emiraty Arabskie."], ["Jakie jest najmniejsze państwo na tej mapie?", "Bahrajn, wyspa w Zatoce Perskiej; ma kółko, które możesz dotknąć."], ["Ile trwa jeden poziom?", "Około minuty: 10 państw, po 3 próby na każde."]]},
    "mapquiz-north-america": {"intro": "Mapa Ameryki Północnej quiz za darmo: wskaż na mapie 23 państwa Ameryki Północnej, czyli Kanadę, Stany Zjednoczone i Meksyk, siedem państw Ameryki Środkowej oraz wyspiarskie państwa Karaibów. Przybliżaj małe wyspy, przechodź poziomy po 10 albo wpisuj nazwy w trybie Trudnym.", "howTo": ["Mapa pokazuje Amerykę Północną. Nad nią pojawia się nazwa państwa: dotknij go. Na każde państwo masz 3 próby.", "Każdy poziom to 10 państw: znajdź 8, by go przejść. Pierwsze poziomy to największe państwa, kolejne coraz mniejsze.", "Przybliżaj dwoma palcami, kółkiem myszy albo + i −, a przeciągaj, by przesuwać. Maleńkie państwa mają kółko, które możesz dotknąć.", "Trudny: podświetla się państwo, a ty wpisujesz jego nazwę. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Kanada, Stany Zjednoczone i Meksyk są łatwe; punkty zdobywa się w Ameryce Środkowej i na Karaibach.", "Ameryka Środkowa ciągnie się od Gwatemali i Belize aż do Panamy.", "Wyspy Karaibów są na tej mapie maleńkie: przybliż ją albo zagraj na mapie Ameryki Środkowej i Karaibów, gdzie widać je z bliska."], "faq": [["Ile państw jest w Ameryce Północnej?", "23 niepodległe państwa, od Kanady po Trynidad i Tobago."], ["Czy Ameryka Środkowa należy do Ameryki Północnej?", "Tak, razem z wyspami Karaibów."], ["Czy na mapie jest Grenlandia?", "Jest widoczna, ale gra o nią nie pyta, bo należy do Królestwa Danii."]]},
    "mapquiz-central-america": {"intro": "Mapa Ameryki Środkowej i Karaibów quiz za darmo: wskaż 7 państw Ameryki Środkowej i 13 wyspiarskich państw Karaibów na mapie z bliska, od Gwatemali po Panamę i od Bahamów po Trynidad i Tobago.", "howTo": ["Mapa pokazuje Amerykę Środkową i Karaiby. Nad nią pojawia się nazwa państwa: dotknij go. Na każde państwo masz 3 próby.", "Każdy poziom to 10 państw: znajdź 8, by go przejść. Pierwsze poziomy to największe państwa, kolejne coraz mniejsze.", "Przybliżaj dwoma palcami, kółkiem myszy albo + i −, a przeciągaj, by przesuwać. Maleńkie państwa mają kółko, które możesz dotknąć.", "Trudny: podświetla się państwo, a ty wpisujesz jego nazwę. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Ameryka Środkowa z północy na południe: Gwatemala i Belize, Salwador i Honduras, Nikaragua, Kostaryka, Panama.", "Najpierw duże wyspy: Kuba, Jamajka i Hispaniola, którą dzielą Haiti (zachód) i Dominikana (wschód).", "Małe wyspy tworzą łańcuch ciągnący się na południowy wschód: Saint Kitts i Nevis, Antigua i Barbuda, Dominika, Saint Lucia, Saint Vincent i Grenadyny oraz Grenada, a Barbados leży dalej na wschód, Trynidad i Tobago zaś tuż przy Wenezueli."], "faq": [["Ile państw jest w Ameryce Środkowej?", "7: Belize, Gwatemala, Honduras, Kostaryka, Nikaragua, Panama i Salwador."], ["Ile jest wyspiarskich państw na Karaibach?", "13 niepodległych państw wyspiarskich i wszystkie są na tej mapie."], ["Jakie jest największe państwo Karaibów?", "Kuba."]]},
    "mapquiz-south-america": {"intro": "Mapa Ameryki Południowej quiz za darmo: wskaż na mapie 12 państw Ameryki Południowej, od Kolumbii i Wenezueli na północy po Chile i Argentynę na południu. Szybko się jej nauczysz, a w trybie Trudnym wpisujesz każdą nazwę.", "howTo": ["Mapa pokazuje Amerykę Południową. Nad nią pojawia się nazwa państwa: dotknij go. Na każde państwo masz 3 próby.", "Każdy poziom to 10 państw: znajdź 8, by go przejść. Pierwsze poziomy to największe państwa, kolejne coraz mniejsze.", "Przybliżaj dwoma palcami, kółkiem myszy albo + i −, a przeciągaj, by przesuwać. Maleńkie państwa mają kółko, które możesz dotknąć.", "Trudny: podświetla się państwo, a ty wpisujesz jego nazwę. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["W dół zachodniego wybrzeża: Kolumbia, Ekwador, Peru, Chile.", "Wzdłuż północnego wybrzeża, z zachodu na wschód: Wenezuela, Gujana, Surinam (sąsiednia Gujana Francuska należy do Francji).", "Boliwia i Paragwaj to jedyne państwa bez dostępu do morza; Urugwaj leży między Brazylią a Argentyną."], "faq": [["Ile państw jest w Ameryce Południowej?", "12 niepodległych państw. Gujana Francuska to region zamorski Francji."], ["Które jest największe?", "Brazylia, która zajmuje mniej więcej połowę kontynentu."], ["Które państwa nie mają dostępu do morza?", "Boliwia i Paragwaj."]]},
    "mapquiz-oceania": {"intro": "Mapa Australii i Oceanii quiz za darmo: wskaż na mapie Australię, Nową Zelandię, Papuę-Nową Gwineę i wyspiarskie państwa Pacyfiku, od Palau i Mikronezji po Fidżi, Samoa, Tonga i Kiribati. Większość jest maleńka, więc przybliżaj mapę i dotykaj ich kółek.", "howTo": ["Mapa pokazuje Oceanię. Nad nią pojawia się nazwa państwa: dotknij go. Na każde państwo masz 3 próby.", "Każdy poziom to 10 państw: znajdź 8, by go przejść. Pierwsze poziomy to największe państwa, kolejne coraz mniejsze.", "Przybliżaj dwoma palcami, kółkiem myszy albo + i −, a przeciągaj, by przesuwać. Maleńkie państwa mają kółko, które możesz dotknąć.", "Trudny: podświetla się państwo, a ty wpisujesz jego nazwę. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Australia, Nowa Zelandia i Papua-Nowa Gwinea są łatwe; reszta to wyspy.", "Na północ od równika: Palau, Mikronezja, Wyspy Marshalla i Nauru.", "Na południowy wschód od Papui-Nowej Gwinei: Wyspy Salomona, Vanuatu, Fidżi, a dalej na wschód Tonga i Samoa."], "faq": [["Ile państw jest na mapie Oceanii?", "13: Australia, Fidżi, Kiribati, Mikronezja, Nauru, Nowa Zelandia, Palau, Papua-Nowa Gwinea, Samoa, Tonga, Vanuatu, Wyspy Marshalla i Wyspy Salomona."], ["Dlaczego niektóre państwa to kółka?", "To wyspy zbyt małe, by je zobaczyć w tej skali: dotknij kółka albo przybliż mapę."], ["Czy to trudne?", "Wyspiarskie państwa tak: użyj Naucz mnie, by zobaczyć obszar."]]},
    "mapquiz-us-states": {"intro": "Zagraj za darmo w quiz o stanach USA: wskaż na mapie każdy stan, od wielkich, takich jak Teksas i Kalifornia, po małe Rhode Island i Delaware. Alaska i Hawaje mają własny róg mapy. Przechodź poziomy po 10 stanów albo włącz tryb Trudny i wpisuj nazwę stanu, który się podświetla.", "howTo": ["Nad mapą pojawia się nazwa stanu: dotknij go. Na każdy stan masz 3 próby, a po pomyłce widzisz, w co trafiłeś.", "Każdy poziom to 10 stanów: znajdź 8, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 50.", "Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.", "Alaska i Hawaje są w lewym dolnym rogu, jak na większości map USA.", "Trudny: podświetla się stan, a ty wpisujesz jego nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Zacznij od stanów o charakterystycznych kształtach: Floryda, Teksas, Kalifornia, Michigan i Maine łatwo wypatrzyć.", "Prostokąty na zachodzie ucz się rzędami: Waszyngton, Oregon, Idaho, Montana; potem Nevada, Utah, Wyoming, Kolorado.", "Nowa Anglia jest maleńka: przybliż mapę, by trafić w Connecticut, Rhode Island, Massachusetts, Vermont i New Hampshire."], "faq": [["Ile stanów jest na mapie?", "Wszystkie 50. Dystrykt Kolumbii (Waszyngton, D.C.) to dystrykt federalny, a nie stan, więc nie ma go w quizie."], ["Który stan jest największy, a który najmniejszy?", "Największa jest Alaska, najmniejszy Rhode Island."], ["Gdzie są Alaska i Hawaje?", "W lewym dolnym rogu, narysowane mniejsze i bliżej, jak na większości map USA."]]},
    "mapquiz-es-provinces": {"intro": "Zagraj za darmo w quiz o prowincjach Hiszpanii: wskaż na mapie wszystkie 50 prowincji, od A Coruña i Girony po Kadyks i Wyspy Kanaryjskie. Pierwsze poziomy to największe prowincje, kolejne coraz mniejsze; w trybie Trudnym podświetla się prowincja, a ty wpisujesz jej nazwę.", "howTo": ["Nad mapą pojawia się nazwa prowincji: dotknij jej. Na każdą prowincję masz 3 próby, a po pomyłce widzisz, w co trafiłeś.", "Każdy poziom to 10 prowincji: znajdź 8, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 50.", "Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.", "Wyspy Kanaryjskie są w ramce w lewym dolnym rogu.", "Trudny: podświetla się prowincja, a ty wpisujesz jej nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Najpierw naucz się wybrzeża: nadmorskie prowincje tworzą pierścień wokół tych w głębi lądu.", "Grupuj je według wspólnot autonomicznych: Andaluzja ma 8 prowincji, Kastylia i León 9, Katalonia 4, Galicja 4.", "Wyspy Kanaryjskie (Las Palmas i Santa Cruz de Tenerife) są w ramce w lewym dolnym rogu."], "faq": [["Ile prowincji ma Hiszpania?", "50, do tego miasta autonomiczne Ceuta i Melilla, których nie ma na tej mapie."], ["Która prowincja jest największa, a która najmniejsza?", "Największa jest Badajoz, najmniejsza Gipuzkoa."], ["Gdzie są Wyspy Kanaryjskie?", "W ramce w lewym dolnym rogu, w tej samej skali co część kontynentalna."]]},
    "mapquiz-tr-provinces": {"intro": "Zagraj za darmo w quiz z mapą Turcji: wskaż wszystkie 81 prowincji, od Edirne na zachodzie po Hakkari na wschodzie. Pierwsze poziomy to największe prowincje, takie jak Konya i Sivas, kolejne dokładają te małe; w trybie Trudnym podświetla się prowincja, a ty wpisujesz jej nazwę.", "howTo": ["Nad mapą pojawia się nazwa prowincji: dotknij jej. Na każdą prowincję masz 3 próby, a po pomyłce widzisz, w co trafiłeś.", "Każdy poziom to 10 prowincji: znajdź 8, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 81.", "Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.", "Trudny: podświetla się prowincja, a ty wpisujesz jej nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Korzystaj z wybrzeży: prowincje nad Morzem Czarnym na północy, nad Morzem Egejskim na zachodzie i nad Morzem Śródziemnym na południu.", "Orientuj się według dużych miast: Stambuł, Ankara, İzmir, Bursa i Antalya.", "Na wschodzie wiele średnich prowincji leży blisko siebie: ucz się ich wokół jeziora Wan."], "faq": [["Ile prowincji ma Turcja?", "81."], ["Która prowincja jest największa, a która najmniejsza?", "Największa jest Konya, najmniejsza Yalova."], ["Czy mogę wpisywać nazwy?", "Tak, w trybie Trudnym: podświetla się prowincja, a ty wpisujesz jej nazwę."]]},
    "mapquiz-br-states": {"intro": "Zagraj za darmo w quiz o stanach Brazylii: wskaż na mapie 26 stanów i Dystrykt Federalny, od ogromnych Amazonas i Pará po małe Sergipe i Alagoas. Przechodź poziomy po 10 albo włącz tryb Trudny i wpisuj nazwę stanu, który się podświetla.", "howTo": ["Nad mapą pojawia się nazwa stanu: dotknij go. Na każdy stan masz 3 próby, a po pomyłce widzisz, w co trafiłeś.", "Każdy poziom to 10 stanów: znajdź 8, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 27.", "Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.", "Trudny: podświetla się stan, a ty wpisujesz jego nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Zacznij od olbrzymów: Amazonas, Pará, Mato Grosso i Minas Gerais.", "Region Północno-Wschodni ma dziewięć stanów wzdłuż wybrzeża: ucz się ich po kolei od Maranhão do Bahii.", "Dystrykt Federalny to mały kwadrat wokół Brasílii, wewnątrz Goiás."], "faq": [["Ile stanów ma Brazylia?", "26 stanów i Dystrykt Federalny, czyli 27 miejsc na tej mapie."], ["Który stan jest największy, a który najmniejszy?", "Największy jest Amazonas, najmniejszy stan to Sergipe."], ["Gdzie leży Brasília?", "W Dystrykcie Federalnym, małym obszarze otoczonym przez Goiás."]]},
    "mapquiz-fr-departments": {"intro": "Zagraj za darmo w quiz o departamentach Francji: wskaż na mapie 96 departamentów Francji kontynentalnej i Korsyki, od Nord i Finistère po Alpy Nadmorskie i Korsykę Południową. Pierwsze poziomy to największe departamenty, kolejne te małe wokół Paryża; w trybie Trudnym podświetla się departament, a ty wpisujesz jego nazwę.", "howTo": ["Nad mapą pojawia się nazwa departamentu: dotknij go. Na każdy departament masz 3 próby, a po pomyłce widzisz, w co trafiłeś.", "Każdy poziom to 10 departamentów: znajdź 8, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 96.", "Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.", "Trudny: podświetla się departament, a ty wpisujesz jego nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Najpierw naucz się wybrzeża i granic, potem wypełnij środek.", "Departamenty wokół Paryża są maleńkie: przybliż mapę, by trafić w Paryż, Hauts-de-Seine, Seine-Saint-Denis i Dolinę Marny.", "Wiele departamentów nosi nazwy rzek: idź wzdłuż Loary, Sekwany albo Garonny."], "faq": [["Ile departamentów jest na mapie?", "96, czyli departamenty Francji kontynentalnej i Korsyki. 5 departamentów zamorskich nie ma na tej mapie."], ["Który departament jest największy, a który najmniejszy?", "Na kontynencie największa jest Żyronda, a najmniejszy Paryż."], ["Czy mogę wpisywać nazwy?", "Tak, w trybie Trudnym: podświetla się departament, a ty wpisujesz jego nazwę."]]},
    "mapquiz-de-states": {"intro": "Zagraj za darmo w quiz o krajach związkowych Niemiec: wskaż na mapie wszystkie 16, od Szlezwika-Holsztyna na północy po Bawarię na południu, plus trzy miasta-kraje: Berlin, Hamburg i Bremę. Tę mapę szybko opanujesz; potem włącz tryb Trudny i wpisuj każdą nazwę.", "howTo": ["Nad mapą pojawia się nazwa kraju związkowego: dotknij go. Na każdy kraj masz 3 próby, a po pomyłce widzisz, w co trafiłeś.", "Każdy poziom to 10 krajów: znajdź 8, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 16.", "Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.", "Trudny: podświetla się kraj związkowy, a ty wpisujesz jego nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Bawaria i Badenia-Wirtembergia dzielą między siebie południe; Dolna Saksonia to ten duży na północnym zachodzie.", "Trzy miasta-kraje są małe: Berlin leży wewnątrz Brandenburgii, Hamburg i Brema na północy.", "Saara to mały kraj związkowy przy granicy z Francją."], "faq": [["Ile krajów związkowych mają Niemcy?", "16."], ["Który kraj związkowy jest największy, a który najmniejszy?", "Największa jest Bawaria, najmniejsza Brema."], ["Które kraje związkowe są miastami?", "Berlin, Hamburg i Brema."]]},
    "mapquiz-it-regions": {"intro": "Zagraj za darmo w quiz o regionach Włoch: wskaż na mapie wszystkie 20 regionów, od Doliny Aosty i Lombardii na północy po Sycylię i Sardynię. Tę mapę szybko opanujesz; potem włącz tryb Trudny i wpisuj nazwę każdego regionu, który się podświetla.", "howTo": ["Nad mapą pojawia się nazwa regionu: dotknij go. Na każdy region masz 3 próby, a po pomyłce widzisz, w co trafiłeś.", "Każdy poziom to 10 regionów: znajdź 8, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 20.", "Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.", "Trudny: podświetla się region, a ty wpisujesz jego nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Ucz się buta od cholewki po czubek: najpierw północ, potem środek (Toskania, Umbria, Marche, Lacjum), na końcu południe.", "Dwie duże wyspy to osobne regiony: Sycylia i Sardynia.", "Małe regiony to Dolina Aosty, Molise i Liguria; w razie potrzeby przybliż mapę."], "faq": [["Ile regionów mają Włochy?", "20."], ["Który region jest największy, a który najmniejszy?", "Największa jest Sycylia, najmniejsza Dolina Aosty."], ["Czy mogę wpisywać nazwy?", "Tak, w trybie Trudnym: podświetla się region, a ty wpisujesz jego nazwę."]]},
    "mapquiz-pl-voivodeships": {"intro": "Zagraj za darmo w województwa quiz: wskaż na mapie Polski wszystkie 16 województw, od zachodniopomorskiego i pomorskiego nad Bałtykiem po małopolskie i podkarpackie na południu. Tę mapę szybko opanujesz; potem włącz tryb Trudny i wpisuj każdą nazwę.", "howTo": ["Nad mapą pojawia się nazwa województwa: dotknij go. Na każde województwo masz 3 próby, a po pomyłce widzisz, w co trafiłeś.", "Każdy poziom to 10 województw: znajdź 8, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 16.", "Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.", "Trudny: podświetla się województwo, a ty wpisujesz jego nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."], "tips": ["Nad Bałtykiem leżą województwa zachodniopomorskie, pomorskie i warmińsko-mazurskie.", "Mazowieckie, wokół Warszawy, jest największe i leży w środkowo-wschodniej części mapy.", "Na południu, z zachodu na wschód: dolnośląskie, opolskie, śląskie, małopolskie i podkarpackie."], "faq": [["Ile województw ma Polska?", "16."], ["Które województwo jest największe, a które najmniejsze?", "Największe jest mazowieckie, najmniejsze opolskie."], ["Czy mogę wpisywać nazwy?", "Tak, w trybie Trudnym: podświetla się województwo, a ty wpisujesz jego nazwę."]]},
    "flags-capitals": {"intro": "Zagraj za darmo w quiz ze stolic świata: pojawia się kraj i jego flaga, a ty podajesz stolicę, od Paryża i Tokio po Wagadugu i Ułan Bator. Łatwy i Średni dają 4 odpowiedzi do wyboru, w Trudnym wpisujesz stolicę, a każdy poziom z 10 pytaniami przynosi mniej znane kraje.", "howTo": ["Pojawia się kraj i jego flaga: podaj stolicę. W Łatwym i Średnim wybierasz z 4 odpowiedzi; w Trudnym wpisujesz ją, a podpowiedzi pojawiają się w trakcie pisania.", "Każdy poziom to 10 krajów z całego świata: odpowiedz dobrze na 8, aby go zaliczyć i odblokować następny. Pierwsze poziomy to najbardziej znane kraje, kolejne te trudniejsze.", "Trzy błędy kończą poziom. Twój poziom się zapisuje, więc możesz wrócić później.", "Naucz mnie podaje pierwszą literę stolicy, a przy 4 odpowiedziach usuwa dwie błędne."], "tips": ["Zapamiętaj stolice, które nie są największym miastem: Canberra (nie Sydney), Ottawa (nie Toronto), Brasília (nie Rio), Ankara (nie Stambuł), Abuja (nie Lagos).", "Wiele stolic nosi nazwę swojego kraju: Meksyk, Gwatemala, Panama, Kuwejt, Singapur, Monako.", "Ucz się regionami: najpierw Europa (wypróbuj stronę ze stolicami Europy), potem Ameryka Południowa, potem Afryka."], "faq": [["Ile jest stolic?", "Po jednej dla każdego ze 194 krajów w quizie; kilka krajów ma więcej niż jedną i quiz przyjmuje też pozostałe nazwy."], ["Czy mogę wpisywać nazwy po polsku?", "Tak: wpisz stolicę po polsku albo po angielsku; popularne warianty pisowni też działają."], ["Czy jest wersja tylko z Europą?", "Tak, quiz ze stolic Europy pyta tylko o kraje europejskie."]]},
    "flags-capitals-europe": {"intro": "Zagraj za darmo w quiz ze stolic Europy: pojawia się europejski kraj i jego flaga, a ty podajesz stolicę, od Lizbony i Madrytu po Moskwę, Reykjavík i Vallettę. Łatwy i Średni dają 4 odpowiedzi do wyboru, w Trudnym wpisujesz stolicę, a każdy poziom z 10 pytaniami jest trudniejszy.", "howTo": ["Pojawia się kraj i jego flaga: podaj stolicę. W Łatwym i Średnim wybierasz z 4 odpowiedzi; w Trudnym wpisujesz ją, a podpowiedzi pojawiają się w trakcie pisania.", "Każdy poziom to 10 krajów z Europy: odpowiedz dobrze na 8, aby go zaliczyć i odblokować następny. Pierwsze poziomy to najbardziej znane kraje, kolejne te trudniejsze.", "Trzy błędy kończą poziom. Twój poziom się zapisuje, więc możesz wrócić później.", "Naucz mnie podaje pierwszą literę stolicy, a przy 4 odpowiedziach usuwa dwie błędne."], "tips": ["Podchwytliwe: stolicą Szwajcarii jest Berno, Turcji Ankara, Malty Valletta, a Liechtensteinu Vaduz.", "Łącz sąsiadów w pary: Bratysława i Wiedeń to najbliżej siebie położone stolice Europy, oddalone tylko o około 55 km.", "Stolice bałtyckie z północy na południe: Tallin, Ryga, Wilno."], "faq": [["Jakie kraje są w quizie o Europie?", "Kraje Europy oraz Turcja i Rosja, tak jak liczy je większość quizów."], ["Jaka jest stolica Szwajcarii?", "Berno."], ["Czy mogę wpisywać nazwy?", "Tak, w trybie Trudnym: wpisz stolicę, a podpowiedzi pojawią się w trakcie pisania."]]},
    "wordsearch-kids": {
      intro:
        "Darmowa wykreślanka dla dzieci: duże litery, krótkie, codzienne słowa i obrazek przy każdym słowie, więc nawet początkujący czytelnicy wiedzą, czego szukać. Tematy to zwierzęta domowe, zwierzęta z wiejskiego podwórka, owoce, zabawki, kolory i pojazdy.",
      howTo: [
        "Spójrz na słowa na dole. Każde ma obrazek, który pomaga.",
        "Znajdź słowo wśród liter, a potem przesuń palcem po nim albo stuknij jego pierwszą, a potem ostatnią literę.",
        "Gdy znajdziesz słowo, rozbłyśnie i zostanie skreślone z listy. Znajdź wszystkie, żeby wygrać!",
        "Siatka 6 × 6 ukrywa 4 słowa, które biegną tylko poziomo, od lewej do prawej. Siatka 8 × 8 ukrywa 6 słów w poziomie i w pionie.",
        "Utknąłeś? Stuknij Naucz mnie, a żółw Hops pokaże, gdzie zaczyna się słowo.",
      ],
      tips: [
        "Zacznij od siatki 6 × 6, a gdy zrobi się łatwo, spróbuj 8 × 8.",
        "Wypatruj pierwszej litery słowa, a potem sprawdź litery obok niej.",
        "Powiedz każde słowo na głos i pokaż jego obrazek, zanim zaczniesz go szukać.",
        "Dorośli: pozwólcie dziecku przeciągać palcem, a sami pomóżcie, czytając słowa razem.",
      ],
      faq: [
        ["Dla jakiego wieku jest ta wykreślanka?", "Dla dzieci, które uczą się czytać, mniej więcej w wieku 5–9 lat. Siatka 6 × 6 pasuje początkującym, a 8 × 8 to kolejny krok."],
        ["Czy dzieci potrzebują konta?", "Nie. Gra działa od razu w przeglądarce, bez pobierania i bez rejestracji."],
        ["Czy dzieci mogą grać na tablecie lub telefonie?", "Tak. Siatka jest stworzona do dotyku, z dużymi literami, po których łatwo przeciągać palcem."],
        ["Jakie są tematy?", "Zwierzęta domowe, zwierzęta z wiejskiego podwórka, zoo, morze, owoce, jedzenie, zabawki, kolory, owady, niebo i pojazdy, w ośmiu językach."],
      ],
    },
  },
};
