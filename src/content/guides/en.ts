import type { GuideSet } from "./types";

const en: GuideSet = {
  labels: { howToPlay: "How to play", tips: "Tips to win", faq: "Questions", controls: "Controls", modes: "Modes" },
  games: {
    minesweeper: {
      intro:
        "Classic Minesweeper, rebuilt for phones: clear the lake without waking the pufferfish hiding under the lily pads. Every board can be solved by logic alone, so you never have to guess.",
      howTo: [
        "Tap any lily pad to dig. Your first tap is always safe and usually opens a big patch of water.",
        "A number shows how many pufferfish touch that square, including diagonals.",
        "When you're sure a pad hides a pufferfish, long-press it (or switch to Flag mode) to mark it.",
        "Open every safe pad to clear the lake. Tapping a pufferfish ends the game.",
        "Pick Easy (9×9, 10 pufferfish), Medium (14×10, 24) or Hard (18×12, 42), or play the Daily lake that's the same for everyone.",
      ],
      tips: [
        "Start from the edges of open water: a 1 touching only one closed pad means that pad is a pufferfish.",
        "If a number already has all its pufferfish flagged, every other pad around it is safe.",
        "Look for 1-2-1 and 1-2-2-1 patterns along walls; they always resolve the same way.",
        "Stuck? The Hint button points to a pad you can safely work out, and the life ring saves you once per game.",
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
        "A wrong number costs a life; you have three. Hints explain the next logical step instead of just filling in an answer.",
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
        "A free word search with themed puzzles in six languages. Find every hidden word in the letter grid, from relaxed 8×8 boards to tricky 12×12 grids where words run in every direction.",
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
      ],
      faq: [
        ["Is the word search free to play?", "Yes, it's free in your browser with no download. A new puzzle is made each game, and there's a Daily puzzle too."],
        ["What themes are there?", "Puzzles are themed, for example lake life, animals, fruit, weather and sports, with words in your language."],
        ["Can I play on my phone?", "Yes. It's built for touch: drag across a word or tap its first and last letters."],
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
        "Tic-Tac-Toe on a bamboo board: play against Hop the frog at three levels, or pass the phone and play a friend on the same screen.",
      howTo: [
        "You are the bamboo X and Hop plays the orange rings. Take turns placing one mark in an empty square.",
        "Get three of your marks in a row (across, down or diagonally) to win.",
        "If all nine squares fill up with no line of three, the game is a draw.",
        "Choose Easy, Medium or Hard against Hop, or 2 players to play a friend on one device.",
      ],
      tips: [
        "Take the centre on your first move when you can; it's part of four possible lines.",
        "If you can't have the centre, take a corner, not an edge.",
        "Always check whether Hop is about to make three in a row before going for your own line.",
        "Make a fork: two lines that both need one more mark. Hop can only block one.",
      ],
      faq: [
        ["Can you beat Hop on Hard?", "Hop plays perfectly on Hard, so the best result is a draw. Easy and Medium make mistakes you can punish."],
        ["Can I play with a friend?", "Yes. Choose 2 players and take turns on the same phone or computer."],
        ["Is Tic-Tac-Toe free?", "Yes, it's free in your browser with no download."],
      ],
    },
    connect4: {
      intro:
        "Free online Connect 4 against Hop the frog or a friend. Drop your discs, block your opponent and be first to line up four in a row.",
      howTo: [
        "Tap a column to drop a disc. It falls to the lowest empty space.",
        "You play the green discs and Hop plays orange. Take turns, one disc each.",
        "Connect four of your discs in a row across, down or diagonally to win.",
        "If the board fills up with no four in a row, it's a draw. Choose Easy, Medium or Hard, or 2 players on one device.",
      ],
      tips: [
        "Play in the middle column early; it's part of the most possible lines.",
        "Before every move, check whether Hop can win next turn and block it.",
        "Look for threats that sit on top of each other: if you need the same column twice, your opponent may be forced to give you the second spot.",
        "Avoid dropping a disc directly under a square your opponent needs.",
      ],
      faq: [
        ["How strong is Hop?", "Easy looks a couple of moves ahead, Medium four, and Hard six, which is a real challenge."],
        ["Can I play Connect 4 with two players?", "Yes. Choose 2 players and pass the device between turns."],
        ["Is it free?", "Yes. Play free in your browser on phone or computer, no download."],
      ],
    },
    chess: {
      intro:
        "Play chess online for free against Hop at three strengths, or against a friend on the same screen. Full rules including castling, en passant and promotion.",
      howTo: [
        "You play white and move first. Tap a piece to see its legal moves, then tap a highlighted square to move.",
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
      ],
      faq: [
        ["Can I play chess against the computer?", "Yes. Hop plays at Easy, Medium and Hard. Hard searches deeper and doesn't let you undo moves."],
        ["Can two people play on one device?", "Yes. Choose 2 players and the board is shared on one screen."],
        ["Is this chess game free?", "Yes. It's free in your browser with no download or account."],
      ],
    },
  },
};

export default en;
