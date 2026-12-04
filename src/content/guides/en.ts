import type { GuideSet } from "./types";

const en: GuideSet = {
  labels: { howToPlay: "How to play", tips: "Tips to win", faq: "Questions", controls: "Controls", modes: "Modes" },
  games: {
    starbattle: {
      intro:
        "Play Star Battle free online: a logic puzzle where every row, every column and every colour of glass holds exactly one star, and no two stars touch. Easy 6×6, Medium 8×8, Hard 10×10 and a new Daily puzzle every day, all solvable by logic alone.",
      howTo: [
        "Place one star in every row, every column and every coloured region.",
        "Stars may never touch, not even diagonally.",
        "Tap a cell once for a dot (no star here) and twice for a star; drag to dot a whole line.",
        "When the last star is placed without breaking a rule, the window lights up.",
      ],
      tips: [
        "Start with the smallest regions: a colour with only a few cells limits where its star can go.",
        "Every star rules out its row, column, colour and the eight cells around it, so dot those right away.",
        "If two colours fit only inside the same two rows, no other colour can put its star in those rows.",
        "Stuck? Tap Hops for Teach me: he shows the next step and explains why.",
      ],
      faq: [
        ["What is Star Battle?", "Star Battle is a grid logic puzzle. The grid is split into coloured regions, and you place stars so that each row, column and region has one star and no two stars touch."],
        ["Is Star Battle the same as the queens game?", "It follows the same rules as the popular one-star queens puzzles: one per row, column and region, never touching. Here it is called Star Battle, the puzzle's original name."],
        ["Do I ever need to guess?", "No. Every puzzle has exactly one solution and was checked by a solver that only uses logical steps."],
        ["Is there a daily puzzle?", "Yes. A new 8×8 Daily puzzle appears every day at midnight, the same for everyone."],
        ["What do the dots do?", "A dot marks a cell where a star can't go. Dotting cells you have ruled out is the quickest way to see where the next star must be."],
      ],
    },
    wordhive: {
      intro:
        "Play Word Hive free online: seven letters sit in a honeycomb and you make as many words as you can, always using the gold letter in the middle. A new Daily hive every day and as many practice hives as you like.",
      howTo: [
        "Tap the letters (or type them) to spell a word of 4 letters or more, then press Enter.",
        "Every word must use the gold centre letter; the other letters can be used as often as you like.",
        "4-letter words score 1 point, longer words a point per letter, and a word with all seven letters scores 7 extra.",
        "Climb the ranks from Buzzing in to Queen of the hive. Reaching Busy bee finishes the hive, and you can keep going.",
      ],
      tips: [
        "Look for common endings like -ING, -ED or -ER that use the hive's letters.",
        "Shuffle the outer letters: a new order often shows a word you missed.",
        "Hunt for the all-seven word early; it's worth the most.",
        "Tap Hops for Teach me to get the first two letters and the length of a word you haven't found.",
      ],
      faq: [
        ["How do you play Word Hive?", "Make words from the seven letters in the honeycomb. Each word needs at least 4 letters and must include the centre letter."],
        ["Is Word Hive like the spelling bee game?", "It follows the same idea as popular spelling bee word puzzles: seven letters, one required centre letter and ranks for your score."],
        ["What counts as a word?", "Common dictionary words. Names, places, abbreviations and rude words are left out."],
        ["Is it free?", "Yes. Play free in your browser with a new Daily hive every day."],
        ["What is a pangram?", "A word that uses all seven letters of the hive at least once. Every hive has at least one, and it scores 7 bonus points."],
        ["Can I play Word Hive in other languages?", "Yes. Each language has its own word list and its own Daily hive, not a translation of the English one."],
      ],
    },
    tangram: {
      intro:
        "Play Tangram free online: fill each shape with the seven classic tangram pieces, two big triangles, a middle triangle, two small triangles, a square and a parallelogram. Hundreds of shapes, three levels and a new Daily tangram every day.",
      howTo: [
        "Drag the seven pieces from the tray into the dark shape.",
        "Tap a piece to turn it an eighth of a turn; use Flip to mirror the parallelogram.",
        "Pieces snap to corners when they come close.",
        "The shape is solved when it's completely filled and nothing sticks out.",
      ],
      tips: [
        "Place the two big triangles first: they cover half of every shape.",
        "Look for sharp 45° corners: only a triangle or the parallelogram can fill them.",
        "The square and the small triangles are best kept for the last gaps.",
        "On Easy the lines inside the shape show you where each piece goes.",
      ],
      faq: [
        ["What are the seven tangram pieces?", "Two large triangles, one medium triangle, two small triangles, a square and a parallelogram, all cut from one square."],
        ["Do you have to use all seven pieces?", "Yes. Every tangram uses all seven pieces, with no overlaps."],
        ["Is there more than one solution?", "Sometimes. Any arrangement that fills the shape exactly counts."],
        ["Is Tangram good for kids?", "Yes. It builds shape sense and spatial thinking, and Easy shows the lines inside the shape as a help."],
        ["What is a tangram?", "A tangram is a Chinese dissection puzzle: one square cut into seven flat pieces that you rearrange, without overlapping, to fill a shape. GameLake has more than 500 shapes and a Daily tangram that is the same for everyone."],
        ["What changes between Easy, Medium and Hard?", "Easy draws the seams inside the shape, so you can see where each piece goes. Medium hides them. Hard also turns the pieces in the tray, so you have to work out each piece's angle yourself."],
        ["What if I get stuck?", "Tap Hops for Teach me. He shows the outline of one piece in its right place, so you get a nudge without the whole answer."],
      ],
    },
    spotdiff: {
      intro:
        "Play Spot the Difference free online: two pictures look the same, but a few things changed. Tap every difference on either picture to win the level. Levels never repeat, and each one plays in the art style you wear: Funny Pages, Watercolour Atelier or Clay Diorama.",
      howTo: [
        "Look from one picture to the other. Something may be missing, a different colour, a different shape, bigger or smaller, moved, turned the other way, or there may be more or fewer of something.",
        "Tap the difference on either picture. A circle marks it on both, and the dots under the pictures count what's left.",
        "A wrong tap adds 5 seconds to your time, so look before you tap. Find them all to finish the level.",
        "Easy has 5 bigger differences, Normal 7 and Hard 9 smaller, subtler ones. The Daily is one Normal picture for everyone, one try a day.",
      ],
      tips: [
        "Work in strips: compare the top of both pictures, then the middle, then the bottom, one object at a time.",
        "Check colours first, then count things (books, flowers, candles), then look at which way things face.",
        "On Hard, look for small changes: a near colour, something a little smaller, one book fewer.",
        "Stuck? Tap Hops: he circles the area where a difference hides. That run stays off the leaderboard.",
      ],
      faq: [
        ["How do you play spot the difference?", "Compare two nearly identical pictures and tap every place where they differ. Find all the differences to finish; a wrong tap adds 5 seconds."],
        ["How many differences are there?", "Easy levels have 5, Normal 7 and Hard 9. The Daily picture has 7."],
        ["Do the levels repeat?", "No. Every level has its own layout and its own differences, built from the level number, so level 12 is the same for everyone but never the same as level 13."],
        ["How do I unlock the other art styles?", "Funny Pages is free. Watercolour Atelier opens at level 10 and Clay Diorama at level 20; pick them on the start card or in Me › Rewards. Every level works in every style."],
        ["Can I play with friends?", "Yes. Online, 2 to 4 players share one picture: whoever taps a difference first wins it, and a wrong tap freezes you for 2 seconds. Most differences wins."],
      ],
    },
    hidden: {"intro": "Play hidden objects free online: one busy picture, a list of things to find. Zoom in, look along the shelves and under the tables, and tap each thing when you see it. Levels never repeat, and they play in three looks you unlock: Sticker Market, Curio Shop and Pencil Pictures.", "howTo": ["Pick how hard: Easy hides 6 things, Normal 8 and Hard 10, smaller and more tucked away.", "Look at the list, then search the picture. Pinch or scroll to zoom in, drag to look round; the small map shows where you are.", "Tap a thing when you see it. It's ticked off the list and ringed in the picture.", "A wrong tap adds 5 seconds to your time. Find everything to finish the level."], "tips": ["Work along each shelf, counter and floor from left to right instead of looking everywhere at once.", "Look for the thing's shape, not its colour: things can be any colour, and the clutter is the same size.", "Things can stand behind others. If something is half covered, its top usually still shows.", "Stuck? Tap Hops: he rings the part of the picture where one thing is, and the level becomes practice."], "faq": [["Is this hidden objects game free?", "Yes. Every level, the daily picture and online play are free, with no download."], ["Do the levels repeat?", "No. Each level is built from its own seed in one of 30 scenes, with other clutter and other things to find each time."], ["Can I play with friends?", "Yes. Online, 2 to 4 people search the same picture; the first to tap a thing gets it, and a wrong tap freezes you for 2 seconds."], ["How do I unlock the other looks?", "Curio Shop and Sticker Market are free from the start; Pencil Pictures opens at level 20. Each look has its own music."]]},
    applegame: {
      intro:
        "Play the Apple Game free online: drag a box over apples whose numbers add up to exactly 10 and they drop out of the crate. You have 2 minutes to pick as many apples as you can, in a crate of 170.",
      howTo: [
        "Press on the crate and drag to draw a box. Every apple whose middle is inside the box is counted.",
        "If the numbers in the box add up to exactly 10, the apples drop out and each one is a point. Any other total does nothing.",
        "A box can hold two apples or ten: 1 + 9, 2 + 3 + 5 and 1 + 1 + 2 + 2 + 4 all work. Empty spaces in a box don't count.",
        "Classic gives you 2 minutes. Relax has no clock and ends when no box can make 10. The Daily is the same crate for everyone, with golden apples worth double.",
      ],
      tips: [
        "Big boxes with many small numbers are worth the most: take them while the small numbers are still next to each other.",
        "Save the easy pairs (9 + 1, 8 + 2) for later; they rarely block anything.",
        "Clearing apples opens gaps, and a box can reach across a gap to pair apples that were far apart.",
        "Tap Hops for Teach me: he outlines a box that makes 10 and reads the sum out.",
      ],
      faq: [
        ["How do you play the apple game?", "Drag a box over apples so the numbers inside add up to exactly 10. Those apples disappear and each one scores a point. Score as many as you can in 2 minutes."],
        ["What is a good score?", "60 apples earns one star, 90 two and 120 three. Clearing the whole crate is very rare."],
        ["Can a box go over empty spaces?", "Yes. Only the apples still in the box are added up, so a box can reach over gaps."],
        ["Can I play against a friend?", "Yes. Challenge a friend online: you both get the same crate, and whoever picks more apples in 2 minutes wins."],
      ],
    },
    reaction: {
      intro:
        "Test your reaction time free online: wait for the screen to turn from red to green, then tap as fast as you can. After five tries you get your average reaction time in milliseconds. Most people land between 200 and 300 ms.",
      howTo: [
        "Tap to start. The screen turns red: keep still and wait.",
        "After a random wait it turns green. Tap (or press any key) the moment you see it.",
        "Tap while it's still red and that try counts as too soon. Five tries make one test, and your average is the result.",
        "Pick a test on the start card: Sight (red to green), Sound (tap when you hear a beep) or Aim (tap a target that pops up somewhere on the screen).",
      ],
      tips: [
        "Watch the middle of the screen, not your finger, and keep your finger resting just above the glass.",
        "Don't try to guess the moment: the wait is different every time, and an early tap costs the whole try.",
        "A computer with a wired mouse or keyboard is usually a few milliseconds quicker than a touch screen.",
        "Sound is quicker than sight for most people. Try both and compare.",
      ],
      faq: [
        ["What is a good reaction time?", "For the Sight test, under 200 ms is very fast, 200 to 250 ms is quick and most people average between 250 and 300 ms."],
        ["Why does my time change from try to try?", "Attention, tiredness and the device all play a part. That's why the test takes the average of five tries rather than the best one."],
        ["Does my phone affect the result?", "A little. Screens and touch panels add a few milliseconds. Compare your times on the same device."],
        ["Can I race a friend?", "Yes. Challenge a friend online: you both get the same five signals at the same moments, and the faster taps win."],
      ],
    },
    wordtiles: {
      intro:
        "Play Word Tiles free online: the classic board word game where you build words like a crossword from seven letter tiles. Lay your tiles in one line so they join the words already on the board, land them on coloured squares to double or triple a letter or the whole word, and use all seven tiles in one turn for a 50 point bonus. Play Hops on Easy, Normal or Hard, pass one phone between two players with your tiles kept hidden, or play 2 to 4 people online with a friend's link. Every word is checked against the dictionary of the page's language, and the bag is shuffled once at the start, the same fair way for everyone.",
      howTo: [
        "Pick Hops' level, 2 players on one device, or Online, and press Play. You get seven tiles; the first word must cover the star in the middle.",
        "Drag tiles from your rack onto the board, or tap a tile and then a square. Tap a tile on the board to take it back. Tiles in one turn go in one row or one column with no gaps.",
        "The play button shows what the move is worth. Press it: every new word you made is checked, scored and your rack is filled up from the bag.",
        "Stuck? Swap some tiles for new ones (while the bag has at least seven) or pass. When the bag is empty and someone plays their last tile, the game ends and the highest score wins.",
      ],
      tips: [
        "Light blue squares double a letter, dark blue triple it, light pink double the word and hot pink triple it. Put your heaviest letter on a letter square that also makes two words.",
        "Short words that run alongside another word score twice: each of your tiles makes a little cross word too.",
        "Keep a good mix on your rack: about three vowels and four consonants. Swap away a rack full of the same letters early instead of waiting.",
        "Don't open a triple word square for the next player. If a move leaves one in easy reach, look for a quieter spot.",
        "Using all seven tiles earns 50 extra points, so keep common letters like E, S and R and build toward a seven letter word.",
      ],
      faq: [
        ["How do you play Word Tiles?", "Take turns making words on a 15 by 15 board from the seven tiles on your rack. Your tiles go in one line and must join the words already there, the first word crosses the centre star, and every word you make must be in the dictionary. Coloured squares multiply the points, and the highest score at the end wins."],
        ["What does the blank tile do?", "There are two blanks in the bag. A blank can be any letter you choose when you place it, but it is worth 0 points."],
        ["How does the game end?", "When the bag is empty and a player uses their last tile, they gain the points left on everyone else's racks and the others lose them. The game also ends after six turns in a row without points, and everyone loses what is left on their rack."],
        ["Which words are allowed?", "Words from the game's word list for the page's language: everyday words and their common forms, at least two letters. Names, abbreviations and rude words are left out."],
        ["Can I play Word Tiles online with friends?", "Yes. Press Online on the start card to make a table and share the link, or use Quick match. 2 to 4 people take turns with 90 seconds each; running out of time passes your turn, and Hops fills any empty seat."],
        ["Is it the same as the famous board game?", "It plays the same way as the well-known crossword board game, with its own board layout, tiles and look made for GameLake. It is free, needs no download and works on phone and computer."],
      ],
    },
    wordchain: {
      intro:
        "Play word chain free online: say a word that starts with the last letter of the word before, never repeat a word and answer within 15 seconds. Play against Hops on Easy, Normal or Hard, pass one phone round 2 to 4 players, or try the Daily: one start word for everyone and 60 seconds to make the longest chain you can.",
      howTo: [
        "Pick Hops' level, or the number of players for the same device, and press Play.",
        "Type a word that starts with the letter shown in red at the end of the last word, then press Enter.",
        "Hops (or the next player) answers with a word that starts with your last letter, and so on.",
        "Run out of time, give up or leave the other side with no word, and the chain is over. Longer words earn bigger seals.",
      ],
      tips: [
        "End your words on letters few words start with, like x, z or a double letter. Hops has to find an answer in 15 seconds too.",
        "Keep a few safe words in mind for common letters like e and s, so you never freeze.",
        "Long words score more, but a short word that ends on an awkward letter can win the game.",
        "On Hard, Hops may play a killer word that almost nothing follows. Think about where your word leaves him.",
      ],
      faq: [
        ["What words are allowed?", "Words from the game's dictionary with at least three letters. Names and repeats don't count."],
        ["Do accents matter?", "No. é counts as e, so café can be followed by a word starting with e."],
        ["What is a killer word?", "A word that no word in the dictionary can follow. On Easy and Normal they are refused so the game stays fair; on Hard anyone can play them."],
        ["Is there a daily challenge?", "Yes. Everyone gets the same start word each day, and you chain alone for 60 seconds. Your points go on the Daily leaderboard."],
        ["Can I play word chain online with friends?", "Yes. Press Online on the start card to make a table and send your friends the link, or use Quick match to meet someone playing in your language. 2 to 4 people take turns; run out of time or give up and you are out, and the last one standing wins. Hops fills any empty seat."],
      ],
    },
    arrowwords: {
      intro:
        "Play Arrow Words free online: a crossword where the clues sit inside the grid. Every clue square points with an arrow at the word it defines, across or down, so you never hunt for numbers in a list. Pick Easy, Medium or Hard (grids of 9, 11 and 13 squares), play the daily grid that is the same for everyone, or race a friend to fill the same grid first. Fans of the French mots fléchés, the German Schwedenrätsel and the Turkish çengel bulmaca will feel at home.",
      howTo: [
        "Tap a blue clue square, or any white square, to pick a word. The arrow shows where the word starts and which way it runs: → across, ↓ down.",
        "Type the answer with the keyboard. The squares of the word turn yellow, and the cursor moves on by itself after each letter.",
        "Tap the same square again, or press Space, to switch between the across and the down word that cross there. Tab jumps to the next word.",
        "Fill every square. When the grid is full the game checks it: wrong letters are crossed in red, and a grid with every letter right is solved.",
      ],
      tips: [
        "Start with the short words: two- and three-letter answers give you letters for the longer words that cross them.",
        "Every letter belongs to a word in each direction it touches, so a letter you are sure of across is a free start for the word down.",
        "On a computer, Check the grid crosses out wrong letters without giving anything away. Use it before you are completely stuck.",
        "Still stuck? Tap Hops' face and he fills in one right letter. The grid then counts as practice and stays off the time boards.",
      ],
      faq: [
        ["What are arrow words?", "Arrow words are crosswords with the clues written inside the grid. Each clue square has an arrow pointing to its answer, across or down. The French call them mots fléchés, Germans Schwedenrätsel, Dutch speakers Zweedse puzzel and Turkish players çengel bulmaca."],
        ["How do you play?", "Pick a clue, follow its arrow and type the word into the squares it points to. Letters cross like in any crossword, so each answer helps with the words around it. Fill every square correctly to finish the grid."],
        ["Is it free?", "Yes. Every grid is free on phone and computer, with no account and no download. Sign in only if you want your times on the leaderboards."],
        ["Is there a new grid every day?", "Yes. The daily grid is a 9 × 9 grid that is the same for everyone that day. You get one go at it, and finishing it keeps your daily streak going."],
        ["How does the race against a friend work?", "Pick Challenge, send the link or use Quick match. You both get the same grid at the same moment, and the first to fill every square correctly wins."],
      ],
    },
    guessfootballer: {
      intro:
        "Play Guess the Footballer free online: a daily football guessing game where one mystery player waits in a scout file and you have 8 guesses to find him. Every name you try comes back with five clues: his nation, his league, his club, his position and the year he was born. Green means the same, amber means close, and arrows tell you whether the mystery player is older or younger. A new player comes out every day for everyone, Unlimited lets you keep going, and PLAY A MATCH puts you against an opponent hunting the same player, where fewer guesses wins.",
      howTo: [
        "Type a footballer's name and pick him from the list. Only players at clubs of the Premier League, LaLiga, Serie A, Bundesliga and Ligue 1 are in the file, so the mystery player plays in one of those leagues.",
        "Read the five tiles. Green with a tick is a match. Amber means close: the same confederation (for nation), born within two years, or a club the mystery player once played for.",
        "The Born tile has an arrow: up means the mystery player was born later than your guess, down means earlier. Use it to narrow the age.",
        "You have 8 guesses. Hops can give you two hints a day: first his shirt number, then the first letter of the name on his shirt. A hinted daily still counts, but only as practice on the board.",
      ],
      tips: [
        "Start with a well-known player from a big league: one guess can tell you the league, the position and roughly the age at once.",
        "Once the league is green, switch to players of that league from different clubs, then use the club tile: amber means he once played there.",
        "Position is either right or wrong, so pick guesses that also test the position you are unsure about.",
        "In a match the clock matters only when you both find him in the same number of guesses: think before every name, not faster.",
      ],
      faq: [
        ["How do you play Guess the Footballer?", "Type any footballer from the five big European leagues and the game shows how close he is to today's mystery player: nation, league, club, position and birth year. Green is the same, amber is close and arrows show whether the answer is older or younger. Find him in 8 guesses."],
        ["Where does the player list come from?", "From Wikidata, the free knowledge base: over 2,000 players with a current club in the Premier League, LaLiga, Serie A, Bundesliga or Ligue 1, best known first. The mystery player is always one of the better-known names."],
        ["What does an amber club tile mean?", "The mystery player played for that club before. The club tile turns green only for his current club."],
        ["Is it free, and who is my opponent?", "It is free on phone and computer with no download. PLAY A MATCH finds an opponent in seconds and you both hunt the same player; Play a friend gives you a code to send to someone you know."],
      ],
    },
    footballbingo: {
      intro:
        "Play Football Bingo free online: a fast football sticker game where a player is called every 7 seconds and you stick him on an album page of 16 slots. Each slot asks for something: a club he has played for, his country, the league he plays in now, his position, the decade he was born in, or a trophy such as the World Cup or the Champions League. Fill the whole page before your 3 lives run out. A new album page comes out every day for everyone, Unlimited pages let you keep going, and PLAY A MATCH puts you against an opponent with the same page and the same pack: the first to fill it wins.",
      howTo: [
        "Open the pack. The LED board shows the sticker being called, its 7-second clock and how many stickers have come out of the 24 in the pack.",
        "Drag the sticker onto a slot he fits, or tap the slot. A club slot counts if he plays there now or played there before; a league slot is the league he plays in now.",
        "A wrong slot tears one of your 3 lives and the sticker stays in your hand, so you can still put him somewhere right. Too slow and he goes back to the bottom of the pack; the second time he's gone for good.",
        "Two swaps send a sticker back at once, for the ones that fit nothing still open. Every right sticker in a row raises your streak (x2 after two, up to x5), and a full page scores a bonus for every life left.",
      ],
      tips: [
        "Fill the narrow slots first: a decade or a position fits many players, but a small club or a trophy fits few. Save the wide slots for the stickers that fit nothing else.",
        "Every slot on the page has at least one player of its own in the pack, so a slot that looks impossible will get its sticker.",
        "A wrong slot keeps the clock running: if you're not sure, a swap costs less than a life.",
        "In a match, speed matters more than score: the first to fill the page wins, so place the obvious stickers at once.",
      ],
      faq: [
        ["How do you play football bingo?", "A footballer is called every 7 seconds and you stick him on a slot of your album page that he fits: a club, a country, a league, a position, a decade or a trophy. Fill all 16 slots before your 3 lives run out."],
        ["Is there a new football bingo every day?", "Yes. The daily album page and its pack are the same for everyone that day, and you get one go at it. Unlimited pages are always open as practice."],
        ["Where do the players come from?", "From Wikidata, the free knowledge base: players with a current club in the Premier League, LaLiga, Serie A, Bundesliga or Ligue 1, best known first. Trophy slots use Wikipedia's lists of World Cup and Champions League winners."],
        ["Is it free, and who do I play against?", "It is free on phone and computer with no download. PLAY A MATCH finds an opponent in seconds with the same page and pack; Play a friend gives you a code to send to someone you know."],
      ],
    },
    goalkeeper: {
      intro:
        "Play Goalkeeper free online: you stand in goal under the floodlights on a rainy night and a line of shooters take their turn at you. Each one runs up differently, and the run-up is your best clue: a long run-up means power, a slow one means a placed shot or a chip, a run at an angle bends the ball away. Dive, catch, scoop a low ball off the grass or tip a top-corner shot round the post. Three goals and your run is over. PLAY finds you an opponent who keeps goal against the very same shots: whoever saves more wins.",
      howTo: [
        "On a phone, hold it sideways and swipe from the keeper towards where the ball is going: the longer the swipe, the further he stretches. A short tap makes him stand big for a shot straight at him.",
        "On a computer, press the arrow keys or W A S D (two together for a corner, for example up and left), click the spot in the goal you want to cover, or press Space to stay big.",
        "You can commit before the ball is struck: he picks his side and goes the moment the shooter kicks it. Wait until after the kick and he goes at once, a little faster when the ball is already close, but only so far.",
        "Two gloves on the ball hold it: a catch, a diving catch or a low scoop. One glove or a fingertip pushes it away. A push past the post or over the bar is still a save.",
        "Every save is worth 100 points; a held ball adds 30, a fingertip save 50 and a top-corner save 50. Saves in a row raise the streak multiplier up to five times.",
      ],
      tips: [
        "Watch the shooter's hips in the last steps. Most of the time they point where the ball goes, but the Trickster's lie: against him, wait for the kick.",
        "Low shots near the post are the hardest to reach. Against the Poacher, go down early rather than late.",
        "Long-range shots wobble and dip at the end. Don't dive on the first sight of the ball: give it a moment.",
        "A ball you can't hold is better pushed wide than back into the middle. Aim your dive a little outside the ball's line.",
        "Daily save has fifteen shots, the same for everyone. Hops can mark where each shot will cross the line, but that turns your run into practice.",
      ],
      faq: [
        ["How do you play the goalkeeper game?", "Swipe (on a phone) or use the arrow keys or a click (on a computer) to dive towards where the shot is going, and tap or press Space to stand big. Save as many shots in a row as you can; three goals end your run."],
        ["Is there a new goalkeeper challenge every day?", "Yes. Daily save gives everyone the same fifteen shots, once a day, and your points go on the daily leaderboard."],
        ["Who do I play against?", "PLAY finds you an opponent who faces exactly the same shots as you; whoever makes more saves wins and the result counts on the Online board. Play a friend gives you a code to send to someone you know."],
        ["Is it free?", "Yes. Goalkeeper is free on phone and computer, with no download and no sign-up needed to play."],
      ],
    },
    footballquiz: {
      intro:
        "Play Football Quiz free online: a penalty shootout where every kick is a question about footballers. The four answers sit in the four corners of the goal; pick the right one and you score, pick a wrong one and the keeper saves it. Questions cover the clubs a player has played for, his country, the league he plays in now, his position, who is the oldest, who plays for a club now, and who has won the World Cup or the Champions League. Take today's ten kicks, or PLAY A MATCH: five kicks each, then sudden death, and on your opponent's kick you dive by answering first.",
      howTo: [
        "Read the question on the panel and tap the answer in the corner you want to shoot into. On a computer you can also press 1 to 4.",
        "You have 8 seconds a kick. A right answer is a goal, a wrong answer or no answer is saved by the keeper.",
        "In a match you take turns. On your opponent's kick the question is theirs: answer it right before they do and you save it. A wrong answer doesn't stop them.",
        "After five kicks each the higher score wins. If it's level, sudden death: one kick each until one scores and the other doesn't.",
      ],
      tips: [
        "Club questions count every club a player has played for in the big five leagues, not just his current one.",
        "For league questions, think of where he plays now: a player who moved last summer belongs to his new league.",
        "On your opponent's kick speed is everything: answer the moment you know it.",
        "Who is the oldest? questions reward a rough sense of age: players who were famous ten years ago are usually the answer.",
      ],
      faq: [
        ["How does the football quiz shootout work?", "Every penalty is a question with four answers in the goal's corners. The right answer scores and a wrong one is saved. In a match you take five kicks each, then sudden death."],
        ["Is there a new football quiz every day?", "Yes. Today's ten kicks are the same questions for everyone, and you get one go a day. Practice shootouts are always open."],
        ["What kind of football questions are there?", "Clubs a player has played for, his country, the league he plays in now, his position, a club's current player, the oldest of four, and World Cup or Champions League winners. Players come from Wikidata (current squads of the five big leagues)."],
        ["Is it free, and who do I play against?", "It is free on phone and computer with no download. PLAY A MATCH finds an opponent in seconds; Play a friend gives you a code to send to someone you know."],
      ],
    },
    gkquiz: {
      intro:
        "Play the General Knowledge Quiz free online: ten questions a day on science, history, geography, art and books, sport, nature, food and space. Every question has four answers and 15 seconds on the clock, a right answer scores 100 points plus up to 50 for speed, and after each one you get a short fact to remember. Today's quiz is the same for everyone and changes at midnight, practice rounds are always open, and PLAY A MATCH puts you against an opponent on the same ten questions.",
      howTo: [
        "Read the question and tap one of the four answers before the clock runs out. On a computer you can also press 1 to 4.",
        "A right answer scores 100 points and up to 50 more for speed. A wrong answer or no answer scores nothing.",
        "After each answer the right one turns green and a short fact appears. Tap Next for the following question.",
        "Once a day Hops can cross out two wrong answers in today's quiz or a practice round. A question you get right with his help scores half.",
      ],
      tips: [
        "Answer the moment you're sure: the speed bonus falls every second, and it adds up over ten questions.",
        "Read all four answers before you tap. Wrong answers are written to look right, such as a neighbouring country or a famous painter of the same time.",
        "Save Hops' help for a topic you find hard: you only get it once a day.",
        "The index on a computer (or the end card on a phone) shows which topics you got right. Play practice rounds on the ones you missed.",
      ],
      faq: [
        ["How does the General Knowledge Quiz work?", "Each day has ten questions from eight topics, with four answers each and 15 seconds to choose. A right answer scores 100 points plus up to 50 for speed, so the best score is 1,500."],
        ["Is there a new quiz every day?", "Yes. Today's ten questions are the same for everyone and change at midnight your time. The 200 questions are walked in a new order each lap, so you won't see one again for weeks."],
        ["Can I play general knowledge questions with a friend?", "Yes. Play a friend gives you a code and a link; you both get the same ten questions, even if you play in different languages, and the most points win. PLAY A MATCH finds you an opponent in seconds."],
        ["Who writes the questions?", "They are written for GameLake and checked against standard references, with a short fact for every answer. Each question exists in all twelve languages of the site."],
      ],
    },
    footballgrid: {
      intro:
        "Play Football Grid free online: a football tic tac toe where every square is a question. Each row and each column is a country, a club or a feat such as winning the World Cup, and you name a footballer who fits both. A new grid comes out every day for everyone, the rarer your answers the better your score, and PLAY A MATCH puts you against an opponent in a 1v1 where three squares in a row wins.",
      howTo: [
        "Tap an empty square. The badges at the top of its column and the start of its row tell you what the player needs: a club in its kit colours, a country flag, or a trophy for a feat.",
        "Type a name and pick him from the list. A player counts when he played for the club (at any time in his career), represents the country, or won the trophy.",
        "The daily grid gives you twelve guesses for nine squares: a wrong name uses a guess, and each player can only be used once.",
        "PLAY A MATCH finds an opponent. You take turns: tap a free square and name a player to claim it. A wrong name or 20 seconds of silence passes the turn, and three squares in a row (or the most squares) wins.",
      ],
      tips: [
        "Start with the square you know best. Every square you fill opens the grid up, and you keep spare guesses for the hard ones.",
        "Think of players who moved around: one well-travelled striker can fit two clubs or a club and a country at once.",
        "Rarity is the share of players who picked the same name. A famous answer is safe; a forgotten one scores better.",
        "In a match, the middle square sits in four lines: take it early, and block a square your opponent needs before chasing your own.",
      ],
      faq: [
        ["How do you play football tic tac toe?", "Each square sits where a row meets a column. Name a footballer who fits both: for example a Brazilian who played for Real Madrid. In the daily grid you fill all nine squares; in a match two players take turns claiming squares, and three in a row wins."],
        ["Where does the player list come from?", "From Wikidata and Wikipedia's lists of World Cup and Champions League winners: over 23,000 footballers who played for the 48 biggest clubs. If a name is missing, the list only has players of those clubs."],
        ["What does the percentage mean?", "It shows how many of today's players picked that footballer for that square. 5% or less is marked rare, and your rarity score adds up every square (100 for a missed one): lower is better."],
        ["Is it free, and who is my opponent?", "It is free on phone and computer with no download. PLAY A MATCH finds you an opponent in seconds, and Play a friend gives you a code to send to someone you know."],
      ],
    },
    colorlines: {
      intro:
        "Play Color Lines free online: move glass balls around a 9 × 9 board and line up five or more of one colour in a row, a column or a diagonal to clear them and score. Every move that clears nothing lets three new balls in, so the board slowly fills up. Plan your lines, keep the middle open, and see how long you can last. Pick Easy, Normal or Hard, play the daily board that is the same for everyone, or challenge a friend to 75 moves with exactly the same balls.",
      howTo: [
        "Tap a ball to lift it, then tap an empty cell. The ball rolls there only if a path of empty cells joins the two (up, down, left or right, never diagonally).",
        "Line up five or more balls of the same colour in a row, column or diagonal. They clear at once and score points; longer lines and crosses score more.",
        "If your move clears nothing, the three balls shown under Next drop onto random empty cells. A move that clears a line brings no new balls.",
        "The game ends when the board is full. Easy uses five colours, Normal six and Hard seven: fewer colours make lines easier to build.",
      ],
      tips: [
        "Keep the centre of the board open. Balls stuck in corners are hard to move, while open space in the middle gives every ball a way through.",
        "Build two or three lines at once, each one or two balls short. When the next balls arrive one of them usually finishes a line.",
        "Look at the Next three before you move: if a colour you are building is coming, leave room for it near your line.",
        "Stuck? Tap Hops' face. He lifts a ball and rings the cell to send it to, but the game then counts as practice and stays off the boards.",
      ],
      faq: [
        ["How do you play Color Lines?", "Move one ball per turn to any empty cell it can reach through empty cells. Five or more of one colour in a straight line, across, down or diagonally, clear and score. Each move that clears nothing adds three new balls, and the game ends when the board is full."],
        ["How are points scored?", "Five balls in a line give 10 points, six give 12, seven 16, eight 22 and nine 30. Clearing a cross, two lines at once, counts every ball in both lines together."],
        ["Is Color Lines free?", "Yes. It is free on phone and computer, with no account and no download. Sign in only if you want your best scores on the leaderboards."],
        ["How does the Challenge work?", "You and a friend get the same seed, so the same balls arrive in the same places for the same board. Each of you plays 75 moves and the higher score wins. Send the link or use Quick match."],
      ],
    },
    colorbynumber: {
      intro:
        "Play Color by Number free online: pick a colour, fill in every square with its number and watch the picture appear. 25 pictures drawn for GameLake in three sizes, a new picture every day, and a mode where up to four friends paint the same picture together.",
      howTo: [
        "Pick a size on the start card (20, 32 or 48 squares a side) and a picture from the gallery, or press Start painting.",
        "Tap a colour. Its squares light up in a soft tint so you can find them.",
        "Tap a square with that number to paint it, or drag across a whole patch. Only squares with the right number take the colour.",
        "When a colour is finished the next one is picked for you. Paint every square to finish the picture.",
      ],
      tips: [
        "Drag along rows: a single sweep paints every matching square under your finger and skips the rest.",
        "Pinch, scroll or use the + and - keys to zoom in on the big 48 × 48 pictures; number keys 1 to 9 pick colours.",
        "Stuck on the last few squares? Tap Hops: he points at the nearest one and brings it into view.",
        "Your progress is saved on every picture, so you can leave one half done and come back later.",
      ],
      faq: [
        ["How does color by number work?", "Every square of the picture has a number, and every number is a colour in the list. Pick a colour, paint all the squares with its number, and the picture appears as the colours fill in."],
        ["Is it free?", "Yes. Every picture and every size is free, with no account and no download, on phone or computer."],
        ["Can I paint with friends?", "Yes. Choose Paint together, send the link, and up to four people paint one picture at once, each with a brush and a cursor the others can see. Hops paints along in empty seats."],
        ["Is there a picture of the day?", "Yes. Everyone gets the same picture each day at the Normal size. Finish it to keep your daily streak going."],
      ],
    },
    stop: {
      intro:
        "Play the categories game free online: one letter, eight categories, and a race to fill them all. Write a country, a city, an animal and more that start with the letter, then hit STOP before anyone else. Play Hops on Easy, Normal or Hard, try the daily letter, or play 2 to 8 friends online.",
      howTo: [
        "Pick Hops' level and press Play. A letter spins up on the gold tile.",
        "Write one answer per category that starts with that letter. A green tick means it starts right.",
        "When all eight are filled, press STOP. Everyone else gets three seconds to finish their word.",
        "Then the answers are compared: an answer nobody else had scores 10, one you share scores 5, an empty or wrong one 0. Five letters make a game.",
      ],
      tips: [
        "Fill the easy categories first (first names, countries, animals), then come back for the hard ones.",
        "Unusual answers score double: Morocco beats Mexico when everyone writes Mexico.",
        "Keep an eye on the others: if someone is close to eight, write something in every line rather than the perfect word.",
        "Colours and things at home are short lists for some letters. Shades count: magenta, mint, mustard.",
      ],
      faq: [
        ["How do you play the categories game?", "A letter is drawn, and everyone writes a word for each category that starts with it: country, city, animal, name and so on. The first to fill all of them calls STOP, and unique answers score the most."],
        ["Is this the same as Scattergories?", "It is the classic pencil-and-paper game that Scattergories was made from, also called Stop, Stadt Land Fluss, Petit Bac or Name Place Animal Thing. Our version is free and needs no dice or cards."],
        ["What if my answer isn't accepted?", "Hops checks answers against his notebook of words. If yours is real but missing, tap Count it: it scores, and that game becomes practice so the leaderboard stays fair."],
        ["Can I play with friends online?", "Yes. Press Online on the start card and send the link. 2 to 8 people get the same letter, nobody sees the others' words until the pens are down, and anyone can strike an answer the table doesn't believe. Hops fills empty seats."],
        ["Is there a daily challenge?", "Yes. Everyone gets the same letter and categories each day, with 90 seconds to fill them alone. Your points go on the Daily leaderboard."],
      ],
    },
    yutnori: {
      intro:
        "Play Yut Nori free online, the Korean board game everyone plays at Seollal (Lunar New Year). Throw four wooden sticks, move your four pieces round the 29-spot board and bring them all home before the others. Play Hops on Easy, Normal or Hard, take turns with 2 to 4 players on one device, or play friends online.",
      howTo: [
        "Press Throw the sticks. The flat sides that land face up give the move: Do 1, Gae 2, Geol 3, Yut 4 (all four) and Mo 5 (none). The marked stick alone is Back-do: one step back.",
        "Yut and Mo throw again, so a turn can bank several throws. Use them in any order: pick a throw, then tap the piece to move. On a phone the first tap shows where it lands, the second moves it.",
        "Land on a rival's piece to send it back to the start and throw again. Land on your own piece to stack them (업기): they move together from then on.",
        "Stop exactly on a corner and that piece takes the shortcut through the middle next time. Pass the start corner and the piece is home. First with all four pieces home wins.",
      ],
      tips: [
        "Stopping on the first corner (5 spots) is the best throw in the game: the diagonal through the middle cuts the trip from 20 spots to 11.",
        "Stacks are fast but risky. One catch sends every piece in the stack back to the start.",
        "Save Back-do for a piece just past the start: one step back puts it on the start corner, one step from home.",
        "With several throws banked, use the big one on a piece that reaches a corner, and keep small throws for catching.",
      ],
      faq: [
        ["How many pieces does each player have?", "Four. Your pieces wait beside the board until a throw brings them on."],
        ["What is Back-do?", "When only the marked stick lands flat side up, the throw is Back-do: move one piece one step back. With no piece on the board, it does nothing."],
        ["Can I play with friends?", "Yes. Up to four players can take turns on one device, or play online: invite friends or use quick match, and Hops fills any empty seats."],
        ["Is it fair?", "Every throw is random. Online, the table throws the sticks, so nobody can pick a throw."],
      ],
    },
    shogi: {
      intro:
        "Play shogi free online, the Japanese form of chess. Each side has a king, two golds, two silvers, two knights, two lances, a rook, a bishop and nine pawns on a 9 by 9 board. What makes shogi different: pieces you capture change sides and can be dropped back onto the board. Play Hops on Easy, Normal or Hard, two players on one device, or a friend online.",
      howTo: [
        "Pick Hops' level and press Play. You are sente (▲) and move first from the bottom.",
        "Tap one of your pieces: green squares show where it can go. Tap one to move there.",
        "Captured pieces go to your stand (komadai). On your turn, tap one there and then any empty square to drop it.",
        "When a piece moves into, within or out of the far three rows, you may promote it: the board asks. Pawns, lances and knights that would have no move left must promote.",
        "Checkmate the king to win. You can't leave your king in check, have two unpromoted pawns on one file, or checkmate with a pawn drop.",
      ],
      tips: [
        "Build a castle: move your king to one side behind golds and silvers before you attack.",
        "The rook and bishop are your strongest pieces; promoted they become the dragon and the horse, which also move one square in every direction.",
        "A piece in hand is often worth more than one on the board: it can be dropped right where it hurts.",
        "Use Hint while you learn: Hops shows a good move and says why. Take back undoes your last move.",
      ],
      faq: [
        ["How is shogi different from chess?", "Captured pieces come back as your own (drops), most pieces promote in the far three rows, and there is no castling or stalemate: a side with no legal move has lost."],
        ["What does promotion do?", "Pawn, lance, knight and silver move like a gold once promoted. The rook adds one diagonal step (dragon) and the bishop one straight step (horse). Gold and king never promote."],
        ["What is nifu?", "You may not have two unpromoted pawns of your own on the same file, so a pawn can't be dropped onto a file where you already have one."],
        ["What happens if the same position repeats?", "Four times the same position is sennichite, a draw, unless one side gave check with every move: then that side loses."],
      ],
    },
    go: {
      intro:
        "Play Go free online, the ancient board game of territory. Two players take turns placing black and white stones on the points of the grid; stones never move, but a group with no empty points next to it is captured. Surround more of the board than your opponent to win. Play on a 9×9, 13×13 or 19×19 board against Hops on Easy, Normal or Hard, with two players on one device, or with a friend online.",
      howTo: [
        "Pick a board size and Hops' level, then press Play. You are Black and move first.",
        "Tap a point to place a stone (on a phone the first tap shows it, the second places it).",
        "The empty points next to a group are its liberties. Fill the last liberty of a group and it is captured: the stones go into your bowl as prisoners.",
        "You may not play a stone that would have no liberties unless it captures, and you may not retake a single stone straight back (ko): play elsewhere first.",
        "When nothing big is left, pass. Two passes in a row end the game: territory plus prisoners counts, and White gets 6.5 points of komi for moving second.",
      ],
      tips: [
        "Start in the corners, then the sides: walls of stones make territory most cheaply there.",
        "Keep your groups connected and give each one room for two separate eyes: a group with two eyes can never be captured.",
        "Before attacking, count liberties. The side with more liberties usually wins a capturing race.",
        "Use Hint while you learn: Hops marks a good point and says why. Take back undoes your last move. Start on 9×9.",
      ],
      faq: [
        ["How do you win at Go?", "Have more points at the end: the empty points your stones surround (territory) plus the stones you captured. White adds 6.5 points of komi, so there are no ties."],
        ["What is ko?", "When a single stone captures a single stone and could be taken straight back, the other player must play somewhere else first. This stops the game from repeating forever."],
        ["Which board size should I start on?", "9×9 takes about ten minutes and teaches the rules fast. 13×13 is a good next step, and 19×19 is the full board that tournaments use."],
        ["How are dead stones counted?", "When both players pass, GameLake counts the board for you: stones that can't escape are taken off as prisoners and their points count as territory. The end screen shows each side's territory and the dead stones."],
      ],
    },
    janggi: {
      intro:
        "Play Janggi free online, the Korean form of chess. Each side has a general in a palace, two guards, two elephants, two horses, two chariots, two cannons and five soldiers on a board of 9 by 10 points. Trap the other general before yours is caught. Play Hops on Easy, Normal or Hard, two players on one device, or a friend online.",
      howTo: [
        "Pick Hops' level and your setup (which side your horses and elephants start on), then press Play. Green (Cho) moves first.",
        "Tap one of your pieces: dots show where it can go, and a ring marks a piece you can take. Tap a dot to move.",
        "The general and guards stay inside the palace and move one point along its lines, diagonals included. The chariot moves any distance in a line. The cannon must jump exactly one piece, and never another cannon.",
        "Horses move one point straight and one diagonal; elephants one straight and two diagonal. A piece on the way blocks them. Soldiers move forward or sideways.",
        "Checkmate wins. If you are not in check you may pass. If the generals face each other on an open file, the next move must break it, or the game is decided on points.",
      ],
      tips: [
        "Your chariots are your strongest pieces: open their files early and bring them to the middle.",
        "A cannon needs a screen. Keep a piece in front of it to attack, and take away the screen when an enemy cannon aims at you.",
        "Watch the palace diagonals: chariots, cannons and soldiers can use them to break in.",
        "Trade pieces when you are ahead on points; Red (Han) starts 1.5 points up for moving second.",
      ],
      faq: [
        ["Is Janggi the same as Chinese chess?", "They share an ancestor and most pieces, but in Janggi there is no river, the cannon must always jump to move, elephants move farther, and the general starts in the middle of the palace."],
        ["What are the points?", "Chariot 13, cannon 7, horse 5, elephant 3, guard 3, soldier 2. Red adds 1.5 for moving second, so there are no ties."],
        ["Can I pass a turn?", "Yes, when you are not in check. If both sides pass in a row, the game ends on points."],
        ["What is bikjang?", "When the two generals face each other on a file with nothing between them. The other side must break it on the next move; if they don't, the game ends on points."],
      ],
    },
    armory: {
      intro:
        "Play Armory Range free online: a first-person gun game where you build an armory and clear a shooting range of crew. Buy guns, drop a gun on its twin to upgrade it, and climb from a small pistol to scoped rifles, a belt-fed machine gun and a minigun: 16 models in three series, then stars without end. On the range the gun fires by itself while your crosshair is on a target, so the skill is in where you aim and when you reload. Headshots pay double, kill streaks multiply your coins, and the supply box drops a free gun every few minutes. No download, and it plays on a computer or a phone.",
      howTo: [
        "Press Play to start the next mission. Crew walk in through the doors and take cover behind the crates and barrels.",
        "Aim with the mouse, or drag a finger on a phone. The gun fires on its own while the crosshair is on someone; a click or a held mouse button fires too.",
        "Each crew member's ring fills before they shoot at you. Take down the one whose ring is nearly full first, and keep your HP bar above zero until the whole crew is down.",
        "Press R (or Reload on a phone) to reload. Press again while the bar is in the gold mark for a perfect reload: a full magazine at once and more damage until it runs out.",
        "Open the Armory (the button at the top, or E) to buy guns. Drop a gun on its twin to make the next tier, and tap a gun to put it in your hand. Every gun in the rack earns coins too.",
        "The Ammo tab sells Heavy Rounds, Extended Mags, Quick Hands and Hollow Tips. Clear missions for coins and up to three stars, and replay any mission you have beaten.",
      ],
      tips: [
        "Aim for the head. A headshot does double damage, and a headshot kill pays double coins.",
        "Keep a streak going: every three kills without being hit adds to your coin multiplier, up to ×2.5.",
        "Upgrade a pair before you buy again. Prices climb with every gun you buy, while a merge costs nothing.",
        "Open the supply box as soon as it shakes: it gives a free gun, sometimes one tier higher than the shop's.",
        "Shields block body shots. Wait for the head, or switch to a sniper for those.",
        "With a sniper, a headshot that kills zooms the range in; a one-shot headshot slows time for a moment.",
        "Reload between waves, not in the middle of a fight, and try for the gold mark every time.",
      ],
      faq: [
        ["Is Armory Range free?", "Yes. It runs in your browser on gamelake.com with no download and no sign-up, on a computer, tablet or phone."],
        ["How do I upgrade a gun?", "Drop a gun on another gun of the same tier in the Armory. The pair becomes one gun of the next tier, with more damage and more coins a second."],
        ["How many guns are there?", "Sixteen models, from the Pip pistol to the Spinner minigun, each in three series: Field, Mk II with a gold ring and Mk III with a cyan ring. Past the 48th tier, guns earn stars."],
        ["Do I keep coins when I fail a mission?", "Yes. Every kill pays at once and you keep it, win or lose. Clearing a mission adds a bonus and up to three stars."],
        ["Does it earn while I'm away?", "Yes. Your rack keeps earning at half its rate for up to two hours while the game is closed."],
        ["Do I have to keep clicking to shoot?", "No. The gun fires on its own while the crosshair is on a target, so you can focus on aiming, headshots and reloading."],
        ["Can I play against a friend?", "Yes. Challenge a friend gives you both the same crew and the same loaner gun for two minutes; kills, headshots and a fast, healthy clear decide who wins."],
      ],
    },
    riftpatrol: {
      intro:
        "Play Rift Patrol free online: a light-gun rail shooter where monsters pour through rifts torn open all over a city. The camera carries you through two maps stop by stop and swings round to wherever they come from: a rift in the road, a doorway, a back alley, a container yard, a warehouse, or a hole in the sky that drops an imp right at your feet. You aim and shoot. When a monster is about to strike, the camera punches in on it in slow motion and a sight closes on it, green, then yellow, then red; shoot it before the sight locks. Clear a stop and its rift snaps shut, and the camera moves on. Headshots fill Rift Rush, which slows time for a few seconds. Map 1, Downtown, ends with the Brute King; jump through his rift to Map 2, the Harbour, and the Deep King on the pier. Endless mode loops both maps with waves that keep growing, and makes you stronger as they do. No download, and it plays on a computer or a phone held sideways.",
      howTo: [
        "Press Play for the story, or Endless for waves that never stop. The camera walks up South Street to the first rift.",
        "Aim with the mouse and click to shoot, or tap where you want to shoot on a phone. You have six rounds: press R, right click or the Reload button to reload.",
        "When a monster stops to strike, a sight appears around it and shrinks, green to yellow to red. Shoot it before the sight locks, or it hits you and you lose a life. You have five.",
        "Casters throw fireballs and imps far away throw rocks: shoot them out of the air. Brutes take six hits, or three to the head.",
        "When every monster at a stop is down, its rifts close and the camera turns to the next place they come from. Clear a stop fast for a bigger bonus.",
        "In Civic Square the Brute King steps out of a red rift. When he raises his mace, shoot his glowing eyes twice to stagger him, and drop the imps he calls. Beat him and you jump through his rift to the Harbour, where the Deep King waits at the end of the pier.",
        "In Endless every stop is a wave, bigger and faster than the last. Every third wave gives you a perk: more damage, a quicker reload or a life back.",
      ],
      tips: [
        "Aim for the head: a headshot does double damage, pays double and fills Rift Rush.",
        "Watch the sights: shoot whoever's sight is reddest first, not whoever is nearest.",
        "Keep hitting: every five hits in a row raise your multiplier, up to ×5. A miss or a hit on you resets it.",
        "When a tear opens in the sky, an imp is about to land right in front of you.",
        "Reload while the camera moves between stops, not when a sight is red.",
        "Monsters behind cars step out to get a clear swing at you: wait for them to show instead of shooting the car.",
      ],
      faq: [
        ["Is Rift Patrol free?", "Yes. It runs in your browser on gamelake.com with no download and no sign-up, on a computer, tablet or phone."],
        ["What do the sights around the monsters mean?", "The monster is about to strike. The sight starts wide and green, closes in through yellow and turns red just before the hit. Shoot it before it locks."],
        ["How do I close a rift?", "Shoot every monster that comes through it. When a stop is clear its rift snaps shut and the camera moves on; the quicker you clear it, the bigger the bonus."],
        ["How do I beat the Brute King?", "Shoot his glowing eyes while he raises his mace: two eye hits stagger him and stop the slam. Drop the imps he calls between swings."],
        ["What is Endless mode?", "Waves at every stop of both maps, on and on. They grow in number and speed; every third wave makes you stronger with more damage, a quicker reload or a life back. The leaderboard ranks the wave you reach."],
        ["Can I play on a phone?", "Yes. Hold the phone sideways and tap to shoot; the Reload button sits at the bottom right."],
      ],
    },
    scribble: {
      intro:
        "Play Scribble Scuffle free online: a drawing game where your doodle fights for you. You get 20 seconds to draw a fighter on paper, and then it comes to life and brawls on its own against a rival doodle. How you draw decides how it fights: closed shapes become a solid body, loose lines become floppy arms and legs, pointy corners hit harder and more ink means more HP but a slower fighter. Beat rivals in a row on the ladder, take on a boss, try the daily drawing or start a party brawl. No download, in your browser on a computer or a phone held sideways.",
      howTo: [
        "Press Play. The 20-second clock starts with your first line, so take a look at the empty page before you draw.",
        "Start with one big closed shape: that is your fighter's body. Add lines for arms and legs, a head on top and anything else you like. Every part has to touch the body, or it falls off when the fight starts.",
        "Press Ready when you are happy, or wait for the clock. Your doodle wakes up and fights the rival on its own, and the last one standing (or the one with more HP when time runs out) wins.",
        "During the fight you can still draw on the page to drop scribbles into the arena; the line at the top shows how many you have left. Careful: they can land on your own fighter too.",
        "Win and the next rival comes in; every few rivals one is a boss. Lose and your streak ends. Every fighter you draw is saved in the stampbook with its wins and losses, so you can send a favourite into a later fight.",
      ],
      tips: [
        "A compact body with short, pointy limbs usually beats one long wobbly line.",
        "Big flat shapes on the sides become wings. Try them against fighters with no legs.",
        "More ink gives more HP but makes your doodle slower and heavier. A tiny zippy doodle can dodge a big one.",
        "Check that every part touches the body before you press Ready: a spike that floats free just falls on the floor.",
        "Your own spikes can poke you. Keep sharp corners pointing outward, away from the body.",
        "Stuck for an idea? Tap Hops while you draw for a drawing tip.",
      ],
      faq: [
        ["How does my drawing become a fighter?", "The game reads your strokes and splits them into parts: the biggest closed shape is the body, and lines joined to it become arms, legs, wings, weapons or a head depending on where they sit. Each part swings on its own, but your drawing keeps its shape."],
        ["Does the size of my drawing matter?", "Yes. Bigger drawings with more ink get more HP and more weight, but they move more slowly. Small drawings are quicker and harder to hit."],
        ["What is the stampbook?", "Your collection of fighters. Every doodle you draw lands there with its wins and losses, and you can tap a stamp to fight with it again. With a GameLake account it follows you to other devices."],
        ["What is the daily drawing?", "Each day there is a drawing to try, such as something with wings or something with no legs at all. Draw a fighter that fits and win with it."],
        ["Can I play with friends?", "Yes. Invite a friend sends a link or a code, and up to six people can draw at the same time and fight it out. Empty seats in a party brawl get a doodle, and the last doodle standing wins."],
        ["Can I play on my phone?", "Yes. Turn your phone sideways: the paper needs the width. Draw with your finger and use full screen for the most room."],
      ],
    },
    hardest: {
      intro:
        "Play The Hardest Game free online: a top-down dodge game where you steer a red cube from the green start pad to the gold finish while blue orbs sweep the floor on fixed patterns. Take every coin, rest on the green pads and count your fails across 40 levels in four worlds. Is it the hardest game in the world? Clear the Storm world and tell us. No download, and it plays on a computer or a phone.",
      howTo: [
        "Pick a world and a level on the start card and press Play. Each level you clear opens the next, and the first level of a world opens the world.",
        "Move with the arrow keys or WASD. On a phone, put your finger down anywhere and drag the way you want to go; the cube moves while you hold and stops when you let go.",
        "Touching a blue orb is a fail: you go back to the last green pad you reached, and the coins you took since then go back too. A red ghost cube marks the spot.",
        "Take every gold coin, then reach the gold finish to clear the level. Press R or the restart button in the bar to start the level again at any time.",
      ],
      tips: [
        "Watch before you move. Every orb repeats the same path at the same speed, so a gap that opens once will open again.",
        "Stand still on a green pad until the orbs line up the way you want, then go in one smooth run.",
        "Take a coin and head straight back to a safe pad: coins are kept only once you reach a pad with them.",
        "Follow an orb along its lane instead of meeting it head on. The spot just behind an orb is the safest place there is.",
        "Use the ghost cubes. A cluster of them shows exactly where your timing is off.",
        "Diagonal moves are not faster than straight ones, so cut corners only when it shortens the way.",
        "Stuck? Teach me sends Hops' ghost through the level beside you. Follow it once, then try alone; that run stays off the leaderboard.",
      ],
      faq: [
        ["Is the game really fair?", "Yes. The orbs move on fixed patterns that depend only on time, never on where you are. Every level was cleared by a test player that may be a little early or late on every move, so each one can be beaten by skill alone."],
        ["Do fails cost anything?", "No. Fails are counted, not punished. Clearing a level with no fails earns three stars, with up to three fails two stars, and otherwise one."],
        ["How many levels are there?", "Forty levels in four worlds of ten: Patrol (lanes of orbs), Clockwork (wheels, spirals and rings), Labyrinth (walls, corridors and guards) and Storm (faster and busier, everything at once)."],
        ["Is this the World's Hardest Game?", "No. The Hardest Game is GameLake's own game in the same spirit, with its own 40 levels, look and Teach me ghost."],
        ["Can I play it on my phone?", "Yes. Hold your phone upright and the level turns so the start is at the bottom; drag anywhere on the screen to steer."],
        ["What is the leaderboard?", "The board counts your stars over every level you have cleared, so fewer fails on more levels climbs it."],
      ],
    },
    lanternnight: {
      intro:
        "Play Lantern Night free online: an idle clicker game about chain reactions, in a 3D canal town on festival night. The town starts dark, with a few paper lanterns on a string and one post lantern on the quay. Tap a lantern and its glow lights every lantern within reach; those light the lanterns near them, and the flame runs on. Every lantern lit pays light, and each one in a chain pays a little more than the one before, so one well-placed tap can be worth more than a hundred quick ones. Spend light on more lanterns, a longer glow and lamplighters who keep lighting while you are away. Long chains send sky lanterns up, and when the sky is full the festival moves to a new town: Harbour Night, Mountain Steps or Canal Maze. No download.",
      howTo: [
        "Press Play and tap a lantern. Its glow lights the lanterns next to it, and they light the next ones: the count of a chain shows over the town.",
        "Open the Lanterns tab in the dock at the bottom and buy paper lanterns. Each one goes on the strings next to the others, so chains grow longer. Post lanterns, bridge lights, river lanterns, kite lanterns and great lanterns open as you gather light.",
        "A lit lantern burns for a few seconds, then it goes dark and can be lit again. A lantern that is still lit passes the flame on but pays nothing.",
        "The Town tab makes every lantern better: Longer glow reaches further (a gap of one missing lantern splits a chain in two), Brighter paper multiplies all light, Slow burn keeps them lit longer and Festival drum makes long chains pay more.",
        "The Helpers tab hires lamplighters. They light a lantern every few seconds on their own, and they keep working at half speed for up to eight hours while you are away.",
        "Chains of 40 or more lanterns send a sky lantern up and pay a quarter more. The festival meter at the top fills as you gather light; when the sky is full, tap Next festival and pick the next town.",
      ],
      tips: [
        "Tap a lantern at the end of a string, not in the middle: the chain is the same, but you can watch it run.",
        "When two groups of lanterns don't link, one step of Longer glow often joins them into one big chain. That is usually worth more than more lanterns.",
        "Wait for the lanterns to burn down before you tap again: tapping a lit group pays nothing.",
        "Hire a lamplighter early. Even one keeps your town paying while you read the shop.",
        "Kite lanterns reach three times as far: they carry a chain over the water to the other bank.",
        "Stuck? Tap Hops: Teach me rings the lantern that starts the longest chain, or lights up the buy that pays back fastest.",
      ],
      faq: [
        ["What is an idle clicker game?", "A game where you start by tapping, then spend what you earn on things that keep earning by themselves, so it keeps going while you are away. In Lantern Night the money is light, and what you build is a town full of lanterns."],
        ["How do chains work?", "Every lantern has a reach. A lit lantern lights every dark one within its reach, one after another, so one tap can run through the whole town. Each lantern in a chain pays a little more than the one before."],
        ["What do I keep when the festival moves on?", "A lasting bonus of +50% light for every festival finished, your lantern book and your records. Light, lanterns and upgrades start over in the new town, which has a new layout."],
        ["What is the lantern book?", "Long chains of 20 lanterns or more sometimes find a lantern design. There are 30 to find, and each adds 3% light for good."],
        ["Does it keep going when I close the game?", "Yes, if you have lamplighters: when you come back they have lit lanterns at half speed for up to eight hours (longer with Long night)."],
        ["Where is my progress saved?", "In this browser every few seconds, and on your GameLake account if you have one, so you can carry on from another device."],
        ["Can I play against a friend?", "Yes. Challenge a friend gives you both the same town for three minutes; whoever gathers the most light wins."],
      ],
    },
    candycounter: {
      intro:
        "Play Candy Counter free online: an idle clicker game in a sweet shop. You start with a corner stall and an empty counter. Tap the counter to pull sugar, spend it on candy machines that make sugar by themselves, and grow the stall into a sweet shop, a candy store, a confectionery and finally an emporium. Each machine has its own flavour, and machines standing side by side make a mix: strawberry next to lemon is pink lemonade, chocolate next to mint is mint chocolate. Drag the machines along the counter to find all 21 mixes, serve customers' orders, start Rush hour, then open a shop in a bigger town with sugar stars that last for good. No download, and the machines keep working while you are away.",
      howTo: [
        "Press Play and tap the counter: every tap pulls sugar. Space or Enter on a keyboard does the same.",
        "Open the Machines tab in the dock at the bottom and buy the taffy hook. It makes sugar every second. Buying it again raises its level; every 25 levels it doubles.",
        "Each stage of the shop has room for more machines: two at the corner stall, four at the sweet shop, five at the candy store and seven at the confectionery.",
        "Machines next to each other make a mix, and both make more. Drag a machine left or right along the counter to change its neighbours. The chips on the counter show each mix and how much it multiplies.",
        "The first time two flavours stand together, the mix goes in the recipe book: +4% sugar for good, in every shop you open.",
        "Now and then a customer asks for a mix. Put those two flavours side by side and tap Serve before the bar runs out.",
        "Rush hour fills as you play. Start it for five times the sugar for 30 seconds. At the emporium you can open a shop in a bigger town for sugar stars (+50% sugar each, for good).",
      ],
      tips: [
        "Put your biggest machine between the two flavours that mix best with it: a machine counts the mixes on both of its sides.",
        "Chocolate with orange and chocolate with mint are the strongest mixes. Vanilla mixes well with nearly everything.",
        "Try new pairs early. Every mix in the recipe book is +4% sugar for good, even after you move the machines apart again.",
        "Save Rush hour for just after a big buy, when your machines make the most.",
        "Orders pay well: when one comes in, move one machine, serve, and move it back if you like.",
        "Stuck? Tap Hops: Teach me shows the machine to move and where, the order to serve or the buy that pays back fastest.",
      ],
      faq: [
        ["What is an idle clicker game?", "A game where you start by tapping, then spend what you earn on things that keep earning by themselves, so it keeps going while you are away. In Candy Counter the money is sugar and what you build is a sweet shop."],
        ["How do mixes work?", "Every machine has a flavour. Two machines side by side on the counter make a mix, and both of them make more: from ×1.25 for a mild mix up to ×2 for chocolate orange or mint chocolate. A machine in the middle counts the mixes on both sides."],
        ["How many mixes are there?", "21: every pair of the seven flavours (strawberry, lemon, orange, blueberry, vanilla, chocolate and peppermint). The recipe book shows the ones you have found."],
        ["What do I keep when I open a new shop?", "The sugar stars, the recipe book and the shop upgrades. Sugar and machines start over, and the new shop grows faster."],
        ["Does it keep going when I close the game?", "Yes. When you come back your machines have made sugar at half speed for up to eight hours (longer with Sugar sacks)."],
        ["Where is my progress saved?", "In this browser every few seconds, and on your GameLake account if you have one, so you can carry on from another device."],
        ["Is the game the same for everyone?", "Yes. Prices, orders and rush hour follow fixed rules; nothing changes based on how much or how often you play."],
      ],
    },
    starseed: {
      intro:
        "Play Starseed free online: an idle clicker game in a real-looking 3D star system. You start as a small red dwarf. Tap anywhere and your star pulls in stardust; spend it on worlds that mine stardust by themselves, and watch your star grow into a yellow star, a white star and a blue giant. Drag the worlds' orbits into resonance so they multiply each other, tap the star as they line up for a ×10 flare, catch comets for boosts, and go supernova to start a bigger star with starseeds that last for good. The planets wear real maps of Mars, Earth, Saturn, Jupiter and Neptune. No download, and your worlds keep working while you are away.",
      howTo: [
        "Press Play and tap anywhere on the system: every tap pulls stardust into your star. Space or Enter on a keyboard does the same.",
        "Open the Worlds tab in the dock at the bottom and buy a rocky world. It mines stardust every second. Ice worlds, ringed worlds, deep worlds, ocean worlds and gas giants open as the star grows. A moon doubles the world it circles.",
        "Drag a world in or out along its orbit. When two neighbouring orbits lock into 2 : 1 or 3 : 2, the orbit turns gold and everything you make is multiplied. The Resonance panel shows each pair.",
        "Worlds in tune line up every 90 seconds. Tap the star right as they do for a ×10 flare (×3 if you are a little early or late).",
        "Tap comets as they cross the system: each pays a burst of stardust and sometimes drops a boost.",
        "The Star tab grows the star itself: bigger taps, a corona that taps for you, more comets, stronger resonance and longer away time.",
        "At 500B mass your blue giant can go supernova. You get starseeds (+50% stardust each, for good) and start a new, faster system.",
      ],
      tips: [
        "Tune early. Two worlds at 2 : 1 already make everything 1.5 times stronger, and every pair you add multiplies again.",
        "Not every pair can be 2 : 1: the system only has so much room. Mixing 2 : 1 and 3 : 2 fits all six worlds in tune.",
        "Watch the alignment clock in the top right and have a finger ready: a perfect flare is ten times everything for 15 seconds.",
        "Moons are cheap for what they do. Buy one as soon as a world is a big part of your output.",
        "Keep your boosts for a good moment: a Solar flare right after a big buy, Orbit lock while you rearrange worlds.",
        "Waiting a little past 500B gives more starseeds. More starseeds make the next system much faster.",
        "Stuck on what to do next? Tap Hops: Teach me points at the comet to catch, the orbit to drag or the buy that pays back fastest.",
      ],
      faq: [
        ["What is an idle clicker game?", "A game where you start by tapping, then spend what you earn on things that keep earning by themselves, so it keeps going while you are away. In Starseed the money is stardust and what you build is a star system."],
        ["What is orbital resonance?", "In real systems, neighbouring planets often go round in simple ratios, like Neptune and Pluto at 3 : 2. In Starseed a pair of worlds whose orbits lock into 2 : 1 or 3 : 2 multiplies all your stardust."],
        ["What do I keep after a supernova?", "Your starseeds, the life your ocean worlds found, your boosts and your star upgrades. Worlds and stardust start over, and the new system grows faster."],
        ["Does it keep going when I close the game?", "Yes. When you come back your worlds have mined at half speed for up to eight hours (longer with Long night)."],
        ["Are the planets real?", "Earth is: NASA's Blue Marble and Black Marble maps, lit by your own star. The other worlds were built for GameLake, drawn after Mars, Saturn, Jupiter, Neptune, an icy dwarf and the Moon."],
        ["Where is my progress saved?", "In this browser every few seconds, and on your GameLake account if you have one, so you can carry on from another device."],
        ["Is the game the same for everyone?", "Yes. Prices, comets and alignments follow fixed rules; nothing changes based on how much or how often you play."],
      ],
    },
    puddle: {
      intro:
        "Play Puddle to Sea free online: an idle clicker game in a real-looking 3D valley. Tap the rain cloud to rain on a tiny puddle, spend the drops on drizzle, streams, rivers and waterfalls that rain by themselves, and watch the water spread from a puddle to a pond, a lake, a big lake and finally a sea. Every drop you collect stays in the valley, so spending never shrinks the water, and the camera pulls further back each time it grows. No download, and your valley keeps raining while you are away.",
      howTo: [
        "Press Play and tap the cloud (or anywhere on the valley). Every tap rains drops into the water; Space or Enter on a keyboard does the same.",
        "Open the Rain tab in the bar at the bottom and buy rain that falls by itself: drizzle and morning dew first, then streams, springs, rivers, waterfalls, glacier melt, monsoons and tides as the water grows. Each level of a rain costs a little more than the last.",
        "Grow the rain cloud too: every level makes each tap rain more.",
        "Open the Valley tab for sights: stepping stones, reeds, a jetty, ducks, a rowboat and more. Each one appears in the valley and makes all of the rain stronger.",
        "When the storm button is charged, press it (or S) for 30 seconds of five times the rain.",
        "Watch the ladder on the left: puddle, pond, lake, big lake, sea. Each step widens the view. Zoom with the + and − buttons, the mouse wheel or two fingers.",
      ],
      tips: [
        "Buy early and often: rain that falls by itself is what makes the water grow while you are busy elsewhere.",
        "Sights multiply everything, so a new sight is often a better buy than one more level of rain.",
        "Keep tapping in the first minutes. Your taps are most of the rain until drizzle and dew take over.",
        "Save the storm for when you have just bought a lot of rain: it multiplies all of it.",
        "Tap often to fill the valley book. Each bird, fish or plant you find adds 3% to all the rain.",
        "Stuck on what to buy? Tap Hops: Teach me lights up the buy that pays for itself the fastest.",
        "Come back later. While you are away the valley keeps raining at half speed for up to eight hours.",
      ],
      faq: [
        ["What is an idle clicker game?", "A game where you start by tapping, then spend what you earn on things that keep earning by themselves, so the game keeps going while you are away. In Puddle to Sea the money is raindrops and what you build is a lake."],
        ["Does spending drops make the lake smaller?", "No. The water grows with every drop you have ever collected, so you can spend freely; the drops you hold only decide what you can buy."],
        ["How big can the water get?", "From a puddle half a metre wide to a sea many kilometres across. Puddle, pond, lake, big lake and sea are the five stages, and the sea keeps growing after that."],
        ["Does it keep going when I close the game?", "Yes. When you come back, the valley has rained at half its usual speed for up to eight hours while you were away."],
        ["What is the valley book?", "A collection of 28 finds: birds, fish, plants, animals and odd things like an old anchor. They turn up while you tap, and each one makes all the rain 3% stronger."],
        ["Where is my progress saved?", "In this browser, every few seconds. If you have a GameLake account your widest lake also goes on the leaderboard."],
        ["Is the game the same for everyone?", "Yes. Prices, rain and finds follow fixed rules; nothing changes based on how much or how often you play."],
      ],
    },
    maze: {
      intro:
        "Play a free maze game online: carry the lantern through a hedge maze at night, from the stone lantern in one corner to the glowing moon gate in the other. Every maze has exactly one way out. Pick Easy, Normal or Hard (a dark night where only your lantern lights the way), try the Daily maze or race a friend through the same maze.",
      howTo: [
        "Choose a size on the start card and press Play.",
        "Drag your finger or mouse along the paths. The lantern follows the path under your finger and never goes through a hedge. On a keyboard, an arrow key glides you to the next turning.",
        "Find the moon gate in the far corner. The clock starts with your first move and stops at the gate.",
        "Fireflies wait in some dead ends. Catch half of them for a second star and all of them for three.",
      ],
      tips: [
        "Glance ahead before you move: follow a path with your eyes and see whether it reaches the gate before you walk it.",
        "When you hit a dead end, walk back to the last fork. The glowing trail shortens as you go back, so you always see the way you came.",
        "On Hard the night is dark. Move in short steps and watch the edge of the lantern's light for openings.",
        "Stuck? Teach me lights the next steps of the way out, but that run then stays off the leaderboard.",
      ],
      faq: [
        ["Is there always a way out?", "Yes. Every maze is made so that there is exactly one way between any two places, so there is always one way from the start to the gate."],
        ["Is the Daily maze the same for everyone?", "Yes. Everyone gets the same Normal maze each day, and you have one try. Your time goes on the Daily leaderboard."],
        ["What do the fireflies do?", "They are optional. Getting out earns one star, half the fireflies a second, and all of them a third. The leaderboards rank only your time."],
        ["Can I play against a friend?", "Yes. Challenge a friend online: you both get the same maze at the same moment, and whoever reaches the moon gate first wins."],
      ],
    },
    typing: {
      intro:
        "Practise typing free online: type the line on the paper as quickly and accurately as you can, and see your speed in words a minute and your accuracy. Choose key positions, common words, short sentences or long passages, and try the Daily: five sentences, the same for everyone.",
      howTo: [
        "Pick a kind of practice on the start card and press Play.",
        "Type the line shown on the paper into the box below it. The clock starts with your first key.",
        "Correct letters turn green, wrong ones red. You can fix a mistake with Backspace, but it still counts against your accuracy.",
        "When a line is complete the next one appears. After the last line you get your speed, accuracy, time and the letters you missed most.",
      ],
      tips: [
        "Rest your index fingers on F and J; the small bumps on those keys let you find them without looking.",
        "Keep your eyes on the screen, not the keyboard. On a computer the map under the paper lights the next key and shows which finger presses it.",
        "Slow down until you make almost no mistakes. Accuracy builds the habits that make you fast.",
        "Key positions is the place to start if you look at the keyboard while typing.",
      ],
      faq: [
        ["What is a good typing speed?", "Around 40 words a minute is average. 60 or more is fast, and many professional typists reach 70 to 90."],
        ["How is the speed counted?", "Every correct keystroke counts, and 5 keystrokes make one word. Mistakes left in a line don't count towards your speed."],
        ["Does it work on a phone?", "Yes. The phone's own keyboard types into the box. The keyboard map is shown only on computers, and Key positions needs a real keyboard to be useful."],
        ["Can I race a friend?", "Yes. Challenge a friend online: you both type the same three sentences, and whoever finishes first wins."],
      ],
    },
    fruitmerge: {
      intro:
        "Play Fruit Merge free online: drop fruit into the crate, and when two of the same touch they merge into a bigger one, from a cherry all the way to a watermelon. Keep the pile under the red line for as long as you can.",
      howTo: [
        "Move along the top of the crate and tap (or press Space) to drop the fruit.",
        "Two of the same fruit that touch merge into the next one up.",
        "Bigger fruit score more points; the watermelon is the biggest.",
        "The game ends when fruit stays above the red line.",
      ],
      tips: [
        "Keep the big fruit along the bottom and the sides, and the small ones in the middle.",
        "Look at the next fruit (in the basket) before you drop.",
        "Drop small fruit next to a twin so they merge straight away.",
        "Tap Hops for Teach me: he shows a good spot for the fruit in hand.",
      ],
      faq: [
        ["How do you make a watermelon?", "Merge two melons. Every fruit merges with its twin into the next one: cherry, strawberry, grape, lemon, orange, apple, pear, peach, pineapple, melon, watermelon."],
        ["Is Fruit Merge the watermelon game?", "Yes, it plays like the popular watermelon merge game: drop, merge and try to reach the watermelon."],
        ["When does the game end?", "When fruit stays above the red line for two seconds."],
        ["Is there a daily game?", "Yes. The Daily crate gives everyone the same fruit in the same order, and you get one try a day."],
        ["Does the game choose fruit to make me lose?", "No. The fruit comes in a fixed random order that never looks at your crate, so a good run is down to where you drop, not luck the game decides."],
        ["What does suika mean?", "Suika is Japanese for watermelon, which is why the original fruit-merging game is called Suika Game. Fruit Merge plays the same way: merge your way up to the watermelon."],
      ],
    },
    lingle: {
      intro: "Play Endless Lingle free online: guess a five-letter word in six tries, then the next one, then the next, until you miss one. Solve a word early and your spare guesses carry over to the next word. Made by Bastiaan Burghardt and played here with his rules.",
      howTo: [
        "Type any real five-letter word and press Enter. Green means the right letter in the right spot, gold (with a small dot) means the letter is in the word but somewhere else, grey means it isn't in the word.",
        "Find the word within six tries and the next word appears right below it. The board keeps every word you've solved, so you can scroll back up.",
        "Solve a word with guesses to spare and up to three of them carry over to the next word. They show as dashed rows and as +1, +2 or +3 in the Guesses left counter.",
        "The run ends on the first word you don't find. Your score is how many words you solved in a row.",
        "Daily run gives everyone the same words today, one try. Switch bonus guesses off on the start card for a harder game, or challenge a friend online on the same words: the longest run wins.",
      ],
      tips: [
        "Solving in three or four tries pays twice: you score sooner and bank spare guesses for a harder word later.",
        "Open with a word of five different common letters, like CRANE or SLATE, then try five new letters on the second guess.",
        "When a word is down to a few options, spend one guess on a word that tells them apart instead of guessing them one by one.",
        "Stuck? Teach me shows a word that fits every clue on the current word. The run then counts as practice.",
      ],
      faq: [
        ["Is Endless Lingle free?", "Yes. Play free in your browser on a phone, tablet or computer, with no download."],
        ["Who made Endless Lingle?", "Bastiaan Burghardt, an independent maker from the Netherlands. His original is at endlesslingle.com; this version plays by his rules on GameLake."],
        ["How do bonus guesses work?", "When you solve a word before your sixth try, your unused guesses carry over to the next word, up to three. They're the dashed rows at the bottom of the next word."],
        ["When does the run end?", "On the first word you don't find in your guesses. The end card shows the word you missed, how many you solved in a row and your best."],
        ["Can I play with a friend?", "Yes. Choose Challenge on the start card and send the link: you both get the same words, and whoever keeps going longer wins."],
      ],
    },
    wordguess: {
      intro:
        "Play Word Guess free online: find the hidden 5-letter word in 6 tries, with colour clues after every guess. A new Daily word every day, plus unlimited practice games from Easy to Hard.",
      howTo: [
        "Type any real 5-letter word with the on-screen keyboard (or your computer keyboard) and press Enter.",
        "Each tile turns a colour: green means the letter is in the right spot, gold (with a small dot) means it is in the word but in another spot, and grey means it is not in the word at all.",
        "Use those clues for your next guess. You have 6 tries to find the word.",
        "Double letters count separately: if the word has one E and you guess two, only one E lights up.",
        "The Daily word is the same for everyone and changes every day. Easy, Medium and Hard are practice games you can replay as often as you like. Hard makes you reuse every clue you've found.",
      ],
      tips: [
        "Start with a word that has five different common letters, such as STARE, CRANE or SLATE.",
        "On your second guess, try five new letters instead of reusing the ones that turned grey.",
        "Remember that letters can repeat. If you're stuck, a word like SHEEP or APPLE might be the answer.",
        "Stuck? Tap Teach me (Easy and Medium) and Hops explains what you know and suggests a word that fits every clue.",
      ],
      faq: [
        ["Is Word Guess free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["When does the Daily word change?", "At midnight, your local time. Everyone playing in the same language gets the same Daily word, so you can compare results with friends using the Share button."],
        ["What do the colours mean?", "Green: right letter, right spot. Gold with a dot: the letter is in the word but somewhere else. Grey: the letter is not in the word."],
        ["What is the best first word?", "A word with five different common letters, like STARE, CRANE or SLATE, tells you the most. Avoid repeating a letter on your first guess."],
        ["Can I play more than one word a day?", "Yes. The Daily word is once a day, but Easy, Medium and Hard give you a fresh practice word whenever you like."],
      ],
    },
    battleship: {
      intro:
        "Play Sea Battle free online against Hops the turtle: hide your wooden boats on a sea chart, then take turns firing until one fleet is sunk. The classic naval guessing game, built for phones. You can also play Sea Battle online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "You and Hops each hide five boats on a 10×10 sea chart: lengths 5, 4, 3, 3 and 2. Boats never touch each other.",
        "Shuffle your boats until you like the layout, then press Start battle.",
        "Tap a square in Hops' waters to fire. An orange marker means a hit, a white ring means a miss.",
        "A hit (or sinking a boat) gives you another shot. After a miss, it's Hops' turn to fire at your waters.",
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
        ["Is this the same as Battleship?", "It's the classic naval guessing game that many people know by that name, played on a sea chart with toy boats."],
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
        "Play Block Puzzle free online: drag jewel-glass blocks onto a 9×9 stained-glass window, fill rows, columns and 3×3 squares to clear them, and chain combos for a high score. No download, made for phones, with a new Daily puzzle every day. If you like Block Blast, it is the same fill-and-clear fun, free in your browser.",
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
        ["Does the game deal bad pieces on purpose?", "No. Pieces come only from the game's seed and the difficulty's fixed mix, the same for everyone. The game never looks at how you play to make things harder; it only checks the board so you're never handed a tray where nothing fits. Every game is won or lost by skill."],
      ],
    },
    mahjong: {
      intro:
        "Free Mahjong Solitaire, the tile-matching puzzle, in GameLake's Porcelain & Peony look: the classic characters, circles and bamboo painted like blue-and-white porcelain, in a quiet tea house. Every board is built so it can be cleared.",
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
        ["Which tiles can I match?", "Identical tiles, like two 5 of circles. The four flowers all match each other, and so do the four seasons."],
        ["Is this Mahjong game free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Is there a daily Mahjong?", "Yes. The Daily board is the same for every player that day and has its own leaderboard."],
        ["What is the difference between Mahjong and Mahjong Solitaire?", "Mahjong is a game for four players who draw and discard tiles to build winning hands. Mahjong Solitaire uses the same tiles for a one-player puzzle: match pairs of free tiles until the board is clear."],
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
        ["Is there a daily Spider Solitaire game?", "Yes. The Daily deal uses two suits and is the same for every player that day, with its own leaderboard."],
        ["Can I undo a move?", "Yes. Undo takes back your moves one at a time, even a deal, so you can try a different line."],
        ["What is Spider Solitaire?", "A two-deck patience game with ten columns. You build runs from King down to Ace, and each complete run in one suit leaves the table. Unlike Klondike Solitaire, there are no foundations to build up from Ace."],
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
        ["Is there a daily FreeCell game?", "Yes. The Daily deal is the same for every player that day and has its own leaderboard."],
        ["Can I undo a move?", "Yes. Undo takes moves back one at a time, so you can try another plan without starting over."],
        ["What is FreeCell Solitaire?", "A one-deck patience game where all 52 cards are dealt face up into eight columns, with four free cells to park cards in. With nothing hidden and no stock to draw from, it's a game of planning rather than luck."],
      ],
    },
    minesweeper: {
      intro:
        "Classic Minesweeper, rebuilt for phones: clear the board without digging up the mines hidden under the squares. Every board can be solved by logic alone, so you never have to guess.",
      howTo: [
        "Tap any square to dig. Your first tap is always safe and usually opens a big patch of the field.",
        "A number shows how many mines touch that square, including diagonals.",
        "When you're sure a square hides a mine, long-press it (or right-click on a computer) to plant a flag.",
        "Open every safe square to clear the field. Digging up a mine ends the game.",
        "Pick Easy (9×9, 10 mines), Medium (14×10, 21) or Hard (18×12, 36), or play the Daily field that's the same for everyone.",
      ],
      tips: [
        "Start from the edges of the opened area: a 1 touching only one closed square means that square is a mine.",
        "If a number already has all its mines flagged, every other square around it is safe.",
        "Look for 1-2-1 and 1-2-2-1 patterns along walls; they always resolve the same way.",
        "Stuck? Tap Teach me: Hops lights up the numbers to read and the squares they decide, and explains why, and the lucky clover saves you once per game.",
      ],
      faq: [
        ["Is this Minesweeper free?", "Yes. GameLake Minesweeper is free in your browser on phone, tablet and computer, with no download and no sign-up."],
        ["Do I ever have to guess?", "No. Every board is generated so it can be solved with logic from your first tap."],
        ["How do I place a flag on a phone?", "Long-press a square, or switch the mode button to Flag and tap."],
        ["What is the Daily field?", "One board per day, the same for every player. Your time and score go on today's leaderboard, and solving it every day builds your streak."],
        ["What do the numbers mean in Minesweeper?", "A number tells you how many mines touch that square, counting all eight neighbours, diagonals included. A 1 next to a single closed square means that square is a mine; a number whose mines are all flagged makes the rest of its neighbours safe."],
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
        ["Is there a daily Sudoku?", "Yes. One Daily puzzle a day, the same for every player, with its own leaderboard. Solving it every day builds your streak."],
        ["Is Sudoku good for your brain?", "It's a good daily workout for logic, focus and working memory, and solving it by reasoning instead of guessing builds those skills. It's a fun habit, not a medical treatment."],
      ],
    },
    wordsearch: {
      intro:
        "A free word search with themed puzzles in eight languages. Find every hidden word in the letter grid, from relaxed 8×8 boards to tricky 12×12 grids where words run in every direction. Race a friend online, too: you both get the same puzzle and the first to find every word wins.",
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
    memory: {
      intro:
        "Play Memory Match free online: turn over two cards at a time and find every matching pair. Pick a board from 6 to 18 pairs with bazaar treasures (Cosmic Postcards and Island Explorer cards unlock as you level up), beat your best in Solo, take on Hops at Easy, Medium or Hard, play friends on one device or online, and try the same Daily board as everyone else.",
      howTo: [
        "All the cards start face down. Tap a card to turn it over, then tap a second one.",
        "If the two pictures match, the pair is yours and you go again. If they don't, both cards turn back over, so remember where they were!",
        "In Solo, clear the board in as few turns as you can. Fewer turns earn more stars, and your best score for each board size is kept.",
        "Against Hops or friends, players take turns. Whoever has the most pairs when the last pair is found wins.",
        "The Daily board has the same 12 pairs for everyone that day, so you can compare turns with friends.",
      ],
      tips: [
        "Start in a corner and work across the board in order: places in a row are easier to remember than a random scatter.",
        "Name the pictures to yourself as they turn up (heron, top left; duck, middle) to remember them better.",
        "If your first card's twin hasn't shown up yet, turn a card nobody has seen: you learn something new either way.",
        "Watch Hops' turns too: every card he turns over is free information for you.",
        "Stuck? Tap Teach me and Hops points to a pair you've already seen, or tells you which card to try.",
      ],
      faq: [
        ["How do you play the memory game?", "Lay all the cards face down. On each turn, turn over two cards. A matching pair is yours and you play again; two different pictures go back face down. When every pair is found, the player with the most pairs wins."],
        ["How many cards are in a memory game?", "Here you choose: 12 cards (6 pairs), 16 (8 pairs), 20 (10 pairs), 24 (12 pairs) or 36 cards (18 pairs). Small boards suit young children; 36 cards is a real memory workout."],
        ["Is the memory game good for kids?", "Yes. Matching pairs trains short-term memory, concentration and attention, and the pictures need no reading. Start with 6 pairs and move up when it gets easy."],
        ["What is the best memory game strategy?", "Turn new cards whenever you don't know a pair, and take the pairs you've already seen first. Remember the cards your opponents turn over, too."],
        ["Can I play the memory game with friends?", "Yes. Choose Friends for 2 to 4 players taking turns on one device, or Online to play friends anywhere with a link or a code, or with a quick match."],
      ],
    },
    drawtogether: {
      intro:
        "Play Draw Together free online: two people draw one picture at the same time, each on their own phone or computer, and see each other's lines appear live. Simple, quick tools (pen, see-through marker, crayon, rainbow, stamps and fill) that stay smooth however detailed the drawing gets, and a free invite link with no sign-up. You can also draw on your own on this device and save the picture.",
      howTo: [
        "Choose Online, create a table and send your partner the link. When they open it you're both on the same canvas.",
        "Pick a tool under the canvas: Pen, Marker, Crayon, Rainbow, Stamps, Eraser or Fill. Then tap a colour, or the last one to mix your own.",
        "Paint with your finger, a mouse or a stylus. Your partner's lines show up as they draw them, with their name next to their pen.",
        "Undo only takes back your own lines. The menu button lets you change the paper or start a fresh canvas (online, you both say yes first).",
        "Tap Save to keep the finished picture on your device. Nothing is uploaded.",
      ],
      tips: [
        "Colour big areas with the see-through Marker first, then draw the outlines on top with the Pen.",
        "Draw a closed shape with the Pen and fill it in one tap. Stamps scatter hearts, stars or flowers along a line.",
        "Zoom in with two fingers for small details and tap the percentage to see the whole picture again.",
        "Stuck for an idea? Tap Need an idea? and Hops suggests something to paint together.",
        "Split the work: one paints the background, the other the thing in front. It's a fun way to talk without talking.",
      ],
      faq: [
        ["Can two people draw on the same canvas online?", "Yes. Choose **Online**, create a table and send the link. You each paint on your own device and see each other's strokes as they're drawn, with no account or app."],
        ["Is Draw Together free?", "Yes, it's free in your browser on phones, tablets and computers. There are no in-app purchases and nothing to install."],
        ["Can my partner undo my lines?", "No. Undo only takes back your own lines, never the other person's. You can both use the eraser anywhere on the picture, just like on paper."],
        ["How do I save our drawing?", "Tap **Save**. The picture is made on your device, with the paper you chose, and saved or shared from there. It isn't uploaded anywhere."],
        ["What happens if my partner leaves?", "The painting stays. You can keep painting on your own, or invite them again and the new table starts with the same picture."],
      ],
    },
    lovetester: {
      intro:
        "Play the Love Tester free online: a retro arcade love machine for two. Instead of guessing from your names, it tests something real: whether you can tap to the same beat. Each of you gets a thumb pad; the closer your taps land together, the hotter the meter, from Ice cold to Soulmates. Play on one phone or keyboard, or on two phones with an invite link.",
      howTo: [
        "Type your names, pick a track (Slow dance, Pop crush or Speed date) and press Start the machine.",
        "After the count-in, rings fly in toward the heart. Tap your pad when a ring reaches it. On a keyboard, the left pad is A and the right pad is L.",
        "Every beat scores how close your two taps were to each other, and to the beat. Taps close together fill the meter fastest.",
        "After 30 seconds the machine gives its verdict: your love level, how often you were in sync, your best streak and who tends to tap early or late.",
      ],
      tips: [
        "Watch the same ring, not each other's thumbs.",
        "Start with Slow dance, then try a faster track once you've found the beat.",
        "Count the beat out loud together. It works better than you'd think.",
      ],
      faq: [
        ["How does the Love Tester work?", "It measures timing, not names. Each beat you both tap, and the closer your taps land to each other and to the beat, the higher your love score."],
        ["Can we play on two phones?", "Yes. Choose Online and send your partner the link. You both press Ready and the machine counts you in at the same moment."],
        ["How do you get 100% on the Love Tester?", "Tap at the same moment as your partner, right on the beat, for the whole round. The closer your taps land together, the hotter the meter; stay in sync to the end and the machine says Soulmates."],
      ],
    },
    escaperoom: {
      intro:
        "Play an online escape room for two, free in your browser: The Clockmaker's House. You're locked in the study, your friend in the workshop next door, and each room holds the clues for the other's locks. Read your clocks to them, have them read their jars to you, pass a gear and a key through the hatch, and turn your door handles together to get out. About 20 minutes, no download, every room rendered in real 3D. Four cases to solve: The Clockmaker's House, The Night Sleeper (two compartments of an overnight train), Suite 214 (two suites of a 1920s grand hotel) and the hard one, The Night Gallery: a museum after closing, three rooms and fourteen locks.",
      howTo: [
        "Pick a case, press Play with a friend and send the invite link. You each get one of its two rooms.",
        "Drag to look all around the room and tap anything that catches your eye for a close-up. Locks open from close-ups.",
        "Your clues open their locks and theirs open yours, so talk: type in the speaking tube, send a quick message, or just call each other.",
        "Pass items through the hatch in the shared wall. When both doors are open, turn your handles at the same moment to escape.",
      ],
      tips: [
        "Describe what you see exactly: sizes, colours, symbols and the order things are in all matter.",
        "Stuck? Each lock has three hints, from a nudge to the answer. Every three hints cost a star.",
        "Play on a computer and a phone, or two phones on the same sofa: each person needs their own screen.",
      ],
      faq: [
        ["How do you play an escape room for two online?", "Each player opens their own room on their own device. The clues for one room's locks are in the other room, so you describe what you see to each other and pass items through a hatch until both doors are open."],
        ["Is this online escape room free?", "Yes. It's free, runs in your browser on phones and computers, and needs no download or account."],
        ["Can I play the escape room alone?", "Yes. Press Play solo on any case and you play both rooms yourself: tap the room button at the top to switch, and items you put through the hatch go straight to your other room. A lock that needs both of you gives you 15 seconds to get from one door to the other. Solo escapes count on the same leaderboard as pairs."],
        ["How long does it take?", "Most pairs escape The Clockmaker's House in 15 to 30 minutes. Finish in under 18 minutes with few hints for three stars."],
        ["How many cases are there?", "Four: The Clockmaker's House, The Night Sleeper, Suite 214 and The Night Gallery. Each has its own rooms, its own puzzles and its own way of passing things across: a hatch, the gap under a door, a dumbwaiter or a lost-property slot."],
        ["What makes The Night Gallery hard?", "Every clue is split between the two rooms, so neither of you can open a lock alone. Three wrong codes in a row lock that lock for 20 seconds, hints open after three minutes and each one adds two minutes to your time. At the end you meet in the strongroom and pull both levers within two seconds."],
      ],
    },
    twotruths: {
      intro:
        "Play Two Truths and a Lie online free: the classic getting-to-know-you game for couples, friends and parties. Write three things about yourself, two true and one a lie, and the others try to catch the lie. Stuck for ideas? Tap Give me an idea for sentence starters from five packs, from Friends to Party. Pass one phone around, or play on separate phones with an invite link.",
      howTo: [
        "Add the players' names (2 to 8), pick a pack and how many turns each, and press Open the case.",
        "The teller writes three statements about themself, marks the one that's a lie and locks it in. Everyone else looks away.",
        "Hand the phone over: each guesser picks the statement they think is the lie. You may ask the teller one question first.",
        "The reveal stamps the lie: 10 points for every guesser who caught it, 10 for the teller for every player fooled. Then the teller tells the story behind a truth.",
      ],
      tips: [
        "The best lies are boring: a small, believable detail beats a wild story.",
        "Make one truth sound so unlikely that it looks like the lie.",
        "Online, everyone writes at the same time, so a round goes fast even with eight players.",
      ],
      faq: [
        ["How do you play Two Truths and a Lie?", "Each player tells three statements about themself: two are true and one is a lie. The others guess which one is the lie. Catching it scores for the guesser; fooling people scores for the teller."],
        ["What are good two truths and a lie ideas?", "Small, specific facts work best: a first job, a food you hate, a place you've been. Tap Give me an idea in the game for sentence starters about childhood, travel, your relationship and more."],
        ["Can you play Two Truths and a Lie online?", "Yes. Choose Online, invite your friends or partner with a link, and each of you plays on your own phone. It's free and needs no download."],
      ],
    },
    minddial: {
      intro:
        "Play Mind Dial free online: a clue game for 2 to 8 players, in the spirit of the board game Wavelength. Each card is a scale between two opposites, like Cold and Hot. One player secretly sees where the target sits and gives a clue; everyone else turns the needle to find it. You score together, so it's perfect for couples, friends and family. Pass one phone around, or play on separate phones with an invite link.",
      howTo: [
        "Add the players' names (2 to 8), pick 6 or 10 cards and press Start.",
        "The clue-giver takes the phone, looks at the secret target and thinks of a clue that fits that spot on the scale. Say it out loud or type it.",
        "Hand over: the others read the clue and drag the needle to where they think the target is, then lock it in.",
        "The target appears: 4 points for a bullseye, 3 for close, 2 for near. The clue-giver changes every card. Add up the team's points at the end.",
      ],
      tips: [
        "A good clue is somewhere in between: for Cold to Hot, \"soup\" points warmer than \"ice cream\".",
        "Talk it over before you lock in. Arguing about the needle is half the fun.",
        "On separate phones, every guesser sets their own needle and the team gets the average.",
      ],
      faq: [
        ["How do you play Mind Dial?", "One player sees a hidden spot on a scale between two opposites and gives a clue. The others turn the needle to where they think it is. The closer they get, the more points the whole team scores."],
        ["How many players can play?", "From 2 to 8, on one shared phone or each on your own phone with an invite link."],
        ["Is it like Wavelength?", "It's our own take on the same idea: a scale, a hidden target and a clue. It's free and plays right in your browser."],
      ],
    },
    mash: {
      intro:
        "Play MASH online free: the classic paper fortune game from school, on a sheet of notebook paper. MASH stands for Mansion, Apartment, Shack and House. Fill in four options for your honeymoon, job, pet, ride and dream date (or keep our ideas), draw the spiral, and MASH counts its way to your future. Playing as a couple? Write each other's options for a lot of laughs.",
      howTo: [
        "Type whose future it is, then fill in four options on each line, or tap the dice for new ideas.",
        "Press Draw the spiral and tap Stop whenever you like. The number of rings is your magic number.",
        "MASH counts round every option and crosses out each one it lands on, skipping lines that are already down to one.",
        "When every line has one option left, that's your future. Share it, spin again, or do your partner's.",
      ],
      tips: [
        "Mix dream options with silly ones: the funny futures are the best ones to share.",
        "For couples: secretly write your partner's options, then let them draw the spiral.",
      ],
      faq: [
        ["What does MASH stand for?", "Mansion, Apartment, Shack and House: the four places you might live. The other lines are up to you."],
        ["How does the counting work?", "Your magic number from the spiral counts round all the options still in play, crossing out each one it lands on, until every line has one left."],
        ["What is the MASH game?", "A paper fortune game from school: you write options for your future home, job, pet and more, draw a spiral to get a magic number, and count your way to one future. It's just for fun, which is why the results make people laugh."],
        ["How do you play MASH on paper?", "Write MASH at the top, list four options under each heading, then draw a spiral until someone says stop and count its rings. Count round the options by that number, crossing out each one you land on, until one is left in every list."],
        ["Is MASH free?", "Yes. Play free in your browser on phone or computer, with no download and no sign-up."],
      ],
    },
    fortune: {
      intro:
        "Play the Paper Fortune Teller free online: the folded paper fortune teller, also called a cootie catcher, from school, made for two. One of you works the paper, the other picks a colour and two numbers, and the last flap reveals a fortune. Four packs (Love, Our future, Dares for two and Date ideas), or write your own eight fortunes and send the link to your partner.",
      howTo: [
        "Pick a pack. Your partner chooses one of the four colours.",
        "The teller opens once for each letter of the colour, across and down in turn. Your partner picks one of the numbers showing.",
        "It opens that many times. Your partner picks one last number, and that flap lifts to show the fortune.",
        "Ask again with the same teller, or fold a new one for eight fresh fortunes.",
      ],
      tips: [
        "Take turns: one works the paper, the other picks, then swap.",
        "Dares for two and Date ideas are fun to actually do: try one tonight.",
        "Make your own: write eight sweet lines, then send the link so your partner opens the teller you made.",
      ],
      faq: [
        ["How does a paper fortune teller work?", "Pick a colour and it opens once per letter, pick a number and it opens that many times, then pick a last number and lift its flap to read the fortune."],
        ["Can I write my own fortunes?", "Yes. Choose Make your own, write eight fortunes and either play them or send the link to your partner."],
        ["Is it free?", "Yes. It's free in your browser on phone or computer, with no download."],
        ["What is a cootie catcher?", "Another name for the paper fortune teller: a square of paper folded into four pockets that open and close as you count."],
        ["How do you make a paper cootie catcher?", "Take a square of paper, fold all four corners into the middle, turn it over and fold the corners in again. Fold it in half both ways, then push your thumbs and fingers into the four pockets. Write colours on the outside, numbers inside and a fortune under each inner flap."],
      ],
    },
    coupleshow: {
      intro:
        "Play Couples Quiz Show free online: a retro TV game show for two, in the spirit of the classic newlywed quiz, played on one phone. For each question the person it's about secretly picks their own answer, then hands the phone over and their partner guesses. A match scores points: 10 in round 1, 20 in round 2 and 30 in the final round. Three rounds, twelve questions, two podiums and a big red buzzer.",
      howTo: [
        "Type your names and press Start the show.",
        "The question card says who it's about. That person picks their own answer while the other looks away.",
        "Hand the phone over. The partner guesses what was picked; a match adds the round's points to the guesser's podium.",
        "Press the buzzer for the next question. After three rounds the finale shows how many you matched.",
      ],
      tips: [
        "Don't overthink it: your first instinct about your partner is usually right.",
        "Talk about every miss. The surprises are the best part.",
        "Round 3 is about the two of you and worth triple, so a slow start can still turn around.",
      ],
      faq: [
        ["How do you play a couples game show at home?", "One partner secretly answers a question about themselves, the other guesses the answer, and a match scores points. Couple Show does the questions, turns and scores for you on one phone."],
        ["Do we both score?", "Yes. Whoever guesses correctly gets the points, so you both score as you play."],
        ["Is it free?", "Yes. It's free in your browser, with no download and no sign-up."],
        ["How many questions are there?", "Every show has three rounds of four questions, picked from a bigger set, so the next show asks different things."],
        ["Is Couple Show like the Newlywed Game?", "It's the same idea as the classic TV show: one partner answers about themselves in secret and the other guesses. Couple Show runs the questions, turns and score on one phone, so you can play it at home."],
      ],
    },
    duet: {
      intro:
        "Duet Rhythm is a free rhythm game for two in your browser. One of you plays the melody on the keytar, the other plays the drums, and notes fall down two highways in time with the music. Gold duet notes come down both highways at once: hit them together to fill Harmony and switch on Duet mode for double points. 24 original songs from waltz to disco, three difficulties and a turtle band. Play on one keyboard, on one phone with three pads each, or online on two phones with an invite link.",
      howTo: [
        "Player 1 (pink, the melody) plays with A, S and D. Player 2 (blue, the drums) plays with J, K and L or the arrow keys. On a phone, each of you gets three pads at the bottom.",
        "Press the lane's key just as a note reaches the line at the bottom of your highway. Perfect, Great and Good score points; a note that slips past is a Miss.",
        "Gold notes fall on both highways at once. Hit them together and the Harmony meter jumps; perfect hits fill it too, misses drain it.",
        "When Harmony is full, Duet mode starts: every point counts double for eight beats. Finish the song for a grade from S to D, and play a song to open the next one.",
      ],
      tips: [
        "Listen as well as look: the melody notes follow the tune and the drum notes follow the kick, snare and hi-hat.",
        "Count each other in on the gold notes, out loud if it helps. Hitting them together is worth far more than a long solo combo.",
        "Start on Easy: it has fewer notes and no hi-hats, and the notes fall slower.",
      ],
      faq: [
        ["Can we play on two phones?", "Yes. Pick Online, create a table and send your partner the link: each of you plays your own part on your own phone, and the song starts on both at the same moment."],
        ["Can I play it alone?", "No, Duet Rhythm is made for two: one plays the melody and the other the drums. Online lets you play with someone who isn't next to you."],
        ["How do we get an S?", "Hit about 94% of the notes between you. Perfect hits count most, and keeping Harmony full doubles your score."],
      ],
    },
    streetfootball: {
      intro:
        "Street Football is a free 3D football game in your browser: a one-against-one kickabout on a court inside an old warehouse. Run, jump, head the ball, volley it out of the air, slide in for it and fill your Super bar for a shot on fire that knocks the other player off their feet. Press Play and you're matched with an opponent in seconds, or send a friend the link on the start screen and play online. A match lasts 90 seconds; a draw goes to the next goal. No download and no sign-up.",
      howTo: [
        "Move with A and D (or the arrow keys) and jump with W. The goal you attack is on the far side; your own goal is behind you.",
        "Press Space to kick. On the ground it's a shot at goal, in the air a volley. Hold towards the goal for a hard, low shot, or away from it for a looping chip.",
        "Press E to jump and head the ball. A header at the top of your jump sends it on towards the goal.",
        "Press S to slide. A slide that reaches the ball first fires it away; one that only takes the player down is a foul. The second foul is a yellow card, the third a red card, which gives the other side a goal.",
        "With the ball behind you, press Space: from knee height up you do a bicycle kick over your head, on the ground a spin turn that ends in a shot. Run back onto a rolling ball and you spin with it on your own.",
        "Every good touch fills your Super bar. When it's full, your next kick or header is a Super shot: the ball catches fire and knocks over anyone it hits.",
      ],
      tips: [
        "Don't chase the ball into your own goal mouth: step past it and let the spin turn bring it back out.",
        "Save your Super for a ball in front of goal. A Super that hits the other player knocks them down, but it bounces back off them.",
        "Slide only when you'll reach the ball first. After two fouls you're one slide away from giving away a free goal.",
        "Headers win the high balls. Jump early when the ball is dropping towards you.",
      ],
      faq: [
        ["Can I play with a friend?", "Yes. The start screen has a link ready for your friend: send it, and the match starts on both screens when they open it."],
        ["Can I play on my phone?", "Yes. Turn the phone on its side; the buttons on the screen move, jump, head, slide and kick."],
        ["Why didn't my shot count when it landed on top of the goal?", "Goals only count when the ball goes in under the bar. The top of each goal is closed with a net, so a ball sitting on it rolls back into play."],
        ["Is Street Football finished?", "It's a playtest: new and still being tuned. If something feels off, tell us with Report a problem under the game."],
      ],
    },
    penalty: {
      intro:
        "Penalty Shootout is a free 3D penalty kick game in your browser. Take five penalties each against Hops, then sudden death: you shoot and you keep goal. Swipe through the ball to place your shot, bend the swipe to curl it into the corner, or chip it over a keeper who dives early. In goal, read the kicker's run-up and dive at the strike. Play Hops on Easy, Normal or Hard, or play a friend online with a link. No download, no sign-up, and no money involved: it is just football.",
      howTo: [
        "To shoot, swipe from the ball towards the spot in the goal you want. The faster you swipe, the harder the shot; only the last flick counts, so let go while your finger is still moving.",
        "Bend the swipe to curl the ball: a swipe that bows to the left bends it left, one that bows right bends it right. A straight swipe hits it straight.",
        "Press Chip (or hold Shift on a computer) for a lob that drops under the bar, good against a keeper who goes early.",
        "In goal, swipe to where you want to dive. Go at the moment of the strike: dive too early and a smart kicker sees it and goes the other way.",
        "Each side takes five kicks. If it is level, it goes to sudden death: one kick each until one scores and the other misses.",
      ],
      tips: [
        "Hard and low into a corner beats a keeper more often than a soft shot to the top corner. Save the top corners for when you have real pace.",
        "Mix up your corners. On Normal and Hard, Hops remembers where you shoot and starts to guess right.",
        "Watch the run-up: a wide run-up from one side usually means the ball goes across the keeper. Tap Hops' face for a hint.",
      ],
      faq: [
        ["Can I play penalties against a friend?", "Yes. Pick Play online and send your friend the link. You both choose at once, the shot and the dive, then the kick plays out on both screens."],
        ["Is this a betting game?", "No. Penalty Shootout is a free football game with no money, no bets and no prizes. You play for the score and your leaderboard place."],
        ["Can I play on my phone?", "Yes. Hold the phone upright and swipe with your thumb. It also plays with a mouse on a computer."],
        ["How do I curl the ball?", "Make your swipe bend. The more it bows, the more the ball curls, shown as the curl meter while you swipe."],
      ],
    },
    pool: {
      intro:
        "Pool is a free 8-ball pool game in your browser. Break the rack, claim solids or stripes, clear your group and sink the 8 in the pocket you call. The table plays like a real one: the cue ball takes topspin, backspin and side spin, balls throw off each other and bounce true off the cushions. Play Hops on Easy, Medium or Hard, or pass one phone between two players. No download, no sign-up.",
      howTo: [
        "Drag anywhere on the table to turn the cue round the cue ball. The finger never snaps the cue: it turns by how far you move. Tap a ball to aim straight at it, and use the strip under the table for tiny adjustments.",
        "Pull the power bar on the right down and let go to shoot. The further you pull, the harder the shot. In the top view you can also grab the cue behind the ball and pull it back.",
        "Tap the cue ball in the corner to add spin: hit low to draw the cue ball back, high to follow through, left or right for side spin.",
        "The first ball you pot after the break makes your group: solids (1–7) or stripes (9–15). Pot all seven, then the 8. Before the 8 you choose its pocket, and potting it anywhere else loses the game.",
        "Fouls give your opponent ball in hand: potting the cue ball, hitting the wrong group first, hitting nothing, or no ball reaching a cushion after contact.",
      ],
      tips: [
        "Think one shot ahead: after you pot a ball, where will the cue ball stop? A little draw or follow leaves you the next easy pot.",
        "On the break, hit the front ball full and hard. A soft break leaves the rack tight and hands your opponent an open table.",
        "When you have no good pot, play safe: roll the cue ball behind your own balls so your opponent has no clear shot.",
      ],
      faq: [
        ["Can I play pool with a friend?", "Yes. Pick Pass & play and hand the phone over after each turn, or share one computer."],
        ["What happens if I pot the 8 early?", "You lose the game, just like in real 8-ball. Potting the 8 on the break is the only exception: it goes back on the spot."],
        ["How do I put spin on the cue ball?", "Tap the white ball in the corner and drag the red dot: low for draw, high for follow, left or right for side spin. The cue tip moves to match."],
        ["Can I play on my phone?", "Yes. Pool plays upright on phones, with the table running up the screen and the controls under your thumbs."],
      ],
    },
    seesaw: {
      intro:
        "Seesaw is a free co-op balancing game for two in your browser. Two friends share a plank on a pivot: jump down onto one end and the other end flings your partner into the air. Use those throws to collect every treat on the screen. Play on one keyboard, on one phone with a pad set each, or online on two phones with an invite link. 36 levels in three worlds, with penguins, bunnies or salt and pepper.",
      howTo: [
        "Player 1 moves with A and D, jumps with W and slams with S. Player 2 uses the arrow keys. On a phone, each of you takes one side of the screen.",
        "Stand on one end of a seesaw. When your partner lands on the other end, your end shoots up and throws you into the air.",
        "The harder the landing, the higher the throw: fall from a tall block, or press down in the air to slam onto the plank.",
        "While you fly, steer left or right to reach a treat or a ledge. Collect every treat to clear the level; finish fast for three stars.",
      ],
      tips: [
        "Before a throw, check that the one being thrown stands right at the end of the plank: that's where it throws highest.",
        "Missed? The plank stays tipped your way, so your partner only has to hop on again.",
        "Apart? Pick Online and send the invite link: each of you plays on your own phone.",
      ],
      faq: [
        ["Can we play on two phones?", "Yes. Pick Online, create a table and send your partner the link: each of you plays on your own phone."],
        ["Can two people play on one phone?", "Yes. In Two players each of you gets buttons on your own side of the screen: left, right, jump and slam."],
        ["How do I get three stars?", "Collect every treat quickly. Each level has a target time: beat it for three stars, take a little longer for two."],
      ],
    },
    threelegged: {
      intro:
        "Three-Legged Dash is a free online three-legged race game for pairs, right in your browser. You and a partner have your inner legs tied together with a red ribbon, and you only run well if you move as one: both of you tap Step on every beat of the music, and both press Jump together at each hurdle. Race Hops' teams in the three-race Sports Day Cup on one keyboard (one or two pairs), on one phone held sideways, or online with up to four pairs, two to a pair, each on your own device. No download.",
      howTo: [
        "Tap Step on every beat. The beats take turns: on TIE beats your tied inner legs step forward, on OUT beats your outer legs do. Follow the squares on the step track and tap as each one reaches the yellow line.",
        "Both partners tap every beat. On the beat and together, you take a full stride; a little off the beat, you wobble and slow down; miss a beat (or tap twice), you trip, and two trips in a row knock you both over.",
        "When “Jump together!” pops up, both press Jump within a quarter of a second, just before the hurdle. Jump too late and you run into it and fall.",
        "On one keyboard, player 1 steps with A and jumps with W, player 2 steps with L and jumps with I; a second pair uses V and F, N and J. On a phone held sideways, each partner gets a big Step button and a Jump button in their own corner.",
        "A cup is three races: Warm-up, Hurdles and The Final, a little faster each time. Every race gives 4, 3, 2 or 1 points by place, and the pair with the most points wins the cup.",
      ],
      tips: [
        "Tap on the beat, not as fast as you can: an extra tap counts as a trip.",
        "Count out loud together, “tie, out, tie, out”. Pairs who talk stay in step.",
        "A long streak of strides on the beat makes you a little faster each time, so a clean run beats a frantic one.",
      ],
      faq: [
        ["How many people can play Three-Legged Dash?", "Two players make a pair. Play one pair on a phone, one or two pairs on one keyboard, or 2 to 8 people online, two to a pair. Hops runs any empty lane, and partners anyone who comes alone."],
        ["How do you win a three-legged race?", "Keep in step: both partners move the tied legs together, then the outer legs together, to a steady count. Short, even steps beat long rushed ones, and talking (\"tie, out\") keeps you together."],
        ["Is Three-Legged Dash free?", "Yes. It's free in the browser on phones and computers, with no download and no sign-up."],
        ["Can I play online with friends?", "Yes. Pick Online, invite friends with a link or code, or use Quick match. Each of you runs one leg of a pair on your own device."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush is a free io game for 16 players, right in your browser, and every one of them plays for themselves. You run around a big paper floor and, with every step, stand a domino behind you: your line. Domino packs lying about fill your hand. Topple your line and a wave runs down it from the end nearest you; every domino that falls is a point for you. A falling domino also knocks over any domino standing close by, other people's too, and those points are yours, so run across a rival's line before you topple. But if a wave somebody else started runs all the way up your line while you're standing at its end, you're knocked over. Play now and you drop into a floor that is already going, or open a party room and invite friends. No timer, no download, no sign-up.",
      howTo: [
        "Steer with the mouse, the arrow keys or WASD. On a phone, drag anywhere on the floor and you run that way.",
        "Run over the domino packs to fill your hand. Each pack gives five dominoes, and while you hold some you stand one behind you every step.",
        "Topple with Space, a click or the big Topple button on a phone. A wave runs down your line from the end nearest you and every domino that falls scores a point. Your next domino starts a new line.",
        "A falling domino knocks over any domino standing right next to it, whoever's it is. Lay your line across a rival's, then topple: your wave jumps into their line and every domino of theirs that falls is your point.",
        "Watch your own line. When your runner flashes red, a wave you didn't start is running up it. Topple at once: your own wave from your end keeps you safe.",
        "If a wave someone else started reaches the newest domino of your line while you're standing by it, you're knocked over and see your end card: your points, your biggest topple, your best place and your time.",
      ],
      tips: [
        "Topple often when other runners are close. A long line is worth a lot, but it's also a long fuse.",
        "The best points come from other people's lines. Look for a long line nearby, run straight across it, then topple.",
        "Keep your hand full. With no dominoes in hand you leave no line behind you, so you have nothing to topple.",
        "Lines that cross fall together. Before you run through a long line, think about whose wave could reach it first.",
        "A red ring round your runner means danger. Toppling right away is almost always the answer.",
      ],
      faq: [
        ["What is Domino Rush?", "Domino Rush is a browser io game for 16 players. You lay a line of dominoes as you run and topple it for points, and a wave can jump from your line into other people's."],
        ["Are there teams?", "No. Everyone plays for themselves. Hops runs every seat nobody else is in, under ordinary names, so the floor is always full."],
        ["How do I get knocked out?", "Only by a wave someone else started. If it runs up your line to its newest domino while you're standing next to it, you're knocked over. Toppling your own line first keeps you safe."],
        ["Do I lose my points if I'm knocked over?", "No. Every domino that fell for you stays on your score. The run ends, and your end card shows your total."],
        ["How do I play with friends?", "Pick Party room, invite friends with the link or code and choose how many seats are for people. Everyone runs on the same floor and Hops plays the empty places."],
        ["Is Domino Rush free?", "Yes. It's free in the browser on phones, tablets and computers, with no download and no sign-up. Sign in to put your points on the leaderboard."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag is a free io game of tag for 16 players, right in your browser, and every one of them is playing for themselves. The sun crosses the sky over an asphalt schoolyard, and every player casts a shadow away from it: long in the morning and at sunset, short at noon, and longer the bigger you are. Lay your shadow on a rival and their glow flows into you. Keep a smaller player in your shadow for a moment and they are tagged out, and half of their glow is yours. Tree shade is safe, and at night nobody can be tagged. Play now and you drop straight into a yard that is already going, or open a party room and invite friends. No timer, no download, no sign-up.",
      howTo: [
        "Steer with the mouse, the arrow keys or WASD. On a phone, drag anywhere on the yard and you run that way.",
        "Run over the sun motes lying about the yard to pick them up. Each one adds to your glow, and more glow makes you bigger.",
        "Watch the sun at the top of the screen. Shadows point away from it: west in the morning, north at noon, east at sunset, and they are longest at the two ends of the day.",
        "Stand so your shadow lies on another player and their glow flows into yours. Keep a smaller player's middle in your shadow for a second in all (slipping out only drains the tag ring slowly) and they are tagged out: you take half their glow.",
        "Keep out of bigger players' shadows. A ring fills round you while one holds all of you: dash out before it closes, or run into the shade under a tree, where nothing can drain or tag you.",
        "Dash with Space, a click or the round Dash button on a phone. It is short and needs a moment to come back, so use it to escape or to catch.",
        "If you are tagged out you see your end card: your brightest glow, how many you tagged, your best place and your time in the sun.",
      ],
      tips: [
        "Hunt at sunrise and sunset. Long shadows reach far, so that is when the big players catch the small ones, and when you should hide if you are small.",
        "Noon is the safe time to gather motes in the open: shadows are short and it is hard to catch anyone.",
        "Only a bigger player can tag you, but anyone's shadow can drain you. Don't stand still next to other players.",
        "Tree shade moves with the sun. Glance at where it falls before you run for it.",
        "A very big glow slowly spills behind you as motes. Keep moving and keep catching to stay at the top of the board.",
      ],
      faq: [
        ["What is Shadow Tag?", "Shadow Tag is a browser io game for 16 players where shadows do the tagging. Your shadow drains anyone it lies on, and a bigger player's shadow can tag a smaller one out."],
        ["Do you play in teams?", "No. Every player is on their own. Hops plays every seat nobody else is in, under ordinary names, so the yard is always full."],
        ["Why can't I tag a player who is bigger than me?", "Tagging needs all of the other player inside your shadow, and a shadow is only a little wider than the player who casts it. You can still drain a bigger player's glow with your shadow."],
        ["What happens at night?", "At the end of every day the sun sets for a few seconds. There are no shadows at night, so nobody can be drained or tagged, and then a new morning begins."],
        ["How do I play with friends?", "Pick Party room, invite friends with the link or code and choose how many seats are for people. Everyone runs in the same yard and Hops plays the empty places."],
        ["Is Shadow Tag free?", "Yes. It is free in the browser on phones, tablets and computers, with no download and no sign-up. Sign in to put your brightest glow on the leaderboard."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir is a free io rhythm game for 16 players, right in your browser. You lead a choir of fireflies through a walled garden at midnight, and the whole garden keeps one beat. Blink on the beat and your choir sings: a ring of light spreads out and every wild firefly inside it joins you. Keep blinking in time to build a streak, because a longer streak makes your song stronger, and a stronger song near another choir takes some of its fireflies. Blink off the beat and your streak drops a step and you're hushed for a moment, so it is timing, not speed, that wins. Play now and you drop straight into a garden that is already going, or open a party room and invite friends. No timer, no download, no sign-up.",
      howTo: [
        "Steer your lead firefly with the mouse, the arrow keys or WASD. On a phone, drag anywhere on the garden and your choir turns that way.",
        "Listen for the beat, or watch the dotted ring round your choir: it closes on you at every beat, and the dots at the bottom count the beats of each phrase.",
        "Blink on the beat with Space, a click or the round Blink button on a phone. Your choir sings and every wild firefly inside the ring of light joins it.",
        "Blink on beat after beat to build a streak. Each blink in time plays a higher note, your ring reaches further and your song grows stronger.",
        "Sing near another choir with a stronger song and some of its fireflies change sides. A blink off the beat costs one step of your streak and hushes you for a moment, and a choir that stops singing slowly drifts apart.",
        "If you are out-sung when your choir is almost gone, it scatters and you see your end card: your biggest choir, how much of the garden you lit, your best streak and your time.",
      ],
      tips: [
        "Count along: one, two, three, four. A steady blink on every beat is worth far more than fast tapping, which only mutes you.",
        "Only fly at another choir when your streak is longer than theirs. Watch your In time number in the bar before you close in.",
        "Very big choirs fly slower and are easier to reach. A small choir with a long streak can take fireflies from a giant.",
        "Keep blinking even with nothing in reach. Your streak stays ready for the next fight and your choir doesn't drift apart.",
        "Turn the sound on: the beat ticks softly, and the notes you sing climb a scale as your streak grows, so you can hear when you're in time.",
      ],
      faq: [
        ["What is Firefly Choir?", "Firefly Choir is a browser io game where you play to a beat. Every player leads a choir of fireflies, and blinking in time is how you gather more and take them from other choirs."],
        ["Does tapping fast help?", "No. A blink off the beat costs one step of your streak and hushes you for a moment, so steady timing always beats fast tapping."],
        ["How many people play in one garden?", "Sixteen choirs. People drop in at any time and Hops leads every choir nobody else is leading, so the garden is always full."],
        ["How do I play with friends?", "Pick Party room, invite friends with the link or code, and choose how many seats are for people. Everyone leads their own choir."],
        ["Is Firefly Choir free?", "Yes. It is free in the browser on phones, tablets and computers, with no download and no sign-up. Sign in to put your biggest choir on the leaderboard."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight is a free io kite-fighting game for 16 players in squads of two, right in your browser. Your kite flies above a golden sea of clouds and leaves its string behind it. Reel in spools to make that string longer, then cut rivals loose by flying across their strings. The gold part of every string, right next to its kite, is the neck: cross it and that kite flies off for good. Cross a string further back and only its old end falls away, as spools for anyone to collect. Play now and you drop straight into a sky that is already going, or open a party room and invite friends. No timer, no download, no sign-up.",
      howTo: [
        "Steer with the mouse, the arrow keys or WASD. On a phone, drag anywhere on the sky and your kite turns that way.",
        "Your kite never stops. Everywhere it flies it leaves its string, and the string is as long as the number at the top of the screen.",
        "Fly over spools on the clouds to reel them in: each one adds a metre of string. Gold spools come from strings that were cut and fade after half a minute.",
        "Cross another kite's string to cut it. Crossing the glittering gold neck nearest its kite sends that kite flying off; crossing further back chops off the old end and drops it as spools.",
        "Hold Pull (Space, the left mouse button or the round button on a phone) to fly faster. Pull uses up string, so it is for escapes and attacks.",
        "Your partner's string is always safe for you, and yours for them. When your own neck is cut you see your end card: your longest string, the kites you cut, your time in the sky and your best place.",
      ],
      tips: [
        "Watch which way rival kites are heading, not just where they are. If one turns towards your gold neck, turn away hard or Pull.",
        "A long string scores well but is a long target. Keep it curled near your partner, where rivals have to get past two kites.",
        "Chop rivals' old ends when you are long and they are close: the spools fall right in front of you.",
        "Attack a neck from the side, not head on, so your own neck stays behind you.",
        "Spend Pull in short bursts. Two seconds at the right moment beat ten seconds of wasted string.",
      ],
      faq: [
        ["What is Kite Fight?", "Kite Fight is a browser io game based on the old sport of kite fighting, where flyers try to cut each other's strings. Here every kite's string is the path it has flown, and crossing a rival's string with your kite cuts it."],
        ["What is the gold part of the string?", "It is the neck: the last 15 metres of string nearest each kite. Cross a rival's neck and that kite flies off; keep yours away from other kites."],
        ["How many people play in one sky?", "Sixteen kites, in eight squads of two. People drop in at any time and Hops flies every seat nobody is in, so the sky is always full."],
        ["How do I play with friends?", "Pick Party room, invite friends with the link or code, and choose how many seats are for people. Friends in seats next to each other fly in the same squad."],
        ["Is Kite Fight free?", "Yes. It is free in the browser on phones, tablets and computers, with no download and no sign-up. Sign in to put your longest string on the leaderboard."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad is a free io game for 16 players in squads of two, right in your browser. Every blob is a glossy drop of slime on a green cutting mat: leave your squad's land, draw a line, and loop back home to claim everything the line closes off. Splat rivals by touching their lines, revive your partner when they get splatted, and stitch your loops together for huge claims. Play now and you drop straight into a room that is already going, or open a party room and invite friends. No timer, no download, no sign-up.",
      howTo: [
        "Steer with the mouse, the arrow keys or WASD. On a phone, drag anywhere on the mat and your blob heads that way.",
        "While you are on your squad's land you are safe. As soon as you leave it, your blob draws a line of slime behind it.",
        "Come back to your land and the line, and everything it closes off from the edge of the mat, becomes your squad's goo. The striped area shows what you would claim if you went home now.",
        "Touch another squad's line to splat that blob. If anyone touches your line, or you cross your own, you are the one splatted.",
        "When your partner's line touches yours, you both claim at once: a stitch. A splatted blob leaves a ghost for 5 seconds; your partner revives it by touching it, an enemy pops it. A revive can only happen once every 45 seconds.",
        "When your ghost is gone you see your splat card: your biggest share of the mat, your splats and how long you lasted. Play again drops you back in beside your partner.",
      ],
      tips: [
        "Start with short loops that leave and return to your land close together: small, safe claims add up fast.",
        "Watch who is near your line, not just where you are going. Head home the moment a rival turns towards you.",
        "Plan loops with your partner: one draws the left side, the other the right, and you meet in the middle for a stitch.",
        "Rivals are most open far from their own land, with a long line behind them. That is the time to cut across it.",
        "Stay close enough to your partner to revive them; a revived blob keeps the squad's land and a 3-second shield.",
      ],
      faq: [
        ["What is an io game?", "An io game is a quick multiplayer browser game where many players share one map and you can join at any moment. Goo Squad is a territory io game: you grow your land by drawing loops and lose it if someone cuts your line."],
        ["How many people play in a room?", "Sixteen: eight squads of two. In a party room your friends take seats and Hops fills every empty seat, so the room is always full."],
        ["How do I play with friends?", "Pick Party room, invite friends with the link or code, and choose how many seats are for people. Friends in seats next to each other play in the same squad."],
        ["Does the game have a timer?", "No clock while you play, but the room plays in rounds. Once most of the mat is taken, no new bases appear: a splat is for good unless your partner revives you, and the last squad left (or the biggest one after three minutes) wins the round. Then everyone starts again on a clean mat."],
        ["Is Goo Squad free?", "Yes. It is free in the browser on phones, tablets and computers, with no download and no sign-up. Sign in to put your biggest turf on the leaderboard."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up is a free online party game for 2 to 8 friends, right in your browser. Everyone plays a round little clay friend, and each level only ends when every one of you is through the door. Heavy crates need several friends pushing at once, high ledges need someone standing on someone's head, and plates keep gates open only while someone waits on them. Play up to four on one keyboard, two on one phone held sideways, or 2 to 8 online, each on your own device. Ten hand-made levels in the Sunset Hills, no download.",
      howTo: [
        "Move left and right and jump. On one keyboard, player 1 uses A, D and W, player 2 the arrow keys, player 3 J, L and I, and player 4 F, H and T. On a phone held sideways, each friend gets buttons on their own side.",
        "Grab the key and carry it to the door. Once the door is open, everyone has to walk in: the level ends when the last friend is through.",
        "A crate shows how many friends must push it at once (never more than are playing). Push one into a pit and it becomes a bridge; push one against a ledge and it becomes a step.",
        "If a ledge is too high, one friend stands still and another jumps onto their head, then up.",
        "Plates keep their gate open, or their bridge in place, only while enough friends or any crate stand on them. Spikes send whoever touches them back to the start.",
      ],
      tips: [
        "Talk before you move: most levels need one friend to wait on a plate or be a step for the others.",
        "Don't stand on a friend who's about to jump: your weight blocks their jump.",
        "Three stars: everyone home, nobody falls, and beat the level's time.",
      ],
      faq: [
        ["How many people can play Huddle Up?", "2 to 8. Up to four on one keyboard, two on one phone, or 2 to 8 online, each on their own device."],
        ["How do we play online?", "Pick Online, then invite friends with a link or code, or use Quick match to find a group. Each of you steers your own friend."],
        ["Is Huddle Up free?", "Yes. It's free in the browser on phones and computers, with no download and no sign-up."],
        ["What happens if someone leaves mid-level?", "The level carries on with the people still there, and crates and plates ask for fewer friends."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove is a free fire and water game for two, right in your browser. Wick is made of fire and Drip is made of water: Wick walks through lava, Drip through the sea, and you only get through each isle by helping each other. Play on one keyboard (WASD and the arrows), on one phone held on its side with a pad each, or online on two devices, with a friend's link or a quick match. Ten hand-made levels on the Lighthouse Isles, no download.",
      howTo: [
        "Wick moves with A and D and jumps with W. Drip uses the arrow keys. On a phone held on its side, Wick's buttons are on the left and Drip's on the right.",
        "Lava is safe for Wick and the sea is safe for Drip. Step into the other one's pool and you both go back to the start. Purple tar sends either of you back.",
        "Wick picks up the orange sparks, Drip picks up the blue pearls.",
        "Stand on a plate to open its gate or light its glow bridge. Often one of you holds a plate while the other gets through.",
        "When Wick stands on a steam vent, steam rises above it and carries Drip up. Finish by getting each of you into your own door: the sun door for Wick, the wave door for Drip.",
      ],
      tips: [
        "Talk it through: most levels need one of you to wait on a plate or a vent while the other moves.",
        "The pool that isn't yours is never more than a jump wide, so take a run-up.",
        "Three stars: get home, collect every spark and pearl, and beat the level's time.",
      ],
      faq: [
        ["Is Cinder Cove a fire and water game?", "Yes. It's an original fire and water co-op game made for GameLake: one player is fire, the other is water, and each can only cross their own pools."],
        ["Can we play on two devices?", "Yes. Pick Online and send your friend the link, or use Quick match to team up with someone new. Each of you plays your own character on your own device."],
        ["Can two people play on one phone?", "Yes. Turn the phone on its side: Wick's buttons are on the left, Drip's on the right."],
        ["Is Cinder Cove like Fireboy and Watergirl?", "If you enjoy fire and water puzzles like Fireboy and Watergirl, Cinder Cove plays in the same spirit: two friends, one of fire and one of water, each with their own pools, gems and door. It's an original game with its own characters and levels, not part of that series."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring is a free co-op platformer for two, right in your browser. Rosa and Blu, two little lantern spirits, are tied together by one glowing string, and every rooftop only opens when you both reach the lantern door. Play on one keyboard (WASD and the arrows), on one phone with a pad set each, or online on two phones with an invite link. 48 hand-made levels in four worlds (Lantern Rooftops, Clockwork Tower, Snowy Pass and Festival Night), no download.",
      howTo: [
        "Rosa moves with A and D, jumps with W and pulls with S. Blu uses the arrow keys. On a phone, each of you takes one side of the screen.",
        "The string is short: when it is tight, it holds you back, and whoever stands on firm ground holds the one in the air.",
        "Pink blocks only hold Rosa and blue blocks only hold Blu. Stone holds both. Pink walls stop Rosa but let Blu through, and blue walls the other way round.",
        "Stand on a plate to open its gate, or to light up a glow bridge. Spikes send you both back to the start of the level.",
        "Stand on firm ground and hold Pull to reel your partner in, even up a wall too high to jump. Get both of you into the lantern door to finish, and grab the three stars on the way.",
      ],
      tips: [
        "Talk it through: most levels need one of you to wait, hold a plate or anchor the string while the other moves.",
        "Fell short of a ledge? Let the one who can climb go first, then pull the other one up.",
        "Dangling on the string? Press left or right to swing towards a star.",
      ],
      faq: [
        ["Can we play on two phones?", "Yes. Pick Online, create a table and send your partner the link: each of you plays on your own phone."],
        ["Can two people play on one phone?", "Yes. In Two players each of you gets a set of buttons on your own side of the screen: move, jump and pull."],
        ["How do I get three stars?", "Collect all three stars in a level before you both step into the door. Some stars sit where only Rosa or only Blu can reach."],
        ["What's new in Festival Night?", "Balloons that bounce you up (hold Jump as you land for a higher bounce), paper lanterns that light the lantern bridges for a few seconds, and hooks: hold Pull in the air to hang on, then your partner can swing across under you."],
      ],
    },
    thisorthat: {
      intro:
        "Play This or That free online with your partner: pick the card you like more, then guess which one they picked. It's a gentle way to find out how well you know each other. Play on one phone, together online with a link, or try the Daily 5, the same five questions for everyone each day. 100 questions in five packs: Everyday, Date night, Travel, Food and Dreams.",
      howTo: [
        "Choose a question pack (or Mix) and how many rounds, then press Start. On one phone you take turns and pass it over; online each of you uses your own phone.",
        "Each round, tap the card you like more and lock it in. Your pick stays secret until the reveal.",
        "Then guess which card your partner picked. Every right guess scores a point for you.",
        "The reveal shows both picks. Matching picks are a sweet little moment; different picks are something new to ask about.",
        "At the end Hops shares how in sync you were, and suggests one thing worth talking about. Tap Keep discovering for a fresh set of questions.",
      ],
      tips: [
        "There are no wrong answers. A different pick isn't a miss, it's a story you haven't heard yet.",
        "Ask why. The best part of the game is the conversation after each reveal.",
        "Try a pack you wouldn't normally choose: Dreams brings out big answers and Date night works well for a first date.",
        "Play the Daily 5 together each evening: five questions take about three minutes and the questions change every day.",
        "Long distance? Create an online table and send the link. You see each other's answers at the same moment.",
      ],
      faq: [
        ["How do you play This or That with a partner?", "Each round shows two cards. You both secretly pick the one you like more, then each guess what the other picked. After the reveal you see matches, surprises and who guessed right."],
        ["Can we play This or That online as a couple?", "Yes. Choose **Online**, create a table and send your partner the link. You each play on your own phone and both answers are revealed at the same time."],
        ["Is there a daily version?", "Yes. The Daily 5 is five new questions every day, the same for everyone, and it counts towards your daily streak. Play it together on one phone."],
        ["How many questions are there?", "There are 100 questions in five packs: Everyday, Date night, Travel, Food and Dreams. A game uses 8 or 12 of them, and the game avoids ones you've seen lately so it stays fresh."],
        ["What if we pick different things a lot?", "That's a good sign, not a bad one. Different picks are the most interesting part: each one is a small thing you just learned about each other."],
      ],
    },
    bingo: {
      intro:
        "Play bingo free online: choose 75-ball bingo (the US game, a 5 × 5 card with a free space) or 90-ball bingo (the UK game with three-row tickets). Hops calls the numbers, you dab them and shout first for each prize: a line, then a full card, or one line, two lines and a full house. Play Hops and two friends, play online with up to 8 people, or use the bingo caller to run a game at home with printable cards. No money, no sign-up.",
      howTo: [
        "Pick 75 or 90 balls, one or two cards and the calling speed, then start.",
        "Hops calls a ball every few seconds. If the number is on your card, tap it to dab it (or switch on Auto-dab).",
        "The prize being played is lit up: a line first, then two lines (90 balls) and the full house. Complete it and tap the big button before anyone else.",
        "Caller mode is for bingo at home: draw the balls, show the board on a TV or laptop, read the numbers aloud and print six cards to play with.",
      ],
      tips: [
        "Play two cards for more chances, once you're quick at dabbing.",
        "Teach me lights up called numbers you missed and shows what you still need for the prize.",
        "On 90-ball tickets, watch the row with the fewest numbers left: it's your best shot at a line.",
        "Hops' friends claim a moment after they win, so a quick tap still gets the prize.",
      ],
      faq: [
        ["How do you play bingo?", "Everyone has a card of numbers. A caller draws balls one by one; you mark each number that's on your card. The first person to complete the pattern being played (a line or a full card) calls bingo and wins that prize."],
        ["What's the difference between 75-ball and 90-ball bingo?", "75-ball bingo is played in the US on a 5 × 5 card under the letters B I N G O, with a free space in the middle. 90-ball bingo is the UK and European game, with tickets of 3 rows and 9 columns and prizes for one line, two lines and a full house."],
        ["Can I play bingo online with friends?", "Yes. Choose Online, then Play a friend, and send the link. Up to 8 people can play; the table calls the numbers and checks every win."],
        ["Can I use this as a bingo caller?", "Yes. Caller mode draws the balls, shows every number called on a board, reads them aloud and prints cards, so you can run bingo at home or in a classroom."],
        ["Is it real-money bingo?", "No. GameLake bingo is just for fun: free, with no money, no bets and no sign-up."],
      ],
    },
    xmasquiz: {
      intro:
        "Play the Christmas Quiz free online: 130 Christmas trivia questions in five packs (Christmas trivia, Christmas movies, Christmas songs, riddles and an emoji quiz), with four answers each and a clock for bonus points. Play solo, pass one phone round the family table in Party mode, take the Daily five every day, or play online with up to 8 friends who all answer the same question at once. Every answer comes with a fun fact, and there's no sign-up or download.",
      howTo: [
        "Pick a pack: Christmas trivia, movies, songs, riddles, emoji or a mix, and choose 10, 15 or 20 questions.",
        "Read the question and tap one of the four answers before the time bar runs out. Right answers score 100 points, plus up to 100 more for speed.",
        "After each question you see the right answer and a fun fact. Tap Next question to go on.",
        "Party mode: 2 to 6 people take turns on one phone, each with their own questions. Online: everyone answers the same question at the same time, and the first right answers get extra points.",
      ],
      tips: [
        "Read all four answers before you tap: the wrong ones are often close.",
        "On the emoji quiz, say the emojis out loud: they usually spell out the title in order.",
        "Riddles describe something you can see at Christmas: picture the room on Christmas morning.",
        "Stuck? Teach me shows the right answer and the story behind it (but the Daily is on your own).",
      ],
      faq: [
        ["What are good Christmas trivia questions?", "Good Christmas trivia mixes traditions (where the Christmas tree began: Germany), films (where the family flies in Home Alone: Paris), songs and riddles. This quiz has 130 of them in five packs, each with a fun fact."],
        ["How do you play the Christmas Quiz with family?", "Pick Party, choose 2 to 6 players and pass the phone round. Each person answers their own question while the others wait, and the highest score wins. Or play Online so everyone answers on their own phone."],
        ["Can we play the Christmas quiz online together?", "Yes. Choose Online and Play a friend, send the link and up to 8 people join. Everyone gets the same question at once, in their own language."],
        ["Is there a new Christmas quiz every day?", "Yes. The Daily has five new questions every day, the same for everyone, so you can compare scores."],
        ["Is it free?", "Yes. It's free in the browser on phones, tablets and computers, with no account and no download."],
      ],
    },
    hopsketch: {
      intro:
        "Play Hopsketch, a free guess the drawing game for 2 to 8 players: each turn one person picks a word and draws it, and everyone else races to type it. Letters you get in the right place fill in your blanks, and the first to type the whole word wins the turn. Online, friends join with a link from their own phones or computers; on one device, you pass it round. A timer, letter hints and awards at the end make it a great party game, with no sign-up or download.",
      howTo: [
        "Choose Online and Play a friend, pick how many players, turns and seconds, and send the link. The host starts when everyone is in (or play on Same device and pass it round).",
        "When it's your turn, pick one of three words: easy, medium or hard. Harder words are worth more points.",
        "Draw it before the time runs out. No letters or numbers! You have a pen, a marker, fill, an eraser, colours and three sizes.",
        "Everyone else types guesses. Letters in the right place fill in your own blanks and score a few points; the first to type the whole word wins the turn. Wrong guesses show up for all to see, and Hops tells you privately when you're close.",
        "Blanks show how many letters the word has, and letters appear for everyone at half time and with a quarter left. After everyone has drawn, the highest score wins.",
      ],
      tips: [
        "Draw the big shape first, then add one detail that gives it away: ears and whiskers turn a circle into a cat.",
        "For hard words, draw the parts: 'sandcastle' is a bucket of sand and a castle.",
        "Guessers: keep typing. Every letter in the right place fills in your blanks, and wrong guesses cost nothing.",
        "Watch the blanks: the number of letters and spaces narrows it down a lot.",
      ],
      faq: [
        ["How do you play guess the drawing?", "One player gets a secret word and draws it without letters or numbers; the others type guesses. Letters in the right place fill in, and the first to type the whole word wins the turn and the most points. Everyone takes a turn to draw."],
        ["How many people can play?", "2 to 8 players. Online, everyone plays on their own device with an invite link. On one device, the artist draws and the others take turns typing their guesses on it."],
        ["How are points scored?", "Typing the word wins the turn: up to 150 points, less as time runs out. Each letter you get in the right place before that is worth 5. Harder words multiply the points, and the artist gets half of the winner's points."],
        ["Is Hopsketch free?", "Yes. It's free in the browser on phones, tablets and computers, with no account, no download and no ads in the game."],
        ["Can I play draw and guess with friends online?", "Yes. Choose Online, then Play a friend, and send the link or code. Up to 8 people can join one table."],
      ],
    },
    hangman: {
      intro:
        "Play Hangman free online: guess the hidden word one letter at a time before the figure on the gallows is complete. Every word comes with a category as your hint, like Fruit or Birds. Easy gives you 10 misses, Normal 7 and Hard 5, with a new Daily word every day, 2 players on one device and online tables for 2 to 6 friends.",
      howTo: [
        "A hidden word waits beside the gallows, one tile per letter. The category above it tells you what kind of word it is.",
        "Tap a letter on the keyboard or type it. If it's in the word, it appears in every slot where it belongs.",
        "If it isn't, one more part is drawn: the head, body, arms and legs of the figure on the gallows (on Easy the gallows is built first).",
        "Find the whole word before your misses run out. One hint a round turns over a letter for you, and dashed outlines show how many guesses are left.",
        "Fewer misses earn more stars. The Daily word is the same for everyone that day; 2 players lets one person type a secret word for the other to guess.",
      ],
      tips: [
        "Start with the vowels: E and A are in most words, and they show the shape of the word quickly.",
        "Then try the common consonants, like T, N, S, R and L, before the rare ones like Q, X and Z.",
        "Use the category: once a few letters are showing, think of words from that group that fit the gaps.",
        "Stuck? Tap Teach me and Hops suggests the letter found in the most words that still fit.",
      ],
      faq: [
        ["How do you play Hangman?", "One player thinks of a word and shows a blank for each letter; the other guesses letters. A right letter fills in its blanks, a wrong one adds a stroke to the drawing. Guess the word before the drawing is finished to win."],
        ["What is the best first letter in Hangman?", "E is the most common letter in English words, followed by A, R, I and O. Starting with vowels shows the shape of the word fastest."],
        ["How many misses do you get?", "Here you get 10 misses on Easy (the gallows is drawn too), 7 on Normal and in the Daily, and 5 on Hard, where arms and legs come in pairs."],
        ["Can I play Hangman with a friend?", "Yes. Choose 2 players to take turns typing a secret word on one device, or Online, then Play a friend, to play with 2 to 6 people: one person types a secret word, the others take turns guessing letters, and the job of choosing the word moves round the table every round."],
      ],
    },
    wordladder: {
      intro:
        "Play Word Ladder free online: turn the start word into the target word by changing one letter at a time, and every step has to be a real word, like COLD, CORD, CARD, WARD, WARM. Easy has 3-letter words, Medium 4 and Hard 5, with a new Daily ladder every day and races against a friend.",
      howTo: [
        "You start at the bottom of the ladder with the start word. The target word waits at the top.",
        "Tap a letter in your word, then tap its new letter on the keyboard. If the new word is real, it becomes the next rung. You can also type a whole word and press Enter.",
        "Change exactly one letter per step and keep the letters in their places. A word that isn't in the list, or a change of more than one letter, is refused.",
        "Par is the fewest steps the ladder can be climbed in. Reach the target in par for three stars; Undo takes back a step at any time.",
        "Reveal a step plays the next rung for you but costs a star. The Daily is a 4-letter ladder, the same for everyone that day.",
      ],
      tips: [
        "Look at the target first and count the letters that already match. Change the letters that differ, one by one.",
        "Vowels are the hardest letters to swap. Plan the step that changes a vowel early, while you still have room to move.",
        "If you're stuck, change a letter that's already right for one step: a detour of one rung often opens the way.",
        "Watch Hops: he tells you whether a step brought you closer, kept you level or took you further away.",
      ],
      faq: [
        ["How does a word ladder work?", "You change one letter at a time to get from the start word to the target word, and every word in between must be a real word. COLD to WARM goes COLD, CORD, CARD, WARD, WARM."],
        ["Who invented word ladders?", "Lewis Carroll, the author of Alice in Wonderland, published them as \"Doublets\" in 1879. He turned HEAD into TAIL and APE into MAN."],
        ["Is Word Ladder free?", "Yes. It's free in your browser on phone, tablet or computer, with no download and no account."],
        ["Can I play Word Ladder with a friend?", "Yes. Choose Race, then Play a friend to send a link. You both get the same ladder, and the first to reach the target wins."],
      ],
    },
    groups: {
      intro:
        "Word Groups is a free word connections game: sixteen words hide four groups of four, and you find what links them. Some words fit two groups, so think before you submit. Four mistakes and the round is over. Play Easy to Hard, a new Daily board every day, or race a friend.",
      howTo: [
        "Look at the sixteen words and spot four that share something: a kind of thing, a word that fits a blank, or a hidden pattern.",
        "Tap the four words, then Submit. A right guess turns them into a coloured bar with the group's name.",
        "A wrong guess costs one of your four red pins. If three of your four were right, Hops tells you you're one away.",
        "Groups come in four levels, coloured yellow (easiest), green, blue and pink (wordplay). Easy boards use the first two; Medium has one of each; Hard leans on the trickiest.",
        "Shuffle moves the words around, which often shows you a link you missed. Teach me has Hops name the easiest group left and give you one of its words.",
      ],
      tips: [
        "Find a word that can only go in one group first, then build that group around it.",
        "Watch for red herrings: if five words seem to fit one group, one of them belongs somewhere else.",
        "Say the words with a blank in front or behind, like ___FISH or FIRE___. Fill-in-the-blank groups are hard to see at first.",
        "Look inside long words for hidden animals, numbers or other words. The pink group is usually wordplay.",
      ],
      faq: [
        ["How do you play a word connections game?", "Find four groups of four words that share something in common. Pick four words and submit; you can make four mistakes before the round ends."],
        ["Is Word Groups like other word connection games?", "Yes. If you enjoy the New York Times' Connections, the idea will feel familiar. Word Groups has its own boards, written in eight languages, a Teach me button, and races against a friend."],
        ["Is there a daily Word Groups puzzle?", "Yes. The Daily board is the same for everyone that day, and you can share your result as coloured squares without giving the answers away."],
        ["Is it free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    crossword: {
      intro:
        "A free daily crossword on a full 9×9 grid, plus new puzzles whenever you want, in Easy, Medium and Hard. The grid is always full; the level only changes how hard the words and clues are. Solve it alone, race a friend on the same grid or fill one grid together.",
      howTo: [
        "Pick Easy, Medium or Hard and press Play. Every level is the same full 9×9 grid; harder levels use rarer words and slyer clues.",
        "Tap a square and type with the on-screen keys or your keyboard. Tap the same square again to switch between Across and Down.",
        "The clue for the word you're in is shown above the grid (beside it on a computer). Use its arrows, or Tab and Enter, to jump to the next clue.",
        "Check marks wrong letters in red, Reveal fills in the square you're on, and Pencil writes letters in grey while you're unsure. Tap the clock to pause: the grid hides until you're back.",
        "Fill every square correctly to finish. Play a friend gives you a room code: in Challenge you each solve the same grid and the fastest wins, in Together you fill one grid side by side.",
      ],
      tips: [
        "Start with the clues you're sure of; crossing letters make the rest much easier.",
        "Short words with common letters (vowels, S, T, R) are the best places to begin.",
        "Use Check before Reveal: it tells you which letters are wrong without giving the answer away.",
      ],
      faq: [
        ["Is there a new crossword every day?", "Yes. The Daily crossword changes at midnight and is the same for every player, with its own leaderboard."],
        ["Is the crossword free?", "Yes, completely free in your browser with no download or account needed."],
        ["Which languages are the clues in?", "All twelve of GameLake's languages: English, Spanish, Portuguese, Turkish, French, German, Polish, Italian, Dutch, Swedish, Japanese and Korean. Each version has its own words and clues, not translations."],
        ["How do you start a crossword puzzle?", "Read all the clues once, then fill in the ones you're sure of, starting with short words and fill-in-the-blank clues. Every answer gives you letters for the words that cross it, so the grid gets easier as you go."],
        ["How can I get better at crossword puzzles?", "Play a little every day: the Daily takes a few minutes on Easy. Learn the short words that crosswords use again and again, use Check before Reveal so you still find the answer yourself, and move up from Easy to Hard when Easy feels quick."],
      ],
    },
    bubbleshooter: {
      intro:
        "Play Bubble Shooter free online: aim the glowing launcher, bounce shots off the walls and match three bubbles of the same colour to pop them. Play endless levels on a calm midnight board, each with its own goal and a limited number of shots: clear the board, free the trapped lanterns, drop bubbles or reach a score. Special bubbles, earned boosters and up to three stars a level. No download, made for phones.",
      howTo: [
        "Drag anywhere above the launcher to aim and let go to shoot. On a touch screen you can also slide sideways along the strip at the bottom (where the pockets are) and let go there, so your thumb never covers the aim line. On a computer, the arrow keys aim and Space shoots.",
        "Your bubble sticks where it touches another bubble or the ceiling. Join three or more of the same colour and they pop. Bubbles left with nothing holding them up fall into the five score pockets along the bottom, worth 100, 250, 500, 250 and 100 points.",
        "Each level shows its goal and your shots left at the top: Clear the board, Free the trapped lanterns (make their bubbles fall), Drop a number of bubbles, or Reach a score. Shots you still have when you win pay a bonus.",
        "Tap the launcher (or press S) to swap with the next bubble. You only get colours that are still on the board.",
        "Special bubbles join in as you go: Bomb, Rainbow, Star, Ice and Chained. Your boosters (Fireball, Bomb shot, Rainbow shot and Long aim) sit under the board: tap one, or press 1 to 4, to load it.",
        "On later levels the ceiling drops a row every few shots (on Hard from the very first level). If a bubble crosses the line at the bottom, or your shots run out before you reach the goal, just try the level again.",
      ],
      tips: [
        "Cut, don't just pop: popping the few bubbles a big bunch hangs from drops all of it, and every falling bubble scores more than a popped one.",
        "Drop bunches over the middle: falling bubbles land roughly below where they hung, and the middle pocket is worth 500.",
        "Keep the combo going. Every shot in a row that pops something raises the multiplier, up to double points, so a shot that pops nothing costs more than you think.",
        "Use the walls. A bank shot gets your bubble behind blockers and into gaps you can't reach straight on.",
        "Thaw Ice bubbles and free Chained ones by popping something right next to them before you count on them.",
        "Save your boosters for the levels that need them: a Fireball through the thick of a Boss level is worth far more than on an easy board.",
        "Every colour has its own symbol (heart, star, leaf, drop, moon and flower), so you can match by shape too. Stuck? Tap Teach me and Hops shows you the best shot.",
      ],
      faq: [
        ["How do you win at Bubble Shooter?", "Reach the level's goal before your shots run out and before any bubble crosses the line at the bottom. Clearing the whole board always wins, whatever the goal. Aim for bubbles that hold up big groups: everything below them falls at once."],
        ["How many levels are there?", "There's no end. Easy, Medium and Hard are each their own journey of levels 1, 2, 3 and on, and your progress and stars are saved separately for each. Every level is built from a shape (rows, heart, diamond, arch, columns, zigzag, funnel, rings or wings) and is the same for every player. It gets harder step by step, and every 10th level is a tougher Boss level."],
        ["How do I free the lanterns?", "Lanterns sit trapped in bubbles that never match a colour. To free one, make its bubble fall: pop or cut away the bubbles that connect it to the ceiling, and it drops loose and floats away. Look at what holds the lantern up, not at the lantern itself."],
        ["What do the special bubbles do?", "Bomb blows up two rings of bubbles around it when your shot touches it or something next to it pops. Rainbow joins any colour group. Star pops every bubble of the colour you hit it with. Ice doesn't match until a bubble next to it pops and thaws it. Chained holds on even when everything around it is cut loose, until a bubble next to it pops."],
        ["How do I get boosters?", "You start with a few and earn more by playing, never by paying: finish a level with 3 stars for the first time, finish every 5th level, and win the Daily. Fireball burns straight through every bubble in its path, bouncing off the walls; Bomb shot blows up where it lands; Rainbow shot pops every colour group it touches; Long aim shows the full aim line and where the bubble will land for 4 shots."],
        ["How do stars work?", "Winning a level gives one star. The star bar at the top shows the scores for the second and third star. Big drops, the middle pocket, combos and shots left over (each one pays a bonus) are what earn three."],
        ["What is the difference between Easy, Medium and Hard?", "Easy starts with fewer colours, shows the full aim line and keeps the ceiling still until much later. Medium and Hard start with more colours and rows and show a shorter aim line, and on Hard the ceiling drops every few shots from the first level."],
        ["Is there a daily Bubble Shooter level?", "Yes. The Daily is one special level a day, the same for every player, with its own leaderboard. Winning it also earns boosters."],
        ["Is Bubble Shooter free?", "Yes. Play free in your browser on phone, tablet or computer, with no download, no account and nothing to buy."],
        ["Can colour-blind players play?", "Yes. Every bubble colour also carries its own symbol, so you can match bubbles by shape."],
      ],
    },
    watersort: {
      intro:
        "Play Water Sort free online: pour coloured water between glass jars until every jar holds a single colour. A calm sorting puzzle with hundreds of levels, a Daily puzzle, an extra jar when you need one and a Teach me button that shows the next pour. No download, made for phones.",
      howTo: [
        "Tap a jar to pick it up, then tap another jar to pour into it.",
        "Water only pours onto the same colour or into an empty jar. All the layers of the top colour pour together, as many as fit.",
        "Each jar holds 4 layers. A jar full of one colour gets a gold stopper and is done.",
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
    rivercrossing: {
      intro:
        "Play River Crossing free online: row foxes and chickens across the river in a small boat without anyone being eaten. A calm logic puzzle with seven levels, from the farmer and the fox to six pairs, star ratings against the fewest possible crossings, a Daily river and a Teach me button that shows the next crossing. No download, made for phones.",
      howTo: [
        "Everyone starts on the start bank (on the left on a computer, at the bottom on a phone). Tap an animal to put it in the boat, or tap it again in the boat to take it out.",
        "Press Cross the river. The boat sails to the other bank and the animals climb out.",
        "Never leave a bank with more foxes than chickens, or the chickens are eaten. Hops warns you and the crossing does not count.",
        "The boat only holds a few animals (it says how many), and it can't sail without someone aboard. In the first level the farmer rows, so the boat can sail empty and the fox must never be alone with the chicken, or the chicken with the corn.",
        "Get everyone to the safe bank on the right. Fewer crossings earn more stars: match the best possible number (par) for three. Finish a level with a star to open the next.",
      ],
      tips: [
        "Check both banks after every crossing, not just the boat: the danger is on the bank you just left and on the bank you just reached.",
        "Moving foxes first is often safe, because a bank with no chickens can hold any number of foxes.",
        "Bringing an animal back is not a mistake. Almost every solution rows someone back at least once to keep both banks safe.",
        "Stuck? Press Undo to take back a crossing, or Teach me: Hops loads the boat with the next animals of a shortest solution and says why.",
        "Level 4, Three and three, is the classic puzzle. The best possible is 11 crossings, and our guide shows every one of them.",
      ],
      faq: [
        ["How do you play River Crossing?", "Tap animals to load the boat, press Cross the river and get everyone to the other bank. If a bank ever has more foxes than chickens, the chickens are eaten, so choose who sails with care."],
        ["Is River Crossing the Missionaries and Cannibals puzzle?", "Yes. Level 4 is that classic puzzle, with chickens in place of the missionaries and foxes in place of the cannibals. The other levels are the fox, chicken and corn puzzle and bigger versions with bigger boats."],
        ["Is every level solvable?", "Yes. Every level is checked by a solver before you play it, and par is the number of crossings in its shortest solution. Teach me always shows a crossing that still leads to a win, or tells you if the position is stuck."],
        ["How does the Daily river work?", "Every day there is one new river, the same for every player, with its own leaderboard. It changes at midnight and does not repeat for weeks."],
        ["Is River Crossing free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    snake: {
      intro:
        "The classic Snake game on a soft garden lawn. Steer the snake, eat apples, berries and golden pears, and grow as long as you can without biting your own tail.",
      howTo: [
        "Swipe on the board, use the arrow keys or WASD, or tap the on-screen pad to turn.",
        "Apples and berries are worth 10 points and make you one longer. A golden pear is worth 50 and grows you by three.",
        "Eat quickly one after another to build a combo multiplier up to ×5.",
        "Easy and Medium let you wrap around the edges. On Hard the edges are walls, and the snake is fastest.",
        "The game ends when the snake bites itself (or hits a wall on Hard). Reach length 10 to count it as a win.",
      ],
      tips: [
        "Keep to the outside of the board while you're long, leaving the middle open.",
        "Plan your turn before the food, not at it; a sharp turn at speed is how most runs end.",
        "Golden pears don't stay long. Go for them when the path is clear, not through a tight gap.",
      ],
      faq: [
        ["Can I play Snake on my phone?", "Yes. Swipe anywhere on the board to turn, or use the on-screen arrow pad."],
        ["Is Snake free?", "Yes. Play free in your browser, no download needed. Your best score is saved for each speed."],
        ["What's the difference between the speeds?", "Easy is slow with wrap-around edges, Medium is faster, and Hard is fastest with solid walls and higher points."],
        ["How does the combo work?", "Eat your next piece of food soon after the last one and the multiplier climbs, up to ×5. Wait too long and it drops back to ×1."],
        ["How do you beat the Snake game?", "Snake has no last level: you play for the highest score. A run of length 10 counts as a win here. To go further, keep to the outside while you're long, turn before the food rather than at it, and only chase golden pears when the path is clear."],
      ],
    },
    tictactoe: {
      intro:
        "Tic-Tac-Toe on a soft clay board: play against Hops the turtle at three levels, or pass the phone and play a friend on the same screen. You can also play Tic-Tac-Toe online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "You are the white chalk X and Hops plays the yellow chalk O. Take turns placing one mark in an empty square.",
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
    karuta: {
      intro:
        "Play Hyakunin Isshu karuta free online: the Japanese card game built on the Ogura Hyakunin Isshu, a collection of 100 classical poems. The reader reads a poem; you race Hops to touch the card with its second half. Romaji on the cards and the reader make it playable even if you don't read Japanese.",
      howTo: [
        "Each side lays out its cards (8, 12 or 15 by difficulty). A card shows only the second half of a poem, in kana.",
        "The reader reads a poem, first half then second half. Some poems belong to cards that aren't on the table: those are dead cards.",
        "Touch the matching card before Hops. A card on your side leaves the table; take one from Hops' side and you send him one of yours.",
        "Touch the wrong card, or any card while a dead card is read, and it's a fault: Hops sends you one of his cards and you sit that poem out.",
        "The first to clear their side wins.",
      ],
      tips: [
        "Each poem becomes certain after its first few sounds, the deciding syllables (kimariji). Turn on Show deciding syllables to learn them.",
        "Seven poems are decided by their very first sound: mu, su, me, fu, sa, ho, se. Learn those first.",
        "On Easy, wait for the second half and scan for its opening words; on Hard, Hops grabs soon after the deciding syllables.",
      ],
      faq: [
        ["What is the Hyakunin Isshu?", "A collection of 100 poems by 100 poets, chosen by Fujiwara no Teika in the 13th century. Its card game, karuta, is played across Japan, especially at New Year."],
        ["Do I need to read Japanese?", "No. Turn on Romaji and both the reader and the cards show the poems in Latin letters."],
        ["What are dead cards?", "Poems whose cards aren't on the table. They are read too: touch nothing until a poem you can see comes up."],
        ["Is this competitive karuta?", "It follows the same idea (sides, sending a card, faults) in a shorter one-on-one game against Hops."],
      ],
    },
    daifugo: {
      intro:
        "Play President free online, the climbing card game known in Japan as Daifugō (大富豪). Get rid of all your cards before the others by beating each play with a stronger one, clear the table with an 8 and flip the whole order with a revolution. Play three opponents at Easy, Medium or Hard over 3 or 5 games.",
      howTo: [
        "53 cards are dealt to four players: the 52 plus one Joker. The holder of the 3 of diamonds starts the first game.",
        "Lead any single card, a set of the same rank (2 to 4 cards) or a run of 3 or more cards in one suit. The next players must play the same shape with a higher rank, or pass.",
        "3 is the lowest card and 2 the highest; the Joker can stand for any card. When everyone else passes, the table clears and the last player leads again.",
        "Any play with an 8 clears the table at once (8 cut). Four of a kind starts a revolution: until the next one, low cards beat high cards.",
        "The first player out becomes President, then Vice-President, Poor and Pauper. From the next game the Pauper gives their 2 best cards to the President and gets 2 back; the Poor and the Vice-President swap 1.",
      ],
      tips: [
        "Get rid of awkward low singles early, while others still play low cards.",
        "Keep a 2 or the Joker to win the table back when you need the lead.",
        "Count the Jokers and 2s already played: once they are gone, your Aces rule the table.",
      ],
      faq: [
        ["Is President the same as Daifugō?", "Yes. Daifugō (大富豪, also Daihinmin) is the Japanese name; it's also called President around the world."],
        ["What does an 8 do?", "Any play containing an 8 ends the round at once and you lead again (the 8 cut)."],
        ["What is a revolution?", "Playing four of a kind turns the order upside down: 3 becomes the strongest card and 2 the weakest, until another revolution."],
        ["Can the 3 of spades beat the Joker?", "Yes: a lone 3 of spades beats a lone Joker, as in many Japanese house rules."],
      ],
    },
    tarot: {
      intro:
        "Play French Tarot free online, the card game France plays at the café table, not the fortune-telling kind. With 78 cards (four suits with a Knight, 21 trumps and the Excuse), one player takes a contract and plays against the others to win the points their oudlers ask for. Play 3, 4 or 5 players against Hops at Easy, Normal or Hard, or online with friends, over 3, 5 or 10 deals.",
      howTo: [
        "Each player is dealt the same number of cards (24 with 3 players, 18 with 4, 15 with 5) and a few go face down in the middle: the dog.",
        "Bid in turn: Petite, Garde, Garde sans or Garde contre, each higher than the last, or pass. The highest bidder is the taker and plays alone against the others (with 5 players they call a King and whoever holds it plays with them).",
        "With Petite or Garde the taker shows the dog, adds it to their hand and puts the same number of cards aside: no Kings or oudlers. With Garde sans the dog counts for the taker unseen; with Garde contre it goes to the defence.",
        "Follow the suit led. Without it you must trump, and trump higher than the trumps already played if you can; with no trumps either, play any card. The Excuse can be played at any time and is never lost.",
        "At the end the taker counts the points in their tricks. The three oudlers (the 1 and 21 of trumps and the Excuse) set the target: 56 points with none, 51 with one, 41 with two, 36 with all three. Make it and every defender pays you; miss it and you pay them.",
      ],
      tips: [
        "Bid on trumps and oudlers: about ten trumps with one or two oudlers is a good Garde with 4 players.",
        "As a defender, play your Kings and high cards on tricks your side is winning, and keep the taker away from the dog's points.",
        "Protect the 1 of trumps (the Petit): if it falls to the other side it costs the taker an oudler. Taking the last trick with it is the petit au bout bonus.",
      ],
      faq: [
        ["Is this the fortune-telling tarot?", "No. French Tarot is a trick-taking card game played with a 78-card tarot deck, the way France has played it for centuries. Nothing here reads the future."],
        ["How are points counted in French Tarot?", "Oudlers and Kings are worth 4.5, Queens 3.5, Knights 2.5, Jacks 1.5 and every other card 0.5, for 91 in all. The taker needs 36 to 56 depending on how many oudlers they won; the score is 25 plus the margin, times the contract (×1, ×2, ×4 or ×6)."],
        ["What is a handful (poignée)?", "With plenty of trumps you may show them as you play your first card: 10, 13 or 15 trumps with 4 players. It adds 20, 30 or 40 points to whoever wins the deal."],
        ["How does the 5-player game work?", "Each player gets 15 cards and the dog has 3. The taker calls a King; its holder plays with the taker in secret until the King is played, and they share the win."],
      ],
    },
    koikoi: {
      intro:
        "Play Koi-Koi free online, the classic two-player game of hanafuda (Japanese flower cards). Match cards of the same month, collect sets called yaku, and when you make one decide: stop and score, or call koi-koi and play on for more. Play Hops at Easy, Medium or Hard over 3, 6 or 12 months.",
      howTo: [
        "The 48 cards show 12 months of flowers, four cards each. Each player gets 8 cards and 8 lie face up on the table.",
        "On your turn play a card from your hand. If a table card has the same flower (month), you take both; if two match, choose one; if three match, take all four. Otherwise your card stays on the table.",
        "Then the top card of the pile is turned over and does the same.",
        "Taken cards build sets (yaku): Three Brights, Clover-Deer-Butterflies, the red poem ribbons, the blue ribbons, 5 animals, 5 ribbons, 10 plains and more.",
        "When you make a new set you choose: Stop to score your sets now, or Koi-koi to keep playing. If Hops scores first after your koi-koi, you get nothing. 7 points or more count double.",
      ],
      tips: [
        "Brights and the sake cup are worth the most: take them whenever you can.",
        "Watch Hops' plate: if Hops is one card from a set, take or hold the card it needs.",
        "Call koi-koi early in a month with a small score; stop when Hops is close to a set or your hand is running out.",
      ],
      faq: [
        ["How do you play Koi-Koi?", "Play a card to take a table card of the same month, then turn the top of the pile and do the same. Collect sets (yaku) and, when you make one, stop to score or call koi-koi to keep going."],
        ["What does koi-koi mean?", "It means \"come on\": you keep playing for a bigger score. If the other player scores before you, you get nothing that month."],
        ["What are the best yaku?", "Five Brights (10 points), Four Brights (8), Rainy Four Brights (7), then Three Brights, Clover-Deer-Butterflies and the ribbon sets (5 each)."],
        ["Is hanafuda gambling?", "No. Here Koi-Koi is played for points only, against Hops. Nothing is staked or bought."],
      ],
    },
    gomoku: {
      intro:
        "Play Gomoku free online, the Japanese game of five in a row (五目並べ). Take turns placing stones on a 15×15 board and be the first to line up five. Play Hops at Easy, Medium or Hard, a friend on the same device, or someone online with a link.",
      howTo: [
        "The board has 15 × 15 points. One side plays Black, the other White, and Black moves first.",
        "Take turns placing one stone on any empty point. Stones never move and are never taken.",
        "The first to get five stones in an unbroken row wins: across, down or diagonally. Six or more in a row also wins here (freestyle rules).",
        "If the board fills up with no five, the game is a draw.",
        "On a phone, the first tap shows your stone and the second places it, so a slip of the finger never costs you the game. With a mouse one click places it.",
      ],
      tips: [
        "Start near the middle: a stone there can grow into a five in every direction.",
        "Watch for the other side's open three (three in a row with both ends empty). Block one end straight away, or it becomes an open four that can't be stopped.",
        "An open four wins: there are two places to finish it and only one can be blocked.",
        "The strongest attack is a double threat, such as a four and an open three made by one stone. Look for points where two of your lines cross.",
        "Stuck? Tap Teach me: Hops shows a good point and says why, such as blocking a three or making a four.",
      ],
      faq: [
        ["How do you win Gomoku?", "Be the first to place five of your stones in an unbroken row, across, down or diagonally. Here six or more in a row also wins."],
        ["Who goes first in Gomoku?", "Black always moves first. Against Hops the colours swap after every game, so you take turns having the first move."],
        ["What is an open three?", "Three of your stones in a row with both ends empty. One more stone makes an open four, which can't be blocked, so an open three must be answered at once."],
        ["Is Gomoku the same as five in a row?", "Yes. Gomoku means five pieces in a row in Japanese. It is also called five in a row, Gobang or Renju (Renju adds extra rules for Black)."],
        ["Can I play Gomoku with a friend?", "Yes. Choose 2 players to play on one phone or computer, or Online to send a link to a friend."],
      ],
    },
    connect4: {
      intro:
        "Free online 4 in a Row against Hops the turtle or a friend. Drop your discs, block your opponent and be first to line up four in a row. It's the classic game many people know as Connect 4. You can also play 4 in a Row online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "Tap a column to drop a disc. It falls to the lowest empty space.",
        "You play the red discs and Hops plays yellow. Take turns, one disc each.",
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
    towerdefense: {
      intro:
        "Play Tower Defense free online in 3D. Skeletons march out of ruined gates and follow the roads of a hex island to your castle. Build archers, catapults, mages and knights on the grass hexes beside the road, upgrade them as the gold comes in, and hold the castle to the last wave. Twelve hand-made maps open one after another, each with rivers, bridges, hills and forests of its own, at Easy, Normal or Hard. Keep enough lives for three stars, or defend a map together with a friend online.",
      howTo: [
        "Pick a map and how hard you want it. Easy gives you 20 lives and more gold, Normal is the classic game, Hard gives you 10 lives and tougher waves.",
        "Tap a grass or hill hex beside the road, then pick a tower: Archers (fast shots at one skeleton), Catapult (slow stones that hit a crowd), Mage (magic through shields that also slows) or Knights (they step onto the road, block skeletons and fight).",
        "Press Start the first wave when you're ready. Every skeleton that falls pays gold; every one that reaches the castle costs a life, and the Bone Lord costs five.",
        "Tap a tower to upgrade it twice or sell it for 70% of what it cost. The next wave walks in on its own after a short break, or send it early for bonus gold.",
        "Hold the castle through every wave to win the map. Lose no more than a tenth of your lives for three stars; the next map opens as soon as you win one.",
      ],
      tips: [
        "Build where the road bends. A tower on the inside of a curve sees the same skeletons twice as long as a tower beside a straight stretch.",
        "Mix your towers. Shield bearers shrug off arrows and stones, so a Mage or two pays off from the first necromancer wave on.",
        "Put Knights just in front of your best shooters: every second a skeleton stands still fighting is a second your towers hit it.",
        "Hills give towers 20% more range, and the gold ring of Hops' hint shows the hex that covers the most road when you're stuck.",
        "Upgrade before you spread out. A level 3 archer does more than two new ones, and it takes no room beside the road.",
      ],
      faq: [
        ["Is this Tower Defense game free?", "Yes. It runs in your browser on phones, tablets and computers, with no download, no sign-up and nothing to buy."],
        ["What does each tower do?", "Archers shoot fast at one skeleton, the Catapult throws slow stones that hit everything where they land, the Mage's magic goes through shields and slows, and Knights block the road and fight. Magic hits necromancers twice as hard."],
        ["What are necromancers?", "Skeleton mages in red hats that raise fallen skeletons near them every few seconds. Take them down first, best with a Mage tower."],
        ["How do I get three stars?", "Win the map and lose no more than a tenth of your lives: two on Easy or Normal, one on Hard. Each map keeps its best stars for each difficulty."],
        ["Can I play Tower Defense with a friend?", "Yes. Choose Defend together on the start card and send the link. You build on the same island with shared gold, and either of you can send the next wave."],
        ["Is there an endless mode?", "Yes. Endless on the start card sends waves that never stop on any map you have opened, and keeps your best count of waves held. Race a friend plays the same endless waves against a friend, each defending your own castle."],
        ["Are the maps all the same?", "No. The twelve maps sit in three worlds of four. In Green Meadows towers on hills reach 20% further; on the icy roads of Frost Pass skeletons move 8% faster, but you start with more gold; in the Autumn Highlands towers on hills reach 40% further, so the high ground is worth fighting for."],
      ],
    },
    dirtflip: {
      intro:
        "Play Dirt Flip, a free motorcycle game in 3D. Ride a dirt bike along a trail of wooden ramps, gaps, crates, logs and barrels, from the start line to the finish arch. Lean back and forward to land on both wheels, flip in the air to take time off your clock, and win up to three stars on each of 20 levels in two worlds: Pine Ridge in the morning sun and Golden Hour at sunset. There is a new Daily trail every day, and a Challenge where you race a friend on the same level.",
      howTo: [
        "Hold gas to ride: the coral GAS button on a phone, ↑ or W on a keyboard. Brake with the other button, ↓ or S.",
        "Lean back with ← or A (the ‹ › buttons on the left on a phone) and forward with → or D. In the air leaning turns the whole bike; on the ground, lean back with gas held to pop a wheelie and hop over logs and crates.",
        "Land with both wheels on the dirt or a ramp. If the rider's head or back hits anything, it's a crash and you start again from the last yellow flag you passed.",
        "Every full turn you make in the air and land cleanly takes 1.5 seconds off your time. Cross the finish arch to end the level.",
        "Finish fast for stars: the finish card shows each level's times for three and two stars. Finishing a level opens the next one.",
      ],
      tips: [
        "Keep the gas on over the ramps. A slow take-off falls short of the landing and into the pit.",
        "Watch the angle of the landing ramp and match it: tip the nose slightly down for a ramp that slopes away.",
        "Flip only on the big jumps. A backflip needs about a second in the air, so try it after the long kickers, not the small bumps.",
        "Brake before the crates when you come in too fast, then ride up the plank and drop off the far side with a little lean back.",
        "Stuck on a level? Tap Hops: his ghost rides beside you and shows when he leans (that run counts as practice).",
      ],
      faq: [
        ["Is Dirt Flip free?", "Yes. It runs in your browser on phones, tablets and computers, with no download, no sign-up and nothing to buy."],
        ["How do I flip the bike?", "Hold lean back (or lean forward) while you're in the air. The bike keeps turning while you hold it; let go a little before the landing so the wheels come down first."],
        ["What happens when I crash?", "The rider falls off and you go back to the last checkpoint flag after a second. Your clock keeps running, so a crash costs time but never the level."],
        ["Can I play on my phone?", "Yes. Turn the phone on its side: gas and brake sit under your right thumb and the two lean buttons under your left. The game asks for full screen when you start."],
        ["Can I race a friend?", "Yes. Choose Challenge on the start card and send the link. You both ride the same level at the same moment, and the first across the finish wins."],
        ["What is the Daily trail?", "One level a day, the same for everyone, and you get one go at it. Your time goes on the Daily board."],
      ],
    },
    goose: {
      intro:
        "Play Goose Road, the Game of the Goose, free online in 3D. Sixty-three stones spiral up a hill island to the castle at the top. Roll two dice, walk your pawn up the road and race Hops and his friends to square 63. Land on a goose and it scoops your pawn up and flies it on; the bridge, the inn, the well, the maze, the tower and the storm change your road. Play against 1 to 3 rivals played by Hops, pass one phone round with 2 to 4 people, or send a link and play online.",
      howTo: [
        "Press Roll the dice (or Space). Two dice tumble onto the road and your pawn walks the total, square by square.",
        "Geese stand beside squares 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 and 59. Land there and a goose flies you on by the same number again; land on another goose and it carries on.",
        "Square 6 is the bridge: cross straight to 12. Square 19 is the inn: you rest for a turn. Square 31 is the well: you're stuck until someone else falls in, or three turns pass.",
        "Square 42 is the maze and sends you back to 30. Square 52 is the tower: two turns locked in. Square 58 is the storm, which blows you back to 46.",
        "If you land where another pawn stands, it goes back to the square you started your roll from.",
        "Reach or pass 63 to win: once the dice carry you to the castle, the race is over. A first roll of 6 and 3 jumps to 26, and 5 and 4 jumps to 53.",
      ],
      tips: [
        "There are no choices to make, so enjoy the ride: the dice decide everything, and every game is fair for everyone at the table.",
        "Watch the well when you're ahead. A rival falling in frees you, so a full table makes the well less scary than a game for two.",
        "Near the end every roll counts: reaching or passing 63 wins, but square 58 still hides a storm.",
        "Tap the target button for the whole board, to see who's close to the castle and who's stuck in the tower.",
        "Play online with friends: choose Online, then Play a friend, and share the link. Up to four people can join, and Hops fills any empty seat.",
      ],
      faq: [
        ["What is the Game of the Goose?", "It's one of the oldest race board games, played across Europe for centuries: 63 squares in a spiral, two dice, geese that let you fly on and hazards like the well, the maze and death (here a storm). In France it's the jeu de l'oie, in Spain the juego de la oca, in Italy the gioco dell'oca, and Japan has its own race games called sugoroku."],
        ["How do you win the goose game?", "Be the first to reach square 63. On GameLake passing it counts too, so a game always ends; the classic rules ask for an exact roll and send you back the extra squares."],
        ["What happens on a goose square?", "You fly on by the same number you rolled. If that lands on another goose you fly again, so one good roll can carry you a long way."],
        ["Is there any skill in it?", "No, it's a game of pure luck, which is why it's loved by families: a child can beat an adult. The dice are fair and nobody, Hops included, can change them."],
        ["Can I play the Game of the Goose online with friends?", "Yes. Choose Online, then Play a friend, and send the link. Two to four people can play; the table rolls the dice so everyone sees the same game."],
      ],
    },
    isolation: {
      intro:
        "Play Isolation free online, the board game Turkey knows as Abluka. Each turn has two steps: move your piece one square in any of the eight directions, then block any empty square for the rest of the game. The board shrinks with every turn, and whoever can't move when their turn comes loses. Play Hops at Easy, Normal or Hard, play a friend on the same screen, or send a link and play online. A match can be one set or the best of three or five.",
      howTo: [
        "The board has 7 × 7 white tiles in a stone tray. Your sunflower-yellow piece starts in the middle of the bottom row, the teal piece in the middle of the top row.",
        "On your turn, tap one of the dark dots to move your piece one square: across, up, down or diagonally, onto an open square the other piece isn't standing on.",
        "Then tap any empty square anywhere on the board to block it. The tile drops away into a dark pit, and nobody can stand there again.",
        "If the player to move has no open square next to their piece, they're boxed in and lose the set. Win enough sets to take the match.",
      ],
      tips: [
        "Stay near the middle early on. A piece in the open has up to eight ways out; a piece by the edge has five, in a corner only three.",
        "Block where it hurts: the best square is usually one next to the other piece that it would need to escape, not one far away.",
        "Count both sides. Before you move, look at how many ways out you'll keep and how many your opponent will have after your block.",
        "Watch for walls. When the pits split the board in two, whoever ends up in the bigger area usually wins, so fight for the larger side.",
      ],
      faq: [
        ["What is Abluka?", "Abluka is the Turkish name of this game, sold for years as a wooden board game: two pieces on a small board, one step and one block a turn, until someone is surrounded. It's also known as Isolation."],
        ["Can the pieces move like a queen?", "No. Here every piece moves exactly one square a turn in any of the eight directions, as in Abluka. Some versions let pieces slide further; this one keeps the classic one-step rule."],
        ["Can the game end in a draw?", "No. Every turn removes a square, so someone is always boxed in at the end. If one move shuts both pieces in, the player who made it wins."],
        ["How strong is Hops?", "Easy wanders and blocks loosely, Normal looks one turn ahead, and Hard searches several turns ahead. Press Teach me for his best move and block; the game then counts as practice."],
        ["Can I play Isolation online with a friend?", "Yes. Choose Online, then Play a friend, and send the link. Quick match finds someone else who's looking. Your piece is always at the bottom of your screen."],
      ],
    },
    reversi: {
      intro:
        "Play Reversi free online against Hops the turtle or a friend on the same screen. Place your black discs to trap Hops' white ones, flip them to your side and finish with the most discs on the board. Easy, Medium and Hard, with a Teach me button that shows a good move and explains why. You can also play Reversi online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "The board is green felt, 8×8 squares, and starts with four discs in the middle, two of each. You play black and move first; Hops plays white.",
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
        "To play a friend online, open the Online tab, choose Play a friend and send the link. The game starts as soon as they open it. Before sending it you pick the clock: 1, 3 + 2, 5, 10, 10 + 5 or 30 minutes, and your friend sees it before the first move. Colours swap every game, and quick match plays 10 minutes plus 5 seconds per move. You can offer a draw or resign. Quick match pairs you with the next person looking; if nobody turns up in 20 seconds, Hops takes the seat.",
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
        "Play checkers online for free against Hops the turtle at three levels, or against a friend on the same screen. Classic 8×8 American checkers (English draughts) with forced jumps, multi-jumps and kings, built for phones. You can also play checkers online with a friend: send a link and they join from any phone or computer.",
      howTo: [
        "You play the black checkers at the bottom and move first; Hops plays ivory. Pieces only ever stand on the dark red squares.",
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
        "Play Ludo free online against Hops the turtle and his friends, or pass the phone for 2 to 4 players. Roll the die, move your four tokens around the board and race them home first. You can also play Ludo online with friends, 2 to 4 players: send a link and they join from any phone or computer.",
      howTo: [
        "Choose Easy, Medium or Hard to play against 1 to 3 bots, or Friends to play 2 to 4 people on one device. Pick the number of players and press Start.",
        "Tap the die to roll. You need a 6 to bring a token out of your yard onto its start square.",
        "Tap a glowing token to move it forward by the number you rolled. With only one possible move it moves by itself.",
        "A 6 gives you another roll, but three 6s in a row lose your turn. Land on a rival's token to send it back to its yard. Star and start squares are safe.",
        "Go once around the board, then up your coloured home lane. You need the exact number to reach home. The first player with all four tokens home wins.",
      ],
      tips: [
        "Use a 6 to bring out a new token early: more tokens on the board means more choices for every roll.",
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
        ["How many people can play?", "Two to four. Play against 1, 2 or 3 bots (Hops, Pip the duck and Shelly the snail), or choose Friends and pass the device around for 2 to 4 players."],
        ["How smart are the bots?", "Easy moves almost at random, Medium plays sensibly with the odd slip, and Hard always looks for captures, safe squares and the quickest way home."],
        ["Is Ludo free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account. Your game is saved if you leave mid-way."],
        ["Can I play Ludo online with friends?", "Yes. Choose Online, then Play a friend, and send the link by message or chat. Your friend taps it and the game starts on their phone or computer. Up to four people can sit at one table. Quick match finds you a random opponent instead, and your wins against people go on the Online leaderboard."],
        ["Do we need an account to play online?", "No. It's free and there's nothing to sign up for: GameLake gives each player a guest name automatically. There's no open chat, just a few friendly emotes. You can create an account later to keep your progress on another device."],
      ],
    },
    dominoes: {
      intro:
        "Play dominoes online for free against Hops the turtle. Classic Draw dominoes with a double-six set: match the ends, empty your hand first and race to 100 points, at Easy, Medium or Hard. Prefer no drawing? Switch to Block dominoes. Made for phones, no download. You can also play dominoes online with a friend: send a link and they join from any phone or computer.",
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
        "Space Rocks is a free asteroid shooter game: fly a neon vector spaceship through a starry deep-space sky and break up the space rocks before they bump into you. Big rocks split into medium ones, medium into small, and saucers swoop in to shoot back. Play on your phone or computer, take on the Daily wave, or race a friend online.",
      howTo: [
        "Turn with the left and right arrows (or A and D), fly with the up arrow (or W) and fire with Space. On a phone, pick Aim (touch the sky where you want to shoot and your ship turns and fires by itself) or Pad (turn and fly buttons on the left, Fire on the right).",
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
        ["Is this the original arcade game?", "No. Space Rocks is GameLake's own game in the style of the 1979 arcade classic Asteroids, with the same kind of rules: momentum, screen wrap, rocks that split, saucers and extra ships."],
        ["How many points is each rock worth?", "Big rocks 20, medium rocks 50 and small rocks 100. Saucers are worth 200 (big) or 1,000 (small)."],
        ["What's different on Easy, Medium and Hard?", "Easy has 5 ships, slower rocks, gentle saucers and a smaller hit area. Medium plays like the arcade. Hard starts with more, faster rocks and sharp-shooting small saucers from wave 2."],
        ["What is the Daily wave?", "Every day everyone gets the same Medium game, with the same rocks in every wave. Play it to keep your daily streak going and compare scores."],
      ],
    },
    minigolf: {
      intro:
        "Play Mini Golf free online in 3D on four courses of 9 holes: Hedgerow Park's garden lawns and hedge mazes, Neon City's mazes over a city at night, Canyon Mesas' red-rock puzzles and Frost Peak's snowfields. Find your way through the mazes, roll off the steps, time the windmills, mowers, laser bars, snowballs and walking snowmen, and grab items from ? boxes. The Daily is six holes that are the same for everyone. Play online with up to 8 friends on the same hole, or a party against Hops. No download, made for phones.",
      howTo: [
        "Drag back from your ball, like pulling a slingshot: the further you pull, the harder the putt. Let go to putt. On a computer, the arrow keys aim and set the power, and Space putts.",
        "Drag anywhere else to turn the camera, and pinch or scroll to zoom. 🔭 looks ahead to the next hole and ⟲ brings the camera back to your ball. Each hole opens with a view of the whole hole, so you can plan your line.",
        "Sink the ball in as few strokes as you can. Each hole has a par, the strokes a good player needs; Hedgerow Park's 9 holes are par 29. Finish at or under par for three stars.",
        "A gap in a step's kerb lets the ball roll off to the level below, with no penalty. Potholes cost a stroke and put the ball back where you putted from. Flower beds, sand and snowdrifts slow it hard, ice makes it slide, speed pads push it, bumpers kick it, and spinners, windmills and everything that moves knock it off its line. On Easy and Medium the ball is picked up after 8 strokes, on Hard after 6.",
        "Roll through a ? box to win an item (your bag holds three): a Ghost ball passes through bumpers, windmills and moving things, the Magnet cup pulls the ball in from further away, a Sticky ball stops sooner, and a Mulligan takes your last putt again. Tap an item to switch it on for your next putt.",
      ],
      tips: [
        "Speed first. A ball rolling slowly drops in; a fast one catches the lip and runs past. Aim to finish a little past the cup.",
        "Use the rails. The ball leaves a rail at about the same angle it hits it, so you can bank it round bends and past obstacles.",
        "Look for the gaps in the kerbs before you putt. Dropping to the level below is often the shortcut, but think about where the ball will land and roll.",
        "Watch a windmill go round once, then putt so the ball reaches the gap while the sails are up. It takes a moment to get there, so putt just before the gap opens.",
        "Save the Ghost ball for Windmill Gate and Mower Lane, and the Sticky ball for icy holes where the ball would slide past. Keep a Mulligan for the putt that ends in a pothole.",
        "Stuck? Press Teach me: Hops plans a putt with the real physics, draws the line on the course and explains it. Tap Take Hops' putt to play it. A round where Teach me helped counts as practice.",
      ],
      faq: [
        ["How do you play mini golf?", "Putt the ball from the tee into the cup in as few strokes as possible, playing it from wherever it stops. Each hole has a par, the score a good player is expected to make. After all the holes, the lowest total wins."],
        ["What does par mean in mini golf?", "Par is the number of strokes a good player should need for a hole, usually 2 to 4 in mini golf. One under par is a birdie, two under is an eagle, one over is a bogey. On Hedgerow Park the 9 holes are par 29."],
        ["What happens if the ball goes in the water?", "You take a one-stroke penalty and play again from the spot where you putted. So a splash costs two strokes in total: the putt and the penalty."],
        ["What do the ? boxes do?", "Roll through one to win an item. Your bag holds three: a Ghost ball (passes through bumpers, windmills and moving things for one putt), a Magnet cup (the cup pulls the ball in from further away), a Sticky ball (it stops sooner) and a Mulligan (take your last putt again)."],
        ["Can I play mini golf with friends?", "Yes. Choose Online and share the link: up to 8 players putt the same hole at once on any course, with a timer on each hole, and Hops fills any empty seats. Balls knock each other about, and ? boxes also give sabotage items: Freeze, Gust, Fog, Swap, Mud and Tiny Cup. Party vs Hops is the same game offline against three Hops players."],
        ["What's the difference between Easy, Medium and Hard?", "All three play all 9 holes. Easy shows dots where your ball will roll, bounces included, and the cups pull the ball in from further away. Medium has just the aim arrow (green soft, yellow medium, red full). Hard has a plain white arrow and faster windmills and moving obstacles, and the ball is picked up after 6 strokes instead of 8."],
        ["Are there other mini golf courses?", "Yes, four courses of 9 holes, picked on the course map that opens before a round (and from the Menu button): Hedgerow Park, garden lawns with hedge mazes, mowers, sprinklers, windmills and flower beds; Neon City, mazes floating over a city at night with spinning bars, sliding laser bars, speed pads, drops and slow purple goo; Canyon Mesas, puzzle holes stepping down red-rock mesas with drops, jump ramps, potholes, plank bridges, spinners, mine carts and rolling boulders; and Frost Peak, hilly winter holes up and down snowy slopes with rolling snowballs, walking snowmen, bumpers, ice rinks and snowdrifts. Each course keeps its own round and best scores, and online tables can pick any course. The Daily is on Hedgerow Park."],
        ["How do the jumps and chasms on Canyon Mesas work?", "A jump ramp sends a fast ball flying over a drop or a wall; a slow ball just rolls over it. Chasms have no rail round them: a ball that rolls or lands in one falls, costs a stroke and goes back to where you putted from, like water. Cross on the rope bridges, or take the jump."],
        ["Can I look around the big holes?", "Yes. Drag the course to turn the camera, pinch or scroll to zoom out over the whole hole, and slide with two fingers (or drag with the right mouse button or Shift) to move round the course. The ⟲ button brings the camera back to your ball."],
        ["Is there a daily mini golf course?", "Yes. The Daily is six holes from Hedgerow Park, the same for every player that day, so you can compare scores with friends."],
        ["Is this mini golf game free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    brickbreaker: {
      intro:
        "Play Brick Breaker free online: slide the wooden tray, bounce the cream ball and smash every brick in a cosy corner café. Endless levels on Easy, Medium and Hard with a boss every 10th level, eight power-ups, TNT chains, combos up to ×5, a new Daily level every day and online score races with friends. No download, made for phones.",
      howTo: [
        "Drag anywhere to slide the paddle left and right. On a phone you can also slide your thumb in the strip under the board, so it never covers the ball. On a computer, move the mouse or use the arrow keys or A and D.",
        "Tap, click or press Space to launch the ball. Where it hits the paddle decides its angle: the middle sends it straight up, the ends send it off to the side.",
        "Reach the level's goal: clear the board, free the kittens, collect the coins, beat the boss or reach a score. Colour bricks break in one hit, steel in two and crystal in three. Walls never break, so aim around them.",
        "Catch the capsules that fall from broken bricks: Wide paddle, Three balls, Slow ball, Sticky paddle, Laser, Fireball, Shield and Magnet. Dodge the two bad ones, Shrink and Fast ball.",
        "If the ball drops off the bottom you lose a life: you get 5 per level on Easy and 3 on Medium and Hard. Clear a level to earn 1–3 stars and open the next one. Press P or Esc to pause.",
      ],
      tips: [
        "Aim with the ends of the paddle. Hitting the ball near an edge sends it out at a steep angle, which is how you reach the sides and the gaps between walls.",
        "Get the ball above the bricks. Once it bounces between the top wall and the back of the bricks, it breaks lots of them for free and builds a big combo.",
        "Combos grow while the ball keeps breaking bricks without touching the paddle: ×2 from the 4th brick, ×3 from the 7th, up to ×5. Big combos and lives left earn you more stars.",
        "Hit TNT when it sits next to tough bricks or more TNT: one blast can set off a whole chain.",
        "Don't chase every capsule. Watch the ball first, grab the good ones when the ball is high, and let Shrink and Fast ball fall.",
        "Every 10th level is a boss: a big brick creature that slides across the top and takes many hits. Dodge what it drops, and a Fireball or Laser makes the fight much shorter.",
        "Learning? Press Teach me: Hops shows where the ball will come down, where to put the paddle and which brick it will hit.",
      ],
      faq: [
        ["How do you play Brick Breaker?", "Move the paddle under the ball so it bounces back up, and break the bricks above you until you reach the level's goal. The spot where the ball lands on the paddle sets its angle. If it drops off the bottom you lose a life."],
        ["How do you aim in Brick Breaker?", "Use the part of the paddle the ball lands on. The middle sends it nearly straight up; the further out towards an end, the more it angles to that side. Sticky paddle lets you hold the ball and aim before you launch it again."],
        ["What do the power-ups do?", "Wide paddle makes the paddle wider, Three balls gives you three balls, Slow ball slows it down, Sticky paddle catches the ball so you can aim, Laser fires at the bricks above, Fireball goes straight through bricks, Shield puts a line under the paddle that saves one ball, and Magnet pulls capsules to you. Shrink and Fast ball are bad, so dodge them."],
        ["How many levels are there?", "There's no end. Easy, Medium and Hard each start with 5 hand-made levels, then new levels keep coming and get harder as you go. Level 25 is the same for everyone, every 10th level is a boss, and the level map lets you replay any level you've reached."],
        ["Is Brick Breaker free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Is there a daily Brick Breaker level?", "Yes. A new Daily level appears every day at midnight. It's the same for every player, so you can compare scores with friends and on the leaderboard."],
        ["Can I play Brick Breaker against a friend?", "Yes. Choose Race, then Play a friend and send the link. You both get the same levels and the same power-ups for two and a half minutes, and the best score when the clock stops wins."],
      ],
    },
    pinball: {
      intro:
        "A free pinball game on a starry night sky, made for phones and computers. Shoot the ball up the Telescope lane and the left orbit, into Comet Bay and the Nebula, lock three balls for multiball, work through six missions and chase a high score. Three difficulty levels, a Daily table that's the same for everyone, and a 3-minute online score race.",
      howTo: [
        "Launch the ball with the plunger: drag down on the table and let go (or hold Space and release). A longer pull shoots harder.",
        "Tap the left or right half of the table to raise that flipper; hold it to keep the flipper up. On a keyboard use ← and → (or Z and M).",
        "Score by hitting the bumpers, targets, orbits and Comet Bay. Roll through all four S-T-A-R lanes at the top to raise your score multiplier, up to ×5.",
        "Knock down the three drop targets to light the Nebula lock, then shoot a ball into the Nebula to lock it. Lock three and multiball starts: two more balls join, and the Nebula pays a jackpot.",
        "When the ball falls between the flippers or down an outlane at either side it drains. You have 3 balls (5 on Easy); the game ends when the last one drains.",
      ],
      tips: [
        "New to pinball? Press Teach me: Hops rings the next shot to go for, puts a gold dot on the flipper and shouts when to flip. Coached games are practice and don't count for best scores.",
        "Hold a flipper up to catch the ball and stop it. Then you can aim a calm shot instead of flailing.",
        "Where the ball sits on the flipper decides the shot: near the base it goes almost straight up, near the tip it goes across the table.",
        "The side lanes are crossed shots: the left flipper for the Telescope lane, the right flipper for the left orbit, hit near the tip. Just reach the dashed plate at the bottom: the scoop fires the ball up the lane.",
        "Follow the mission bar above the table: each mission points you at the next shots worth making and pays a big bonus when it's done.",
        "Don't flip both flippers at once by habit: it leaves a gap in the middle and makes the ball harder to control.",
        "Launch with the right pull to roll through the blinking top lane: that's a skill shot worth 5,000 points.",
        "Flipping moves the lit top lanes left or right. Use it to steer the unlit lane under the ball.",
        "Spell M-O-O-N with the four targets on the right to light both kickbacks, which save a ball that goes down an outlane.",
      ],
      faq: [
        ["How do you play pinball?", "Launch the ball with the plunger, then keep it in play with the two flippers at the bottom. Every bumper, target and lane the ball touches scores points. If the ball falls past the flippers it drains, and when your last ball drains the game is over. The aim is the highest score."],
        ["How do I control the flippers on a phone?", "Tap and hold the left half of the table for the left flipper and the right half for the right flipper. You can use both thumbs at once. To launch, drag down anywhere on the table and let go, or just tap the shooter lane on the right."],
        ["What is multiball?", "Knock down the three drop targets in the middle to light the Nebula lock, then shoot the ball into the Nebula to lock it. Lock three balls and two extra balls are launched. While you have more than one ball, the Nebula pays a 7,500-point jackpot (times your multiplier), and an orbit or a shot into Comet Bay relights it."],
        ["What is a skill shot?", "One top lane blinks while the ball sits on the plunger. Launch with just the right pull so the ball drops through that lane for a 5,000-point bonus."],
        ["Does this pinball game have a tilt?", "No. There's no nudging or tilt here, so you can't lose a ball by shaking the table. Easy also has an always-on kickback and a longer ball save."],
        ["Is this pinball game free?", "Yes. Play free in your browser on a phone, tablet or computer, with no download and no account. Your best score is saved for each level."],
        ["Can I play pinball online against someone?", "Yes. Choose Race to play a 3-minute score race: you both get the same table and the same luck, and the higher score when the clock stops wins. Send a link to play a friend."],
      ],
    },
    whackamole: {
      intro:
        "Whack-a-Mole is the classic tap-the-mole game, set at a fairground stall at night: moles pop out of the holes in its felt counter and you bonk them with a soft toy mallet before they duck back down. Golden moles are worth extra, the sleeping baby mole costs points, and every round lasts 60 seconds. Play free on your phone or computer, take the Daily round, or race a friend online.",
      howTo: [
        "Tap a mole (or click it) while it's out of its hole. On a computer you can also use the keys Q W E, A S D and Z X C, one key per hole, laid out like the holes.",
        "A brown mole is worth 10 points and a golden mole with a crown is worth 50. Golden moles hide faster, so get them first.",
        "Don't bonk the sleeping baby mole in the nightcap: it costs 25 points and ends your combo. Just let it sink back down.",
        "Hit moles in a row to build a combo: 5 in a row doubles your points, 10 triples them and 20 makes them four times bigger. If a mole gets away, the combo starts over. Tapping an empty hole costs nothing.",
        "The moles come faster and hide sooner as the 60 seconds tick down. When time's up you get stars for your score: Easy has 6 holes, Medium and Hard have 9.",
      ],
      tips: [
        "Keep your finger or mallet near the middle of the field: every hole is then a short move away.",
        "When two moles are up, hit the one that came up first. It will be the first to hide.",
        "Always grab a golden mole first: one is worth five brown moles, more with a combo.",
        "Look before you tap when a nightcap pops up. The baby mole is smaller and paler than the others, eyes shut, in a blue nightcap.",
        "Your combo matters more than any single mole: a combo of 20 makes every mole worth 40 points.",
        "Stuck? Turn on Teach me: Hops points at the next mole before it pops up, warns you about the baby mole and slows the round down a little. Coached rounds are practice and don't set a best score.",
      ],
      faq: [
        ["How do you play Whack-a-Mole?", "Moles pop out of holes for a moment and you hit them before they hide again. Each mole you hit scores points. On GameLake a round lasts 60 seconds, golden moles are worth 50 points, brown moles 10, and hitting the sleeping baby mole costs 25."],
        ["Is this Whack-a-Mole game free?", "Yes. It's free in your browser on phone, tablet or computer, with no download and no account."],
        ["How do you get a high score in Whack-a-Mole?", "Build combos. Five hits in a row double your points and twenty in a row make them four times bigger, so not letting any mole get away is worth more than speed alone. Grab every golden mole and never hit the baby mole."],
        ["What's different on Easy, Medium and Hard?", "Easy has 6 holes and slow moles that stay up for almost two seconds. Medium has 9 holes and up to three moles at once. Hard has 9 holes, moles that hide in about half a second by the end, and more baby moles."],
        ["Can I play Whack-a-Mole with a friend?", "Yes. Open the Race tab and send your friend the link, or wait for a quick match. You both get exactly the same moles at the same moments for 60 seconds, you see each other's score live, and the most points wins."],
        ["What is the Daily round?", "Every day everyone gets the same Medium round, with the same moles popping up in the same holes. Play it to keep your daily streak going and compare scores with friends."],
      ],
    },
    airhockey: {
      intro:
        "Play Air Hockey free online: slide your glossy mallet across a glowing neon table and smash the pearl-white puck into Hops' goal. First to 7 wins. Curve the puck with spin, blast power shots, grab power-ups in Party mode, face Hops on Easy, Medium or Hard, play 2 players on one device or take on a friend online in real time. No download, made for phones.",
      howTo: [
        "Drag your mallet (the lime one) on your half of the table: the bottom half on a phone, the left half on a computer. With a mouse, just move it; you can also steer with W A S D or the arrow keys. On a phone, full screen makes the table bigger.",
        "Hit the pearl (the puck) into Hops' goal, the gap at the far end of the table. Hops plays the pink mallet. You can't cross the centre line, so wait for the pearl to come to your side.",
        "Swing through the pearl instead of just touching it: the speed of your mallet goes into the pearl. A really hard hit is a power shot: the pearl glows amber, leaves a trail and its speed flashes up in km/h. The meter on the right rail shows how hard you hit; the score glows on the player plates beside the table.",
        "Swipe sideways as you hit to put spin on the pearl, and it curves on its way. The spin fades as it travels, and a rail takes most of it off.",
        "Guard your own goal between shots. Stand on the line between the pearl and the middle of your goal, a little way out in front.",
        "Every goal is a point, and the player who was scored on serves next. The first to 7 goals wins the match, and the winning goal plays again in slow motion (tap to skip it).",
      ],
      tips: [
        "Bank shots beat a goalie in the middle: aim at a side rail and the pearl bounces in at an angle that's hard to block.",
        "Curve it past a blocker: a sideways swipe bends the pearl, so a shot that starts towards Hops' mallet can swing around it. Hit from closer in, because the curve fades the further it goes.",
        "Save power shots for an open corner. A full-speed pearl is hard to stop, but it comes back just as fast if it hits his mallet.",
        "Don't chase the pearl into Hops' half of the table. Hit it, then slide straight back in front of your goal.",
        "Never push the pearl from in front of it towards your own goal. If it's behind your mallet, go around it first.",
        "On Easy, Hops can't read bank shots. On Hard, he can, so mix straight shots, banks and curves to keep him guessing.",
        "In Party mode, steer the pearl through the glowing tokens: Two pearls gives you a second pearl for 12 seconds, Big goal widens Hops' goal for 10 seconds, and Shield puts a barrier across yours that blocks one shot.",
        "Learning? Press Teach me: Hops marks where to stand or the shot to take, with a dotted line for the pearl and one line saying why. The pearl moves a bit slower, and coached matches are practice, so they don't count for your record.",
      ],
      faq: [
        ["How do you play Air Hockey?", "Each player has a mallet on their own half of the table. Hit the puck (here, the pearl) into the other player's goal and stop it going into yours. Every goal scores a point, and the first to 7 wins."],
        ["What are the basic rules of air hockey?", "Stay on your own half, score by getting the puck fully into the other goal, and the player who was scored on serves next. In this game a match goes to 7 goals, which is also the usual game length on real tables."],
        ["How do you win at air hockey?", "Defend first: keep your mallet between the puck and the middle of your goal. Then attack with bank shots off the side rails, curved shots and quick straight shots to the side of the goal your opponent isn't covering."],
        ["How do you curve the puck?", "Move your mallet sideways as you hit. The sweep puts spin on the pearl and it bends as it travels. The spin slowly fades, and bouncing off a rail takes most of it away."],
        ["Can I play air hockey online with a friend?", "Yes. Choose Online, then Quick match to play the next person who's looking, or invite a friend with a private table link or code. It's real time, one on one, and the first to 7 wins."],
        ["What does Party mode do?", "Party is a match against Hops with power-up tokens on the table. Hit one with the pearl to get Two pearls (a second pearl for 12 seconds), Big goal (your opponent's goal gets wider for 10 seconds) or Shield (a barrier across your goal for 10 seconds that blocks one shot). Normal matches have no power-ups."],
        ["Can two people play Air Hockey on one device?", "Yes. Choose 2 players. On a phone, one player holds the bottom half and the other the top half. On a computer, player 1 uses the mouse or W A S D and player 2 uses the arrow keys."],
        ["Is Air Hockey free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Is there a version for kids?", "Yes. On Easy, Hops is slow and often a step behind, so young players can win, and Teach me shows where to stand and where to shoot."],
      ],
    },
    dinorun: {
      intro:
        "Play the dinosaur game free online: Dino Run is an endless runner where a cute little dino races along a volcano trail. Jump the reeds, rocks and logs, duck under the dragonflies and see how far you can go as the speed climbs and day turns to night. Works on phones and computers.",
      howTo: [
        "Tap the trail (or press Space or ↑) to jump. Hold it down for a higher, longer jump: you'll need that for long logs and for two obstacles in a row.",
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
        ["Can I race a friend?", "Yes. Choose Race to run the same course as another player at the same time. You see their ghost dino running beside you, and whoever runs furthest wins. The table replays every jump and duck to check the distance, so scores can't be faked."],
        ["Is Dino Run free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    pingpong: {
      intro:
        "Play Ping Pong free online: quick arcade rallies on a blue pro table in a club sports hall, seen from above. Slide your paddle, angle the ball off its edge, curve it with a swipe and score when the ball gets past the other paddle. Play Hops the turtle on Easy, Medium or Hard, a friend on the same device, or someone online. Want the real sport, with bounces on the table and spin? Try Table Tennis 3D.",
      howTo: [
        "Slide your paddle along your end of the table: drag anywhere on a phone, or use the mouse (or W/S, ↑/↓) on a computer. Tap, click or press Space to serve.",
        "Meet the ball with your paddle. The middle sends it straight back; the nearer the edge it hits, the wider the angle.",
        "Move your paddle as you hit to curve the ball. Rallies speed up the longer they last.",
        "You score when the ball gets past your opponent's paddle. First to 11 wins, with a two-point lead; the serve switches every 2 points, and every point from 10–10.",
      ],
      tips: [
        "Hit with the edge to send the ball into the far corners, then aim the next one at the other side.",
        "A swipe as you hit bends the ball away from your opponent's paddle: great for winners, risky when you're under pressure.",
        "Stay near the middle of your end between shots, so you can reach either side.",
        "Learning? Press Teach me and Hops shows where the ball is going and where to put your paddle. Coached games are practice, so they don't go on the leaderboard.",
      ],
      faq: [
        ["How do you play ping pong online?", "Slide your paddle to meet the ball and send it back past your opponent. The edge of the paddle angles the ball and a swipe as you hit curves it. You score when the ball gets past the other paddle; first to 11 with a two-point lead wins."],
        ["Can I play ping pong with a friend?", "Yes. Choose 2 players to share one device: on a phone player 1 drags in the bottom half and player 2 in the top half; on a computer player 1 uses W and S, player 2 the arrow keys. Or choose Online, then Play a friend, and send the link; Quick match finds you a random opponent."],
        ["What's the difference between Ping Pong and Table Tennis 3D?", "Ping Pong is the quick arcade game seen from above: the ball doesn't bounce on the table, and you score when it gets past the other paddle. Table Tennis 3D is the real sport in a neon club, seen from behind your paddle, with bounces, the net, topspin, backspin and sidespin, and a Tour of rivals."],
        ["Is this ping pong game free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    stickragdoll: {
      intro:
        "Play Ragdoll Ruckus, a free stickman ragdoll fighting game online: eight floppy stick fighters, each with a personality, a taunt and a wild Special, slug it out on four stages. Chain punches into kicks, launch and juggle, grab and throw, and pick up the weapons that drop in, from a baseball bat to a rubber chicken. Beat a rival on Easy, Medium or Hard, or duel a friend or a random opponent online.",
      howTo: [
        "Pick your fighter, a stage and whether weapons drop in. Each fight is best of 3 rounds: knock out your opponent or have more health when the timer runs out to win a round.",
        "Move left and right, jump and crouch. Hold back (away from your opponent) to block; tap back just as a hit lands to parry it. Crouch and hold back to block low kicks. Double-tap a direction to run.",
        "Punch again and again for a jab, jab, straight, uppercut string; Kick finishes a string with a spinning kick that bounces them off the wall; Launch knocks them up so you can jump after them and juggle.",
        "Grab puts them in a headlock: knee them, then throw. Grabs beat blocking. If you get caught, press Grab quickly to break free. Knocked down? Hold a direction to roll away.",
        "Your chi meter fills as you fight. When it glows, press Special. Weapons drop onto the stage when they're on: stand on one and press Grab to pick it up, Punch or Kick to swing it, and Grab again to throw it.",
      ],
      tips: [
        "Block, then punish. Most strings end in a big hit you can see coming: block or parry it, then hit back before they recover.",
        "Grab a fighter who keeps blocking. A grab goes straight through a guard, and the throw sends them where you were facing.",
        "Learn your fighter's Special. Script's Lag Spike freezes, teleports and lands the cut late; Trickster's Hat Trick shrinks you so you can't attack; Samon eats to heal, but hitting him mid-snack gets you belly-bopped for double damage; Syla's Inner Peace makes you sit while she heals.",
        "Weapons wear out after a few swings, and the chair breaks after one. Throw a weapon when it's almost done, and watch out for banana peels.",
        "Learning? Switch on Coach tips on the title screen or in pause: a tip on the fight tells you when to block, sweep, grab or use your Special. Coached fights are practice, so they don't go on the leaderboard.",
      ],
      faq: [
        ["How do you play stickman ragdoll fighting games?", "Move, jump and crouch, block by holding away from your opponent, and attack with Punch, Kick, Launch and Grab. Hits chain into combos and the ragdoll stick figures fly, bounce off walls and tumble. Win 2 rounds to win the fight."],
        ["Who are the fighters?", "Eight: Script, who is serious and always lagging; Trickster the prankster with his top hat; Syla, who doesn't let anything bother her; Samon, who is always hungry; Kuro the magician; and three newcomers who just showed up, Volt, Ronin and Juno. They all know each other (well, apart from the newcomers), so they talk while they fight."],
        ["What weapons are there?", "A baseball bat, a frying pan, nunchucks, a rubber chicken, a folding chair, a banana, a traffic cone, an umbrella and a rake, depending on the stage. Each swings differently and wears out after a few hits; you can also throw them."],
        ["Can I play Ragdoll Ruckus online with a friend?", "Yes. Choose Play online on the title screen, then Play a friend and send the link, or Quick match to fight the next person who's looking. Pick your fighters, and the stage and weapons come from the table's settings."],
        ["Can I play on a phone?", "Yes. On a phone you get a control deck under the fight: a stick to move, jump, crouch and block, and buttons for Punch, Kick, Launch, Grab, Special and Taunt, so your thumbs never cover the fighters. On a computer use A and D to move, W to jump, S to crouch, J punch, K kick, U launch, O grab, I special and E taunt."],
        ["Is Ragdoll Ruckus free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble is a free parkour game you play in your browser: an endless runner race across the city rooftops for up to 8 players. Change lanes, jump the barriers and gaps, slide under the washing lines, turn at every corner and stay ahead of the pigeon flock that chases the back of the race. Play solo against Hops, team up in Duos where partners launch each other ahead, or make a party and race your friends online.",
      howTo: [
        "On a phone swipe left or right to change lane, up to jump and down to slide. On a computer use ← → (A D) to move, ↑ / W / Space to jump and ↓ / S / Shift to slide.",
        "Every roof ends in a corner. Swipe (or press) toward the turn as you run up to it: the arrow turns green when the turn has counted, and you come out of the corner in the same lane you went in. Miss it and you run into the wall.",
        "Q pushes the runner next to you or just ahead off balance (in Duos it launches your teammate instead, and it counters a push aimed at you). E uses your power-up and R gives it to someone else.",
        "Power-ups: Speed Boost, Bubble Shield and Double Jump help you; Sticky Grenade and Ice Rink trip whoever follows; Bread Bag and Water Balloon are thrown at someone ahead (a red ring shows where they land).",
        "The pigeon flock chases the back of the race and speeds up over time. Fall too far behind and it catches you. The last runner (or team) still running wins. To race friends, tap Play with friends, share the invite, everyone taps a seat and the host starts the race; Hops fills the empty seats.",
      ],
      tips: [
        "Swipe for the turn a second or so before the corner. You can still change lane on the run-up: the swipe toward the turn moves you a lane and counts as the turn too.",
        "Bread brings the pigeons down on whoever it hits, and on you if you run through your own crumbs.",
        "In Duos get right behind your teammate and press Q to launch them into a long leap ahead.",
        "Pushed? Press Q in time to counter and your rival falls instead.",
        "Boxes near the back of the race hold more throwables, so falling behind isn't the end.",
      ],
      faq: [
        ["How many people can play Rooftop Scramble together?", "Up to 8 in one party, online. Empty seats are run by Hops, so you can start with just two people."],
        ["What is Duos?", "Teams of two: you and your teammate pass through each other, your pushes never hit them, and you can launch each other ahead. The last team still running wins."],
        ["Can I play Rooftop Scramble on a phone?", "Yes. It is made for swiping: left and right to change lane and turn, up to jump, down to slide, with buttons for pushes and power-ups. It also plays with a keyboard on a computer."],
        ["Is Rooftop Scramble free?", "Yes. Play free in your browser with no download and no account. Coins from your runs buy hoodies and shoes in Looks."],
      ],
    },
    drift: {
      intro:
        "Play Drift Racing, a free drift game online: eight cars, two laps and two 3D circuits, seen from behind your car. Race Midnight Circuit, a neon city at night, or Sakura City, sunny streets under cherry trees. Pick a GT coupé, a hatchback or a muscle car in the Garage, slide through the bends to score drift points and fill your Nitro, boost on the straights and keep off the walls and the other cars, because every hit costs you speed and your combo. Race Hops and six rivals on Easy, Medium or Hard, or up to seven other people online, on your phone or computer.",
      howTo: [
        "On a phone the gas is automatic: steer with the arrow buttons. On a computer use ↑ for gas, ↓ to brake and ← → to steer.",
        "Hold Drift (Space on a computer) as you turn into a bend and keep steering into it: the rear steps out and the car slides through. Let go and straighten up to grip again.",
        "Drifting scores points: a bigger angle and more speed score more, and the multiplier climbs the longer you hold the slide. The points are banked when the drift ends.",
        "Drifting also fills your Nitro. Tap Boost (Shift) on a straight for a burst of speed.",
        "Walls and other cars have consequences: a hit costs speed, a hard one spins you and wipes the combo you were building, and a bump in the rear can turn a rival round. The puddles on two corners have less grip, and the run-off beside the road is slow and slippery. Finish two laps first to win.",
      ],
      tips: [
        "Turn in a little early, tap Drift, then steer into the slide. Too much angle scrubs speed; a steady 30 to 40 degrees is fastest.",
        "Save Nitro for the long start straight and the exits of the hairpin, where the boost lasts longest.",
        "Pass on the inside of a bend. Bumping a rival in the rear corner spins them, but a hard hit wipes your combo too.",
        "Learning? Press Teach me: Hops calls the bends and tells you when to drift and when to boost. Coached races are practice, so they don't go on the leaderboard.",
      ],
      faq: [
        ["How do you drift in Drift Racing?", "Hold Drift (Space on a computer) as you turn into a bend and keep steering into the turn. The rear of the car slides out; keep the gas on and steer to hold the angle, then let go of Drift and straighten to grip again."],
        ["What does Nitro do?", "Nitro gives you a burst of speed. It fills while you drift, so the more you slide, the more boost you have. Tap Boost (Shift) on a straight; it runs out after a few seconds."],
        ["What happens if I crash?", "Hitting a wall costs speed in proportion to how hard you hit it, and a hard or angled hit spins the car, spills some Nitro and wipes the drift combo you were building. Cars bump each other too: a push from behind shoves the car in front, and a hit on the rear corner can spin it."],
        ["Is Drift Racing free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
        ["Which circuits and cars are there?", "Two circuits: Midnight Circuit, a neon city at night with puddles on two corners, and Sakura City, sunny Tokyo-style streets. In the Garage you pick a GT coupé, a hatchback or a muscle car, each with its own speed, acceleration and grip, in eight paints."],
        ["Can I play this drift game with friends online?", "Yes. Choose Online, then Play a friend and send the link, or Quick match to race whoever is looking. Up to eight drivers share the circuit, each in the car they picked, and Hops' bots fill any empty seats."],
        ["Is Drift Racing unblocked?", "It runs in your browser at gamelake.com with no download, no install and no account. You can also save it with Download for offline on the player, so it keeps working with no internet (online races still need a connection)."],
      ],
    },
    tabletennis: {
      intro:
        "Play table tennis free online in a neon club: lasers, a crowd waving glow sticks and a glowing table, seen in 3D from behind your paddle. The ball has real height: it bounces on the table, clips the net and goes out, so every point plays like the real sport. Add topspin, backspin and sidespin, fill the power meter and smash. Climb the endless Tour against rivals with their own styles, or play Hops the turtle on Easy, Medium or Hard.",
      howTo: [
        "Move your paddle across and forward or back: slide up to step forward, down to step back (on a phone, drag anywhere on the screen; on a computer, with the mouse or the arrow keys). It hits the ball wherever it meets it after the bounce, so step in to take it early. Tap, click or press Space to serve.",
        "Hit the ball so it bounces on the other side of the net. The middle of your paddle is a safe return; the edge sends the ball wide, and can miss the table.",
        "Spin comes from your swing: push your paddle forward into the ball (slide up, or hold ↑) for topspin, which is faster, lower and deeper, and pull back (↓) for backspin, which is slower, higher and shorter. Swipe right or left as you hit and the ball goes that way with sidespin, curving as it flies; even a small pull back gives backspin.",
        "You lose the point if your shot hits the net, goes out or misses the table, or if the ball bounces twice on your side. Swipe diagonally (forward and to one side) as you hit to smash; your returns in a rally also fill the power meter: when it's full, tap SMASH (or press S) and your next hit is a fast, deep smash.",
        "Games go to 11, and you must win by 2. The serve switches every 2 points, and after every point from 10–10. Choose the Tour, or Easy, Medium or Hard against Hops.",
      ],
      tips: [
        "Use the middle of your paddle when you're under pressure. The edge is for winners: it sends the ball wide, but it's also how balls end up off the table.",
        "Aim away from your opponent. A wide ball pulls them to one side, and the next one can go to the other.",
        "Mix your spin. Topspin comes through fast and deep, backspin lands short and slow. Switching between them breaks your opponent's rhythm.",
        "Save your smash for the right ball. The meter fills with every return in a rally, so keep the ball in play first, then smash when you're well placed. A smash is very hard to return.",
        "Learn your Tour rivals: Pinch the crab curves every shot, Hoot the owl gets everything back (be patient and go wide), Zap the frog smashes high balls (keep yours low) and Dash the fox plays short drop shots.",
        "Learning? Press Teach me: Hops shows where the ball will bounce and a glowing ring where to put your paddle, and explains the safe middle, the edge and spin. Coached games are practice, so they don't go on the leaderboard.",
      ],
      faq: [
        ["How do you play ping pong online?", "Slide your paddle to meet the ball and hit it so it bounces on the other side. Use the middle of the paddle for a safe return and the edge to go wide, and push forward or pull back as you hit for spin. You win the point when your opponent misses, hits the net or the ball goes out; first to 11 with a two-point lead wins."],
        ["Is ping pong the same as table tennis?", "Yes. Table tennis is the official name of the sport and ping pong is the everyday one; the rules are the same. This game plays by them: the ball must bounce on the other side, two bounces on your side lose the point, games go to 11 and the serve switches every 2 points."],
        ["How do you put spin on the ball?", "Spin comes from your swing. Push your paddle forward into the ball as you hit (slide up, or hold ↑) for topspin: the ball goes faster, lower and deeper. Pull back (↓) for backspin: it's slower, with a higher arc, and shorter. Swipe right or left as you hit and the ball goes that way, curving with sidespin."],
        ["What is the Tour?", "An endless ladder of rival players: Pip the penguin plays a bit of everything, Pinch the crab curves every shot, Hoot the owl gets everything back, Zap the frog smashes high balls and, later on, Dash the fox plays short drop shots. Every 5th match is the boss, DJ Octo, over the best of 3 games. Rivals get better as you climb, each win earns 1 to 3 stars (3 if the rival averages 3 points or fewer a game, 2 for 6 or fewer), and the Tour map lets you replay any match you've reached."],
        ["Can I play table tennis online with a friend?", "Yes. Choose Online, then Play a friend, and send the link, or pick Quick match to play the next person who's looking. You play the near end on your screen and your friend plays theirs, shot by shot in real time, with the same spin and smashes. First to 11, win by 2."],
        ["Is this ping pong game free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account. The club has its own music, and full screen makes the table bigger."],
      ],
    },
    mancala: {
      intro:
        "Play Mancala free online on a carved wooden board. Pick up the glass stones from one of your pits and sow them round the board, one per pit. Land the last one in your store to go again, or in an empty pit of yours to capture. Play Hops the turtle on Easy, Medium or Hard, a friend on the same screen or online, or solve the Daily puzzle.",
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
        "Play Hearts free online against Hops the turtle and his pond friends Pip and Shelly. Pass three cards, follow suit and dodge every heart and the Queen of spades: each heart costs 1 point and the Queen costs 13. Take all 26 and you shoot the moon instead. The game ends when someone reaches 100, and the lowest score wins. Choose Easy, Medium or Hard, try the Daily deal, or play Hearts online with 2 to 4 friends.",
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
        "Play Spades free online as a team with Hops the turtle against Pip and Shelly. Bid how many tricks you'll take, follow suit, and trump with spades, which beat every other suit. Make your team's bid for 10 points a trick, dodge too many extra tricks (bags), or bid Nil and take none at all. First team to 500 wins, or 250 in a short game. Choose Easy, Medium or Hard, try the Daily deal, or play Spades online with friends.",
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
        "Play Pyramid Solitaire free online: 28 cards sit face up in a seven-row pyramid, and you clear it by removing pairs of uncovered cards that add up to 13. Kings are 13 on their own. Every deal here has been checked by a solver and can be won. Choose Easy, Medium or Hard (how often you may go through the deck) or play the Daily deal.",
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
    toepen: {"intro": "Play Toepen free online, the Dutch bar game where only the last trick counts and bluffing is half the fun. You play against Pip, Hops and Shelly with four cards each: win the fourth trick and everyone else takes penalty points. Knock (Toep!) to raise the stake, and watch who stays in and who folds. Reach the limit and you're out; the last one standing wins. Easy to Hard, or play Toepen online with friends.", "howTo": ["32 cards, 7 to Ace. Everyone gets 4 cards and plays for themselves; play goes to the left.", "Cards rank 10, 9, 8, 7, Ace, King, Queen, Jack in every suit: the 10 is the highest, the Jack the lowest. There are no trumps.", "Follow suit if you can; otherwise play any card. The highest card of the suit led wins the trick and leads the next one.", "Only the fourth trick counts: whoever wins it wins the hand, and everyone else still in takes penalty points equal to the stake.", "On your turn you may knock (Toep!): the stake goes up by 1. Everyone else then stays in or folds; folding costs the stake from before the knock. You can't knock twice in a row.", "Dirty laundry: if your four cards are all Aces and pictures, you may show them and take four new cards before play starts.", "Reach 10 penalty points (or 15) and you're out. The last player left wins the game."], "tips": ["Keep your strongest card for the last trick and use the first three to get rid of weak ones.", "Winning the third trick lets you lead the last one: with a 10 in hand, that is often the whole hand.", "Knock when you hold the 10 of a suit you can lead, or to scare people out with a bluff when the stake is still low.", "Fold early when the stake is cheap and your cards are poor; staying in on a weak hand can cost several points at once.", "Watch who folds: once the strong players drop out, a middling card can win the last trick.", "Learning? Press Teach me: Hops says whether to knock, stay in or fold, or highlights the card to play, with the reason in one line."], "faq": [["How do you play Toepen?", "Everyone gets four cards and plays four tricks, following suit when they can. Only the last trick counts: its winner wins the hand and the others take penalty points. Anyone may knock on their turn to raise the stake; the others stay in or fold. Players are out at 10 penalty points, and the last one left wins."], ["What is the highest card in Toepen?", "The 10. Cards rank 10, 9, 8, 7, Ace, King, Queen, Jack, so the Jack is the lowest card."], ["What does it mean to knock (toepen)?", "Knocking raises the stake by one point. Everyone else then decides to stay in, risking the higher stake, or fold and take the stake as it was before the knock."], ["What is dirty laundry (vuile was)?", "A hand of only Aces, Kings, Queens and Jacks. Before play starts you may show it and take four new cards."], ["Can I play Toepen online with friends?", "Yes. Choose Online, then Play a friend, and send the link. Two to four people can play; Hops fills any empty seat."], ["Is Toepen free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no sign-up."]]},
    plump: {"intro": "Play Oh Hell free online, the card game where you bid exactly how many tricks you'll take. Against Pip, Hops and Shelly, each round deals one card fewer, from 10 down to 1 and back up. Count your winners, make your bid, then take exactly that many: one trick too many is as bad as one too few. Play Oh Hell with turned trumps, or switch to Swedish Plump (no trumps) or Dutch Boerenbridge rules, alone or online with friends.", "howTo": ["A normal 52-card deck, Ace high. Everyone plays for themselves; play goes to the left.", "Round 1 deals 10 cards each, round 2 deals 9, down to 1, then back up to 10 (19 rounds, or 10 in a short game).", "The next card of the pack is turned up: its suit is trump for the round (Plump has no trumps).", "Starting left of the dealer, everyone bids how many tricks they will take. The dealer bids last and may not make the bids add up to the number of tricks.", "Follow suit if you can; otherwise play any card. The highest trump wins, else the highest card of the suit led.", "Take exactly your bid to score 10 plus the tricks. Miss it, even by one, and you score nothing that round.", "After the last round, the highest total wins."], "tips": ["Count Aces and high trumps as sure tricks; Kings only with company in their suit, or in small hands.", "Bidding zero is often the best bid with a hand of small cards: then throw your highest cards away when you can't win.", "Once you have your tricks, duck: play under the winning card and get rid of your high cards on other players' tricks.", "The dealer's restriction means someone at the table must miss: watch who needs tricks and who wants none.", "Learning? Press Teach me: Hops suggests a bid with the reason, or highlights the card to play."], "faq": [["How do you play Oh Hell?", "Each round everyone gets the same number of cards and bids how many tricks they will take. Then the tricks are played, following suit when you can. Only players who take exactly their bid score: 10 points plus the number of tricks. The number of cards changes each round, and the highest total at the end wins."], ["Why can't the dealer bid any number?", "The dealer bids last and may not make the total of the bids equal the number of tricks. That way at least one player at the table will miss their bid each round."], ["What is Plump?", "The Swedish version: no trumps, the highest bidder leads, exact bids score 10 plus the tricks and a successful zero bid scores 5. A missed bid is a plump."], ["What is Boerenbridge?", "The Dutch version: a turned trump, 10 points plus 2 a trick for an exact bid, and minus 2 for every trick you are off."], ["Can I play online with friends?", "Yes. Choose Online, then Play a friend, and send the link. Two to four people can play; Hops fills any empty seat. The host picks the rules and the length."], ["Is it free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no sign-up."]]},
    klaverjassen: {"intro": "Play Klaverjassen free online, the Dutch café card game, with Hops the turtle as your partner against Pip and Shelly. Choose trumps, follow suit, trump and over-trump, and score roem for runs, stuk and four of a kind in a trick. The team that chose trumps must score more than half the points or goes nat. Play a full game of 16 deals (or 8) with Rotterdam or Amsterdam rules, from Easy to Hard, or play Klaverjassen online with friends.", "howTo": ["32 cards, 7 to Ace. You and Hops (across) play against Pip and Shelly. Everyone gets 8 cards and play goes to the left.", "A suit is drawn. In turn, each player plays it as trump or passes. If all four pass, the first player (left of the dealer) must pick another suit. With Forced trump, the first player always picks.", "Follow suit. When trumps are led, play a higher trump if you can. If you can't follow, you must trump, and over-trump if someone already trumped. You may only under-trump when you have nothing but trumps.", "Rotterdam rules: always trump when you can't follow. Amsterdam rules: when your partner is winning the trick, you may play any card.", "Trumps: J 20, 9 14, A 11, 10 10, K 4, Q 3. Other suits: A 11, 10 10, K 4, Q 3, J 2. The last trick is worth 10 more: 162 in all.", "Roem in a trick goes to whoever wins it: three in a row 20, four in a row 50, King + Queen of trumps (stuk) 20, four Aces, Tens, Kings or Queens 100, four Jacks 200.", "The team that chose trumps must score more than half of all points, roem included, or it's nat: the others get 162 plus all the roem. Taking all 8 tricks is a pit: 100 roem more. After 16 deals the higher total wins."], "tips": ["Play with the Jack of trumps and at least two more trumps, ideally the 9. Without the Jack you need a very strong hand.", "When your team chose trumps, lead trumps early to pull them out of your opponents' hands, then cash your Aces.", "When Hops is sure to win a trick, add points: a 10 or an Ace you can spare, or a card that makes roem.", "Watch the roem when the other team is winning the trick: don't hand them a run or stuk if you can play something else.", "Count the trumps: there are 8. Once the Jack and the 9 are gone, your Ace of trumps is the master.", "Learning? Press Teach me: Hops suggests whether to play or pass, or highlights the card to play, and says why in one line. Coached games are practice, so they don't count as wins."], "faq": [["How do you play Klaverjassen?", "Klaverjassen is played by four players in two teams with 32 cards. One team chooses trumps, then everyone plays 8 tricks, following suit and trumping when they can't. Card points add up to 162 per deal, plus roem. The team that chose trumps must score more than half, and after 16 deals the team with the most points wins."], ["What is roem in Klaverjassen?", "Bonus points for combinations in one trick, scored by the team that wins it: three cards in a row of one suit 20, four in a row 50, King and Queen of trumps (stuk) 20, four Aces, Tens, Kings or Queens 100 and four Jacks 200. Runs go 7 8 9 10 J Q K A."], ["What does nat mean?", "If the team that chose trumps doesn't score more than half of all points (cards plus roem), it is nat: it scores nothing that deal and the other team gets all 162 points plus all the roem."], ["What is a pit?", "Taking all 8 tricks. A pit earns 100 roem on top of the 162 card points."], ["What is the difference between Rotterdam and Amsterdam rules?", "With Rotterdam rules you must always trump when you can't follow suit. With Amsterdam rules you don't have to trump when your partner is already winning the trick. Under-trumping is not allowed in either, unless you only have trumps left."], ["Can I play Klaverjassen online with friends?", "Yes. Choose Online, then Play a friend, and send the link. With four it's two against two; with two or three, Hops and his friends fill the empty seats. Online games are 8 deals (16 if the host picks it), with Rotterdam or Amsterdam rules."], ["Is Klaverjassen free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no sign-up."]]},
    belote: {
      intro:
        "Play Belote free online, the classic French card game, with Hops the turtle as your partner against Pip and Shelly. Take the turned card's suit as trump or pass, follow suit, trump when you must, and call belote and rebelote with the King and Queen of trumps. The team that takes has to score more than the defenders or goes dedans. First team to 1000 wins (or 500 or 1500). Choose Easy, Medium or Hard, switch on annonces if you like, or play Belote online with friends.",
      howTo: [
        "32 cards, 7 to Ace. You and Hops (across) play against Pip and Shelly. Everyone gets 5 cards and one is turned up.",
        "Take the turned card's suit as trump, or pass. If all pass, a second round lets you name another suit.",
        "The taker gets the turned card and 2 more, the others 3 more. Play goes to the right.",
        "Follow suit. If you can't, trump, unless Hops is winning the trick. Over-trump an opponent if you can; on a trump lead, play higher.",
        "Trumps: J 20, 9 14, A 11, 10 10, K 4, Q 3. Other suits: A 11, 10 10, K 4, Q 3, J 2. Last trick +10: 162 in all.",
        "King + Queen of trumps: belote, +20. The takers must beat the defenders or go dedans (162 to the others). All 8 tricks: capot, 252.",
      ],
      tips: [
        "Take with the Jack of trumps and at least two more trumps, especially the 9 or the Ace. Without the Jack you need a very strong hand.",
        "When your team took, lead trumps early to pull out the opponents' trumps, then cash your Aces.",
        "When Hops is sure to win a trick, give him points: play a 10 or an Ace you can spare (charging).",
        "Don't lead a 10 while the Ace of that suit is still out: you'd hand the other team 21 points.",
        "Keep count of trumps: there are 8 in all. Once the Jack and 9 have gone, your Ace of trumps is the master.",
        "Learning? Press Teach me: Hops suggests whether to take or pass, or highlights the card to play, and says why in one line. Coached games are practice, so they don't count as wins.",
      ],
      faq: [
        ["How do you play Belote?", "Belote is played by four players in two teams with 32 cards. After a round of bidding to choose trumps, you play 8 tricks, following suit and trumping when you can't. Card points add up to 162 per deal, and the team that chose trumps must score more than the other team. The first team to 1000 points wins."],
        ["What are the card values in Belote?", "In trumps: Jack 20, 9 14, Ace 11, 10 10, King 4, Queen 3, 8 and 7 nothing. In other suits: Ace 11, 10 10, King 4, Queen 3, Jack 2, 9, 8 and 7 nothing. The last trick adds 10 points."],
        ["What does belote-rebelote mean?", "If you hold the King and Queen of trumps, you score 20 points. You say belote when you play the first of the two and rebelote when you play the second."],
        ["What does dedans mean in Belote?", "If the team that chose trumps doesn't score more points than the defenders, it is dedans: the defenders score all 162 points (plus any annonces). A tie is a litige: the defenders score theirs and the takers' points go to whoever wins the next deal."],
        ["What is a capot?", "Taking all 8 tricks. The team that makes a capot scores 252 points instead of 162."],
        ["Are annonces included?", "This Belote plays without annonces by default, like most online rooms. Switch them on before a game to score tierce (20), cinquante (50), cent (100) and four of a kind (100 to 200 for four Jacks)."],
        ["Can I play Belote online with friends?", "Yes. Choose Online, then Play a friend, and send the link. With four, it's two against two; with two or three, Hops and his friends fill the empty seats. Online games go to 500 points. Quick match finds you other players."],
      ],
    },
    chinesecheckers: {
      intro:
        "Play Chinese Checkers free online with 2, 3, 4 or 6 players: press Play and the game finds your opponents, or play everyone on the same device. Hop your ten marbles across the six-pointed star and be the first to fill the triangle on the other side. You can also play Chinese Checkers online with friends: send your code and they join from any phone or computer.",
      howTo: [
        "Pick 2, 3, 4 or 6 players and press Play in the middle of the star: each player's point lights up as they sit down. Same device lets everyone play on one phone or computer.",
        "On your turn, move one marble: tap it (or drag it), then tap a gold ring. Pick a jump and each hop of the chain is numbered on the board.",
        "A step moves a marble into an empty hole right next to it. A jump hops over one marble of any colour into the empty hole straight behind it.",
        "After a jump you may keep jumping from where you land, as often as you can and in any direction. Jumped marbles stay on the board: nothing is captured.",
        "The first player to fill the triangle opposite their start wins. If rival marbles are still sitting in your target, you win once every hole there is filled and at least one marble is yours.",
      ],
      tips: [
        "Build ladders: marbles one hole apart in a line let you chain long jumps across the star.",
        "Don't leave a straggler behind. A marble stuck at the back costs many slow steps at the end.",
        "Rival marbles make good stepping stones too: any colour can be jumped.",
        "Fill the far tip of your target first, so the marbles coming behind still have room.",
        "Get your marbles out of your starting triangle early: under the modern rule, marbles left at home can help a rival finish.",
        "Stuck? Press Teach me and Hops shows a good move and says why, like how many rows a jump chain gains.",
        "To play friends online, send the code on the start screen: it's ready as soon as the page opens. Each turn has a clock, and if someone leaves, a player who moves for them takes the seat.",
      ],
      faq: [
        ["How do you play Chinese Checkers?", "Each player has 10 marbles in one point of the star. Take turns moving one marble: a step into a neighbouring hole, or jumps over single marbles into the empty holes behind them, as many in a row as you can. The first to fill the opposite point wins."],
        ["Can you jump over your own marbles?", "Yes. You can jump over any single marble, yours or a rival's, as long as the hole right behind it is empty. Nothing is captured."],
        ["Can you step and then jump in the same turn?", "No. A turn is either one step, or one or more jumps in a row. Once you've stepped, your turn is over."],
        ["What if a rival leaves marbles in my target triangle?", "GameLake uses the common modern rule against blocking: you win as soon as every hole of your target triangle is filled and at least one of those marbles is yours. Parking marbles in someone's target can't stop them."],
        ["Can a marble leave the target triangle again?", "No. Once a marble has reached your target triangle it can still move around inside it, but it can't leave."],
        ["How many people can play?", "Two, three, four or six. Two players start opposite each other, three use every other point, four use two opposite pairs and six fill the whole star. Each player's card sits at their own point, with ten dots for the marbles they've brought home."],
        ["Is Chinese Checkers from China?", "No. It was invented in Germany in 1892 as Stern-Halma, a star-shaped version of the older game Halma. American sellers gave it the name Chinese Checkers in the late 1920s."],
        ["Who do I play against?", "Press Play and the game finds you opponents for the number of players you picked. Each match is a fresh set of players, and they play at your level. Choose Same device to play friends on one screen, where Hops can show you a good move."],
        ["Can I play Chinese Checkers online with friends?", "Yes. Send the code or link from the start screen; up to six people can sit at one table. No account needed."],
        ["Is Chinese Checkers free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account. Your game is saved if you leave mid-way."],
      ],
    },
    batak: {
      intro:
        "Play Batak free online, the favourite Turkish trick-taking card game, against Hops the turtle and his pond friends Shelly and Pip. Win the auction, name trumps and take at least as many tricks as you bid, or you go down and lose your bid. Play Auction Batak (İhaleli Batak, every player for themselves) or Partners Batak (Eşli Batak) with Hops, choose Easy, Medium or Hard, try the Daily deal, or play Batak online with up to three friends. If you know Spades or Whist, you'll feel at home.",
      howTo: [
        "Everyone gets 13 cards. Play goes round to the right (counter-clockwise), as in Turkey, and the player right of the dealer speaks first.",
        "The auction: bid how many tricks you'll take, higher than the last bid, or pass. Bids start at 4 (7 in Partners Batak) and go up to 13. Once you pass you're out; if everyone else passes, the dealer must take it at 4.",
        "The highest bidder names the trump suit and leads the first trick. Trumps can't be led until one has been played, unless you hold nothing but trumps.",
        "Follow the suit that was led, and play higher than the highest card of that suit on the table if you can. With none of that suit you must trump, over-trumping if you can. With neither, play any card.",
        "The highest trump wins the trick, or the highest card of the suit led. Each trick is 1 point. The bidder who takes at least the bid scores every trick taken; one who falls short goes down and loses the bid. Everyone else scores their tricks.",
        "A game is 3, 5 or 10 hands (5 to start). The highest total wins; a tie at the top plays one more hand.",
      ],
      tips: [
        "Count tricks with your best suit as trumps: Aces, Kings with an Ace beside them, the top trumps, and one more for every trump beyond five. Bid only what you can count.",
        "Winning the bid is worth a lot: you choose trumps and lead. But a lost contract costs the whole bid, so with a middling hand let someone else take it and collect your tricks.",
        "As the bidder, pull trumps early: once trumps are broken, lead your top trumps until the others have none left. Then your Aces and long suit are safe.",
        "Use the must-raise rule: lead a small card and everyone after you who has the suit has to go higher, so their Kings and Queens fall early.",
        "Watch who can't go higher. A player who follows with a small card has shown they have nothing bigger in that suit.",
        "Short in a side suit? Once it's gone you have to trump it, which turns small trumps into tricks.",
        "Learning? Press Teach me: Hops suggests a bid, the trump suit or the card to play and says why in one line. Coached games are practice, so they don't count as wins.",
      ],
      faq: [
        ["How do you play Batak?", "Four players get 13 cards each and bid how many tricks they'll take. The highest bidder names trumps and leads. You must follow suit and beat the card on the table if you can, and trump when you're out of a suit. The bidder scores the tricks taken if the bid is made and loses the bid if not; the others score their tricks."],
        ["What is İhaleli Batak?", "İhaleli Batak is auction Batak, the most popular way to play in Turkey: players bid for the right to name trumps, and every player plays for themselves. On GameLake bids start at 4, the common online minimum."],
        ["What does batmak mean in Batak?", "A bidder who takes fewer tricks than the bid \"batar\": goes down. The bid is taken off their score, so a failed bid of 6 costs 6 points."],
        ["Do you have to play a higher card in Batak?", "Yes. If you have the suit that was led, you must play higher than the highest card of that suit on the table when you can. If you're out of the suit you must trump, and play a higher trump than one already on the trick if you can."],
        ["When can you lead trumps?", "Only once a trump has been played on an earlier trick (trumps are broken), or when you hold nothing but trumps."],
        ["What is Eşli Batak?", "Partners Batak: you and Hops, sitting across from each other, against Shelly and Pip. Your tricks count together, for the contract too, and bids start at 7."],
        ["Can I play Batak online with friends?", "Yes. Choose Online, then Play a friend, pick 2, 3 or 4 players and send the link. Hops' pond friends fill any empty seats, and the table checks every bid and card. Quick match finds you another player."],
        ["What is the Daily deal?", "Everyone gets the same deal each day for one hand of Auction Batak. Par is what Hops scores playing your seat; score at least that much to beat it."],
      ],
    },
    farkle: {
      intro:
        "Play Farkle free online, the classic push-your-luck dice game also known as Zilch or 10,000. Roll six dice, set aside the ones that score and decide: roll again for more points, or bank them before a Farkle wipes out your turn. Race Hops the turtle and his friends to 10,000, pass the phone for 2 to 4 players, or play Farkle online with friends.",
      howTo: [
        "Choose Easy, Medium or Hard to play against 1 to 3 bots, or Friends to pass one device around 2 to 4 players. Pick the number of players and press Start.",
        "Press Roll to throw six dice, then tap the dice that score to set them aside: each 1 is 100, each 5 is 50 and three of a kind is the face × 100 (three 1s are 1,000). Tap one die of a triple and all three are picked.",
        "Bigger sets score more: four, five or six of a kind are 1,000, 2,000 or 3,000; a straight 1–6, three pairs, or four of a kind with a pair are 1,500; two triplets are 2,500. Tap ? beside the turn total for the full list.",
        "Then press Roll to throw the dice you have left, or Bank to add the turn's points to your score. A roll with no scoring dice is a Farkle and you lose the whole turn. If all six dice score, you have hot dice: roll all six again.",
        "The first player to reach 10,000 sets the target and everyone else gets one last turn to beat it; the highest score wins. In the Daily everyone gets the same dice: score as much as you can in 5 turns and beat Hops.",
      ],
      tips: [
        "With 6 or 5 dice, keep rolling: a Farkle is only about 2% or 8% likely. With 2 dice it's 44% and with 1 die 67%, so bank unless the turn is still small.",
        "You don't have to keep every scoring die. With a 1 and a 5, keeping only the 1 leaves five dice to roll instead of four, which is safer and scores more on average.",
        "Behind near the end? Take bigger risks. Far ahead? Bank smaller turns and make the others chase you.",
        "In the final round you have to beat the leader, so keep rolling until you're past them: banking less is the same as losing.",
        "Switch on Teach me and Hops tells you which dice to keep and whether to roll or bank, with the odds of a Farkle.",
        "Prefer the house rule where your first bank must be at least 500? Switch on 500 to get on the board before you press Start.",
        "To play friends online, open Online, choose Play a friend, pick 2, 3 or 4 players and send the link. Hops can fill empty seats. The table rolls the dice for everyone, so nobody can cheat, and each move has a 30-second clock.",
      ],
      faq: [
        ["How do you play Farkle?", "Roll six dice and set aside at least one scoring die. Then either roll the rest to build up your turn or bank the points. If a roll has nothing that scores, that's a Farkle and the turn's points are lost. The first to 10,000 triggers a last round, and the highest score wins."],
        ["What scores in Farkle?", "Each 1 is 100 and each 5 is 50. Three of a kind is the face × 100, except three 1s, which are 1,000. Four, five and six of a kind are 1,000, 2,000 and 3,000. A straight 1–6, three pairs, or four of a kind with a pair are 1,500, and two triplets are 2,500. Scoring dice must come from the same roll."],
        ["What is a Farkle?", "A roll where no die scores: no 1, no 5, no three of a kind and no six-dice combination. Your turn ends at once and every point you set aside that turn is lost."],
        ["What are hot dice?", "When all six dice have been set aside as scoring dice in one turn, you pick them all up and roll six again, keeping the points you've built so far. You can keep going as long as you don't Farkle."],
        ["What are the odds of a Farkle?", "It depends on how many dice you roll: about 2.3% with 6 dice, 7.7% with 5, 15.7% with 4, 27.8% with 3, 44.4% with 2 and 66.7% with 1."],
        ["Is Farkle the same as Zilch or 10,000?", "Yes, they're names for the same family of dice games, and the scoring varies a little from table to table. GameLake uses the most common modern scoring, with first to 10,000 and a final round."],
        ["How smart is Hops?", "Easy plays by feel and banks at rough thresholds. Medium keeps every scoring die and banks when the average points say so. Hard plays for the win: it sometimes keeps fewer dice to roll more, and its banking depends on the dice left and everyone's scores."],
        ["Can I play Farkle online with friends?", "Yes. Choose Online, then Play a friend, pick 2 to 4 players and send the link. Your friends tap it and join from any phone or computer, with no app and no account. Quick match finds you an opponent instead."],
        ["Is Farkle free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account. Your game is saved if you leave mid-way."],
      ],
    },
    shutthebox: {
      intro:
        "Play Shut the Box free online: roll two dice and flip down tiles that add up to the roll, until nothing fits. The tiles left open are your score, so lower is better, and shutting every tile wins at once. Play a solo round, take on Hops and friends, pass the phone, play online or try today's Daily dice.",
      howTo: [
        "Roll the dice. While any of the tiles 7 and up are still open you roll two dice; once they are all shut you can choose one die or two.",
        "Tap open tiles that add up exactly to the roll, using as many tiles as you like (a 9 can be 9, 8+1, 5+4 or 6+2+1).",
        "Roll again and keep shutting. When no open tiles add up to your roll, your round is over.",
        "Your score is the sum of the tiles still open. Everyone plays one round and the lowest score wins.",
        "Shut every tile and you shut the box: a score of 0 and an instant win. The long box has tiles 1 to 12 for a harder game.",
      ],
      tips: [
        "Shut the high tiles first. A 9 or an 8 can only be shut by a big roll, while low tiles can be combined in many ways.",
        "When a roll gives you a choice, keep your open tiles spread out, so more of the next rolls still fit.",
        "Once the 7, 8 and 9 are down, roll one die whenever your open tiles are all 6 or lower: small totals fit far more often.",
        "Count what's left: a round that ends on 4 beats one that ends on 12, so even when you can't shut the box, every tile counts.",
        "Stuck? Tap Teach me: Hops shows the best tiles for your roll and says how often your next roll will still fit.",
      ],
      faq: [
        ["How do you play Shut the Box?", "Roll two dice and shut open tiles that add up to the total, using one tile or several. Keep rolling until nothing fits. The tiles left open are your score, and the lowest score wins."],
        ["When can you roll one die?", "On GameLake you may roll one die once the 7, 8 and 9 are all shut (and the tiles above them in the long box). Before that you always roll two."],
        ["What does shutting the box mean?", "It means shutting every tile. Your score is 0 and you win the game straight away, whatever the others score."],
        ["What is the best strategy?", "Shut the highest tiles you can, keep a spread of numbers open, and switch to one die once only small tiles are left. Teach me shows the best move for any roll."],
        ["Can I play Shut the Box with friends?", "Yes. Pass the phone for 2 to 4 players on one screen, or choose Online and send a link. You can also play Hops and his friends, or a solo round."],
      ],
    },
    morris: {
      intro:
        "Play Nine Men's Morris free online, one of the oldest board games in the world. Place your nine pieces, slide them along the lines and line up three in a row to make a mill and take one of the other side's pieces. Press Play to find an opponent, play a friend on the same device, or send your code to someone online.",
      howTo: [
        "The board has 24 points on three nested squares joined by four lines. You play White and move first; each side has 9 pieces.",
        "First, take turns placing one piece on any empty point until all 18 are on the board.",
        "Then take turns sliding one of your pieces along a line to the next empty point.",
        "Three of your pieces in a row along a line make a mill: tap one of the other side's pieces to take it off. Pieces in a mill are safe unless every piece is in one.",
        "When a side is down to three pieces it may fly to any empty point (switch Flying off on the start screen). You win when the other side has only two pieces left or cannot move.",
      ],
      tips: [
        "During placing, take the points where lines cross (the middles of the sides): they connect to four neighbours, corners only to two.",
        "Don't rush to make a mill while placing. A piece that blocks Hops' two-in-a-row is often worth more.",
        "Build a double mill: a piece that can slide back and forth between two mills takes a piece every move.",
        "Keep your pieces able to move. A player with no legal move loses, even with plenty of pieces left.",
        "Stuck? Tap Teach me: Hops shows a good move and explains why, such as blocking a mill or opening one for next turn.",
      ],
      faq: [
        ["How do you win Nine Men's Morris?", "Leave the other side with only two pieces, or with no legal move. Each mill you close takes one of their pieces."],
        ["What is a mill?", "Three pieces of the same colour in a row along one line. When you close a mill you take one of the other side's pieces, but not one that sits in a mill unless all of them do."],
        ["What is flying?", "When a side has only three pieces left, they may move a piece to any empty point instead of along a line. Switch Flying off on the start screen to play without it."],
        ["Can a game be a draw?", "Yes. A position that repeats three times, or 50 moves in a row without a mill, is a draw."],
        ["Can I play Nine Men's Morris with a friend?", "Yes. Choose Same device to play on one phone or computer, or send your code from the start screen to play a friend online."],
      ],
    },    truco: {
      intro:
        "Play Truco free online, the bluffing card game of Argentina and Uruguay. Each hand you get three cards from the Spanish deck: win two of the three tricks, call Envido for points on your best pair of a suit, and call Truco to raise what the hand is worth. Play Hops at Easy, Medium or Hard, or a friend online.",
      howTo: [
        "Truco uses the 40-card Spanish deck: swords, clubs, coins and cups, numbered 1 to 7 and 10 to 12. You each get three cards.",
        "The cards rank in a special order. Highest first: the 1 of swords, the 1 of clubs, the 7 of swords, the 7 of coins, every 3, every 2, the 1s of coins and cups, the 12s, 11s, 10s, the other 7s, the 6s, 5s and 4s.",
        "Play one card each per trick; the higher card wins it. Win two of the three tricks to take the hand. Cards of equal strength tie (parda); then the next trick decides.",
        "In the first trick, before you play your card, you may call Envido: the higher envido scores. Your envido is 20 plus your two best cards of one suit (10, 11 and 12 count 0), or your highest card if no two share a suit.",
        "On your turn you may call Truco: the hand is then worth 2. The other side answers Quiero (accept), No quiero (you score 1 and the hand ends) or raises to Retruco (3); you may raise to Vale cuatro (4). The first to the goal, 15 or 30, wins.",
      ],
      tips: [
        "Count your envido as soon as the cards land: 27 or more is worth calling, 30 or more is strong.",
        "Envido goes first: if Truco is called in the first trick, you may still answer with Envido, and the Truco waits.",
        "Lead the first trick with a middle card. Saving your top card for the second trick often wins the hand.",
        "A No quiero costs only what the hand was worth before the call, so refuse a big raise when your cards are weak.",
        "Stuck? Tap Teach me: Hops picks a card or a call for you and explains why.",
      ],
      faq: [
        ["What is the highest card in Truco?", "The 1 of swords (ancho de espadas), then the 1 of clubs, the 7 of swords and the 7 of coins. After them come all the 3s and all the 2s."],
        ["How is envido counted?", "Two cards of the same suit are 20 plus their numbers, with 10, 11 and 12 counting zero, so the best is 33 (the 7 and 6 of one suit). With no two cards of a suit, your envido is your highest single card."],
        ["What happens if a trick is a tie?", "A tie (parda) in the first trick means the second trick decides the hand. If you win the first and tie the second, you take the hand. If every trick ties, the player who led the hand wins."],
        ["What do Quiero and No quiero mean?", "Quiero accepts a call and plays it out. No quiero refuses it: the caller scores what the hand or the envido was worth before the call, and a refused Truco ends the hand."],
        ["Can I play Truco with a friend?", "Yes. Choose Online and send the link to a friend; the host picks a game to 15 or to 30 points."],
      ],
    },

    yatzy: {
      intro:
        "Play Yatzy free online, the classic five-dice game: roll up to three times a turn, keep the dice you like and fill the 13 boxes of your score sheet, from Ones to Yatzy, five of a kind for 50 points. Beat Hops the turtle at Easy, Medium or Hard, pass the phone for 2 to 4 players, play friends online, or try the Daily, where everyone gets the same dice.",
      howTo: [
        "Choose Easy, Medium or Hard to play against 1 to 3 bots, or Friends to pass one device around 2 to 4 players. Pick the number of players, the score sheet (Classic or Scandinavian) and press Start.",
        "Press Roll to throw five dice. Tap any dice you want to keep (they lift and say Keep), then roll the others. You can roll up to three times a turn; the dots on the Roll button show how many rolls are left.",
        "After any roll, the open boxes on your sheet show what the dice would score there. Tap a box to score it. Every box is used exactly once, so sometimes you have to put a 0 in a box: tap it twice to cross it out.",
        "Top section: Ones to Sixes score the dice of that number. Reach 63 or more there (three of each) and you get a 35-point bonus. Bottom section: Three and Four of a kind (all five dice added up), Full house 25, Small straight (four in a row) 30, Large straight (five in a row) 40, Yatzy 50 and Chance (any roll, all dice added up).",
        "Every extra Yatzy after a 50 is worth +100 and works as a joker. When all 13 boxes are full, the highest total wins. The tabs at the top show everyone's total; tap one to see that player's sheet.",
      ],
      tips: [
        "Aim for three of each number in the top section: that adds up to exactly 63 and earns the bonus. A four of a kind of 5s or 6s up top makes up for a weak box elsewhere.",
        "Don't chase straights from a pair: keep 3-4-5 or 2-3-4-5 runs, but with a pair and three odd dice, the pair is usually the better keep.",
        "Use Chance as a safety net for a big roll that fits nowhere else, not early in the game for a small total.",
        "When a turn goes badly, cross out a box that's worth little to you, like Ones or, late in the game, Yatzy, rather than a box that scores well on average.",
        "Large straight is worth 40 and Full house 25 no matter which numbers: score them as soon as you roll them.",
        "Switch on Teach me and Hops tells you which dice to keep or which box to score, with a reason in one line. Hard Hops plays by expected value and is a tough opponent.",
        "Prefer the Scandinavian rules? Choose that score sheet before Start: it adds One pair and Two pairs, only the matching dice count, straights are 1-2-3-4-5 (15) and 2-3-4-5-6 (20), and the bonus is 50.",
      ],
      faq: [
        ["How do you play Yatzy?", "On your turn roll five dice up to three times, keeping any dice between rolls, then score the result in one of 13 boxes on your sheet. Each box is used once, so after 13 turns the sheet is full and the highest total wins."],
        ["How does Yatzy scoring work?", "Ones to Sixes score the dice of that number, with a 35 bonus for 63 or more. Three and Four of a kind score all five dice, Full house 25, Small straight 30, Large straight 40, Yatzy (five of a kind) 50 and Chance all five dice."],
        ["What is the Yatzy bonus?", "If your Ones to Sixes add up to 63 or more, you get 35 extra points (50 in Scandinavian Yatzy). 63 is three of each number, so scoring at least three of a kind in every top box gets you there."],
        ["What happens if you roll a second Yatzy?", "If your Yatzy box already holds 50, every extra Yatzy is worth +100. It's also a joker: it must go in its own top box if that's empty; otherwise it can go in any bottom box, where Full house and the straights score full value."],
        ["Is Yatzy the same as Yahtzee?", "They're the same five-dice game with different names. Yatzy is the common public name; the classic sheet here uses the familiar 13 boxes, and the Scandinavian sheet plays the Nordic rules with pairs and fixed straights."],
        ["What are the odds of rolling a Yatzy?", "With three rolls and keeping the most common number, about 4.6% of turns end in five of a kind. On a single roll of five dice it's only 6 in 7,776, about 0.08%."],
        ["What is the highest possible score?", "Without extra Yatzys, 375 on the classic sheet and 374 on the Scandinavian sheet. With the +100 for every extra Yatzy, the classic score can go much higher."],
        ["How smart is Hops?", "Easy keeps the number it has most of and takes the box worth the most points. Medium looks one roll ahead. Hard works out the expected value of every way to keep dice over the rolls left, including the top bonus, and averages around 250."],
        ["Can I play Yatzy online with friends?", "Yes. Choose Online, then Play a friend, pick 2 to 4 players and send the link. The table rolls the dice for everyone, so nobody can cheat, and Hops fills empty seats. Quick match finds you an opponent instead."],
      ],
    },
    okey: {
      intro:
        "Play Okey free online, the Turkish tile game played in every café: 106 tiles and four players. You play with Hops the turtle and his pond friends Pip and Shelly. Draw a tile, throw a tile, and be the first to lay all 14 tiles in runs and groups, or in seven pairs. The okey is wild, and the indicator tells you which tile it is. Choose Easy, Medium or Hard, or play Okey online with friends, up to four people at a table.",
      howTo: [
        "There are 106 tiles: the numbers 1 to 13 in red, yellow, blue and black, two of each, plus two false jokers. After the deal one tile is turned face up as the indicator.",
        "The okey is the tile one higher than the indicator in the same colour (after 13 comes 1). Both okeys are wild and can stand for any tile; the false jokers stand for the okey's own number and colour. The middle of the table shows the okey with a gold rim.",
        "The starting player gets 15 tiles and throws one; everyone else has 14. Play goes round to the right. On your turn take the top tile of the middle stack or the tile the player on your left just threw, then throw a tile into your corner.",
        "Arrange your rack. A run is 3 or more tiles of one colour in a row (1 can follow 13, as in 12-13-1); a group is 3 or 4 tiles of the same number in different colours. Drag tiles to move them, or tap Runs, Groups or Pairs to sort.",
        "When 14 tiles make sets, or seven pairs, tap Finish: your 15th tile goes onto the middle and the hand is yours. Everyone else loses 2 points, 4 if you finish by throwing the okey or with seven pairs, and 8 for both.",
        "On your first turn, if you hold the indicator's twin, tap Show and everyone else loses 1 point. Everyone starts with 20 points (10 in a short game); when someone reaches 0, the highest score wins.",
      ],
      tips: [
        "Find the okey first: look at the indicator, count one up in its colour, and keep both okeys. Throwing one away hands a free joker to the player on your right.",
        "Keep pairs that can grow at both ends (a red 5-6 waits for a 4 or a 7) rather than gaps (a red 5-7 needs exactly the 6).",
        "Watch the tile on your left: taking it shows everyone what you're collecting, so take it when it completes a set or fits a strong pair.",
        "Don't feed the player on your right. If they took a blue 8 earlier, think twice before throwing a blue 7, a blue 9 or another 8.",
        "Count what's gone. When both copies of a tile are in the corners, any set waiting for it is dead, so break it up first.",
        "With five or more pairs early on, going for seven pairs is often faster, and it costs everyone 4 points.",
        "Save the okey for the finish: finishing by throwing the okey doubles your win.",
        "Learning? Press Teach me: Hops points at the tile to take or throw, or tells you that you can finish, and says why in one line.",
      ],
      faq: [
        ["How do you play Okey?", "Four players get 14 tiles each, and the starting player 15. In turn you take a tile from the middle or the one your left-hand neighbour just threw, then throw one. The first to arrange 14 tiles into runs and groups, or seven pairs, lays the 15th tile on the middle and wins the hand."],
        ["What is the okey tile?", "The okey is the tile one higher than the face-up indicator, in the same colour; after 13 comes 1. Both copies are wild jokers. The two false jokers (sahte okey) take the okey's own number and colour."],
        ["Can 13 and 1 go together in a run?", "Yes. 1 can follow 13, so 11-12-13-1 is a run. You can't go round the corner, though: 13-1-2 is not a run."],
        ["How does Okey scoring work?", "In the classic points game everyone starts with 20 points. When someone finishes, every other player loses 2. Finishing by throwing the okey, or with seven pairs, costs everyone 4, and both at once 8. Showing the indicator's twin on your first turn costs everyone else 1. When a player reaches 0, the highest score wins."],
        ["What does showing the indicator mean?", "If you hold the other copy of the face-up indicator tile, you may show it on your first turn, and everyone else loses 1 point. After your first turn it's too late."],
        ["What happens when the middle runs out?", "If nobody finishes before the last tile is drawn and thrown, the hand ends with no winner and nobody loses points."],
        ["Can I play Okey online with friends?", "Yes. Choose Online, then Play a friend, pick 2, 3 or 4 players and send the link. Hops' pond friends take the empty places, so there are always four racks. Quick match finds you another player."],
        ["Is this 101 Okey?", "No. This is standard Okey, where you finish with a complete hand. 101 Okey, where you open with sets worth 101 points and lay them on the table, is a different game, and you can play it here too: look for 101 Okey."],
      ],
    },
    okey101: {
      intro:
        "Play 101 Okey free online, the Turkish tile game where you open your hand on the table: 106 tiles, four players and a race to lay everything down. You play with Hops the turtle and his friends Pip and Shelly, alone or as partners (eşli), and the lowest total after the last hand wins. Open with runs and sets worth 101 points, or five pairs, then keep adding to the table until your rack is empty. Choose Easy, Medium or Hard, or play 101 Okey online with friends, up to four people at a table.",
      howTo: [
        "There are 106 tiles: 1 to 13 in red, yellow, blue and black, two of each, and two false jokers. One tile is turned up as the indicator; the tile one higher in its colour is the okey, and both okeys are wild. The false jokers stand for the okey's own tile.",
        "The starter gets 22 tiles and plays first without drawing; everyone else has 21. On your turn draw the top tile of the middle stack, or take the tile the player on your left just threw, but only if you use it on the table this turn.",
        "Melds are runs (three or more tiles of one colour in a row; 1 is low only, so 12-13-1 doesn't count), sets (three or four of a number in different colours) and pairs (two identical tiles).",
        "To open, lay runs and sets worth 101 or more in one turn (add up the numbers; a wild tile counts as the tile it stands for), or five pairs. Tap tiles, tap Lay to put each meld in your opening tray, then tap Open when the tray shows 101.",
        "Once open you may lay more melds of your kind and add tiles to any run or set on the table: tap a tile, then the glowing meld. Nobody adds to pairs, and a wild tile on the table stays where it is.",
        "End every turn by throwing one tile. Throwing a wild tile, or a tile that fits a meld on the table, costs 101 points. Lay all your tiles but one and throw the last to win the hand: −101 for you, and everyone else scores the tiles left in their hand (202 if they never opened). Finishing with the okey or after opening with pairs doubles it; laying everything in one turn (elden) is worth −202.",
      ],
      tips: [
        "Count your rack before you open: the Melds button lays your best runs and sets out, so you can see how close you are to 101.",
        "High tiles open faster: a set of 13s is worth 39 on its own, three sets of 1s only 9. But high tiles left in your hand cost the most when someone finishes.",
        "Keep the okey for your opening. It can turn two halves of a run into a full one, and a wild tile left in your hand costs 101.",
        "Before you throw, look at the table: a tile that fits any run or set there is a 101-point mistake. The game warns you and asks again.",
        "Watch the tile on your left. Taking it is only allowed if you use it at once, so it's best when it completes your opening.",
        "Opening with pairs is a gamble: you double everyone's score if you finish, but anything left in your own hand counts double too.",
        "In the partners game, help the team: don't throw what your partner's melds need to the opponent on your right.",
        "Learning? Press Teach me: Hops shows you the tile to take, a meld to lay or the tile to throw, and fills your opening tray when you can open.",
      ],
      faq: [
        ["How do you play 101 Okey?", "Each player has 21 tiles (the starter 22). On your turn you draw, lay melds if you can and throw one tile. You open by laying runs and sets worth at least 101 points in one turn, or five pairs; after that you can add to the table. The first to lay down every tile but the one they throw wins the hand, and the lowest total after all hands wins."],
        ["How many points do you need to open in 101?", "101 points from runs and sets laid in the same turn, counting each tile's number; a wild tile counts as the tile it replaces. You can also open with five pairs instead."],
        ["How is 101 Okey scored?", "The winner of a hand scores −101. Everyone else scores the numbers left in their hand, or 202 if they never opened. Finishing by throwing the okey, or after opening with pairs, doubles the scores; both together multiply them by four. Throwing a wild tile or a tile that fits the table adds 101 penalty points."],
        ["What happens when the middle runs out?", "The hand ends without a winner: everyone scores the tiles still in their hand (doubled after a pairs opening), and 202 if they never opened."],
        ["Can 13 and 1 go together in a run?", "No. In 101 Okey the 1 is low only: 1-2-3 is a run, 12-13-1 is not."],
        ["What is eşli (partners) 101?", "You and Pip play against Hops and Shelly, sitting across from each other. Each player is scored as usual, the winner's partner scores 0 for that hand, and the team with the lower combined total wins."],
        ["Can I play 101 Okey online with friends?", "Yes. Choose Online, then Play a friend, pick 2 to 4 players, solo or partners and 3, 5 or 11 hands, and send the link. Hops' friends play the empty places, so there are always four racks."],
        ["Is this the same as Okey?", "No. In standard Okey you finish by arranging 14 tiles in your hand. In 101 you lay your melds on the table, need 101 points to open and score by what's left, so the lowest total wins."],
      ],
    },
    golf: {
      intro:
        "Play Golf Solitaire free online: 35 cards lie face up in seven columns, and you clear them by moving cards onto the pile one rank higher or lower, whatever the suit. It's played over nine holes like real golf: each hole scores the cards you leave behind, so lower is better. Every deal here has been checked by a solver and can be cleared. Choose Easy, Medium or Hard or play the Daily hole.",
      howTo: [
        "The bottom card of each column is free. Move it onto the pile if it's one higher or one lower than the pile's top card: a 7 goes on a 6 or an 8. Suits don't matter.",
        "Tap a free card to move it, or drag it onto the pile. On Easy the cards that fit light up.",
        "When nothing fits, tap the stock to turn a new card onto the pile. The badge on the stock shows how many cards are left in it.",
        "Kings depend on the level: on Easy Kings and Aces are neighbours (Q–K–A–2), on Medium a Queen may go on a King but nothing wraps, and on Hard nothing at all goes on a King.",
        "The hole ends when the columns are empty, or when the stock is used up and nothing fits. It scores the cards left in the columns; clear them all and every unused stock card counts minus one.",
        "A round is nine holes, each with a par of 3, 4 or 5. Your scorecard circles birdies and boxes bogeys. Finish at or under par to win the round.",
      ],
      tips: [
        "When two cards fit, take the one that starts the longer run. A 6 that lets you play 5, 4, 3 beats a 6 that leads nowhere.",
        "Dig into the tall columns first. A column of five hides four cards you can't reach yet; short columns are quick to finish later.",
        "Count what's gone: each rank has four cards. If three 8s are already on the pile, a 7 or 9 waiting for an 8 may need another way out.",
        "Use the stock sparingly: once the columns are empty, every stock card you didn't need takes one more stroke off your score.",
        "On Hard a King on the pile ends your run, so play Kings when nothing else fits anyway.",
        "Stuck? Press Teach me: Hops asks the solver for the move that keeps the table clearable, highlights it and says why in one line.",
      ],
      faq: [
        ["How do you play Golf Solitaire?", "Move the bottom card of any of the seven columns onto the pile when it's one rank higher or lower than the pile's top card, whatever the suit. When nothing fits, turn a new card from the stock. Clear all 35 cards for the best score on the hole."],
        ["How is Golf Solitaire scored?", "Like golf, lower is better. A hole scores the cards left in the columns; clear them all and each unused stock card counts minus one. A round is nine holes, each with a par of 3, 4 or 5."],
        ["Can you play a King on an Ace in Golf Solitaire?", "On Easy, yes: Kings and Aces are neighbours, so K on A and A on K both fit. On Medium they aren't, but a Queen may go on a King. On Hard nothing goes on a King at all, the strictest traditional rule."],
        ["Can every Golf Solitaire game be won?", "No. With the strict rules fewer than half of all random deals can be cleared. Every deal on GameLake has been checked by a solver under its level's rules, so each one can be cleared."],
        ["What is the Daily hole?", "Everyone gets the same deal each day, played with the Medium rules and its own par. Clear it to keep your daily streak and compare your score with friends."],
        ["Is Golf Solitaire free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no sign-up."],
      ],
    },
    tripeaks: {
      intro:
        "Play TriPeaks Solitaire free online: 28 cards make three overlapping peaks, and you clear them by playing cards one rank higher or lower than the pile, whatever the suit. Long runs score more and more, and every peak top is a bonus. Every deal here has been checked by a solver and can be won. Choose Easy, Medium or Hard or play the Daily deal.",
      howTo: [
        "The bottom row of ten cards starts face up. A card can be played when nothing covers it: tap it, or drag it onto the pile.",
        "It must be one higher or one lower than the pile's top card: a 9 goes on an 8 or a 10. Suits don't matter. On Easy and Medium Kings and Aces are neighbours (Q–K–A–2); on Hard they aren't.",
        "A face-down card turns over as soon as both cards covering it are gone.",
        "When nothing fits, tap the stock to turn a new card onto the pile. The badge on the stock shows how many cards are left in it.",
        "Every card in a run is worth 10 points more than the last, so long runs score big; drawing a card starts a new run. Each peak top adds a bonus, and unused stock cards count when you win.",
        "Clear all three peaks to win. If the stock runs out and nothing fits, undo a few moves or try the deal again.",
      ],
      tips: [
        "Play cards that turn over face-down cards first: every new card is a new chance to keep the run going.",
        "Before you start a run, look for the longest path: 7, 8, 9, 10 scores far more than stopping at 8.",
        "When two cards fit, keep the one that's the better bridge for later, especially if it's the last card of its rank on the table.",
        "Work on all three peaks. A peak you ignore keeps its face-down cards locked until the very end.",
        "Draw only when nothing useful fits: every stock card you don't need is worth points when you win.",
        "Stuck? Press Teach me: Hops asks the solver for a move that keeps the deal winnable, highlights it and says why in one line, without giving away a face-down card.",
      ],
      faq: [
        ["How do you play TriPeaks Solitaire?", "Play any uncovered face-up card onto the pile when it's one rank higher or lower than the top card, whatever the suit. Cards turn face up when they're uncovered. When nothing fits, turn a card from the stock. Clear all three peaks to win."],
        ["Can a King go on an Ace in TriPeaks?", "On Easy and Medium, yes: the ranks wrap round, so a King goes on an Ace or a Queen, and an Ace on a King or a 2. On Hard they don't wrap."],
        ["How does scoring work in TriPeaks?", "Each card in a run scores 10 more than the one before (10, 20, 30…), so long runs pay off; drawing from the stock starts a new run. Each peak top is a 150 bonus, the last one 500, and every stock card left when you win adds 25. A quick finish adds a bonus, and Medium and the Daily double the total, Hard triples it."],
        ["Can every TriPeaks game be won?", "Not every random deal, but most can if you know where every card is. Every deal on GameLake has been checked by a solver under its level's rules, so each one can be won."],
        ["What is the Daily TriPeaks?", "Everyone gets the same deal each day, played with the Medium rules. Clear it to keep your daily streak and compare your score with friends."],
        ["Is TriPeaks Solitaire free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no sign-up."],
      ],
    },
    backgammon: {
      intro:
        "Play backgammon free online on a wooden case board. Roll the dice, race your 15 checkers around the board, hit your opponent's lone checkers and bear off first. Play a match to 1, 3 or 5 points against Hops the turtle on Easy, Medium or Hard, with or without the doubling cube, or play a friend on the same screen or online.",
      howTo: [
        "You play the green checkers and move them toward your home board at the bottom right, from point 24 down to point 1. Hops plays the wooden checkers the other way round.",
        "To start, each side rolls one die. The higher die moves first and plays both numbers. After that your dice are rolled for you at the start of every turn.",
        "Tap a checker, then a glowing point, or drag it there. Each die moves one checker that many points, and both dice may move the same checker. Doubles are played four times. You must use both dice if you can, or the larger one if only one can be played.",
        "You may land on an empty point, on your own checkers, or on a single opposing checker (a blot). Landing on a blot hits it: it goes to the bar and has to come back in through the other side's home board before anything else moves. Two or more checkers on a point block it.",
        "Undo takes a move back; press Done when your turn is complete. Once all your checkers are in your home board, bear them off into the tray on the right. The first to bear off all 15 wins the game.",
        "A win scores 1 point, a gammon (the loser hasn't borne off a single checker) 2, and a backgammon (the loser still has a checker on the bar or in the winner's home board) 3. With the doubling cube on, you may double before rolling: your opponent takes and plays on for twice as much, or passes and loses the game at the current value.",
      ],
      tips: [
        "Make points, above all your 5-point, 4-point and bar point (7). Two checkers together can't be hit, and they block Hops' way home.",
        "Don't leave blots within six points of Hops' checkers if you can help it: such a blot is hit by roughly one roll in three. Blots further away are hit much less often.",
        "Build a prime. Six points in a row trap a checker behind them completely, and even four or five in a row make escaping hard.",
        "Get your back checkers moving early, or make an anchor on Hops' 5-point or 4-point so they always have a safe place to land.",
        "Watch the pip counts in the tray. Well ahead in the race? Stop fighting and run home. Behind? Hold your anchor and wait for a shot.",
        "Behind and in danger of a gammon? Hurry to bear off one checker: a single checker off saves you from losing double.",
        "Double when you're clearly ahead but the game isn't won yet. Take a double if you'll still win about one game in four.",
        "Stuck? Press Teach me: Hops lights up the best move for your roll and explains it in one line, and he also tells you when to double, take or pass. Coached matches count as practice.",
      ],
      faq: [
        ["How do you play backgammon?", "Each player has 15 checkers and moves them around the board by the roll of two dice, toward their own home board. You can't land on a point held by two or more opposing checkers, and landing on a single one sends it to the bar. When all your checkers are home, you bear them off. The first to bear off all 15 wins."],
        ["How do you win at backgammon?", "Make points to block your opponent, hit their blots when it's safe, avoid leaving your own blots in range, and race home when you're ahead in the pip count. A prime of several points in a row can trap your opponent's checkers for the rest of the game."],
        ["What are a gammon and a backgammon?", "If you bear off all your checkers before your opponent has borne off any, you win a gammon, worth 2 points. If they also still have a checker on the bar or in your home board, it's a backgammon, worth 3 points. The doubling cube multiplies these."],
        ["How does the doubling cube work?", "Before rolling, the player who may use the cube can double the stakes. The opponent either takes, playing on for twice the points and owning the cube (only they may double next), or passes and loses the game at the current value. In a match, the game right after someone gets within one point of winning is the Crawford game, played without doubling."],
        ["What happens if I can't move?", "If no checker can move with your roll, your turn passes. If you can play only one of the two numbers, you play that one, and if either number could be played but not both, you must play the larger. The game shows only the moves the rules allow."],
        ["What do the numbers on the board mean?", "Each point is numbered from your side, 1 to 24, in the order your checkers travel. The tray on the right shows each side's pip count: the total number of points its checkers still have to move."],
        ["Can I play backgammon online with a friend?", "Yes. Choose Online, then Play a friend, and send the link. Online games are a match to 3 points with the doubling cube, and the table rolls the dice and checks every move. You have 60 seconds for each turn. Quick match finds you another player, and if nobody turns up in 20 seconds Hops takes the seat."],
        ["How strong is Hops?", "On Easy Hops plays loosely and often makes mistakes, which suits beginners. On Medium he weighs every possible move for his roll, and on Hard he also looks at how you could answer each of them."],
        ["Is backgammon free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    dotsandboxes: {
      intro:
        "Play Dots and Boxes free online against Hops the turtle, or pass the phone for 2 to 4 players. Take turns drawing lines between dots, close the fourth side of a box to claim it and go again. Pick a small, medium or large grid, or play Dots and Boxes online with friends: send a link and they join from any phone or computer.",
      howTo: [
        "Choose Easy, Medium or Hard to play Hops (his friends join at 3 or 4 players), or Friends to play on one device. Pick a grid of 3×3, 5×5 or 7×7 boxes and press Start.",
        "On your turn, draw one line between two dots next to each other: tap the gap between them, or drag from one dot to the next.",
        "Draw the fourth side of a box and it's yours: it fills with your colour and you draw again.",
        "Your turn ends with a line that doesn't close a box. A line that gives a box its third side hands that box to the next player.",
        "When every box is claimed, the player with the most boxes wins.",
      ],
      tips: [
        "Early on, never draw the third side of a box: the next player simply takes it.",
        "Sooner or later every line gives boxes away. Then give the smallest chain first.",
        "Hand over a chain of two boxes with its middle line, so it can't be handed back to you.",
        "The double-cross: when your rival opens a long chain, take all but the last two boxes and leave those two with one line between them. Your rival takes them but then has to open the next chain for you.",
        "Long chain rule for two players: on all three grids here (an even number of dots), whoever moved first wants an even number of long chains (3 or more boxes), the other player an odd number. Fight for it while safe lines last.",
        "Loops are expensive to keep control of: four boxes instead of two.",
        "Stuck? Press Teach me and Hops shows a good line and says why, like \"This line gives nothing away\".",
        "To play friends online, open the Online tab, choose Play a friend, pick 2, 3 or 4 players and send the link. Online games use the 5×5 grid, with 30 seconds for each line.",
      ],
      faq: [
        ["How do you play Dots and Boxes?", "Start with a grid of dots. Players take turns drawing a line between two neighbouring dots. Whoever draws the fourth side of a box claims it and draws again. When all the boxes are claimed, the most boxes wins."],
        ["Do you get another turn when you complete a box?", "Yes. Closing a box (or two at once) means you must draw another line. Your turn ends with the first line that doesn't close a box."],
        ["What is the best strategy in Dots and Boxes?", "Don't give away third sides while you can avoid it. When every line gives boxes away, give the smallest chains first and win control of the long ones: take all but two boxes of each chain your rival opens and hand the last two back, so your rival has to open the next chain."],
        ["What is the long chain rule?", "A rule for two players that tells you who will get the long chains. On a grid with an even number of dots, like all three grids here, the first player wants the number of long chains (3 or more boxes) to be even and the second player wants it odd."],
        ["What is a double-cross in Dots and Boxes?", "When you take all but the last two boxes of a chain and leave them with one line between them, your rival can take both boxes with a single line: that's the double-cross. Then they must move again, usually opening another chain for you."],
        ["What is Dots and Boxes called in other languages?", "In Spanish it's Timbiriche (or puntos y cajas), in Portuguese Jogo dos Pontinhos, in Turkish Kutu Kapmaca, in French Pipopipette and in German Käsekästchen. The French mathematician Édouard Lucas first described the game in 1889."],
        ["How smart is Hops?", "Easy plays casually and sometimes gives boxes away. Medium takes every free box and avoids third sides. Hard counts chains and loops, fights for control with the long chain rule and double-crosses you in the endgame."],
        ["Can I play Dots and Boxes online with friends?", "Yes. Choose Online, then Play a friend, pick 2, 3 or 4 players and send the link. Hops and his friends fill empty seats. Quick match finds you another player instead. No account needed."],
        ["Is Dots and Boxes free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account. Your game is saved if you leave mid-way."],
      ],
    },
    cribbage: {
      intro:
        "Play cribbage free online against Hops, with a real pegging board on the lake. Throw two cards to the crib, peg fifteens, pairs and runs on the way to 31, then count your hand with the starter while Hops counts it out loud: fifteen two, fifteen four. First to 121 wins. Choose Easy, Medium or Hard, or play a friend online.",
      howTo: [
        "You and Hops get 6 cards each. Pick 2 to throw into the crib, a spare hand that belongs to the dealer. The deal changes every hand.",
        "A card from the deck is turned up: the starter. It counts as a fifth card for both hands and the crib. If it's a Jack, the dealer pegs 2 (His Heels).",
        "Pegging: starting with the player who didn't deal, take turns laying a card while the total adds up. Make 15 or 31 for 2, a pair for 2, three of a kind for 6, four of a kind for 12, and a run of three or more cards for 1 per card.",
        "The count can't go past 31. If you can't play, it's a Go and the other player keeps going; the last to play pegs 1 (2 for exactly 31). Then the count starts again from 0, and the very last card pegs 1.",
        "The show: the non-dealer counts first, then the dealer, then the crib, each with the starter. Each set of cards adding up to 15 is 2, a pair 2, a run 1 per card, a 4-card flush in the hand 4 (5 with the starter; the crib needs all 5), and the Jack of the starter's suit 1 (His Nobs).",
        "Your back peg jumps ahead of the front one by the points you score. The first to 121 wins at once, even in the middle of a hand. Win before Hops reaches 91 and it's a skunk; before 61, a double skunk.",
      ],
      tips: [
        "In your own crib, throw cards that work together: a 5, a pair, two cards that make 15, or cards close in rank. In Hops' crib, throw cards far apart, like a King and a 9, and never a 5 if you can help it.",
        "Keep the cards that score: fives with ten-cards, pairs and runs. Ten-cards are the 10, Jack, Queen and King, so a 5 makes 15 with lots of starters.",
        "Lead a card lower than 5 when you can: nothing Hops plays next can make 15.",
        "Try not to leave the count at 5 or 21: sixteen cards in the deck count 10 and would give Hops 15 or 31.",
        "Think twice before pairing Hops' card: he may answer with three of a kind for 6.",
        "Keep a low card for late in the count: it can get you 31 or the point for the go.",
        "Learning? Press Teach me: Hops picks the two best cards to throw, or the best card to peg, and says why. Coached games count as practice.",
        "Switch on Fast for quicker turns and counts.",
      ],
      faq: [
        ["How do you play cribbage?", "Two players get 6 cards each and throw 2 into the dealer's crib, then a starter card is turned up. Players take turns laying cards without going past 31, scoring for fifteens, pairs, runs and the last card. Then each hand and the crib are counted with the starter. Points are pegged on a board, and the first to 121 wins."],
        ["How do you count a cribbage hand?", "Every set of cards adding up to 15 scores 2, every pair 2, each run of three or more 1 per card, a 4-card flush in the hand 4 (5 if the starter matches) and the Jack of the starter's suit 1. Players say it as they go: fifteen two, fifteen four, a pair is six, and so on."],
        ["What is the highest hand in cribbage?", "29: three 5s and the Jack of the fourth suit in your hand, with the 5 of that suit as the starter. That's eight fifteens, four of a kind and His Nobs."],
        ["What is a skunk in cribbage?", "Winning before the loser reaches 91 points is a skunk, and before 61 a double skunk. Lines on the board mark both, and the end card shows it when it happens."],
        ["What are His Heels and His Nobs?", "His Heels: if the starter is a Jack, the dealer pegs 2 at once. His Nobs: the Jack of the starter's suit in a hand or the crib is worth 1 in the show."],
        ["What does Go mean in cribbage?", "When you can't lay a card without going past 31, you say Go. The other player lays any cards they can, and whoever played last pegs 1 (or 2 for exactly 31). Then the count starts again. The game says Go for you."],
        ["Can I play cribbage online with a friend?", "Yes. Choose Online, then Play a friend, and send the link, or use Quick match. Each game to 121 is one round. The table shuffles and deals, keeps your cards hidden until the show and checks every play; you have 30 seconds a turn. If nobody turns up, Hops takes the seat."],
        ["How strong is Hops?", "On Easy Hops keeps whatever scores right away and pegs carelessly. On Medium he thinks about the starter and avoids handing you easy points. On Hard he weighs every throw over all 46 possible starters, crib included, and plans his pegging to the end of the hand."],
        ["Is cribbage free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    burraco: {
      intro:
        "Play Burraco free online against Hops: the Italian rummy-style card game for two with two decks and four jokers. Lay down runs and sets, build a burraco of seven cards, take your pozzetto and go out first. Pick a quick game to 1005 or a full game to 2005, and press Teach me if you want Hops to point out the best move. Play one on one, in partners (two against two, with Hops, Pip and Shelly filling the other seats) or online with friends and other players.",
      howTo: [
        "Each player gets 13 cards. Two extra piles of 11, the pozzetti, wait on the table. One card starts the discard pile; the rest is the deck.",
        "On your turn draw a card from the deck, or take the whole discard pile if its top card fits a meld (it must be used straight away).",
        "Lay down melds: 3 or more cards of the same rank, or of the same suit in a row (the Ace can be low or high). Jokers and 2s are wild, but only one per meld.",
        "A meld of 7 or more cards is a burraco: +200 points if it has no wild card (clean), +100 if it does (dirty). Add cards to your melds any time.",
        "End your turn with a discard. Empty your hand once and you take your pozzetto. To go out for good you need a burraco on the table: you get +100 and the hand is scored. First to the goal wins.",
      ],
      tips: [
        "Take the pile when it is big or its top card extends a meld: all those cards are extra material and extra points.",
        "Aim for a clean burraco early: it is worth twice a dirty one, so keep the jokers and 2s for gaps you really can't fill.",
        "Don't throw cards you can add to a meld on the table, and never throw a wild card unless you must: Hops will grab the pile.",
        "Watch what Hops picks up and what he throws. If he keeps taking the pile, bury the cards that match his melds.",
        "Take your pozzetto soon. If your hand ends without it you lose 100 at the end of the hand.",
        "Cards left in your hand count against you, so lay down the high ones (Aces, jokers) before the hand ends.",
        "Learning? Press Teach me: Hops shows whether to draw or take the pile, which cards to meld and what to throw, with the reason in one line. Coached games are practice and don't count as wins.",
      ],
      faq: [
        ["How do you play Burraco?", "Two players get 13 cards from two decks plus four jokers. Each turn you draw (or take the discard pile), lay down runs and sets, and discard. Melds of 7 cards are burracos and score big bonuses. Take your pozzetto when your hand empties, and go out with a burraco on the table. Hands are scored and the first player to the goal wins."],
        ["What is a burraco?", "A meld of seven or more cards. A clean (pure) burraco has no wild card and scores +200; a dirty (semi-clean) one uses a joker or a 2 as a stand-in and scores +100. The cards inside score on top."],
        ["What is the pozzetto?", "A separate pile of 11 cards for each side. When you empty your hand (by melding or discarding) you pick up your pozzetto and keep playing. If you finish the hand without ever taking it, you lose 100 points."],
        ["Can I take the discard pile any time?", "On your draw, if the top card can be melded at once, either added to a meld you already have or combined with two cards from your hand. You take the whole pile and must use that top card before the turn ends."],
        ["How is Burraco scored?", "Each card in a meld scores its value: Ace 15, 2 20, joker 30, 8 to King 10, 3 to 7 five. You add burraco bonuses (+200 clean, +100 dirty), +100 for going out, then subtract the cards left in your hand and 100 if you never took the pozzetto."],
        ["Can I play Burraco in partners or online?", "Yes. Pick Partners (2 vs 2) for the four-player game: you and Hops against Pip and Shelly, 11 cards each, with shared melds and one pozzetto per team. Press Online to play a friend or another player at a table of two or four; Hops fills any empty seat."],
      ],
    },
    scopa: {
      "intro": "Play Scopa free online against Hops: the Italian capture card game for two players, or four in partners (2 vs 2). Play one card per turn on the 40-card Italian deck, take table cards of the same value or that add up to your card, and sweep the table for a scopa. Score the most cards, the most coins, the 7 of coins and the best primiera, and reach 11 points to win. Pick Easy, Medium or Hard, press Teach me for a hint, or open an online table with a friend.",
      "howTo": [
        "The Italian deck has 40 cards in four suits (coins, cups, swords, clubs): Ace, 2 to 7, Knave (8), Knight (9) and King (10). Each player gets 3 cards and 4 are laid face up on the table.",
        "On your turn you play one card. If a table card has the same value, you must take it (one of them, if there are several).",
        "If not, you take a set of table cards whose values add up to your card (you choose which), for example a 3 and a 4 with a 7. If you can't take anything, your card stays on the table.",
        "Taking every card on the table is a scopa and scores a point (not with the last card of a deal). When both hands are empty you deal 3 more each until the deck runs out; whoever took last also gets the cards left on the table.",
        "Each deal scores one point each for the most cards, the most coins, the 7 of coins (settebello) and the best primiera, plus one for every scopa. The first to 11 wins."
      ],
      "tips": [
        "Take the 7 of coins whenever you can: it's a point by itself, and so are most sevens for the primiera.",
        "Don't leave 10 or less on the table in total: one card of the right value can sweep it for a scopa.",
        "Lay down cards of low value that aren't coins, and keep sevens, sixes and coins to capture with.",
        "When you can capture in two ways, take the set with the most coins and sevens, not just the most cards.",
        "Count the sevens and coins that have been played: they decide the primiera and the coins point.",
        "Learning? Press Teach me: Hops shows the best capture and explains it. Coached games are practice and don't count as wins."
      ],
      "faq": [
        [
          "How do you play Scopa?",
          "Each player holds 3 cards and 4 lie on the table. You play a card and take a table card of the same value, or table cards that add up to it; if you can't, it stays on the table. Clearing the table is a scopa. Points go to the most cards, the most coins, the 7 of coins, the primiera and the scope; first to 11 wins."
        ],
        [
          "How many cards do you get in Scopa?",
          "3 cards each, from a 40-card Italian deck, with 4 cards face up on the table. When hands run out you deal 3 more each until the deck is gone."
        ],
        [
          "What is a scopa?",
          "Taking all the cards on the table in one move. It scores a point, except with the very last card of the deal."
        ],
        [
          "What is the primiera?",
          "A point for the best set of four cards, one per suit: 7 = 21, 6 = 18, Ace = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, and figures = 10. You need a card of every suit to compete."
        ],
        [
          "Can you play Scopa with 4 players?",
          "Yes: 2 against 2 in partners, sitting across from your partner. Partners pool their cards and points."
        ]
      ]
    },
    tressette: {
      "intro": "Play Tressette free online against Hops: the Italian trick-taking classic with no trumps, for two players or four in partners (2 vs 2). Each of you holds 10 cards from the 40-card Italian deck, the highest card of the suit led wins the trick and the Three beats even the Ace. With two players you draw from the deck after each trick; once it is gone, and always with four, you must follow suit. Win tricks full of Aces, Threes and Twos, save a sure winner for the last trick and reach 21 points (or 11 in a short game). Pick Easy, Medium or Hard, press Teach me for a hint, or open an online table with a friend.",
      "howTo": [
        "The Italian deck has 40 cards in four suits (coins, cups, swords, clubs): Ace, 2 to 7, Knave, Knight and King. Each player gets 10 cards; with two players the other 20 form the deck.",
        "You play one card per turn and the highest card of the suit led wins the trick. The order is 3, 2, Ace, King, Knight, Knave, 7, 6, 5, 4. There are no trumps: a card of another suit never wins.",
        "The winner of the trick takes the cards, draws first from the deck (with two players) and leads the next trick. While the deck lasts you may play any card; once it is gone, and always with four players, you must follow suit if you can.",
        "Points are counted in thirds: Ace = 1 point; 3, 2, King, Knight and Knave = ⅓ each; the last trick = 1 point. Each team drops the fraction at the end of the deal, so a deal is worth 11 points in all.",
        "Deals go on until a side reaches 21 points (11 in the short game). Four players play 2 vs 2: partners sit opposite and add up their points together."
      ],
      "tips": [
        "Don't lead an Ace while the 3 and the 2 of that suit are still out: they will beat it. Lead it when it is the best card left.",
        "Save a sure winner for the last trick: it is worth a whole point.",
        "Your partner is winning the trick? Add a card with points to it (an Ace, 3, 2 or a face), and don't spend a good card on a trick that is already yours.",
        "When you can't win a trick, give up your weakest card and keep the 3s, 2s and Aces for later.",
        "Learning? Press Teach me: Hops shows the best card and explains it. Coached games are practice and don't count as wins."
      ],
      "faq": [
        [
          "How do you play Tressette?",
          "Each player holds 10 cards from the 40-card Italian deck. You play one card per turn and the highest card of the suit led wins the trick (3, 2, Ace, King, Knight, Knave, 7, 6, 5, 4). Aces are worth 1 point, 3s, 2s and faces ⅓ each, the last trick 1 point. First to 21 wins."
        ],
        [
          "Is the Three really higher than the Ace in Tressette?",
          "Yes. The order is 3, 2, Ace, King, Knight, Knave, 7, 6, 5, 4, so the Three is the strongest card and the Ace is only third, even though it is the one worth a full point."
        ],
        [
          "Do you have to follow suit in Tressette?",
          "Yes, once the deck is gone. With two players you may play any card while there are cards in the deck; with four players there is no deck, so you must follow suit from the first trick."
        ],
        [
          "How many points is a deal of Tressette worth?",
          "11: the four Aces (4), twenty ⅓ cards (6⅔) and the last trick (1) make 11⅔, and each side drops its fraction. The game goes to 21, or 11 in the short game."
        ],
        [
          "Can you play Tressette with 4 players?",
          "Yes: 2 against 2 in partners, sitting across from your partner. Each player has 10 cards and there is no deck, so you must follow suit every time."
        ]
      ]
    },
    wordquad: {
      "intro": "Play Word Guess Quad free online: four hidden 5-letter words at once, one keyboard and 9 tries. Every word you type lands on all four boards, and each board colours it for its own answer, so one good guess can light up several words. Switch to 8 words for the big 13-try challenge, come back for the Daily (the same four words for everyone, every day), and press Teach me when you're stuck: Hops picks the board closest to solving and shows a word that fits.",
      "howTo": [
        "Type any real 5-letter word and press Enter. It goes on all four boards at once.",
        "Each board colours the guess for its own hidden word: green = right letter in the right spot, yellow (with a dot) = in that word but somewhere else, dark = not in that word.",
        "A board is solved when you type its word; it stops there and the other boards keep going.",
        "Solve all four within 9 tries to win. In 8-word mode you have 13 tries for eight boards.",
        "The keyboard shows one small patch per board, so you can see what each letter did on every board at a glance."
      ],
      "tips": [
        "Open with two or three words that use different common letters, such as RAISE, COUNT and GLYPH: together they test fifteen letters on every board.",
        "After the openers, finish the board with the fewest possible words left, then use what you learned there on the rest.",
        "Don't spend your last tries on boards you can't solve yet: aim each guess at a board where it can be the answer.",
        "Watch the keyboard patches: a letter that is dark on three boards and green on one tells you exactly where it goes.",
        "Learning? Press Teach me: Hops says which board to work on and a word that fits every clue. Coached games still count as wins."
      ],
      "faq": [
        [
          "How do you play Word Guess Quad?",
          "Type a 5-letter word and press Enter. The guess appears on all four boards and each colours it for its own hidden word. Find all four words in 9 tries to win."
        ],
        [
          "How many tries do you get?",
          "9 tries for four words, and 13 tries for eight words. A board stops as soon as you solve it."
        ],
        [
          "Is there a daily puzzle?",
          "Yes. The Daily is four words, the same for everyone in your language each day, with a streak on GameLake."
        ],
        [
          "What does the keyboard show?",
          "Each key has a small patch per board: green, yellow or dark for what that letter did on that board, and an empty patch once a board is solved."
        ],
        [
          "Is it like Quordle and Octordle?",
          "It's the same idea of solving several 5-letter words at once with shared guesses, with GameLake's own word lists in 8 languages and a free daily."
        ]
      ]
    },
    flags: {
      "intro": "Play the Flag Quiz free online: name the country of every flag and climb through the levels. Easy uses the best-known flags with 4 choices, Medium uses all 194 countries with look-alike choices from the same continent, and Hard asks you to type the name. Then try the Daily country: guess today's country from its outline in 6 tries, with the distance, direction and how close you are after every guess.",
      "howTo": [
        "Pick Easy, Medium or Hard. A flag appears and you choose (or type) the country it belongs to.",
        "Each level has 10 flags: get 8 right to clear it and unlock the next, with less familiar flags as you go. Three misses end the level.",
        "Medium keeps the wrong choices on the same continent, so the flags look more alike.",
        "In the Daily, type any country to guess today's outline. Each guess shows how many km away the answer is, an arrow pointing to it and a closeness score (100% = found).",
        "Teach me: in the quiz Hops names the continent and removes two wrong answers; in the Daily he gives the continent, then the first letter, then the flag."
      ],
      "tips": [
        "Learn flags in families: the Nordic crosses, the Pan-Arab red, white, black and green, the Pan-African green, yellow and red, the Pan-Slavic white, blue and red.",
        "Look at the details that tell twins apart: Chad and Romania are almost the same, but Andorra and Moldova add a coat of arms in the middle.",
        "In the Daily, start with a big, central country to get a direction fast, then follow the arrow.",
        "A closeness score above 90% means a neighbour: think of the countries that share a border with your guess.",
        "Play the Daily every day: the country is the same for everyone, and your streak grows."
      ],
      "faq": [
        [
          "How do you play the Flag Quiz?",
          "A flag appears and you pick the country it belongs to from 4 choices (or type it on Hard). Each level has 10 flags; get 8 right to clear it and unlock the next level."
        ],
        [
          "How many flags are there?",
          "194 countries, from the biggest to the smallest. Easy uses about 130 of the biggest and best-known ones."
        ],
        [
          "What is the Daily country?",
          "A country you guess from its outline in 6 tries. After each guess you see the distance in km, the direction and how close you are. It's the same country for everyone each day."
        ],
        [
          "Do I have to type names in English?",
          "No: type in your language. Common short forms like USA or UK work too, and the list suggests names as you type."
        ],
        [
          "Is it like Worldle?",
          "The Daily works the same way (an outline, distance and direction), and the flag quiz is a separate mode with three levels."
        ]
      ]
    },
    mapquiz: {
      "intro": "Play Map Quiz free online: a country's name appears and you tap it on the map. Learn Europe, Africa, Asia, the Middle East, North, Central and South America, Oceania or the whole world level by level, with bigger countries first and smaller ones as you climb. Hard asks you to name the country that lights up, and the Daily gives everyone the same 10 countries on the world map.",
      "howTo": [
        "Pick a map at the top: the World or a region such as Europe or Africa.",
        "A country's name appears above the map. Tap that country. You get 3 taps per country, and after a wrong tap you see which country you hit.",
        "Each level has 10 countries: find 8 to clear it and unlock the next one. Early levels use the biggest countries, later levels the small ones.",
        "Zoom with two fingers, the mouse wheel or the + and − buttons, and drag to move around. Very small countries are marked with a circle you can tap.",
        "Hard: a country lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area where the country is (on Hard it gives the first letter)."
      ],
      "tips": [
        "Learn a region by its big countries first, then place the small ones between them: Slovenia sits between Italy, Austria and Croatia; Rwanda and Burundi sit between Uganda, Tanzania and the DR Congo.",
        "Use coastlines and seas as landmarks: which countries touch the Baltic, the Red Sea or the Caribbean is easier to remember than borders on land.",
        "When you miss, read the name of the country you tapped: it tells you which way to look next.",
        "Zoom in before you tap a small country, so you hit it on the first try.",
        "Play the Daily every day: 10 countries from all over the world, the same for everyone."
      ],
      "faq": [
        [
          "How do you play Map Quiz?",
          "A country's name appears and you tap it on the map. You have 3 taps per country; find 8 of the 10 countries in a level to clear it."
        ],
        [
          "Which maps are there?",
          "The World, Europe, Africa, Asia, the Middle East, North America, Central America and the Caribbean, South America and Oceania."
        ],
        [
          "How do I tap a very small country?",
          "Zoom in with two fingers, the mouse wheel or the + button. Tiny countries such as Malta, Monaco or the island nations of the Pacific also have a circle you can tap."
        ],
        [
          "What is Hard mode?",
          "A country lights up on the map and you type its name in your language. Suggestions appear as you type."
        ],
        [
          "Is there a Daily?",
          "Yes: 10 countries on the world map, the same for everyone each day. Share your score and come back tomorrow for 10 new ones."
        ]
      ]
    },
    briscola: {
      "intro": "Play Briscola free online against Hops: the Italian trick-taking card game for two players, or four in partners (2 vs 2). Play one card per turn on the 40-card Italian deck, win tricks with the highest card of the led suit or with a trump, and collect the Aces and Threes. Reach 61 of the 120 points to win. Pick Easy, Medium or Hard, press Teach me for a hint, or open an online table with a friend.",
      "howTo": [
        "The Italian deck has 40 cards in four suits (coins, cups, swords, clubs): Ace, 2 to 7, Knave, Knight and King. Each player gets 3 cards and one card is turned up under the deck: its suit is the trump.",
        "The player on the left of the dealer leads (you go first against Hops). Everyone plays one card per trick, and you do not have to follow suit.",
        "The highest card of the led suit wins the trick, unless a trump was played: the highest trump wins. The order is Ace, 3, King, Knight, Knave, 7, 6, 5, 4, 2.",
        "The winner takes the cards, draws first and leads the next trick. At the end, the last drawer picks up the turned-up trump card.",
        "Points: Ace 11, Three 10, King 4, Knight 3, Knave 2, the rest 0 (120 in all). With 61 or more you win; 60–60 is a draw."
      ],
      "tips": [
        "Lead small: play a card worth no points and keep trumps, Aces and Threes for later.",
        "Take a trick with a small trump when it holds an Ace or a Three, not for a few points.",
        "Don't waste a trump on a trick worth 0: let a cheap card go.",
        "Count the Aces and Threes: when they are all gone, your Kings are the best cards left.",
        "In partners, give your partner a card with points when they are already winning the trick.",
        "With the deck empty everything is open: count what's left and play the last three tricks carefully.",
        "Learning? Press Teach me: Hops shows which card to play and why. Coached games are practice and don't count as wins."
      ],
      "faq": [
        [
          "How do you play Briscola?",
          "Each player gets 3 cards and a trump suit is turned up. You take turns playing one card; the highest card of the led suit wins, unless someone plays a trump. The winner takes the cards, draws and leads. At the end the player with 61 or more of the 120 points wins."
        ],
        [
          "How many cards do you get in Briscola?",
          "3 cards each, from a 40-card Italian deck. After every trick you draw back up to 3 until the deck runs out."
        ],
        [
          "How many points is each card worth in Briscola?",
          "Ace 11, Three 10, King 4, Knight 3, Knave 2. The other cards (2, 4, 5, 6, 7) are worth nothing. There are 120 points in all."
        ],
        [
          "Can you play Briscola with 4 players?",
          "Yes: 2 against 2 in partners, sitting across from your partner. You and your partner add up your points together."
        ],
        [
          "What is the briscola?",
          "The trump suit: the card turned up under the deck names it. Any trump beats a card of another suit."
        ]
      ]
    },
    machiavelli: {
        "intro": "Play Machiavelli free online against Hops: the Italian rummy game for two to four players where the table is shared and you may take it apart and rebuild it. Play at least one card from your hand each turn, split runs, borrow cards from sets and swap jokers, as long as every meld is valid when you finish. Can't play? Draw a card. Be the first to empty your hand.",
        "howTo": [
              "Each player gets 13 cards from two decks plus four jokers (108 cards). The rest is the deck and the table starts empty.",
              "On your turn you may rearrange every meld on the table: split runs, join them, move cards from one meld to another and add cards from your hand.",
              "When you finish, every meld must be valid: a set of 3 or 4 cards of one rank in different suits, or a run of 3+ cards of one suit in a row. The Ace is low or high, never both (Q-K-A works, K-A-2 doesn't). One joker per meld.",
              "You must add at least one card from your hand and may not lose any card from the table. If you can't (or won't), draw one card and your turn ends.",
              "Empty your hand first to win. If the deck runs out and nobody can play, the fewest points left in hand win."
        ],
        "tips": [
              "Look for a way to use one card at a time: adding a single card to a meld is the safest play.",
              "Split a long run (7+ cards) in two to free a middle card for a set of your own.",
              "Borrow a card from a set of four, or from the end of a run of four or more, to build a new meld with two cards from your hand.",
              "Keep a joker for the move that lets you go out; a joker also lets you take a card out of the table.",
              "Swap a joker out of a meld with the real card, then use the joker somewhere else.",
              "When an opponent is down to a few cards, play the cards that fit the table now: waiting lets them finish first.",
              "Learning? Press Teach me: Hops shows the next card to play and where. Coached games are practice and don't count as wins."
        ],
        "faq": [
              [
                    "How do you play Machiavelli?",
                    "Each player gets 13 cards from two decks plus four jokers. On your turn you may rearrange the whole table, as long as every meld is valid at the end and you add at least one card from your hand. If you can't, you draw a card. The first player with an empty hand wins."
              ],
              [
                    "How many cards do you deal in Machiavelli?",
                    "13 cards to each player, from a 108-card pack (two decks and four jokers). The rest forms the deck."
              ],
              [
                    "Can I take cards from other melds?",
                    "Yes. You can move any card from one meld to another, split runs and join melds, as long as every meld is valid when your turn ends."
              ],
              [
                    "What does a joker do?",
                    "It stands in for any card, one per meld. If you hold the real card, you can put it in the joker's place and use the joker somewhere else."
              ],
              [
                    "What if nobody can play?",
                    "When the deck is empty and everybody has to pass, the player with the fewest points in hand wins (Ace 11, 10 and face cards 10, joker 25, other cards face value)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Play Crazy Eights free online, the classic card game for everyone: match the top card's suit or number, play a wild 8 to change the suit, and be the first to empty your hand. Pick Classic rules, Action rules with draw-two, skip and reverse cards, or the German and Polish versions, Mau Mau and Makao. Play Hops and his friends on Easy, Medium or Hard, or up to three friends online.",
      howTo: [
        "Everyone gets 7 cards (6 in Mau Mau, 5 in Makao) and one card starts the discard pile.",
        "On your turn play one card that matches the top card's suit or number. Tap it, or tap the draw pile if you can't (or don't want to) play.",
        "A drawn card that fits can be played straight away; otherwise your turn ends.",
        "Wild cards change the suit: the 8 in Classic and Action, the Jack in Mau Mau, the Ace in Makao. Pick the suit after you play it.",
        "Action cards: Action rules have 2 = draw two, Q = skip, A = reverse; Mau Mau has 7 = draw two, 8 = skip; Makao has 2, 3 and the Kings of hearts and spades to draw, 4 to wait, and the Jack to demand a rank. Answer a draw card with another to pass the penalty on.",
        "Going down to one card? Tap the last-card button (Mau! or Makao!) before you play, or you draw a penalty. First to play their last card wins.",
      ],
      tips: [
        "Keep your wild card for when you're stuck or about to go out: it's your escape.",
        "Change the suit to the one you hold most of, so you keep having moves.",
        "Hold on to a draw card: when someone hits you with a +2, you can pass it on instead of drawing.",
        "Watch the counts on the other seats: hit the player with one or two cards left with a draw or skip card.",
        "Get rid of high cards early: they're the ones that count if someone else goes out.",
        "Learning? Press Teach me: Hops shows the card to play and says why. Coached games are practice and don't count as wins.",
      ],
      faq: [
        ["How do you play Crazy Eights?", "Match the top card of the discard pile by suit or by number. Eights are wild: play one on anything and choose the next suit. If you can't play, draw a card. The first player to get rid of all their cards wins."],
        ["Is Crazy Eights the same as Uno?", "Uno is a branded game based on Crazy Eights. Here you play with a normal deck: pick the Action rules for draw-two, skip and reverse cards in the same spirit."],
        ["What are the rules for Mau Mau and Makao?", "They're the German and Polish versions. In Mau Mau the Jack is wild, a 7 makes the next player draw 2 and an 8 skips them. In Makao 2s, 3s and the Kings of hearts and spades make players draw, a 4 makes them wait, the Jack demands a rank and the Ace changes the suit."],
        ["What happens if I forget to call my last card?", "You draw a penalty: 2 cards, or 5 in Makao. Tap the call button before you play your second-to-last card."],
        ["Can I play Crazy Eights with friends?", "Yes. Choose Online, then Play a friend and send the link: up to four people at one table, with Hops' friends filling the empty seats. The host picks the rules."],
        ["Is it free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account."],
      ],
    },
    scala40: {
      intro:
        "Play Scala 40 free online against Hops: the Italian rummy game for two to four players with two decks and four jokers. Open with 40 points, add to any meld on the table, swap jokers for the real card and go out first. Reach 101 and you're out, so every hand counts. Press Teach me and Hops will show the best move, or play online against friends.",
      howTo: [
        "Each player gets 13 cards from two decks plus four jokers. One card starts the discard pile.",
        "On your turn draw from the deck, or take the top discard if you can use it at once (to open, or in a meld once you have opened).",
        "Your first lay-down must be worth 40 points or more in one go: sets of 3–4 cards of one rank in different suits, or runs of 3+ cards in one suit. Aces are low or high, never both (Q-K-A works, K-A-2 doesn't). Ace 11 (1 in A-2-3), face cards 10, a joker counts as the card it replaces.",
        "Once you've opened you may add cards to any meld on the table, even your opponents', lay down new melds, and swap a joker for the real card it stands for (you keep the joker).",
        "End your turn with a discard. Empty your hand to go out. The others add up the cards they hold (Ace 11, face cards 10, joker 25, 100 if they never opened). At 101 you're out; the last one standing wins.",
      ],
      tips: [
        "Count your points before you open: 40 is easier with a set of high cards (three Kings is 30) plus a run.",
        "Don't open too early with a bare 40: a bigger hand lets you lay off more cards at once and go out sooner.",
        "Keep jokers for runs and sets you can't finish: they are worth 25 against you if you're caught holding them.",
        "Take the discard when it lets you open or finishes a meld; taking it just to see isn't allowed.",
        "Swap a joker out of a meld as soon as you hold the real card: it gives you a wild card to use.",
        "Throw high cards you can't use early: Aces and Kings left in hand are expensive.",
        "Learning? Press Teach me: Hops shows whether to draw or take the discard, what to open with and what to throw. Coached games are practice and don't count as wins.",
      ],
      faq: [
        ["How do you play Scala 40?", "Two to four players get 13 cards each from two decks plus four jokers. You draw or take the top discard, lay down melds (sets of one rank in different suits, or runs in one suit), and discard. Your first lay-down must reach 40 points. The first to empty their hand wins the hand; the others score the cards they hold, and a player reaching 101 is out."],
        ["Why is it called Scala 40?", "Scala means ladder or run, and 40 is the points you need to open. The game is a classic rummy from Italy."],
        ["Can I add to my opponents' melds?", "Yes, once you have opened you may add cards to any meld on the table, whoever laid it down."],
        ["What does a joker do?", "It stands in for any card, one per meld. If you hold the real card it replaced, you can swap it into the meld and take the joker for yourself."],
        ["How is a hand scored?", "The player who goes out scores 0. Everyone else adds the cards left in hand: Ace 11, 10 and face cards 10, other cards face value, joker 25. A player who never opened gets 100 instead. Reach 101 and you are out."],
      ],
    },
    pinochle: {
      intro:
        "Play Pinochle free online: the classic American partnership card game with a 48-card deck. You and your partner Shelly play against Hops and Pip. Bid on what your side can score, name trumps, lay down your meld and win the tricks with aces, tens and kings in them. Choose Easy, Medium or Hard, learn as you go with Teach me, or play Pinochle online with up to three friends.",
      howTo: [
        "48 cards: two of each 9, J, Q, K, 10 and A in every suit, 12 each. Cards rank A, 10, K, Q, J, 9. Your partner sits across.",
        "Bid what your side will score from meld and tricks. Bids start at 250 and go up by 10; a pass is final.",
        "The top bidder names trumps and everyone shows their meld, like a run (150), aces around (100) or a pinochle, Q♠ J♦ (40).",
        "Follow suit and beat the winning card if you can. Out of the suit, you must trump.",
        "Aces, tens and kings in tricks are 10 each, the last trick 10 more. Reach your bid with meld plus points or lose it. First side to 1500 wins.",
      ],
      tips: [
        "Count before you bid: your meld with your best suit as trumps, about 100 to 150 from tricks, and a little for your partner's meld.",
        "A long trump suit with aces is worth more than it looks: pull the other side's trumps first, then your aces and tens are safe.",
        "Lead your side-suit aces early, before the other side runs out of the suit and trumps them.",
        "When your partner is sure to win a trick, add a counter: a king or ten is 10 more points for your side. When the other side is winning, play a 9, jack or queen.",
        "You must head the trick, so a low lead makes the players after you spend their big cards.",
        "Remember the meld you saw: those cards are still in their hands. A player who showed aces around has an ace in every suit.",
        "Learning? Press Teach me: Hops suggests a bid, the trump suit or the card to play and says why in one line. Coached games are practice, so they don't count as wins.",
      ],
      faq: [
        ["How do you play Pinochle?", "Four players in two partnerships get 12 cards each from a 48-card deck. They bid on what their side will score, the top bidder names trumps, everyone shows their meld, and then 12 tricks are played: follow suit, beat the winning card if you can, trump when you're out. Aces, tens and kings in tricks are 10 each. The bidding side must reach its bid with meld plus points, or it loses the bid."],
        ["How many cards are in a Pinochle deck?", "48: two of each 9, jack, queen, king, 10 and ace in all four suits. In Pinochle the 10 ranks above the king, just under the ace."],
        ["What is a pinochle?", "The queen of spades together with the jack of diamonds, worth 40 points of meld. Both queens of spades with both jacks of diamonds make a double pinochle, worth 300."],
        ["What are the meld values in Pinochle?", "Run (A, 10, K, Q, J of trumps) 150; aces around (one in each suit) 100, double 1000; kings around 80; queens around 60; jacks around 40; pinochle 40, double 300; royal marriage (K and Q of trumps) 40; marriage (K and Q of another suit) 20; dix (9 of trumps) 10."],
        ["What does it mean to be set in Pinochle?", "The bidding side is set when its meld plus the points it takes in tricks come to less than its bid. It scores nothing that hand and the bid is taken off its score."],
        ["Do you have to play a higher card in Pinochle?", "Yes. If you can follow suit you must beat the card winning the trick when you can, even your partner's. If you're out of the suit you must trump, and over-trump if you can."],
        ["Can I play Pinochle online with friends?", "Yes. Choose Online, then Play a friend, pick 2, 3 or 4 players and send the link. Partners sit across, Hops and his friends fill empty seats and the table checks every bid and card. Online games are played to 1000."],
        ["Is Pinochle free?", "Yes. Play free in your browser on phone, tablet or computer, with no download and no account. Your game is saved if you leave mid-way."],
      ],
    },
  },
};

export default en;
