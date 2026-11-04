import type { GuideSet } from "./types";

const en: GuideSet = {
  labels: { howToPlay: "How to play", tips: "Tips to win", faq: "Questions", controls: "Controls", modes: "Modes" },
  games: {
    wordguess: {
      intro:
        "Play Word Guess free online: find the hidden 5-letter word in 6 tries, with colour clues after every guess. A new Daily word every day, plus unlimited practice games from Easy to Hard.",
      howTo: [
        "Type any real 5-letter word with the on-screen keyboard (or your computer keyboard) and press Enter.",
        "Each tile turns a colour: orange means the letter is in the right spot, teal (with a small dot) means it is in the word but in another spot, and dark means it is not in the word at all.",
        "Use those clues for your next guess. You have 6 tries to find the word.",
        "Double letters count separately: if the word has one E and you guess two, only one E lights up.",
        "The Daily word is the same for everyone and changes every day. Easy, Medium and Hard are practice games you can replay as often as you like. Hard makes you reuse every clue you've found.",
      ],
      tips: [
        "Start with a word that has five different common letters, such as STARE, CRANE or SLATE.",
        "On your second guess, try five new letters instead of reusing the ones that turned dark.",
        "Remember that letters can repeat. If you're stuck, a word like SHEEP or APPLE might be the answer.",
        "Stuck? Tap Teach me (Easy and Medium) and Hops explains what you know and suggests a word that fits every clue.",
      ],
      faq: [
        ["Is Word Guess free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["When does the Daily word change?", "At midnight, your local time. Everyone playing in the same language gets the same Daily word, so you can compare results with friends using the Share button."],
        ["What do the colours mean?", "Orange: right letter, right spot. Teal with a dot: the letter is in the word but somewhere else. Dark: the letter is not in the word."],
        ["What is the best first word?", "A word with five different common letters, like STARE, CRANE or SLATE, tells you the most. Avoid repeating a letter on your first guess."],
        ["Can I play more than one word a day?", "Yes. The Daily word is once a day, but Easy, Medium and Hard give you a fresh practice word whenever you like."],
      ],
    },
    battleship: {
      intro:
        "Play Sea Battle free online against Hops the frog: hide your wooden boats on the lake, then take turns firing until one fleet is sunk. The classic naval guessing game, built for phones. You can also play Sea Battle online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "You and Hops each hide five boats on a 10×10 lake: lengths 5, 4, 3, 3 and 2. Boats never touch each other.",
        "Shuffle your boats until you like the layout, then press Start battle.",
        "Tap a square on Hops' lake to fire. An orange marker means a hit, a white ring means a miss.",
        "A hit (or sinking a boat) gives you another shot. After a miss, it's Hops' turn to fire at your lake.",
        "Sink all of Hops' boats before he sinks yours to win. Easy, Medium and Hard set how cleverly Hops aims.",
      ],
      tips: [
        "Start with a checkerboard pattern: every boat is at least two squares long, so you only need to hit every other square to find them.",
        "After a hit, fire at the four squares around it, then follow the line once you find a second hit.",
        "Boats never touch, so the squares all around a sunk boat are empty. Don't waste shots there.",
        "Late in the game, think about where the biggest boat still afloat could fit and aim there.",
        "To play a friend online, open the Online tab, choose Play a friend and send the link. The game starts as soon as they open it: you both arrange your boats at the same time and press Ready!, then each shot has a 30-second clock. Quick match pairs you with the next person looking; if nobody turns up in 20 seconds, Hops takes the seat.",
      ],
      faq: [
        ["Is Sea Battle free to play?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["How smart is Hops?", "On Easy Hops shoots at random but finishes off boats he hits. On Medium he hunts in a pattern. On Hard he works out where your boats are most likely to be."],
        ["Is this the same as Battleship?", "It's the classic naval guessing game that many people know by that name, played on a friendly lake with toy boats."],
        ["Can I play Sea Battle online with a friend?", "Yes. Choose Online, then Play a friend, and send the link by message or chat. Your friend taps it and the game starts on their phone or computer. Quick match finds you a random opponent instead, and your wins against people go on the Online leaderboard."],
        ["Do we need an account to play online?", "No. It's free and there's nothing to sign up for: GameLake gives each player a guest name automatically. There's no open chat, just a few friendly emotes. You can create an account later to keep your progress on another device."],
      ],
    },
    "2048": {
      intro:
        "Play 2048 free online: slide the tiles, merge matching numbers and build your way up to the golden 2048 tile. Quick to learn, hard to put down, and made for swiping on your phone.",
      howTo: [
        "Swipe up, down, left or right (or use the arrow keys) to slide every tile on the board as far as it can go.",
        "When two tiles with the same number touch, they merge into one tile worth double: 2 and 2 make 4, 4 and 4 make 8, and so on.",
        "After every move a new 2 (or sometimes a 4) appears in an empty square.",
        "Reach the 2048 tile to win, then keep going for a bigger score if you like. The game ends when the board is full and nothing can merge.",
        "Easy uses a roomier 5×5 board, Medium the classic 4×4. Both let you undo your last move. Hard and the Daily are 4×4 with no undo.",
      ],
      tips: [
        "Pick a corner and keep your biggest tile there. Most good games build everything toward one corner.",
        "Use mostly two directions (for example down and left), and only use a third when you have to.",
        "Keep the row next to your big tile full and in order, so merges cascade toward the corner.",
        "Don't chase small merges in the middle of the board; they scatter your tiles and fill up space.",
      ],
      faq: [
        ["Is 2048 free to play?", "Yes. Play 2048 free in your browser on phone, tablet or computer, with no download and no sign-up."],
        ["What happens after I reach 2048?", "You win! You can keep going to build 4096 and beyond and push your score higher."],
        ["Is there a daily 2048?", "Yes. In the Daily, everyone gets the same new tiles in the same places, so scores on the daily leaderboard are a fair race."],
        ["Can I undo a move?", "On Easy and Medium you can undo your last move. Hard and the Daily have no undo."],
      ],
    },
    nonograms: {
      intro:
        "Play Nonograms free online: use the number clues to work out which squares to fill and paint a hidden picture, from a little frog to a lighthouse. Every puzzle can be solved by logic alone, no guessing, with Easy, Medium, Hard and a Daily picture.",
      howTo: [
        "The numbers beside each row and above each column tell you the blocks of filled squares in that line, in order. \"3 1\" means a block of 3, at least one gap, then a block of 1.",
        "Tap a square to fill it, or drag along a row or column to fill several at once.",
        "Switch to ✕ (or press and hold) to mark squares you know are empty. Crosses help you see where blocks can still go.",
        "When every row and column matches its numbers, the hidden picture appears in colour.",
        "Easy (5×5 to 8×8) and Medium (10×10) show mistakes straight away; Medium and the Daily give you three lives. Hard (15×15) checks nothing until the picture is right.",
      ],
      tips: [
        "Start with big numbers. In a row of 10, a 7 must cover the middle 4 squares wherever it starts: count from both ends and fill the overlap.",
        "Look for lines that are exactly full: in 10 squares, \"4 5\" plus one gap is 10, so the whole row is known.",
        "When a line's blocks are all drawn, cross out the rest. Auto ✕ can do this for you.",
        "Cross out squares that no block can reach, and the squares on both sides of a block that's already complete.",
        "Switch between rows and columns: every square you fill or cross gives you new information for the other direction.",
        "Stuck? Tap Teach me and Hops shows the next square you can work out, and says which trick to use.",
      ],
      faq: [
        ["What is a nonogram?", "A nonogram is a picture logic puzzle. Number clues on each row and column tell you how many squares in a row are filled, and solving them all reveals a pixel picture. They're also known as paint by numbers, hanjie, griddlers or picross puzzles."],
        ["How do you solve a nonogram?", "Start with the biggest clues and fill the squares that must be covered wherever the block goes (the overlap). Cross out squares that can't be filled, then keep switching between rows and columns, using what you've found to fill more."],
        ["Do nonograms need guessing?", "Not here. Every GameLake nonogram has been checked by a solver to have one single answer that you can reach one line at a time, so you never have to guess."],
        ["What does a 0 mean in a nonogram?", "A 0 means that line has no filled squares at all, so you can cross out every square in it."],
        ["Is Nonograms free to play?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account. There's a new Daily picture every day."],
      ],
    },
    blockpuzzle: {
      intro:
        "Play Block Puzzle free online: drag wooden blocks onto a 9×9 lily-pond board, fill rows, columns and 3×3 squares to clear them, and chain combos for a high score. No download, made for phones, with a new Daily puzzle every day.",
      howTo: [
        "You get three pieces at a time. Drag one onto the board and let go where the shadow shows it will land.",
        "Fill a whole row, a whole column or one of the nine 3×3 squares and those blocks clear away, making room again.",
        "Clear several lines with one piece for a combo, and keep clearing move after move for a streak bonus.",
        "When all three pieces are placed you get three new ones. Pieces can't be rotated.",
        "The game ends when none of your pieces fits anywhere. Easy deals smaller pieces and gives you one undo; Hard deals more awkward shapes. The Daily gives everyone the same pieces.",
      ],
      tips: [
        "Keep the middle of the board open: big pieces like the 5-long bar and the big corner need room.",
        "Before placing, look at all three pieces and play the biggest one first while it still fits.",
        "Build along the edges and corners, and avoid leaving single empty squares that only a 1-block piece could fill.",
        "Set up two lines that clear together for a combo instead of clearing one line at a time.",
        "Stuck on what to do? Tap Teach me and Hops shows you a good spot and explains why.",
      ],
      faq: [
        ["Is Block Puzzle free?", "Yes. Play Block Puzzle free in your browser on phone, tablet or computer, with no download and no sign-up."],
        ["How do you score points in Block Puzzle?", "Every block you place is worth a point. Clearing a line is worth 20, two at once 50, three at once 90, and a streak of clearing moves multiplies your points up to four times."],
        ["When does the game end?", "When none of the three pieces in your tray fits anywhere on the board. Leaving space for big pieces is the key to long games."],
        ["Can you rotate the blocks?", "No. Like the classic block puzzle, pieces keep their shape, so you have to plan where each one will fit."],
        ["Is there a daily Block Puzzle?", "Yes. In the Daily everyone gets the same pieces in the same order, so you can compare scores fairly. Reach the target score to keep your daily streak."],
      ],
    },
    mahjong: {
      intro:
        "Free Mahjong Solitaire, the tile-matching puzzle, with a GameLake twist: lotus, lily pad and koi tiles on a moonlit lake. Every board is built so it can be cleared.",
      howTo: [
        "Clear the board by matching pairs of identical tiles.",
        "You can only pick a free tile: one with nothing on top of it and with its left or right side open.",
        "Tap one free tile, then its twin, and both disappear. Any flower matches any other flower, and any season matches any season.",
        "Easy has 72 tiles and dims the tiles you can't pick yet. Medium has 108 tiles and Hard 144, with no dimming.",
        "Stuck with no pairs left? Shuffle mixes the remaining tiles into a board that can still be finished.",
      ],
      tips: [
        "Work from the top and the long rows first; tiles in the middle of a row stay blocked longest.",
        "If you see three or four matching tiles free, think before you pick: choose the pair that frees the most new tiles.",
        "Don't clear the easy pairs on the edges too early if they're holding nothing back.",
        "Matching pairs quickly one after another builds a combo for extra points.",
      ],
      faq: [
        ["Can every Mahjong board be cleared?", "Yes. Each board is made by playing a full game backwards, so there is always a way to clear it. Shuffling keeps that true."],
        ["Which tiles can I match?", "Identical tiles, like two lotus 5s. The four flowers all match each other, and so do the four seasons."],
        ["Is this Mahjong game free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Is there a daily Mahjong?", "Yes. The Daily board is the same for every player that day and has its own leaderboard."],
      ],
    },
    solitaire: {
      intro:
        "Free online Solitaire, the classic Klondike card game, built for phones and computers. Every deal on GameLake has been checked by a solver, so every game you start can be won.",
      howTo: [
        "Move all 52 cards to the four foundation piles at the top, building each suit up from Ace to King.",
        "On the seven columns, build down in alternating colours: a red 9 goes on a black 10. You can move a whole run of face-up cards together.",
        "Only a King (or a run starting with a King) can go into an empty column.",
        "Tap the deck to turn over cards. Easy and the Daily draw one card at a time; Medium and Hard draw three.",
        "Tap a card to send it to the best spot automatically, or drag it where you want. Undo is always there, and Teach me has Hops show a good move and explain why.",
      ],
      tips: [
        "Turn over face-down cards whenever you can; they're what usually blocks a game.",
        "Don't empty a column unless you have a King ready to move into it.",
        "Play cards from the columns before drawing from the deck when you have the choice.",
        "Don't rush low cards to the foundations if you still need them to hold a run of the other colour.",
      ],
      faq: [
        ["Can every Solitaire game be won?", "On GameLake, yes. Each deal has been solved by a computer before it's offered, so there's always a way to win."],
        ["What's the difference between draw 1 and draw 3?", "Draw 1 turns over one card from the deck at a time and is easier. Draw 3 turns over three, and you can only play the top one, which makes planning harder."],
        ["Is Solitaire free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account needed."],
        ["Is there a daily Solitaire?", "Yes. The Daily deal is the same for everyone that day and has its own leaderboard."],
      ],
    },
    spider: {
      intro:
        "Free Spider Solitaire with 1, 2 or 4 suits. Two decks, ten columns and a satisfying click every time a full run leaves the table.",
      howTo: [
        "Clear the table by building eight complete runs from King down to Ace in a single suit.",
        "You can place any card on a card one rank higher, whatever the suit. But only runs of the same suit move together.",
        "When a full King-to-Ace run of one suit is complete, it leaves the table automatically.",
        "Tap the deck to deal one new card onto every column. You can't deal while a column is empty.",
        "Easy uses 1 suit, Medium 2 suits and Hard all 4 suits. The Daily uses 2 suits.",
      ],
      tips: [
        "Build in the same suit whenever you can; mixed-suit runs can't be moved as a group.",
        "Empty columns are gold. Use them to untangle runs rather than filling them straight away.",
        "Turn over face-down cards before dealing a new row, since every deal buries the columns.",
        "On 2 and 4 suits, Undo is your friend: try a line, and step back if it goes nowhere.",
      ],
      faq: [
        ["How many suits should I play?", "Start with 1 suit (Easy) to learn the game, move to 2 suits (Medium), and try 4 suits (Hard) when you want a real challenge."],
        ["Why can't I deal new cards?", "Every column needs at least one card before you deal a new row. Move a card into the empty column first."],
        ["Is Spider Solitaire free?", "Yes, it's free to play in your browser on any device, with no download."],
      ],
    },
    freecell: {
      intro:
        "Play FreeCell free online with the classic numbered deals. Every card is face up from the start, so it's all about planning, and almost every deal can be solved.",
      howTo: [
        "Move all the cards to the four foundations, building each suit up from Ace to King.",
        "Build down the eight columns in alternating colours, like a black 7 on a red 8.",
        "Use the four free cells at the top to park single cards while you rearrange.",
        "You can move several cards at once if you have enough free cells and empty columns to do it one by one.",
        "Tap a card to move it to the best place, or drag it. Cards that can't be needed any more go home on their own.",
      ],
      tips: [
        "Free cells fill up fast. Use them only when a move clearly gets you closer to freeing an Ace or a low card.",
        "An empty column is worth more than a free cell: it lets you move longer runs.",
        "Work on freeing Aces and twos first; buried low cards are what blocks most games.",
        "Look a few moves ahead before you start. Every card is visible, so there are no surprises.",
      ],
      faq: [
        ["Can every FreeCell game be won?", "Almost. Of the classic numbered deals, only one (#11982) is known to be unsolvable, and it isn't used here."],
        ["What do the deal numbers mean?", "They're the classic FreeCell deal numbers, so you can compare the same game with friends."],
        ["Is FreeCell free to play?", "Yes. Play free in your browser on phone or computer with no download."],
      ],
    },
    minesweeper: {
      intro:
        "Classic Minesweeper, rebuilt for phones: clear the lake without waking the pufferfish hiding under the lily pads. Every board can be solved by logic alone, so you never have to guess.",
      howTo: [
        "Tap any lily pad to dig. Your first tap is always safe and usually opens a big patch of water.",
        "A number shows how many pufferfish touch that square, including diagonals.",
        "When you're sure a pad hides a pufferfish, long-press it (or switch to Flag mode) to mark it.",
        "Open every safe pad to clear the lake. Tapping a pufferfish ends the game.",
        "Pick Easy (9×9, 10 pufferfish), Medium (14×10, 21) or Hard (18×12, 36), or play the Daily lake that's the same for everyone.",
      ],
      tips: [
        "Start from the edges of open water: a 1 touching only one closed pad means that pad is a pufferfish.",
        "If a number already has all its pufferfish flagged, every other pad around it is safe.",
        "Look for 1-2-1 and 1-2-2-1 patterns along walls; they always resolve the same way.",
        "Stuck? Tap Teach me: Hops lights up the numbers to read and the pads they decide, and explains why, and the life ring saves you once per game.",
      ],
      faq: [
        ["Is this Minesweeper free?", "Yes. GameLake Minesweeper is free in your browser on phone, tablet and computer, with no download and no sign-up."],
        ["Do I ever have to guess?", "No. Every board is generated so it can be solved with logic from your first tap."],
        ["How do I place a flag on a phone?", "Long-press a lily pad, or switch the mode button to Flag and tap."],
        ["What is the Daily lake?", "One board per day, the same for every player. Your time and score go on today's leaderboard, and solving it every day builds your streak."],
      ],
    },
    sudoku: {
      intro:
        "Free online Sudoku with a fresh daily puzzle and three difficulty levels. Every puzzle has exactly one solution and is graded by the techniques it needs, so Easy really is easy and Hard really is hard.",
      howTo: [
        "Fill the 9×9 grid so every row, every column and every 3×3 box contains the numbers 1 to 9 exactly once.",
        "Tap a square, then tap a number to place it. On a computer you can use the arrow keys and the 1–9 keys.",
        "Turn on Notes to pencil in candidates while you think.",
        "A wrong number costs a life; you have three. Stuck? Tap Teach me: Hops circles the numbers to look at, lights up the square to fill and explains why, so you learn the trick instead of just getting the answer.",
      ],
      tips: [
        "Scan each number 1–9 across the boxes first: these 'hidden singles' crack most Easy puzzles.",
        "Use notes on Medium and Hard. When two squares in a row can only be the same two numbers, remove those numbers from the rest of the row.",
        "Work on the most filled-in row, column or box; it has the fewest options.",
        "If you're unsure, leave the square empty. A guess that costs a life is worse than a pause.",
      ],
      faq: [
        ["How many Sudoku puzzles are there?", "Unlimited. A new puzzle is generated every time you press New game, plus one Daily puzzle shared by everyone."],
        ["What's the difference between the levels?", "Easy can be solved by finding singles, Medium needs pairs, and Hard needs harder pair and box-line techniques."],
        ["Can I continue a puzzle later?", "Yes. Your game is saved on your device and picks up where you left off."],
      ],
    },
    wordsearch: {
      intro:
        "A free word search with themed puzzles in six languages. Find every hidden word in the letter grid, from relaxed 8×8 boards to tricky 12×12 grids where words run in every direction. Race a friend online, too: you both get the same puzzle and the first to find every word wins.",
      howTo: [
        "Look at the word list and find each word hidden in the grid.",
        "Drag your finger or mouse across the word, or tap its first letter and then its last letter.",
        "Found words get circled and crossed off the list. Find them all to finish.",
        "Easy hides 6 words across and down; Medium adds diagonals; Hard uses a 12×12 grid with words in all eight directions, including backwards.",
      ],
      tips: [
        "Hunt for rare letters first, like Q, Z, X or J. They're easy to spot and narrow down where a word can be.",
        "Scan for the first two letters of a word together rather than the first letter alone.",
        "On Hard, remember words can run right to left and bottom to top.",
        "To race someone, open the Race tab. Play a friend gives you a link to send; Quick match finds the next player reading in your language, and if nobody turns up in 20 seconds, you play Hops instead. You both get the same grid, and the first to find every word wins.",
      ],
      faq: [
        ["Is the word search free to play?", "Yes, it's free in your browser with no download. A new puzzle is made each game, and there's a Daily puzzle too."],
        ["What themes are there?", "Puzzles are themed, for example lake life, animals, fruit, weather and sports, with words in your language."],
        ["Can I play on my phone?", "Yes. It's built for touch: drag across a word or tap its first and last letters."],
        ["Is there a multiplayer word search?", "Yes. Choose Race, then Play a friend to send a link, or Quick match to race someone looking for a game in your language. You both get the same puzzle and the first to finish wins. It's free and needs no account."],
      ],
    },
    scramble: {
      intro:
        "Play Word Scramble free online: unscramble the letters to spell each word, with a theme as your clue. Eight words a round from Easy to Hard, a new Daily scramble every day, and races against a friend.",
      howTo: [
        "Each round has a theme, like Fruit or Under the sea, and a row of words to unscramble.",
        "Tap the floating letters in order to spell the word, or type them on a keyboard. Tap a placed letter to send it back.",
        "When every slot is full, the word is checked. Another real word made of the same letters counts too.",
        "Shuffle mixes the letters again, Skip moves to another word, and a Hint puts the next right letter in place (three per round).",
        "Easy has short words with the first letter given; Medium has 4 to 8 letters; Hard has 6 to 10. The Daily is the same for everyone.",
      ],
      tips: [
        "Find the first letter first. Once it's in place, the rest of the word is much easier to see.",
        "Look for letter pairs that often go together, like TH, CH, SH, ER or ING.",
        "Use the theme: list a few words that fit it in your head, then check which one has these letters.",
        "Stuck? Shuffle. Seeing the letters in a new order often makes the word jump out.",
      ],
      faq: [
        ["How do you unscramble words?", "Start with the theme and the first letter, look for common letter pairs, then try the letters that are left. Shuffling the letters helps you see the word in a new way."],
        ["Is Word Scramble free?", "Yes. It's free in your browser on phone, tablet or computer, with no download and no account."],
        ["Is there a daily word scramble?", "Yes. The Daily has the same theme and words for everyone that day and counts towards your daily streak."],
        ["Can I play word scramble with a friend?", "Yes. Choose Race, then Play a friend to send a link. You both get the same letters, and the first to unscramble every word wins."],
      ],
    },
    groups: {
      intro:
        "Word Groups is a free word connections game: sixteen words hide four groups of four, and you find what links them. Some words fit two groups, so think before you submit. Four mistakes and the round is over. Play Easy to Hard, a new Daily board every day, or race a friend.",
      howTo: [
        "Look at the sixteen words and spot four that share something: a kind of thing, a word that fits a blank, or a hidden pattern.",
        "Tap the four words, then Submit. A right guess turns them into a coloured bar with the group's name.",
        "A wrong guess costs one of your four lily pads. If three of your four were right, Hops tells you you're one away.",
        "Groups come in four levels, coloured lime (easiest), teal, orange and violet (wordplay). Easy boards use the first two; Medium has one of each; Hard leans on the trickiest.",
        "Shuffle moves the words around, which often shows you a link you missed. Teach me has Hops name the easiest group left and give you one of its words.",
      ],
      tips: [
        "Find a word that can only go in one group first, then build that group around it.",
        "Watch for red herrings: if five words seem to fit one group, one of them belongs somewhere else.",
        "Say the words with a blank in front or behind, like ___FISH or FIRE___. Fill-in-the-blank groups are hard to see at first.",
        "Look inside long words for hidden animals, numbers or other words. The violet group is usually wordplay.",
      ],
      faq: [
        ["How do you play a word connections game?", "Find four groups of four words that share something in common. Pick four words and submit; you can make four mistakes before the round ends."],
        ["Is Word Groups like other word connection games?", "Yes. If you enjoy the New York Times' Connections, the idea will feel familiar. Word Groups has its own boards, written in six languages, a Teach me button, and races against a friend."],
        ["Is there a daily Word Groups puzzle?", "Yes. The Daily board is the same for everyone that day, and you can share your result as coloured squares without giving the answers away."],
        ["Is it free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    crossword: {
      intro:
        "A free daily mini crossword plus unlimited new puzzles in Easy, Medium and Hard. Short, friendly clues in your own language, solved in a few minutes on your phone or computer.",
      howTo: [
        "Tap a square to select it, then type letters with the on-screen keyboard or your physical keyboard.",
        "Tap the same square again to switch between Across and Down. The current clue is shown above the keyboard.",
        "Use the arrows next to the clue, or Tab and Enter, to jump to the next clue.",
        "Check marks any wrong letters in red. Reveal fills in one letter; you get three per puzzle.",
        "Fill the whole grid correctly to solve it. Fewer reveals and a faster time earn more stars.",
      ],
      tips: [
        "Start with the clues you're sure of; crossing letters make the rest much easier.",
        "Short words with common letters (vowels, S, T, R) are the best places to begin.",
        "Use Check before Reveal: it tells you which letters are wrong without giving the answer away.",
      ],
      faq: [
        ["Is there a new crossword every day?", "Yes. The Daily crossword changes at midnight and is the same for every player, with its own leaderboard."],
        ["Is the crossword free?", "Yes, completely free in your browser with no download or account needed."],
        ["Which languages are the clues in?", "English, Spanish, Portuguese, Turkish, French and German. Each version has its own words and clues, not translations."],
      ],
    },
    bubbleshooter: {
      intro:
        "Play Bubble Shooter free online: aim the launcher, bounce shots off the walls and match three bubbles of the same colour to pop them. Clear the whole pond before the ceiling pushes the bubbles past the line. No download, made for phones.",
      howTo: [
        "Drag (or hold) anywhere above the launcher to aim. The dotted line shows where your bubble will go, including one bounce off the wall. Let go to shoot.",
        "Your bubble sticks where it touches another bubble or the ceiling. Join three or more of the same colour and they pop.",
        "Bubbles that are no longer hanging from the ceiling fall off and score bonus points, so aim for the bubbles holding up big bunches.",
        "Tap the launcher (or press Swap) to switch to the next bubble. You only get colours that are still on the board.",
        "Every few shots the ceiling drops a row; the dots under the launcher count down. If a bubble crosses the line at the bottom, the game is over. Pop every bubble to win.",
      ],
      tips: [
        "Look for shots that knock down whole bunches: popping three bubbles at the top of a hanging group can drop ten more.",
        "Use the walls. A bank shot gets your bubble behind blockers and into gaps you can't reach straight on.",
        "When the bubble in the launcher doesn't fit anywhere, swap it, or park it where its colour is already growing.",
        "Keep the middle low: bubbles stacking down the centre reach the line first when the ceiling drops.",
        "Every colour has its own symbol (heart, star, leaf, droplet, moon and flower), so you can match by shape too.",
      ],
      faq: [
        ["How do you win at Bubble Shooter?", "Pop every bubble on the board before any of them crosses the line at the bottom. Aim for bubbles that hold up big groups: everything below them falls at once for bonus points."],
        ["Is Bubble Shooter free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["What is the difference between Easy, Medium and Hard?", "Easy uses 4 colours, a full aim line that shows where the bubble will stick, and a slow ceiling. Medium adds a fifth colour and Hard a sixth, with a shorter aim line and a faster ceiling."],
        ["Is there a daily Bubble Shooter level?", "Yes. The Daily level is the same for every player and changes at midnight, with its own leaderboard."],
        ["Can colour-blind players play?", "Yes. Every bubble colour also carries its own symbol, so you can match bubbles by shape."],
      ],
    },
    watersort: {
      intro:
        "Play Water Sort free online: pour coloured water between glass jars until every jar holds a single colour. A calm sorting puzzle with hundreds of levels, a Daily puzzle, an extra jar when you need one and a Teach me button that shows the next pour. No download, made for phones.",
      howTo: [
        "Tap a jar to pick it up, then tap another jar to pour into it.",
        "Water only pours onto the same colour or into an empty jar. All the layers of the top colour pour together, as many as fit.",
        "Each jar holds 4 layers. A jar full of one colour gets a lily cork and is done.",
        "Sort every colour into its own jar to win. Fewer pours earn more stars: match Hops' best line (par) for three.",
        "Easy has 4 to 5 colours, Medium 7 to 8 and Hard 10 to 12. Undo a few pours, or on Easy and Medium add one extra empty jar per level. The Daily is the same puzzle for everyone.",
      ],
      tips: [
        "Keep at least one jar empty as long as you can. An empty jar is your most useful tool for digging out a buried colour.",
        "Finish a jar when you can: a full jar is out of your way and frees your attention for the rest.",
        "Before pouring into an empty jar, check which colour you'll uncover underneath, and make sure it has somewhere to go.",
        "Don't split a colour across two jars unless you have to. Gathering it in one place takes extra pours later.",
        "Stuck? Tap Teach me: Hops works out a winning line and explains the next pour in plain words.",
      ],
      faq: [
        ["How do you play Water Sort?", "Tap one jar, then another, to pour water from the first into the second. Water can only go onto the same colour or into an empty jar. Win by getting every colour into its own jar."],
        ["Is every Water Sort level solvable?", "Yes. Every level is checked by a solver before you play it, and levels that are too easy are thrown away. Par is the number of pours in the solver's best line."],
        ["What do I do when I'm stuck in Water Sort?", "Undo a few pours, add the extra jar on Easy and Medium, or restart the level. Teach me always shows a pour that still leads to a win, or tells you if there is no winning line from where you are."],
        ["Is Water Sort free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Can colour-blind players play Water Sort?", "Yes. Every colour also has its own symbol (heart, star, drop, leaf, moon and more) on each layer, so you can sort by shape."],
      ],
    },
    snake: {
      intro:
        "The classic Snake game on a painted lake. Steer the snake, eat apples, berries and golden lotus flowers, and grow as long as you can without biting your own tail.",
      howTo: [
        "Swipe on the board, use the arrow keys or WASD, or tap the on-screen pad to turn.",
        "Apples and berries are worth 10 points and make you one longer. A golden lotus is worth 50 and grows you by three.",
        "Eat quickly one after another to build a combo multiplier up to ×5.",
        "Easy and Medium let you wrap around the edges. On Hard the edges are walls, and the snake is fastest.",
        "The game ends when the snake bites itself (or hits a wall on Hard). Reach length 10 to count it as a win.",
      ],
      tips: [
        "Keep to the outside of the board while you're long, leaving the middle open.",
        "Plan your turn before the food, not at it; a sharp turn at speed is how most runs end.",
        "Golden lotus flowers don't stay long. Go for them when the path is clear, not through a tight gap.",
      ],
      faq: [
        ["Can I play Snake on my phone?", "Yes. Swipe anywhere on the board to turn, or use the on-screen arrow pad."],
        ["Is Snake free?", "Yes. Play free in your browser, no download needed. Your best score is saved for each speed."],
        ["What's the difference between the speeds?", "Easy is slow with wrap-around edges, Medium is faster, and Hard is fastest with solid walls and higher points."],
      ],
    },
    tictactoe: {
      intro:
        "Tic-Tac-Toe on a bamboo board: play against Hops the frog at three levels, or pass the phone and play a friend on the same screen. You can also play Tic-Tac-Toe online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "You are the bamboo X and Hops plays the orange rings. Take turns placing one mark in an empty square.",
        "Get three of your marks in a row (across, down or diagonally) to win.",
        "If all nine squares fill up with no line of three, the game is a draw.",
        "Choose Easy, Medium or Hard against Hops, or 2 players to play a friend on one device.",
      ],
      tips: [
        "Take the centre on your first move when you can; it's part of four possible lines.",
        "If you can't have the centre, take a corner, not an edge.",
        "Always check whether Hops is about to make three in a row before going for your own line.",
        "Make a fork: two lines that both need one more mark. Hops can only block one.",
        "To play a friend online, open the Online tab, choose Play a friend and send the link. The game starts as soon as they open it, and each move has a 30-second clock. Quick match pairs you with the next person looking; if nobody turns up in 20 seconds, Hops takes the seat.",
      ],
      faq: [
        ["Can you beat Hops on Hard?", "Hops plays perfectly on Hard, so the best result is a draw. Easy and Medium make mistakes you can punish."],
        ["Can I play with a friend?", "Yes. Choose 2 players and take turns on the same phone or computer."],
        ["Is Tic-Tac-Toe free?", "Yes, it's free in your browser with no download."],
        ["Can I play Tic-Tac-Toe online with a friend?", "Yes. Choose Online, then Play a friend, and send the link by message or chat. Your friend taps it and the game starts on their phone or computer. Quick match finds you a random opponent instead, and your wins against people go on the Online leaderboard."],
        ["Do we need an account to play online?", "No. It's free and there's nothing to sign up for: GameLake gives each player a guest name automatically. There's no open chat, just a few friendly emotes. You can create an account later to keep your progress on another device."],
      ],
    },
    connect4: {
      intro:
        "Free online 4 in a Row against Hops the frog or a friend. Drop your discs, block your opponent and be first to line up four in a row. It's the classic game many people know as Connect 4. You can also play 4 in a Row online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "Tap a column to drop a disc. It falls to the lowest empty space.",
        "You play the green discs and Hops plays orange. Take turns, one disc each.",
        "Connect four of your discs in a row across, down or diagonally to win.",
        "If the board fills up with no four in a row, it's a draw. Choose Easy, Medium or Hard, or 2 players on one device.",
      ],
      tips: [
        "Play in the middle column early; it's part of the most possible lines.",
        "Before every move, check whether Hops can win next turn and block it.",
        "Look for threats that sit on top of each other: if you need the same column twice, your opponent may be forced to give you the second spot.",
        "Avoid dropping a disc directly under a square your opponent needs.",
        "To play a friend online, open the Online tab, choose Play a friend and send the link. The game starts as soon as they open it, and each move has a 45-second clock. Quick match pairs you with the next person looking; if nobody turns up in 20 seconds, Hops takes the seat.",
      ],
      faq: [
        ["How strong is Hops?", "Easy looks a couple of moves ahead, Medium four, and Hard six, which is a real challenge."],
        ["Can I play 4 in a Row with two players?", "Yes. Choose 2 players and pass the device between turns."],
        ["Is it free?", "Yes. Play free in your browser on phone or computer, no download."],
        ["Can I play 4 in a Row online with a friend?", "Yes. Choose Online, then Play a friend, and send the link by message or chat. Your friend taps it and the game starts on their phone or computer. Quick match finds you a random opponent instead, and your wins against people go on the Online leaderboard."],
        ["Do we need an account to play online?", "No. It's free and there's nothing to sign up for: GameLake gives each player a guest name automatically. There's no open chat, just a few friendly emotes. You can create an account later to keep your progress on another device."],
      ],
    },
    reversi: {
      intro:
        "Play Reversi free online against Hops the frog or a friend on the same screen. Place your lily pads to trap Hops' pink water lilies, flip them to your side and finish with the most discs on the board. Easy, Medium and Hard, with a Teach me button that shows a good move and explains why. You can also play Reversi online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "The board has 8×8 water tiles and starts with four discs in the middle, two of each. You play the green lily pads and move first; Hops plays the pink water lilies.",
        "Tap one of the dots to place a disc. The dots show every legal move: a move must trap at least one line of Hops' discs between your new disc and one you already have, across, up and down or diagonally.",
        "Every trapped disc flips over to your colour, in every direction at once. One move can flip several lines.",
        "If you have no legal move, you pass and Hops goes again. The game ends when neither side can move, usually when the board is full.",
        "Whoever has the most discs at the end wins. Choose Easy, Medium or Hard, or 2 players on one device, and press Teach me whenever you want a hint.",
      ],
      tips: [
        "Take the corners. A disc in a corner can never be flipped back, and it helps you hold the edges next to it.",
        "Avoid the squares right next to an empty corner, especially the diagonal one. Playing there usually hands the corner to your opponent.",
        "Don't flip as many discs as you can early on. Fewer discs often means fewer moves for your opponent, and running out of good moves is how games are lost.",
        "Count your opponent's replies before you move: a move that leaves them only one or two choices is usually a strong one.",
        "Play the edges carefully. A safe edge disc is good, but an edge disc that can be trapped from both sides is a gift.",
        "To play a friend online, open the Online tab, choose Play a friend and send the link. The game starts as soon as they open it, and each move has a 45-second clock. Quick match pairs you with the next person looking; if nobody turns up in 20 seconds, Hops takes the seat.",
      ],
      faq: [
        ["What are the rules of Reversi?", "Two players take turns placing discs on an 8×8 board that starts with four discs in the middle. Each move must trap at least one straight line of the opponent's discs between the new disc and another of yours; the trapped discs flip to your colour. If you can't move you pass, and when nobody can move the player with the most discs wins."],
        ["How do you win at Reversi?", "Grab the corners, stay off the squares next to empty corners and keep your opponent short of good moves. Having many discs in the middle of the game matters much less than having the corners and the last good moves."],
        ["Is Reversi the same as Othello?", "Othello is a trademarked brand of the same game. The rules here are the standard ones: the same 8×8 board, the same four-disc start and the same flipping rule."],
        ["What happens when you can't move in Reversi?", "You pass and your opponent plays again. If neither player can move, the game ends and the discs are counted."],
        ["How strong is Hops?", "Easy makes plenty of mistakes and often gives away corners, Medium looks two moves ahead, and Hard looks five moves ahead and plays the last ten squares perfectly."],
        ["Is Reversi free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Can I play Reversi online with a friend?", "Yes. Choose Online, then Play a friend, and send the link by message or chat. Your friend taps it and the game starts on their phone or computer. Quick match finds you a random opponent instead, and your wins against people go on the Online leaderboard."],
        ["Do we need an account to play online?", "No. It's free and there's nothing to sign up for: GameLake gives each player a guest name automatically. There's no open chat, just a few friendly emotes. You can create an account later to keep your progress on another device."],
      ],
    },
    chess: {
      intro:
        "Play chess online for free against Hops at three strengths, or against a friend on the same screen. Full rules including castling, en passant and promotion. You can also play chess online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "You play white and move first. Tap a piece to see its legal moves, then tap a highlighted square, or just drag the piece.",
        "Each piece moves its own way: pawns forward, knights in an L, bishops diagonally, rooks in straight lines, the queen in any direction and the king one square.",
        "Put the enemy king in check with no way out (checkmate) to win.",
        "The game is a draw by stalemate, threefold repetition, the 50-move rule or not enough material to mate.",
        "When a pawn reaches the far side, choose the piece it becomes. Undo is available on Easy and Medium.",
      ],
      tips: [
        "Control the centre with your pawns and develop knights and bishops early.",
        "Castle in the first ten moves to keep your king safe.",
        "Before each move, ask what your opponent's last move threatens.",
        "Don't move the same piece twice in the opening without a good reason.",
        "After a game, tap Game review: Hops grades every move from best to blunder, shows each side's accuracy and draws a better move as an arrow.",
        "To play a friend online, open the Online tab, choose Play a friend and send the link. The game starts as soon as they open it. Colours swap every game, and each player has a 10-minute clock plus 5 seconds per move. You can offer a draw or resign. Quick match pairs you with the next person looking; if nobody turns up in 20 seconds, Hops takes the seat.",
      ],
      faq: [
        ["Can I play chess against the computer?", "Yes. Hops plays at Easy, Medium and Hard. Hard searches deeper and doesn't let you undo moves."],
        ["Can two people play on one device?", "Yes. Choose 2 players and the board is shared on one screen. Tap the clock button before the first move to add a clock (3 + 2, 5 or 10 minutes)."],
        ["Is this chess game free?", "Yes. It's free in your browser with no download or account."],
        ["Can I play chess online with a friend?", "Yes. Choose Online, then Play a friend, and send the link by message or chat. Your friend taps it and the game starts on their phone or computer. Quick match finds you a random opponent instead, and your wins against people go on the Online leaderboard."],
        ["Do we need an account to play online?", "No. It's free and there's nothing to sign up for: GameLake gives each player a guest name automatically. There's no open chat, just a few friendly emotes. You can create an account later to keep your progress on another device."],
      ],
    },
    checkers: {
      intro:
        "Play checkers online for free against Hops the frog at three levels, or against a friend on the same screen. Classic 8×8 American checkers (English draughts) with forced jumps, multi-jumps and kings, built for phones. You can also play checkers online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "You play the green lily pads at the bottom and move first; Hops plays the dark wood discs. Pieces only ever stand on the water squares.",
        "Tap a piece, then one of the glowing squares, or just drag it. A normal piece (a man) moves one square diagonally forward.",
        "Jump over an enemy piece diagonally onto the empty square behind it to capture it. If you can capture, you must, and you keep jumping while you can. Pieces that have to jump get a dashed orange ring.",
        "Reach the far row and your piece is crowned king. Kings move and jump diagonally forwards and backwards, one square at a time.",
        "Win by capturing all of Hops' pieces or leaving him with no legal move. 40 moves each without a capture, or the same position three times, is a draw.",
      ],
      tips: [
        "Keep your back row filled as long as you can: Hops can't crown while those squares are guarded.",
        "Pieces on the side edges can't be jumped, so they make safe stepping stones.",
        "Before you move, check whether your piece will have an enemy piece diagonally in front with an empty square behind it.",
        "Use the forced-capture rule: offer one piece so Hops must jump, and set up a double jump in return.",
        "When you're ahead, trade pieces one for one. Fewer pieces on the board makes your lead count for more.",
        "Stuck? Press Teach me and Hops highlights a good move and explains why.",
        "To play a friend online, open the Online tab, choose Play a friend and send the link. The game starts as soon as they open it, and each move has a 45-second clock. Quick match pairs you with the next person looking; if nobody turns up in 20 seconds, Hops takes the seat.",
      ],
      faq: [
        ["What are the rules of checkers?", "Each player starts with 12 pieces on the dark squares of an 8×8 board. Pieces move one square diagonally forward and capture by jumping over an enemy piece. Captures are compulsory, multi-jumps are allowed, and a piece that reaches the far row becomes a king that can move backwards too. You win when your opponent has no pieces or no legal moves."],
        ["Do you have to jump in checkers?", "Yes. In American checkers, if you can capture you must. If several captures are possible you can choose which one, and you must finish every jump in the sequence."],
        ["Can a regular piece capture backwards?", "No. In the classic 8×8 rules played here, men move and capture forward only. Only kings move and capture backwards."],
        ["How do you win at checkers?", "Capture all of your opponent's pieces or block them so they can't move. Keep your back row, avoid leaving gaps that allow double jumps, and crown kings early."],
        ["Can I play checkers against the computer?", "Yes. Hops plays at Easy, Medium and Hard. Easy is great for learning, and Hard thinks many moves ahead."],
        ["Can two people play on one device?", "Yes. Choose 2 players and take turns on the same phone, tablet or computer."],
        ["Is this checkers game free?", "Yes. It's free in your browser with no download and no account."],
        ["Can I play checkers online with a friend?", "Yes. Choose Online, then Play a friend, and send the link by message or chat. Your friend taps it and the game starts on their phone or computer. Quick match finds you a random opponent instead, and your wins against people go on the Online leaderboard."],
        ["Do we need an account to play online?", "No. It's free and there's nothing to sign up for: GameLake gives each player a guest name automatically. There's no open chat, just a few friendly emotes. You can create an account later to keep your progress on another device."],
      ],
    },
    jigsaw: {
      intro:
        "Play free jigsaw puzzles online: real tab-and-blank pieces cut from 16 detailed illustrated scenes: foxes, pandas, puffins, a coral reef, a harbour town and more. Drag the pieces onto the board, hear them click into place, and pick from 12 to 63 pieces. No download, made for phones.",
      howTo: [
        "Pick a mode: Easy has 12 pieces, Medium 35 and Hard 63. The Daily is the same picture and cut for everyone.",
        "The loose pieces wait in the tray under the board (beside it on a big screen). Swipe the tray sideways to see more of them.",
        "Drag a piece onto the board. When it's close to its spot it clicks into place and stays there.",
        "Two loose pieces that belong together join up when you drop one next to the other, and then move as one.",
        "Stuck? Ghost shows a faint copy of the picture on the board, Edges shows only the straight-sided pieces, and Teach me highlights a piece and where it goes.",
      ],
      tips: [
        "Start with the four corners, then the rest of the edge: pieces with a straight side always go on the border.",
        "Sort by colour. Sky pieces go at the top, water and grass near the bottom.",
        "Build out from what's already on the board: the pieces next to a finished area are the easiest to spot.",
        "Look at the shape too. A piece with tabs on both sides fits between two pieces with gaps.",
        "Join small groups of loose pieces off the board, then drop the whole group into place.",
      ],
      faq: [
        ["Are these jigsaw puzzles free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["How many pieces are there?", "Easy has 12 pieces, Medium 35, Hard 63 and the Daily 30."],
        ["Can I choose the picture?", "Yes. In Easy, Medium and Hard tap Picture to choose any of the 16 scenes. The Daily picks the picture for you."],
        ["What is the ghost picture?", "A faint copy of the finished picture on the board, so you can see where each piece goes. It's on in Easy, you can switch it on in Medium and the Daily, and Hard has none."],
        ["Is there a daily jigsaw puzzle?", "Yes. Every day there's a new Daily puzzle: the same picture and the same cut for every player, with its own leaderboard."],
        ["How do I play jigsaw puzzles on my phone?", "The board fits your screen and the pieces wait in a tray below it. Swipe the tray sideways to look through them and drag a piece up onto the board."],
      ],
    },
    ludo: {
      intro:
        "Play Ludo free online against Hops the frog and his pond friends, or pass the phone for 2 to 4 players. Roll the die, hop your four tokens around the lily-pad lake and race them home first. You can also play Ludo online with friends, 2 to 4 players: send a link and they join from any phone or computer.",
      howTo: [
        "Choose Easy, Medium or Hard to play against 1 to 3 bots, or Friends to play 2 to 4 people on one device. Pick the number of players and press Start.",
        "Tap the die to roll. You need a 6 to bring a token out of your pond onto its start square.",
        "Tap a glowing token to move it forward by the number you rolled. With only one possible move it moves by itself.",
        "A 6 gives you another roll, but three 6s in a row lose your turn. Land on a rival's token to send it back to its pond. Star and start squares are safe.",
        "Go once around the lake, then up your coloured home lane. You need the exact number to reach home. The first player with all four tokens home wins.",
      ],
      tips: [
        "Use a 6 to bring out a new token early: more tokens on the lake means more choices for every roll.",
        "Don't stop one to six squares in front of a rival; that's exactly where it can land on you. Stars and start squares are safe spots.",
        "Capturing a token that has gone a long way hurts your rival the most.",
        "Once a token is in your home lane nobody can touch it, so hurry tokens that are in danger and let safe ones wait.",
        "Switch on Teach me and Hops points at a good move each turn and tells you why.",
        "To play a friend online, open the Online tab, choose Play a friend and pick 2, 3 or 4 players, then send the link. Once a friend has joined you can press Start now with Hops, and Hops fills any empty seats. Quick match pairs you with the next person looking, and if nobody turns up in 20 seconds, Hops takes the seat. Each turn has a 20-second clock.",
      ],
      faq: [
        ["How do you get a token out in Ludo?", "You need to roll a 6. The token moves onto your start square, and because you rolled a 6 you get to roll again."],
        ["What happens if you roll three 6s in a row?", "Your turn ends straight away and the third 6 is not played. The next player rolls."],
        ["Can you capture a token on a star?", "No. Stars and the coloured start squares are safe: tokens there can't be sent home, and different colours can share them."],
        ["Do you need an exact roll to finish?", "Yes. A token can only move into the home triangle with the exact number. If the roll is too big, move another token instead."],
        ["How many people can play?", "Two to four. Play against 1, 2 or 3 bots (Hops, Pip the duck and Shelly the turtle), or choose Friends and pass the device around for 2 to 4 players."],
        ["How smart are the bots?", "Easy moves almost at random, Medium plays sensibly with the odd slip, and Hard always looks for captures, safe squares and the quickest way home."],
        ["Is Ludo free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account. Your game is saved if you leave mid-way."],
        ["Can I play Ludo online with friends?", "Yes. Choose Online, then Play a friend, and send the link by message or chat. Your friend taps it and the game starts on their phone or computer. Up to four people can sit at one table. Quick match finds you a random opponent instead, and your wins against people go on the Online leaderboard."],
        ["Do we need an account to play online?", "No. It's free and there's nothing to sign up for: GameLake gives each player a guest name automatically. There's no open chat, just a few friendly emotes. You can create an account later to keep your progress on another device."],
      ],
    },
    dominoes: {
      intro:
        "Play dominoes online for free against Hops the frog. Classic Draw dominoes with a double-six set: match the ends, empty your hand first and race to 100 points, at Easy, Medium or Hard. Prefer no drawing? Switch to Block dominoes. Made for phones, no download. You can also play dominoes online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "You and Hops each get 7 tiles from a double-six set of 28. The rest go face down in the boneyard.",
        "Whoever holds the highest double (6-6, then 5-5…) puts it down first. If nobody has a double, the heaviest tile starts.",
        "On your turn, play a tile whose number matches one of the two open ends of the line. Legal tiles lift up: tap one, or drag it to an end. If it fits both ends, tap the end you want.",
        "No tile fits? Tap the boneyard and draw until one does. When the boneyard is empty you pass. In Block rules there's no drawing: you just pass.",
        "Empty your hand to win the round and score the pips left in Hops' hand. If nobody can play, the game is blocked and the lighter hand wins. First to 100 points (50 on Easy) wins the match.",
      ],
      tips: [
        "Get rid of heavy tiles like the 6-6 and 6-5 early. If Hops goes out first, every pip in your hand counts for him.",
        "Play doubles early too: a double only matches one number, so it's the tile most likely to get stuck.",
        "Keep a variety of numbers in your hand so you can answer whatever end Hops leaves.",
        "If you hold several tiles with the same number, make that number an open end: you can keep answering it.",
        "Watch when Hops draws or passes: he has none of the numbers on the ends at that moment. Leave those numbers open to make him draw again.",
        "Stuck? Press Teach me: Hops highlights a good tile and explains why.",
        "To play a friend online, open the Online tab, choose Play a friend and send the link. The game starts as soon as they open it, and each move has a 45-second clock. Quick match pairs you with the next person looking; if nobody turns up in 20 seconds, Hops takes the seat.",
      ],
      faq: [
        ["How do you play dominoes?", "Each player draws 7 tiles. The highest double starts, then players take turns adding a tile whose number matches an open end of the line. If you can't play you draw from the boneyard (or pass when it's empty). The first player to play all their tiles wins the round and scores the pips left in the opponent's hand."],
        ["How do you score in dominoes?", "In this classic Draw game the round winner scores the total pips (dots) left in the other player's hand. If the game is blocked, the player with fewer pips wins and scores the other hand. The match goes to 100 points, or 50 on Easy."],
        ["What happens when nobody can play?", "The game is blocked. Both hands are counted and the player with the lower pip total wins the round. If the totals are equal, nobody scores."],
        ["What is the difference between Draw and Block dominoes?", "In Draw dominoes you take tiles from the boneyard when you can't play. In Block dominoes there's no boneyard to draw from, so you simply pass, which makes blocking your opponent more important."],
        ["How many tiles are in a double-six set?", "28 tiles: every pair of numbers from 0 to 6 appears exactly once, including the seven doubles from 0-0 to 6-6. The whole set holds 168 pips."],
        ["What's the best strategy in dominoes?", "Dump heavy tiles and doubles early, keep a mix of numbers, play toward numbers you hold many of, and remember which numbers your opponent couldn't play on."],
        ["Is this dominoes game free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Can I play dominoes online with a friend?", "Yes. Choose Online, then Play a friend, and send the link by message or chat. Your friend taps it and the game starts on their phone or computer. Quick match finds you a random opponent instead, and your wins against people go on the Online leaderboard."],
        ["Do we need an account to play online?", "No. It's free and there's nothing to sign up for: GameLake gives each player a guest name automatically. There's no open chat, just a few friendly emotes. You can create an account later to keep your progress on another device."],
      ],
    },
    spacerocks: {
      intro:
        "Space Rocks is a free asteroid shooter game: fly Hops' little lily-pad spaceship through a starry night sky over the lake and break up the space rocks before they bump into you. Big rocks split into medium ones, medium into small, and saucers swoop in to shoot back. Play on your phone or computer, take on the Daily wave, or race a friend online.",
      howTo: [
        "Turn with the left and right arrows (or A and D), fly with the up arrow (or W) and fire with Space. On a phone, pick Aim (touch the sky where you want to shoot and Hops turns and fires by himself) or Pad (turn and fly buttons on the left, Fire on the right).",
        "Your ship keeps drifting after you let go of Fly, just like in space. Turn around and fly the other way to slow down.",
        "Everything wraps around: fly off one edge and you come back on the other side. Rocks and shots do the same.",
        "Big rocks are worth 20 points and split in two, medium rocks 50, small rocks 100. A big saucer is worth 200 and a small one 1,000.",
        "Clear every rock to finish the wave; the next one has more, faster rocks. You get an extra ship every 10,000 points (every 5,000 on Easy). When your last ship is hit, the game is over.",
      ],
      tips: [
        "Stay near the middle and let the rocks come to you: most ships are lost by flying fast into a crowd.",
        "Break big rocks one at a time. Smashing everything at once fills the sky with fast little pieces.",
        "Shoot saucers as soon as they appear. They fire back, and the small one aims at you.",
        "Your shots wrap around the edges too, so you can hit a rock on the far side of the sky.",
        "Stuck? Turn on Teach me: Hops rings the rock to watch and draws a dotted line to where your shot should go. Coached games are practice and don't set a best score.",
        "To race someone online, open the Race tab. You both get the same rocks for 3 minutes, and the best score wins.",
      ],
      faq: [
        ["How do you play the asteroid game on a phone?", "Pick Aim or Pad under the sky. With Aim, touch where you want to shoot and the ship turns and fires on its own; hold Fly to move. With Pad you get turn and fly buttons on the left and a Fire button on the right."],
        ["Is Space Rocks free?", "Yes. It's free in your browser on phone, tablet or computer, with no download and no account."],
        ["Is this the original arcade game?", "No. Space Rocks is GameLake's own game in the style of the 1979 arcade classic Asteroids, with the same kind of rules: momentum, screen wrap, rocks that split, saucers and extra ships. Switch on Classic look for white vector lines on a black screen."],
        ["How many points is each rock worth?", "Big rocks 20, medium rocks 50 and small rocks 100. Saucers are worth 200 (big) or 1,000 (small)."],
        ["What's different on Easy, Medium and Hard?", "Easy has 5 ships, slower rocks, gentle saucers and a smaller hit area. Medium plays like the arcade. Hard starts with more, faster rocks and sharp-shooting small saucers from wave 2."],
        ["What is the Daily wave?", "Every day everyone gets the same Medium game, with the same rocks in every wave. Play it to keep your daily streak going and compare scores."],
      ],
    },
    minigolf: {
      intro:
        "Play Mini Golf free online: putt your ball across lily pads, wooden docks and stone paths, bank it off the walls and sink it in as few strokes as you can. Nine holes per course with moving logs, windmills, slopes, bumpers, sand and water. Play solo or pass the phone around with up to 4 players. No download, made for phones.",
      howTo: [
        "Drag back from anywhere on the course, like pulling a slingshot. The arrow shows the direction and the power: the further you pull, the harder the putt. Let go to putt.",
        "Get the ball in the cup in as few strokes as you can. Each hole has a par, the number of strokes a good player needs.",
        "Water costs a stroke: the ball comes back to where you putted from, and one penalty stroke is added. Sand stops the ball fast, slopes push it downhill, and bumpers kick it away.",
        "Time your putts past the moving logs and the windmill's sails. They knock the ball back if it hits them.",
        "Play all nine holes. Your scorecard shows every hole against par. On Easy a dotted line shows where the ball will start rolling; on Medium and Hard you judge it yourself.",
      ],
      tips: [
        "Use the walls. The ball bounces off a wall at the same angle it hits it, so you can bank it around corners and obstacles.",
        "Lag it close instead of blasting it. A ball rolling slowly drops into the cup; a fast one hops right over.",
        "With water nearby, play safe to the middle of the pad. A two-putt beats a splash and a penalty.",
        "Watch a log or the windmill go round once before you putt, then go just after it passes.",
        "Uphill putts need more power than you think; downhill ones much less.",
        "Stuck? Press Teach me: Hops draws a good line and power and tells you why it works. Tap Putt to play it: on holes with logs or windmills Hops waits for the right moment. A coached round is practice and stays off the leaderboard.",
      ],
      faq: [
        ["How do you play mini golf?", "Putt the ball from the tee into the cup in as few strokes as possible. Each hole has a par, the score a good player is expected to make. After nine holes, the lowest total wins."],
        ["What does par mean in mini golf?", "Par is the number of strokes a good player should need for a hole, usually 2 or 3 in mini golf. One under par is a birdie, two under is an eagle, one over is a bogey. Getting it in with your first putt is a hole in one."],
        ["What happens if the ball goes in the water?", "You take a one-stroke penalty and play again from the spot where you putted. So a splash costs two strokes in total: the putt and the penalty."],
        ["How do you get a hole in one?", "Pick holes where the line to the cup is open or where one wall bounce leads straight to it, and hit softly enough that the ball would stop just past the cup. Fast balls skip over the hole."],
        ["Can I play mini golf with friends?", "Yes. Choose 2–4 players to pass one phone or computer around: each player putts out the hole in turn and the scorecard keeps everyone's strokes."],
        ["Is there a daily mini golf course?", "Yes. The Daily is a new nine-hole course every day, the same for every player, with three easy, three medium and three hard holes."],
        ["Is this mini golf game free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    brickbreaker: {
      intro:
        "Play Brick Breaker free online: move the log, bounce the pearl and break every shell, stone and block of ice on the lake. Hand-made levels from Easy to Hard, five power-ups, combos, a new Daily level every day and online score races with friends. No download, made for phones.",
      howTo: [
        "Drag anywhere on the lake to slide the log left and right. On a computer, move the mouse or use the arrow keys.",
        "Lift your finger, click or press Space to launch the pearl. Where it hits the log decides its angle: the middle sends it straight up, the ends send it off to the side.",
        "Break every shell, stone and ice block to clear the level. Shells break in one hit, stones in two and ice in three. Mossy rocks never break, so bounce around them.",
        "Catch the bubbles that fall from broken bricks: Long log, Three pearls, Slow pearl, Sticky log and Laser frog. Miss one and it sinks into the lake.",
        "If the pearl falls past the log you lose a life. Clear all five levels of a difficulty, or today's Daily level, before your pearls run out.",
      ],
      tips: [
        "Aim with the ends of the log. Hitting the pearl near an edge sends it out at a steep angle, which is how you reach the sides and the gaps between rocks.",
        "Get the pearl above the bricks. Once it bounces around between the top wall and the back of the bricks, it breaks lots of them for free and builds a big combo.",
        "Combos grow while the pearl keeps breaking bricks without touching the log: every three bricks the multiplier goes up, to ×5.",
        "Don't chase every bubble. Keep your eye on the pearl first and only grab a power-up when the pearl is high up.",
        "Sticky log lets you catch the pearl and aim it: move the log, then lift your finger to send it where you want.",
        "Learning? Press Teach me: Hops draws where the pearl will come down, a faint log where to catch it and the line to the brick it will hit. The pearl moves a bit slower, and coached runs are practice, so they stay off the leaderboard.",
        "Switch on the Classic look for a retro arcade screen with coloured brick rows, a flat paddle and a square ball.",
      ],
      faq: [
        ["How do you play Brick Breaker?", "Move the log under the pearl so it bounces back up, and break all the bricks above you. The spot where the pearl lands on the log sets its angle. If it falls into the lake you lose a life."],
        ["How do you aim in Brick Breaker?", "Use the part of the log the pearl lands on. The middle sends it nearly straight up; the further out towards an end, the more it angles to that side, up to about 60 degrees."],
        ["What do the power-ups do?", "Long log makes the log wider, Three pearls splits your pearl into three, Slow pearl slows it down, Sticky log catches the pearl so you can aim it, and Laser frog sits on the log and zaps the bricks above."],
        ["Is Brick Breaker free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Is there a daily Brick Breaker level?", "Yes. A new Daily level appears every day at midnight. It's the same for every player, so you can compare scores with friends and on the leaderboard."],
        ["Can I play Brick Breaker against a friend?", "Yes. Choose Race, then Play a friend and send the link. You both get the same levels and the same power-ups for two and a half minutes, and the best score when the clock stops wins."],
      ],
    },
    pinball: {
      intro:
        "A free pinball game on a painted lake, made for phones and computers. Flip the ball into lotus bumpers, lily pad targets and the three lily lanes, light H-O-P for multiball and chase a high score. Three difficulty levels, a Daily table that's the same for everyone, and a 3-minute online score race.",
      howTo: [
        "Launch the ball with the plunger: drag down on the table and let go (or hold Space and release). A longer pull shoots harder.",
        "Tap the left or right half of the table to raise that flipper; hold it to keep the flipper up. On a keyboard use ← and → (or Z and M).",
        "Score by hitting the lotus bumpers, slingshots and targets. Roll through all three lily lanes at the top to raise your score multiplier, up to ×5.",
        "Hit the H, O and P targets to light multiball, then sink the ball in Hops' log. Two more balls join, and the log pays a jackpot.",
        "When the ball falls between or beside the flippers it drains. You have 3 balls (5 on Easy); the game ends when the last one drains.",
      ],
      tips: [
        "New to pinball? Press Teach me: Hops rings the next shot to go for, puts a lime dot on the flipper and shouts when to flip. Coached games are practice and don't count for best scores.",
        "Hold a flipper up to catch the ball and stop it. Then you can aim a calm shot instead of flailing.",
        "Where the ball sits on the flipper decides the shot: near the base it goes almost straight up, near the tip it goes across the table.",
        "Don't flip both flippers at once by habit: it leaves a gap in the middle and makes the ball harder to control.",
        "Launch with the right pull to roll through the blinking top lane: that's a skill shot worth 3,000 points.",
        "Flipping moves the lit top lanes left or right. Use it to steer the unlit lane under the ball.",
        "Knock down all four lily pads to light the kickbacks, which save a ball that goes down an outside lane.",
      ],
      faq: [
        ["How do you play pinball?", "Launch the ball with the plunger, then keep it in play with the two flippers at the bottom. Every bumper, target and lane the ball touches scores points. If the ball falls past the flippers it drains, and when your last ball drains the game is over. The aim is the highest score."],
        ["How do I control the flippers on a phone?", "Tap and hold the left half of the table for the left flipper and the right half for the right flipper. You can use both thumbs at once. To launch, drag down anywhere on the table and let go, or just tap the shooter lane on the right."],
        ["What is multiball?", "Light H-O-P by hitting the three targets on the left, then shoot the ball into Hops' log on the right. Two extra balls are launched, and while you have more than one ball the log pays a 5,000-point jackpot (times your multiplier). An orbit shot relights it."],
        ["What is a skill shot?", "One top lane blinks while the ball sits on the plunger. Launch with just the right pull so the ball drops through that lane for a 3,000-point bonus."],
        ["Does this pinball game have a tilt?", "No. There's no nudging or tilt here, so you can't lose a ball by shaking the table. Easy also has always-on kickbacks and a longer ball save."],
        ["Is this pinball game free?", "Yes. Play free in your browser on a phone, tablet or computer, with no download and no account. Your best score is saved for each level."],
        ["Can I play pinball online against someone?", "Yes. Choose Race to play a 3-minute score race: you both get the same table and the same luck, and the higher score when the clock stops wins. Send a link to play a friend."],
      ],
    },
    whackamole: {
      intro:
        "Whack-a-Mole is the classic tap-the-mole game, set on a sunny lake shore: moles pop out of their mud holes and you bonk them with a soft toy mallet before they duck back down. Golden moles are worth extra, the sleepy turtle costs points, and every round lasts 60 seconds. Play free on your phone or computer, take the Daily round, or race a friend online.",
      howTo: [
        "Tap a mole (or click it) while it's out of its hole. On a computer you can also use the keys Q W E, A S D and Z X C, one key per hole, laid out like the holes.",
        "A brown mole is worth 10 points and a golden mole with a crown is worth 50. Golden moles hide faster, so get them first.",
        "Don't bonk the sleepy turtle in the nightcap: it costs 25 points and ends your combo. Just let him sink back down.",
        "Hit moles in a row to build a combo: 5 in a row doubles your points, 10 triples them and 20 makes them four times bigger. If a mole gets away, the combo starts over. Tapping an empty hole costs nothing.",
        "The moles come faster and hide sooner as the 60 seconds tick down. When time's up you get stars for your score: Easy has 6 holes, Medium and Hard have 9.",
      ],
      tips: [
        "Keep your finger or mallet near the middle of the field: every hole is then a short move away.",
        "When two moles are up, hit the one that came up first. It will be the first to hide.",
        "Always grab a golden mole first: one is worth five brown moles, more with a combo.",
        "Look before you tap when something green pops up. The turtle is wider than a mole and wears a blue nightcap.",
        "Your combo matters more than any single mole: a combo of 20 makes every mole worth 40 points.",
        "Stuck? Turn on Teach me: Hops points at the next mole before it pops up, warns you about the turtle and slows the round down a little. Coached rounds are practice and don't set a best score.",
      ],
      faq: [
        ["How do you play Whack-a-Mole?", "Moles pop out of holes for a moment and you hit them before they hide again. Each mole you hit scores points. On GameLake a round lasts 60 seconds, golden moles are worth 50 points, brown moles 10, and hitting the sleepy turtle costs 25."],
        ["Is this Whack-a-Mole game free?", "Yes. It's free in your browser on phone, tablet or computer, with no download and no account."],
        ["How do you get a high score in Whack-a-Mole?", "Build combos. Five hits in a row double your points and twenty in a row make them four times bigger, so not letting any mole get away is worth more than speed alone. Grab every golden mole and never hit the turtle."],
        ["What's different on Easy, Medium and Hard?", "Easy has 6 holes and slow moles that stay up for almost two seconds. Medium has 9 holes and up to three moles at once. Hard has 9 holes, moles that hide in about half a second by the end, and more turtles."],
        ["Can I play Whack-a-Mole with a friend?", "Yes. Open the Race tab and send your friend the link, or wait for a quick match. You both get exactly the same moles at the same moments for 60 seconds, you see each other's score live, and the most points wins."],
        ["What is the Daily round?", "Every day everyone gets the same Medium round, with the same moles popping up in the same holes. Play it to keep your daily streak going and compare scores with friends."],
        ["Is there a classic arcade version?", "Switch on Classic look under the game for a red arcade-cabinet skin with glowing red digits for your score and time. The rules stay the same."],
      ],
    },
    airhockey: {
      intro:
        "Play Air Hockey free online: slide your lily pad across a glassy lake table and smash the pearl into Hops' goal. First to 7 wins. Easy, Medium and Hard Hops, 2 players on one phone or computer, a Teach me coach and a retro Classic look. No download, made for phones.",
      howTo: [
        "Drag your lily pad on your half of the table (the bottom half on a phone, the left half on a computer). With a mouse, just move it; you can also steer with W A S D or the arrow keys.",
        "Hit the pearl into Hops' goal, the gap in the far end of the table. You can't cross the centre line, so wait for the pearl to come to your side.",
        "Swing through the pearl instead of just touching it: the speed of your lily pad goes into the pearl, so a fast swing makes a fast shot.",
        "Guard your own goal between shots. Stand on the line between the pearl and the middle of your goal, a little way out in front.",
        "Every goal is a point, and the player who was scored on serves next. The first to 7 goals wins the match.",
      ],
      tips: [
        "Bank shots beat a goalie in the middle: aim at a side rail and the pearl bounces in at an angle that's hard to block.",
        "Don't chase the pearl into Hops' half of the table. Hit it, then slide straight back in front of your goal.",
        "Never push the pearl from in front of it towards your own goal. If it's behind your lily pad, go around it first.",
        "A slow pearl on your side is a free shot: line up behind it, aim for the side of the goal Hops isn't covering, then swing.",
        "On Easy, Hops can't read bank shots. On Hard, he can, so mix straight shots and banks to keep him guessing.",
        "Learning? Press Teach me: Hops marks where to stand or the shot to take, with a dotted line for the pearl and one line saying why. The pearl moves a bit slower, and coached matches are practice, so they don't count for your record.",
        "Switch on the Classic look for a white arcade table with air holes, red and blue mallets and an LED scoreboard.",
      ],
      faq: [
        ["How do you play Air Hockey?", "Each player has a mallet (here, a lily pad) on their own half of the table. Hit the puck (the pearl) into the other player's goal and stop it going into yours. Every goal scores a point, and the first to 7 wins."],
        ["What are the basic rules of air hockey?", "Stay on your own half, score by getting the puck fully into the other goal, and the player who was scored on serves next. In this game a match goes to 7 goals, which is also the usual game length on real tables."],
        ["How do you win at air hockey?", "Defend first: keep your mallet between the puck and the middle of your goal. Then attack with bank shots off the side rails and quick straight shots to the side of the goal your opponent isn't covering."],
        ["Can two people play Air Hockey on one device?", "Yes. Choose 2 players. On a phone, one player holds the bottom half and the other the top half. On a computer, player 1 uses the mouse or W A S D and player 2 uses the arrow keys."],
        ["Is Air Hockey free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Is there a version for kids?", "Yes. On Easy, Hops is slow and often a step behind, so young players can win, and Teach me shows where to stand and where to shoot."],
      ],
    },
    dinorun: {
      intro:
        "Play the dinosaur game free online: Dino Run is an endless runner where a cute little dino races along the lakeshore. Jump the reeds, rocks and logs, duck under the dragonflies and see how far you can go as the speed climbs and day turns to night. Works on phones and computers, with a pixel Classic look.",
      howTo: [
        "Tap the shore (or press Space or ↑) to jump. Hold it down for a higher, longer jump: you'll need that for long logs and for two obstacles in a row.",
        "Swipe down (or press ↓, or the duck button on phones) to duck. Duck under dragonflies flying at head height; low ones you jump, high ones fly over you.",
        "Ducking in the air makes the dino drop fast, handy when you jumped too early.",
        "Your score is the metres you run plus 10 points for every berry you grab. Some berries float up high, so you have to jump for them.",
        "The run gets faster as you go, and every 700 m night falls for a while. On Easy you have 3 hearts; on Medium, Hard, the Daily and online races one bump ends the run.",
      ],
      tips: [
        "Watch the right side of the screen, not your dino: the earlier you see an obstacle, the calmer your jump.",
        "Tap for reeds and rocks; hold for long logs. A held jump stays in the air longer, so it also clears a pair.",
        "Only duck for dragonflies at head height. A low dragonfly is jumped like a rock, and a high one can simply be ignored.",
        "Don't jump too early: a jump that starts too soon comes down on the obstacle, but a quick jump still works right up until you reach it. And a jump pressed just before you land happens as soon as your feet touch the ground.",
        "Turn on Teach me to practise: Hops marks the next obstacle and shouts \"jump\" or \"duck\" at the right moment, with the reason. Coached runs don't count for your best.",
      ],
      faq: [
        ["How do you play the dinosaur game?", "Tap or press Space to jump and swipe down or press ↓ to duck. Jump over reeds, rocks and logs, duck under dragonflies, and keep running as long as you can. The further you run, the higher your score."],
        ["Does the dinosaur game ever end?", "No, it's an endless runner: the course never runs out. It keeps speeding up until it reaches its top speed, so the run ends when you bump into something."],
        ["How do you jump higher in Dino Run?", "Hold the jump (keep your finger down, or hold Space) instead of tapping. The longer you hold, up to a short moment, the higher and longer the jump."],
        ["Is there a Classic look?", "Yes. Switch on Classic look for grey pixels on a white background, in the style of the famous offline dinosaur game in web browsers, with its own pixel dino and obstacles. The colours flip at night, too."],
        ["Can I race a friend?", "Yes. Choose Race to run the same course as another player at the same time. You see their ghost dino running beside you, and whoever runs furthest wins. The table replays every jump and duck to check the distance, so scores can't be faked."],
        ["Is Dino Run free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    pingpong: {
      intro:
        "Play Ping Pong free online against Hops the frog on a table floating on the lake. Slide your paddle, angle the ball off its edge, swipe to curve it and win the rally as it speeds up. First to 11 wins, by two clear points. Choose Easy, Medium or Hard, play 2 players on one phone or keyboard, or play a friend online in real time.",
      howTo: [
        "Drag anywhere on the table to slide your paddle. On a computer, move the mouse or use W/S or the arrow keys.",
        "Hit the ball back past Hops' paddle. Where it meets your paddle sets the angle: the middle sends it straight, the edges send it off to the side.",
        "Move your paddle as you hit to put spin on the ball, so it curves on its way. The rally gets faster with every hit.",
        "If the ball gets past a paddle, the other player wins the point. Serves swap every two points, and from 10–10 every point.",
        "First to 11 points wins, but you need a two-point lead. Choose Easy, Medium or Hard, 2 players on one device, or Online.",
      ],
      tips: [
        "Watch the side rails: a ball heading for the rail bounces off at the same angle, so move to where it will come back, not where it's pointing now.",
        "Use the edges of your paddle. A ball that leaves at a steep angle is much harder for Hops to reach than one hit back down the middle.",
        "Aim away from Hops. If his paddle is on the left, send the ball to the right side of the table.",
        "After every hit, slide back towards the middle. From there you can reach a shot to either side.",
        "In long rallies the ball keeps speeding up, so start moving as soon as Hops hits it.",
        "Learning? Press Teach me: Hops draws the ball's path, a glowing spot where it will arrive and a ghost paddle where yours should be, with one line on why. The game slows down a little, and coached games are practice, so they don't count as wins.",
        "Switch on the Classic look for a black-and-white arcade screen with blocky paddles, a square ball and big pixel numbers.",
      ],
      faq: [
        ["How do you play ping pong online?", "Move your paddle so the ball bounces off it and back past your opponent. Drag on a phone, or use the mouse, W/S or the arrow keys on a computer. Win a point every time the ball gets past the other paddle; first to 11 with a two-point lead wins."],
        ["How do you put spin on the ball?", "Move your paddle sideways at the moment it hits the ball. The faster you swipe, the more the ball curves on its way to the other side."],
        ["Can two players play on one device?", "Yes. Choose 2 players: on a phone, player 1 drags in the bottom half and player 2 in the top half. On a computer the table turns sideways and player 1 uses W and S, player 2 the arrow keys."],
        ["Can I play ping pong online with a friend?", "Yes. Choose Online, then Play a friend, and send the link. You both play at the same time on your own screens; the table keeps the score and judges every hit, so it stays fair even on a slower connection. Quick match finds you a random opponent."],
        ["How hard is Hops?", "On Easy Hops is slow and often misjudges the ball, so it's a good place to start. Medium is a fair match, and on Hard he reacts fast, aims away from you and adds spin."],
        ["Is this ping pong game free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    mancala: {
      intro:
        "Play Mancala free online on a carved wooden board floating on the lake. Pick up the pearls from one of your pits and sow them round the board, one per pit. Land the last one in your store to go again, or in an empty pit of yours to capture. Play Hops the frog on Easy, Medium or Hard, a friend on the same screen or online, or solve the Daily puzzle.",
      howTo: [
        "The board has two rows of six pits with four stones in each, and a store at each end. Your pits are the bottom row and your store is the one on the right.",
        "Tap one of your pits to pick up all its stones. They are sown one at a time into the next pits, moving right along your row, into your store and on along the top row. Your opponent's store is skipped.",
        "If the last stone lands in your store, you get another turn.",
        "If the last stone lands in an empty pit on your side and the pit opposite has stones, you capture them all, plus your own stone, straight into your store.",
        "When one row is empty the game ends, and each player adds the stones still on their side to their store. The most stones in the store wins.",
      ],
      tips: [
        "Look for extra turns first. A pit wins you another turn when its number of stones matches its distance from your store: 1 stone in the pit next to the store, 2 in the one before it, and so on.",
        "Play the pit closest to your store early when it's ready. Moving the far pits first can add a stone to it and spoil the extra turn.",
        "Watch your empty pits. An empty pit with a full pit opposite is a capture waiting for you, and the same goes for your opponent.",
        "Don't leave a big pile across from one of your opponent's empty pits. Move it, or drop a stone into their empty pit to block the capture.",
        "Keep some stones on your side late in the game. When a row empties, the stones left go to their owner, so a full row at the end is worth points.",
        "Stuck? Press Teach me: Hops lights up the best pit and says why, whether it's an extra turn, a capture or a pit to protect. Coached games count as practice.",
        "Switch on the Classic look for a dark wooden board with glass stones.",
      ],
      faq: [
        ["How do you play Mancala?", "On your turn, pick up all the stones from one of your six pits and sow them one by one into the following pits, counter-clockwise, including your own store but not your opponent's. Land the last one in your store to play again, or in an empty pit of yours to capture the stones opposite. The game ends when one side is empty, and the most stones wins."],
        ["How do you win at Mancala?", "Chain extra turns by playing the pits that end exactly in your store, set up captures with your empty pits, and protect your big piles from your opponent's empty pits. Teach me shows the best move and the reason for it."],
        ["What happens when you land in an empty pit?", "If it's your own pit and the pit opposite has stones, you capture those stones and your last stone into your store. If the pit opposite is empty, or the empty pit is on your opponent's side, nothing happens and your turn ends."],
        ["Which rules does this Mancala use?", "The common Kalah rules: 6 pits per side, 4 stones in each, extra turns for ending in your store, captures from your own empty pits, and the remaining stones go to their owner's store at the end. Related games such as Oware and Congkak have their own rules."],
        ["What is the Daily Mancala puzzle?", "Every day everyone gets the same endgame position. You move first and Hops plays perfectly, but there is always a way to win. Solve it to keep your daily streak going, and try as often as you like."],
        ["Can I play Mancala online with a friend?", "Yes. Choose Online, then Play a friend, and send the link. Your friend opens it and the game starts; the table checks every move. Quick match finds you a random opponent, and if nobody turns up in 20 seconds Hops takes the seat."],
        ["How strong is Hops?", "On Easy Hops often picks a pit at random, so it's a good start for children. Medium looks three moves ahead, and Hard looks about eleven moves ahead."],
        ["Is Mancala free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    hearts: {
      intro:
        "Play Hearts free online against Hops the frog and his pond friends Pip and Shelly. Pass three cards, follow suit and dodge every heart and the Queen of spades: each heart costs 1 point and the Queen costs 13. Take all 26 and you shoot the moon instead. The game ends when someone reaches 100, and the lowest score wins. Choose Easy, Medium or Hard, try the Daily deal, or play Hearts online with 2 to 4 friends.",
      howTo: [
        "Each hand you get 13 cards. Before playing, tap 3 cards to pass and press Pass. You pass left, then right, then across, and every fourth hand nobody passes.",
        "Whoever holds the 2 of clubs leads it to start the first trick. Going round to the left, everyone plays one card.",
        "You must follow suit: play a card of the suit that was led if you have one. If you don't, you may play any card, which is your chance to throw away the Queen of spades or a heart.",
        "The highest card of the suit that was led wins the trick, and the winner leads the next one. Hearts can't be led until a heart has been played on an earlier trick.",
        "After 13 tricks each heart you took counts 1 point and the Queen of spades 13. Take all of them and you shoot the moon: you score 0 and everyone else gets 26. At 100 points the lowest score wins.",
      ],
      tips: [
        "Pass the Queen of spades unless you hold four or more lower spades to hide her behind. Pass the Ace and King of spades too: they are the cards that end up catching her.",
        "Pass away a short suit, such as two clubs, so you run out of it. When that suit is led you can throw away the Queen or a high heart.",
        "Duck: when you can't avoid playing the suit, play your highest card that is still lower than the winning card. You lose the trick and get rid of a dangerous card.",
        "Nobody may throw points on the first trick, so it's a free moment to drop your highest club.",
        "If you don't have the Queen, lead low spades. Whoever holds her may be forced to play her, and you are safe below her.",
        "Watch the points each player has taken this hand (the small number by their score). If one player has every point so far, take a heart yourself to stop them shooting the moon.",
        "Learning? Press Teach me: Hops highlights the cards to pass or the card to play and says why in one line. Coached games are practice, so they don't count as wins.",
        "Switch on the Classic look for a green felt table, white cards with pips and a grey score window, with the bouncing-cards finish when you win.",
      ],
      faq: [
        ["How do you play Hearts?", "Each player gets 13 cards, passes 3, and then plays one card per trick, following the suit that was led when they can. Every heart you win is 1 point and the Queen of spades is 13. When someone reaches 100 points, the player with the fewest points wins."],
        ["What is shooting the moon in Hearts?", "If you take all 13 hearts and the Queen of spades in one hand, you shoot the moon: you score 0 for that hand and every other player gets 26 points."],
        ["How much is the Queen of spades worth?", "13 points, as much as all the hearts together. That's why most players pass her away or throw her on a trick they can't win."],
        ["When can you lead hearts?", "Only after hearts are broken, which means a heart has been played on an earlier trick because someone couldn't follow suit. If you have nothing but hearts, you may lead one anyway."],
        ["What is the Daily deal?", "Everyone gets the same deal each day, with the same cards passed to them. Par is how many points Hops takes playing your seat; take that many or fewer to beat par."],
        ["Can I play Hearts online with friends?", "Yes. Choose Online, then Play a friend, pick 2, 3 or 4 players and send the link. Hops and his pond friends fill any empty seats, and the table checks every pass and play. Quick match finds you another player."],
      ],
    },
    spades: {
      intro:
        "Play Spades free online as a team with Hops the frog against Pip and Shelly. Bid how many tricks you'll take, follow suit, and trump with spades, which beat every other suit. Make your team's bid for 10 points a trick, dodge too many extra tricks (bags), or bid Nil and take none at all. First team to 500 wins, or 250 in a short game. Choose Easy, Medium or Hard, try the Daily deal, or play Spades online with friends.",
      howTo: [
        "Everyone gets 13 cards. You sit at the bottom and Hops, your partner, sits across from you; Pip and Shelly are the other team.",
        "Bid how many tricks you think you'll win, from 1 to 13, or Nil if you think you can take none. Your bid and Hops' bid add up to your team's contract.",
        "The player left of the dealer leads. Follow the suit that was led if you can; if you can't, play anything, including a spade to trump.",
        "The highest spade wins the trick, or if no spade was played, the highest card of the suit that was led. Spades can't be led until one has been played on another suit.",
        "Make your contract and score 10 points per trick bid, plus 1 point for every extra trick (a bag). Miss it and you lose 10 points per trick bid. Every 10 bags cost 100 points.",
        "A Nil is worth 100 points if that player takes no tricks, and costs 100 if they take one. Blind Nil, bid before looking at your cards, is worth 200 and is only allowed when your team trails by 100 or more.",
      ],
      tips: [
        "Count sure tricks: Aces, protected Kings (with one more card of the suit) and high spades. Add about one for a long spade suit, then bid a little low rather than high.",
        "Listen to Hops' bid. If he bids high, your team needs fewer tricks from you; if he bids Nil, win the tricks he might be stuck with.",
        "Short in a suit? Once it's gone you can trump it with a small spade. Holding one or two cards in a suit is worth a trick if you have spades to spare.",
        "Don't collect bags you don't need. Once your contract is safe, play low and let the other team win tricks.",
        "Set the other team: when they need every trick, hold on to your high cards and trump their winners.",
        "Bidding Nil? It works best with no Aces or Kings, few spades and low cards in every suit. Throw away your highest cards whenever you can't follow suit.",
        "Learning? Press Teach me: Hops suggests a bid or highlights the card to play and says why in one line. Coached games are practice, so they don't count as wins.",
        "Switch on the Classic look for a green felt table with white cards and a grey score window.",
      ],
      faq: [
        ["How do you play Spades?", "Four players in two teams of two each bid how many tricks they'll take. Then you play 13 tricks, following suit when you can; spades are always trump. Make your team's bid to score 10 points a trick. The first team to 500 points wins."],
        ["How does scoring work in Spades?", "A team that makes its bid scores 10 points per trick bid plus 1 point per extra trick. A team that falls short loses 10 points per trick bid. Nil is +100 or −100, Blind Nil +200 or −200."],
        ["What are bags in Spades?", "Bags are the tricks a team takes beyond its bid. Each one is worth 1 point, but every 10 bags cost 100 points, so collecting them on purpose rarely pays."],
        ["When can you lead spades?", "Only after spades are broken, which means someone has played a spade on another suit because they couldn't follow. If you hold nothing but spades, you may lead one anyway."],
        ["What is the Daily deal?", "Everyone gets the same Spades deal each day and plays one hand with Hops. Par is the score Hops' team makes playing your seat; match it or beat it."],
        ["Can I play Spades online with friends?", "Yes. Choose Online, then Play a friend, and send the link. With two, you play against each other with Hops' pond friends as partners; with four, it's two against two. Empty seats are filled by Hops and his friends. Quick match finds you another player."],
      ],
    },
    pyramid: {
      intro:
        "Play Pyramid Solitaire free online: 28 cards sit face up in a seven-row pyramid, and you clear it by removing pairs of uncovered cards that add up to 13. Kings are 13 on their own. Every deal here has been checked by a solver and can be won. Choose Easy, Medium or Hard (how often you may go through the deck), play the Daily deal, or switch on the Classic look.",
      howTo: [
        "Remove two uncovered cards that add up to 13. An Ace counts 1, a Jack 11 and a Queen 12, so the pairs are A+Q, 2+J, 3+10, 4+9, 5+8 and 6+7. A King is 13 alone: tap it and it's gone.",
        "A pyramid card is uncovered when no card lies on top of it. Covered cards are dimmed, so you can see at a glance what can play.",
        "Tap a card, then its partner, or drag one card onto the other. On Easy the partners of the card you picked light up.",
        "Tap the deck to turn a card onto the pile next to it. The top card of the pile plays too: pair it with a pyramid card, or with nothing if it's a King.",
        "When the deck runs out, tap the empty deck to turn the pile over and go through it again: as often as you like on Easy, twice on Medium and the Daily, once on Hard. The badge on the deck shows how many turns are left.",
        "Clear all 28 pyramid cards to win. Cards left in the deck don't matter.",
      ],
      tips: [
        "Pair cards inside the pyramid first. Pile cards come back on the next pass through the deck; pyramid cards only leave when you pair them.",
        "Work from the bottom rows up: each low card covers two above it, so clearing the bottom opens the most cards.",
        "Before taking a pair, look at what it uncovers. If two pairs are possible, take the one that frees more cards or the cards you need.",
        "Watch out for two cards of the same pair blocking each other, like a 4 lying on its only 9. You'll need the other 4s and 9s for them, so don't spend those elsewhere.",
        "On Medium and Hard, use a pile card when it fits: once you're out of turns it won't come back.",
        "Stuck? Press Teach me: Hops asks the solver for a move that keeps the deal winnable, highlights it and says why in one line. If no winning line is left, he tells you to undo a few moves.",
        "Switch on the Classic look for green felt and white cards, with the bouncing-cards finish when you clear the pyramid.",
      ],
      faq: [
        ["How do you play Pyramid Solitaire?", "Remove pairs of uncovered cards that add up to 13 (Ace 1, Jack 11, Queen 12); Kings go on their own. Turn cards from the deck when you need new partners, and clear all 28 pyramid cards to win."],
        ["Which cards make 13 in Pyramid Solitaire?", "Ace and Queen, 2 and Jack, 3 and 10, 4 and 9, 5 and 8, 6 and 7. A King is worth 13 by itself."],
        ["Can every Pyramid Solitaire game be won?", "No, many random deals can't be cleared. Every deal on GameLake has been checked by a solver under its level's rules, so each one can be won."],
        ["How many times can I go through the deck?", "As often as you like on Easy, twice on Medium and the Daily, and once on Hard."],
        ["What is the Daily Pyramid?", "Everyone gets the same deal each day, played with the Medium rules. Clear it to keep your daily streak and compare your time with friends."],
        ["Is Pyramid Solitaire free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no sign-up."],
      ],
    },
  },
};

export default en;
