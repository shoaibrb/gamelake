import type { Locale } from "@/lib/i18n";
import type { Guide } from "./types";

/**
 * Page guides for the variation pages (src/lib/variants.ts), keyed by variation id.
 * Each answers the search the page is for ("klondike solitaire turn 3", "solitario spider 4 palos",
 * "caça palavras infantil") and describes exactly what that page plays.
 */
export const variantGuides: Record<Locale, Record<string, Guide>> = {
  en: {
    "colorbynumber-math": {"intro": "Play math color by number free online: every square of the picture holds a sum, and its answer is the number of the colour to paint it. Choose adding, adding and taking away, or times and divide, then pick one of 25 pictures in three sizes. Nothing to print, and the picture checks every answer as you paint.", "howTo": ["Choose your sums on the start card: adding (answers up to 10), adding and taking away (up to 19 − 9), or times and divide (tables up to 9).", "Work out a square's sum. The answer is a colour's number in the list beside the picture: pick that colour.", "Tap or drag over every square whose sum gives that number. A square only takes its own colour, so a wrong answer is never painted.", "Zoom in with two fingers, the mouse wheel or + and − until the sums are easy to read. Finish every square to complete the picture."], "tips": ["Pick one colour and find all its sums before moving on: the same answer comes up again and again.", "Start with Easy (20 × 20 squares). Hard has 48 × 48, which is a lot of sums for one sitting, and your progress is saved.", "Tapping a square with the wrong colour shows its sum and answer, so a mistake turns into a hint."], "faq": [["What is math color by number?", "A colour by number picture where each square shows a sum instead of a number. Solve it to find which colour the square needs."], ["Which grades is it for?", "Adding suits first grade, adding and taking away second grade, and times and divide third grade and up. Anyone can pick any level."], ["Do I need to print anything?", "No. It plays in the browser on a phone, tablet or computer, and your pictures are saved as you go."]]},
    "shogi-tsume": {"intro": "Solve tsume shogi free online: shogi mate puzzles where you checkmate the king in 1, 3 or 5 moves. Every move you make must give check, the defender holds all the other pieces, and there is a new problem every day. Pick a length and press Play.", "howTo": ["You attack from the bottom as sente. Find the checkmate in the number of moves shown: mate in 3 means your move, the defender's reply, then your mating move.", "Every one of your moves must be check. A move that isn't check or isn't the solution is not played: try another.", "The defender answers by itself with the longest defence. It can drop any piece you don't have, so you must count on interpositions.", "Hint shows the next move and why it works. Start over puts the pieces back.", "Today's problem is a mate in 3; it changes every day."], "tips": ["Look at checks that leave the king the fewest squares first, including sacrifices.", "Pieces in your hand are made for tsume: a gold dropped in front of the king is a classic finish.", "Remember the rule against mating with a pawn drop: a pawn can give check, but not mate, from your hand."], "faq": [["What is tsume shogi?", "A shogi puzzle: a position where the attacker must checkmate in a set number of moves, giving check with every move."], ["Why must every move be check?", "That is the rule of tsume shogi; it keeps the puzzle exact and the solution unique."], ["Who made these problems?", "They are generated for GameLake by our own mate search and checked to have one solution."]]},
    "spotdiff-hard": {"intro": "Play hard spot the difference free online: every picture hides nine differences, and some of them are small. A plate a little smaller, a cushion one shade off, a cat that turned round. Thirty scenes, a new level every time, and a clock that adds 5 seconds for every wrong tap.", "howTo": ["Two pictures sit side by side (or one above the other on a phone). They are the same except for nine changes.", "Tap a difference on either picture. It is circled on both.", "A wrong tap adds 5 seconds to your time, so look before you tap.", "Find all nine to finish the level. Under 2:10 earns three stars; the next level is a new picture."], "tips": ["Work in strips: scan the top third of both pictures, then the middle, then the bottom.", "On Hard a change can be small: a thing a little smaller, a colour next to the old one, something flipped. Compare outlines, not just colours.", "Stuck? Tap Hops for a hint. He rings the part of the picture where one difference is, and the level becomes practice."], "faq": [["What makes Hard harder?", "Nine differences instead of five or seven, smaller tap areas, and subtle changes Easy never uses: a slightly smaller object, a neighbouring colour, a mirrored thing."], ["Do the levels repeat?", "No. Every level has its own seed, and the 30 scenes come round in a new order each time, filled with other things."], ["Can I play Hard against friends?", "Online rounds use Normal pictures so everyone races on the same level. Invite up to three friends from the start card."]]},
    "mapquiz-jp-prefectures": {"intro": "Play the Japan prefectures quiz free: tap all 47 prefectures of Japan on the map, from Hokkaido in the north to Okinawa in the south (drawn in its own box). Learn them level by level, then switch to Hard and type each name.", "howTo": ["A prefecture's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the biggest prefectures, later ones the small ones, until you know all 47.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Okinawa sits in the box at the bottom right.", "Hard: a prefecture lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["Learn the regions first: Hokkaido, Tohoku, Kanto, Chubu, Kansai, Chugoku, Shikoku, Kyushu and Okinawa.", "Eight prefectures have no coast: Tochigi, Gunma, Saitama, Yamanashi, Nagano, Gifu, Shiga and Nara.", "Shikoku is the island of four: Kagawa, Tokushima, Ehime and Kochi."], "faq": [["How many prefectures does Japan have?", "47: Tokyo (to), Hokkaido (dō), Osaka and Kyoto (fu) and 43 prefectures (ken)."], ["Which is the largest prefecture? The smallest?", "Hokkaido is the largest, Kagawa the smallest."], ["Can I type the names?", "Yes, on Hard: a prefecture lights up and you type its name."]]},
    "mapquiz-kr-provinces": {"intro": "Play the South Korea provinces quiz free: tap all 17 provinces and metropolitan cities of South Korea on the map, from Seoul and Gyeonggi in the north-west to Jeju Island in the south. Learn them level by level, then switch to Hard and type each name.", "howTo": ["A province or city's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.", "Each level has 10: find 8 to clear it. Early levels use the big provinces, later ones the small cities, until you know all 17.", "Zoom with two fingers, the mouse wheel or + and −, and drag to move. Seoul, Incheon, Sejong and the other cities are small, so zoom in for them.", "Hard: a province or city lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."], "tips": ["Learn the nine provinces first (Gyeonggi, Gangwon, North and South Chungcheong, North and South Jeolla, North and South Gyeongsang, Jeju), then put the cities inside them.", "Seoul sits inside Gyeonggi, with Incheon on the coast just west of it; Daejeon and Sejong sit between the two Chungcheongs.", "North Chungcheong is the only province with no coast."], "faq": [["How many provinces does South Korea have?", "17 first-level divisions: 1 special city (Seoul), 6 metropolitan cities (Busan, Daegu, Incheon, Gwangju, Daejeon, Ulsan), 1 special self-governing city (Sejong) and 9 provinces."], ["Which is the largest? The smallest?", "North Gyeongsang is the largest, Sejong the smallest."], ["Can I type the names?", "Yes, on Hard: a province or city lights up and you type its name."]]},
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
        ["What is the difference between 75-ball and 90-ball bingo?", "75-ball bingo, the US game, uses 5×5 cards with a free square in the middle and wins with a line or a pattern. 90-ball bingo, played in the UK and Europe, uses cards of three rows with 15 numbers and pays out for one line, two lines and a full house."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Valentine's Day word search puzzles, free in your browser: find love words, a date night, chocolates and love notes, each letter on a candy heart. Four word lists, Easy, Medium and Hard grids and a new puzzle every game.",
      howTo: ["Pick Easy, Medium or Hard: bigger grids hide more words in more directions.", "Drag across the letters of a word from the list (or tap its first and last letter).", "Find every word to finish the puzzle; Hint shows where a word starts."],
      tips: ["Look for the rare letters first: a Y, a K or a double letter stands out.", "Long words like SWEETHEART are easier to spot than short ones like HUG.", "On Hard, words also run backwards and diagonally: scan in every direction."],
      faq: [["Is the Valentine's word search free?", "Yes. It's free in your browser on phone, tablet or computer, with no download and no printing."], ["Can we play it together?", "Yes. Sit side by side and take turns finding words: one spots a word, the other drags it."], ["Is the Valentine's word search good for kids?", "Yes. Easy has a small grid with words that only run across and down, and every word is a sweet, family-friendly one."]],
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
        ["What words are in the New Year word search?", "Words about the countdown, fireworks, new beginnings and party food, in four lists to choose from. Every game builds a new grid."],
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
        ["What is the difference between 75-ball and 90-ball bingo?", "75-ball bingo, the US game, uses 5×5 cards with a free square in the middle and wins with a line or a pattern. 90-ball bingo, played in the UK and Europe, uses cards of three rows with 15 numbers and pays out for one line, two lines and a full house."],
        ["How do you play bingo?", "Each player gets a card of numbers. The caller draws balls one at a time and players mark the number if it's on their card. The first to complete a line (or the pattern you agreed, or a full card) shouts Bingo, and the caller checks it against the called numbers."],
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
    "mapquiz-nl-provinces": {"intro":"Play the Netherlands provinces quiz free: tap all 12 provinces of the Netherlands on the map, from Groningen and Friesland in the north to Zeeland and Limburg in the south. A quick map to learn; then switch to Hard and type each name.","howTo":["A province's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.","Each level is a set of provinces: find enough of them to clear it. Early levels use the biggest, later ones the small ones, until you know all 12.","Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.","Hard: a province lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."],"tips":["The north has Friesland, Groningen and Drenthe.","Flevoland, in the middle of the map, was reclaimed from the water and became a province in 1986.","Down south, west to east: Zeeland, Noord-Brabant and Limburg."],"faq":[["How many provinces does the Netherlands have?","12."],["Which is the largest province? The smallest?","Friesland is the largest (counting its water), Utrecht the smallest."],["Can I type the names?","Yes, on Hard: a province lights up and you type its name."]]},
    "mapquiz-se-counties": {"intro":"Play the Sweden counties quiz free: tap all 21 counties (län) of Sweden on the map, from Norrbotten in the far north to Skåne in the south, plus the island of Gotland. A quick map to learn; then switch to Hard and type each name.","howTo":["A county's name appears above the map: tap it. You get 3 taps each, and after a wrong tap you see which one you hit.","Each level has 10: find 8 to clear it. Early levels use the biggest, later ones the small ones, until you know all 21.","Zoom with two fingers, the mouse wheel or + and −, and drag to move. Very small ones have a circle you can tap.","Hard: a county lights up and you type its name, with suggestions as you type. Teach me draws a ring around the area to look in."],"tips":["Along the Gulf of Bothnia coast, north to south: Norrbotten, Västerbotten, Västernorrland and Gävleborg.","Gotland is the island out in the Baltic Sea, east of the mainland.","On the west coast, south to north: Skåne, Halland and Västra Götaland."],"faq":[["How many counties does Sweden have?","21."],["Which is the largest county? The smallest?","Norrbotten is the largest, Blekinge the smallest."],["Can I type the names?","Yes, on Hard: a county lights up and you type its name."]]},
    "klaverjassen-amsterdam": {"intro": "Play Klaverjassen with Amsterdam rules, free online: when your partner is winning the trick you don't have to trump, so you can throw away a card or add points and roem. Hops is your partner against Pip and Shelly. Everything else is classic Klaverjassen: trumps J 9 A 10, roem in the trick, nat and pit, 16 deals.", "howTo": ["The same game as classic Klaverjassen: 32 cards, two teams, 8 tricks a deal and 16 deals.", "The difference: if you can't follow suit and your partner is winning the trick, you may play any card. Otherwise you must trump, and over-trump if you can.", "When trumps are led, always play higher if you can. Under-trumping only when you have nothing else.", "Roem counts in the trick, the team that chose trumps is nat if it doesn't score more than half, and all 8 tricks is a pit."], "tips": ["When your partner is winning, use the freedom: drop a 10 or an Ace on their trick, or a card that completes roem.", "Keep your trumps for the tricks the other team is winning.", "Opponents may discard on their partner's tricks too: a player who didn't trump may still hold trumps."], "faq": [["What is Amsterdam Klaverjassen?", "A way of playing where you don't have to trump when your partner is already winning the trick. With Rotterdam rules you always have to trump when you can't follow suit."], ["Can I switch between Amsterdam and Rotterdam?", "Yes. Pick the rules before every game; this page starts on Amsterdam."], ["Can I play Amsterdam rules online?", "Yes. When you invite friends, choose Amsterdam in the table settings."]]},
  },
  es: {
    "colorbynumber-math": {"intro": "Juega gratis a colorear por números con sumas: cada casilla del dibujo tiene una operación y su resultado es el número del color con que se pinta. Elige sumas, sumas y restas, o multiplicar y dividir, y luego uno de los 25 dibujos en tres tamaños. No hay que imprimir nada y el dibujo comprueba cada respuesta al pintar.", "howTo": ["Elige las operaciones en la tarjeta de inicio: sumas (resultados hasta 10), sumas y restas (hasta 19 − 9) o multiplicar y dividir (tablas hasta el 9).", "Resuelve la operación de una casilla. El resultado es el número de un color de la lista junto al dibujo: elige ese color.", "Toca o arrastra sobre todas las casillas cuya operación da ese número. Cada casilla solo acepta su color, así que un error nunca se pinta.", "Acerca el dibujo con dos dedos, la rueda del ratón o + y − hasta leer bien las operaciones. Pinta todas las casillas para terminar el dibujo."], "tips": ["Elige un color y busca todas sus operaciones antes de cambiar: el mismo resultado sale una y otra vez.", "Empieza por Fácil (20 × 20 casillas). Difícil tiene 48 × 48, muchas operaciones para una sola vez, y tu avance se guarda.", "Si tocas una casilla con el color equivocado, verás su operación y el resultado: el error se convierte en pista."], "faq": [["¿Qué es colorear por números con sumas?", "Un dibujo para colorear por números en el que cada casilla tiene una operación en vez de un número. Al resolverla sabes qué color lleva."], ["¿Para qué curso es?", "Las sumas van bien en primero de primaria, sumas y restas en segundo, y multiplicar y dividir a partir de tercero. Cualquiera puede elegir cualquier nivel."], ["¿Hay que imprimir algo?", "No. Se juega en el navegador del móvil, la tableta o el ordenador, y los dibujos se guardan solos."]]},
    "shogi-tsume": {"intro": "Resuelve tsume shogi gratis: problemas de mate de shogi en los que das jaque mate al rey en 1, 3 o 5 jugadas. Cada jugada tuya debe dar jaque, el defensor tiene todas las demás piezas y hay un problema nuevo cada día.", "howTo": ["Atacas desde abajo como sente. Encuentra el mate en las jugadas indicadas: mate en 3 es tu jugada, la respuesta del defensor y tu jugada de mate.", "Cada jugada tuya debe dar jaque. Si no es jaque o no es la solución, no se juega: prueba otra.", "El defensor responde solo con la defensa más larga. Puede soltar cualquier pieza que tú no tengas, así que cuenta con las interposiciones.", "Pista muestra la siguiente jugada y por qué funciona. Empezar de nuevo vuelve a colocar las piezas.", "El problema del día es un mate en 3 y cambia cada día."], "tips": ["Mira primero los jaques que dejan al rey con menos casillas, sacrificios incluidos.", "Las piezas en la mano son ideales para el tsume: un oro soltado delante del rey es un final clásico.", "Recuerda que no se puede dar mate soltando un peón, aunque sí dar jaque."], "faq": [["¿Qué es el tsume shogi?", "Un problema de shogi: una posición en la que el atacante debe dar mate en un número fijo de jugadas, dando jaque en cada una."], ["¿Por qué cada jugada debe ser jaque?", "Es la regla del tsume shogi; hace que el problema sea exacto y la solución única."], ["¿Quién crea estos problemas?", "Los genera GameLake con su propia búsqueda de mate, comprobando que tengan una sola solución."]]},
    "spotdiff-hard": {"intro": "Juega gratis a encuentra las diferencias en difícil: cada imagen esconde nueve diferencias y algunas son pequeñas. Un plato un poco más pequeño, un cojín de un tono casi igual, un gato que se ha dado la vuelta. Treinta escenas, un nivel nuevo cada vez y un reloj que suma 5 segundos por cada toque fallido.", "howTo": ["Las dos imágenes están una al lado de la otra (o una encima de otra en el móvil). Son iguales salvo por nueve cambios.", "Toca una diferencia en cualquiera de las dos. Se marca con un círculo en ambas.", "Un toque fallido suma 5 segundos a tu tiempo, así que mira antes de tocar.", "Encuentra las nueve para terminar el nivel. Por debajo de 2:10 ganas tres estrellas; el siguiente nivel es otra imagen."], "tips": ["Ve por franjas: repasa el tercio de arriba de las dos imágenes, luego el centro y luego abajo.", "En difícil un cambio puede ser pequeño: algo un poco más pequeño, un color vecino o algo girado. Compara los contornos, no solo los colores.", "¿Te atascas? Toca a Hops para una pista. Rodea la zona donde hay una diferencia, y el nivel pasa a ser de práctica."], "faq": [["¿Qué hace más difícil el nivel difícil?", "Nueve diferencias en vez de cinco o siete, zonas de toque más pequeñas y cambios sutiles que el nivel fácil no usa: un objeto algo más pequeño, un color parecido, algo reflejado."], ["¿Se repiten los niveles?", "No. Cada nivel tiene su propia semilla y las 30 escenas vuelven en otro orden, con otras cosas dentro."], ["¿Puedo jugar en difícil contra amigos?", "Las partidas online usan imágenes de nivel normal para que todos compitan en el mismo nivel. Invita hasta a tres amigos desde la tarjeta de inicio."]]},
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
        ["¿Cómo se juega al bingo?", "Cada jugador tiene un cartón con números. El que canta saca bolas una a una y los jugadores tachan el número si lo tienen. El primero que completa una línea (o el patrón acordado, o el cartón entero) canta Bingo y se comprueba con los números cantados."],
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
    "mapquiz-nl-provinces": {"intro":"Juega gratis al juego de las provincias de los Países Bajos: toca las 12 provincias en el mapa, de Groninga y Frisia en el norte a Zelanda y Limburgo en el sur. Un mapa rápido de aprender; después pasa a Difícil y escribe cada nombre.","howTo":["Aparece el nombre de una provincia encima del mapa: tócala. Tienes 3 toques para cada una y, si fallas, ves cuál has tocado.","Cada nivel es un grupo de provincias: acierta las suficientes para superarlo. Los primeros niveles usan las más grandes y los siguientes las más pequeñas, hasta que te sepas las 12.","Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Las muy pequeñas tienen un círculo que puedes tocar.","Difícil: se ilumina una provincia y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."],"tips":["En el norte están Frisia, Groninga y Drente.","Flevoland, en el centro del mapa, se ganó al agua y es provincia desde 1986.","En el sur, de oeste a este: Zelanda, Brabante Septentrional y Limburgo."],"faq":[["¿Cuántas provincias tiene los Países Bajos?","12."],["¿Cuál es la provincia más grande? ¿Y la más pequeña?","Frisia es la más grande (contando su agua) y Utrecht, la más pequeña."],["¿Puedo escribir los nombres?","Sí, en Difícil: se ilumina una provincia y escribes su nombre."]]},
    "mapquiz-se-counties": {"intro":"Juega gratis al juego de los condados de Suecia: toca los 21 condados (län) en el mapa, de Norrbotten, en el extremo norte, a Escania en el sur, más la isla de Gotland. Un mapa rápido de aprender; después pasa a Difícil y escribe cada nombre.","howTo":["Aparece el nombre de un condado encima del mapa: tócalo. Tienes 3 toques para cada uno y, si fallas, ves cuál has tocado.","Cada nivel tiene 10: acierta 8 para superarlo. Los primeros niveles usan los más grandes y los siguientes los más pequeños, hasta que te sepas los 21.","Haz zoom con dos dedos, la rueda del ratón o + y −, y arrastra para moverte. Los muy pequeños tienen un círculo que puedes tocar.","Difícil: se ilumina un condado y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde buscar."],"tips":["Por la costa del golfo de Botnia, de norte a sur: Norrbotten, Västerbotten, Västernorrland y Gävleborg.","Gotland es la isla en pleno mar Báltico, al este de la parte continental.","En la costa oeste, de sur a norte: Escania, Halland y Västra Götaland."],"faq":[["¿Cuántos condados tiene Suecia?","21."],["¿Cuál es el condado más grande? ¿Y el más pequeño?","Norrbotten es el más grande y Blekinge, el más pequeño."],["¿Puedo escribir los nombres?","Sí, en Difícil: se ilumina un condado y escribes su nombre."]]},
    "klaverjassen-amsterdam": {"intro": "Juega gratis a Klaverjassen con reglas Amsterdam online: si tu compañero va ganando la baza no tienes que fallar, así que puedes descartarte o sumar puntos y roem. Hops es tu compañero contra Pip y Shelly. Todo lo demás es el Klaverjassen de siempre: triunfos J 9 A 10, roem en la baza, nat y pit, 16 manos.", "howTo": ["El mismo juego que el Klaverjassen clásico: 32 cartas, dos equipos, 8 bazas por mano y 16 manos.", "La diferencia: si no puedes asistir al palo y tu compañero va ganando la baza, puedes jugar cualquier carta. Si no, tienes que fallar, y sobrefallar si puedes.", "Si salen triunfos, juega siempre uno más alto si puedes. Solo se falla por debajo cuando no te queda otra opción.", "El roem cuenta en la baza, el equipo que eligió el triunfo queda nat si no suma más de la mitad, y ganar las 8 bazas es un pit."], "tips": ["Cuando tu compañero va ganando, aprovecha la libertad: suelta un 10 o un as en su baza, o una carta que complete un roem.", "Guarda tus triunfos para las bazas que esté ganando el otro equipo.", "Los rivales también pueden descartarse en las bazas de su compañero: quien no ha fallado todavía puede tener triunfos."], "faq": [["¿Qué es el Klaverjassen Amsterdam?", "Una forma de jugar en la que no tienes que fallar si tu compañero ya va ganando la baza. Con las reglas Rotterdam siempre tienes que fallar si no puedes asistir al palo."], ["¿Puedo cambiar entre Amsterdam y Rotterdam?", "Sí. Elige las reglas antes de cada partida; esta página empieza con Amsterdam."], ["¿Puedo jugar con reglas Amsterdam online?", "Sí. Al invitar a tus amigos, elige Amsterdam en los ajustes de la mesa."]]},
  },
  pt: {
    "colorbynumber-math": {"intro": "Jogue grátis o pintar por números com contas: cada quadrado do desenho tem uma conta, e o resultado é o número da cor para pintá-lo. Escolha adição, adição e subtração, ou multiplicação e divisão, e depois um dos 25 desenhos em três tamanhos. Não precisa imprimir nada, e o desenho confere cada resposta enquanto você pinta.", "howTo": ["Escolha as contas no cartão inicial: adição (resultados até 10), adição e subtração (até 19 − 9) ou multiplicação e divisão (tabuada até 9).", "Resolva a conta de um quadrado. O resultado é o número de uma cor na lista ao lado do desenho: escolha essa cor.", "Toque ou arraste sobre todos os quadrados cuja conta dá esse número. Cada quadrado só aceita a própria cor, então um erro nunca é pintado.", "Aproxime com dois dedos, a roda do mouse ou + e − até ler bem as contas. Pinte todos os quadrados para terminar o desenho."], "tips": ["Escolha uma cor e ache todas as contas dela antes de trocar: o mesmo resultado aparece várias vezes.", "Comece pelo Fácil (20 × 20 quadrados). O Difícil tem 48 × 48, contas demais para uma vez só, e o progresso fica salvo.", "Tocar num quadrado com a cor errada mostra a conta e o resultado: o erro vira dica."], "faq": [["O que é pintar por números com contas?", "Um desenho de pintar por números em que cada quadrado tem uma conta no lugar do número. Resolvendo, você descobre a cor do quadrado."], ["Para qual ano escolar é?", "Adição combina com o 1º ano, adição e subtração com o 2º, e multiplicação e divisão do 3º em diante. Qualquer um pode escolher qualquer nível."], ["Preciso imprimir alguma coisa?", "Não. Funciona no navegador do celular, do tablet ou do computador, e os desenhos ficam salvos."]]},
    "shogi-tsume": {"intro": "Resolva tsume shogi grátis: problemas de mate de shogi em que você dá xeque-mate no rei em 1, 3 ou 5 lances. Todo lance seu deve dar xeque, o defensor tem todas as outras peças e há um problema novo por dia.", "howTo": ["Você ataca de baixo como sente. Ache o mate no número de lances indicado: mate em 3 é seu lance, a resposta do defensor e seu lance de mate.", "Todo lance seu deve dar xeque. Se não for xeque ou não for a solução, ele não é jogado: tente outro.", "O defensor responde sozinho com a defesa mais longa. Ele pode soltar qualquer peça que você não tenha, então conte com as interposições.", "Dica mostra o próximo lance e por que funciona. Recomeçar recoloca as peças.", "O problema do dia é um mate em 3 e muda todo dia."], "tips": ["Veja primeiro os xeques que deixam o rei com menos casas, incluindo sacrifícios.", "Peças na mão são perfeitas para o tsume: um ouro solto na frente do rei é um final clássico.", "Lembre: não vale dar mate soltando um peão, só xeque."], "faq": [["O que é tsume shogi?", "Um problema de shogi: uma posição em que o atacante precisa dar mate num número fixo de lances, dando xeque em todos."], ["Por que todo lance precisa ser xeque?", "É a regra do tsume shogi; deixa o problema exato e a solução única."], ["Quem cria esses problemas?", "São gerados pelo GameLake com uma busca de mate própria e conferidos para ter uma só solução."]]},
    "spotdiff-hard": {"intro": "Jogue o jogo dos 7 erros difícil grátis e online: cada imagem esconde nove diferenças, e algumas são pequenas. Um prato um pouco menor, uma almofada de um tom quase igual, um gato virado para o outro lado. Trinta cenários, uma fase nova a cada vez e um relógio que soma 5 segundos a cada toque errado.", "howTo": ["As duas imagens ficam lado a lado (ou uma em cima da outra no celular). São iguais, a não ser por nove mudanças.", "Toque numa diferença em qualquer uma das imagens. Ela ganha um círculo nas duas.", "Um toque errado soma 5 segundos ao seu tempo, então olhe antes de tocar.", "Ache as nove para terminar a fase. Abaixo de 2:10 você ganha três estrelas; a próxima fase é outra imagem."], "tips": ["Vá por faixas: olhe o terço de cima das duas imagens, depois o meio, depois a parte de baixo.", "No difícil a mudança pode ser pequena: algo um pouco menor, uma cor vizinha, algo virado. Compare os contornos, não só as cores.", "Travou? Toque no Hops para uma dica. Ele marca a área onde está uma diferença, e a fase vira treino."], "faq": [["O que deixa o difícil mais difícil?", "Nove diferenças em vez de cinco ou sete, áreas de toque menores e mudanças sutis que o fácil não usa: um objeto um pouco menor, uma cor parecida, algo espelhado."], ["As fases se repetem?", "Não. Cada fase tem sua própria semente, e os 30 cenários voltam em outra ordem, com outras coisas dentro."], ["Dá para jogar o difícil contra amigos?", "As partidas online usam imagens do nível normal para todos disputarem a mesma fase. Convide até três amigos pelo cartão inicial."]]},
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
        ["Como jogar bingo?", "Cada jogador tem uma cartela com números. Quem canta sorteia bolas uma a uma e os jogadores marcam o número se o tiverem. O primeiro a completar uma linha (ou o padrão combinado, ou a cartela cheia) grita Bingo, e a cartela é conferida com os números cantados."],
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
    "mapquiz-nl-provinces": {"intro":"Jogue grátis o quiz das províncias dos Países Baixos: toque nas 12 províncias no mapa, de Groninga e da Frísia, no norte, à Zelândia e a Limburgo, no sul. Um mapa rápido de aprender; depois mude para o Difícil e digite cada nome.","howTo":["O nome de uma província aparece acima do mapa: toque nela. Você tem 3 toques para cada uma e, depois de um toque errado, vê em qual tocou.","Cada fase é um conjunto de províncias: encontre o suficiente para passar. As primeiras fases usam as maiores, as seguintes as menores, até você conhecer todas as 12.","Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. As muito pequenas têm um círculo que você pode tocar.","Difícil: uma província se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."],"tips":["No norte ficam a Frísia, Groninga e Drente.","Flevolândia, no meio do mapa, foi conquistada ao mar e virou província em 1986.","No sul, de oeste para leste: Zelândia, Brabante do Norte e Limburgo."],"faq":[["Quantas províncias os Países Baixos têm?","12."],["Qual é a maior província? E a menor?","A Frísia é a maior (contando a água) e Utrecht a menor."],["Posso digitar os nomes?","Sim, no Difícil: uma província se acende e você digita o nome."]]},
    "mapquiz-se-counties": {"intro":"Jogue grátis o quiz dos condados da Suécia: toque nos 21 condados (län) suecos no mapa, de Norrbotten, no extremo norte, à Escânia, no sul, mais a ilha de Gotland. Um mapa rápido de aprender; depois mude para o Difícil e digite cada nome.","howTo":["O nome de um condado aparece acima do mapa: toque nele. Você tem 3 toques para cada um e, depois de um toque errado, vê em qual tocou.","Cada fase tem 10: encontre 8 para passar. As primeiras fases usam os maiores, as seguintes os menores, até você conhecer todos os 21.","Dê zoom com dois dedos, com a roda do mouse ou com + e −, e arraste para mover. Os muito pequenos têm um círculo que você pode tocar.","Difícil: um condado se acende e você digita o nome, com sugestões enquanto digita. Ensine-me desenha um círculo em volta da área onde procurar."],"tips":["Ao longo da costa do golfo de Bótnia, de norte a sul: Norrbotten, Västerbotten, Västernorrland e Gävleborg.","Gotland é a ilha em pleno mar Báltico, a leste do continente.","Na costa oeste, de sul a norte: Escânia, Halland e Västra Götaland."],"faq":[["Quantos condados a Suécia tem?","21."],["Qual é o maior condado? E o menor?","Norrbotten é o maior, Blekinge o menor."],["Posso digitar os nomes?","Sim, no Difícil: um condado se acende e você digita o nome."]]},
    "klaverjassen-amsterdam": {"intro": "Jogue Klaverjassen com as regras de Amsterdam, grátis e online: quando seu parceiro está ganhando a vaza, você não precisa cortar, e pode descartar uma carta ou somar pontos e roem. Hops é seu parceiro contra Pip e Shelly. O resto é o Klaverjassen clássico: trunfos Valete, 9, Ás, 10, roem na vaza, nat e pit, 16 mãos.", "howTo": ["É o mesmo jogo do Klaverjassen clássico: 32 cartas, dois times, 8 vazas por mão e 16 mãos.", "A diferença: se você não pode seguir o naipe e seu parceiro está ganhando a vaza, pode jogar qualquer carta. Caso contrário, precisa cortar, e sobrecortar se puder.", "Quando saem trunfos, sempre jogue um maior se puder. Só corte por baixo quando não tiver outra opção.", "O roem conta na vaza, o time que escolheu o trunfo fica nat se não fizer mais da metade, e levar as 8 vazas é um pit."], "tips": ["Quando seu parceiro está ganhando, use a liberdade: solte um 10 ou um Ás na vaza dele, ou uma carta que complete um roem.", "Guarde seus trunfos para as vazas que o outro time está ganhando.", "Os adversários também podem descartar nas vazas do parceiro deles: quem não cortou ainda pode ter trunfos."], "faq": [["O que é Klaverjassen Amsterdam?", "É um jeito de jogar em que você não precisa cortar quando seu parceiro já está ganhando a vaza. Nas regras de Rotterdam, você sempre precisa cortar quando não pode seguir o naipe."], ["Posso alternar entre Amsterdam e Rotterdam?", "Pode. Escolha as regras antes de cada partida; esta página começa em Amsterdam."], ["Dá para jogar com as regras de Amsterdam online?", "Dá. Ao convidar amigos, escolha Amsterdam nas configurações da mesa."]]},
  },
  tr: {
    "colorbynumber-math": {"intro": "İşlemli sayılarla boyamayı ücretsiz oyna: resmin her karesinde bir işlem var ve sonucu, kareyi boyayacağın rengin numarası. Toplama, toplama ve çıkarma ya da çarpma ve bölme seç, sonra üç boyutta 25 resimden birini. Çıktı almana gerek yok; resim sen boyadıkça her cevabı kontrol eder.", "howTo": ["Başlangıç kartında işlemleri seç: toplama (sonuçlar 10'a kadar), toplama ve çıkarma (19 − 9'a kadar) ya da çarpma ve bölme (9'a kadar çarpım tablosu).", "Bir karenin işlemini çöz. Sonuç, resmin yanındaki listede bir rengin numarası: o rengi seç.", "İşlemi bu sonucu veren bütün karelere dokun ya da üzerlerinden sürükle. Her kare yalnızca kendi rengini alır, yani yanlış cevap boyanmaz.", "İşlemler rahat okunana kadar iki parmakla, fare tekerleğiyle ya da + ve − ile yakınlaştır. Resmi bitirmek için bütün kareleri boya."], "tips": ["Bir renk seç ve diğerine geçmeden onun bütün işlemlerini bul: aynı sonuç defalarca çıkar.", "Kolay ile başla (20 × 20 kare). Zor 48 × 48: tek seferde çok fazla işlem; ilerlemen kaydedilir.", "Yanlış renkle bir kareye dokunursan işlemi ve sonucu görürsün: hata ipucuna dönüşür."], "faq": [["İşlemli boyama nedir?", "Her karede sayı yerine bir işlem olan sayılarla boyama resmi. İşlemi çözünce karenin rengini bulursun."], ["Hangi sınıflar için?", "Toplama 1. sınıfa, toplama ve çıkarma 2. sınıfa, çarpma ve bölme 3. sınıf ve sonrasına uygun. Herkes istediği seviyeyi seçebilir."], ["Çıktı almam gerekir mi?", "Hayır. Telefonun, tabletin ya da bilgisayarın tarayıcısında oynanır ve resimlerin kaydedilir."]]},
    "shogi-tsume": {"intro": "Tsume shogi'yi ücretsiz çöz: şahı 1, 3 ya da 5 hamlede mat ettiğin shogi problemleri. Her hamlen şah çekmeli, savunan taraf diğer bütün taşları elinde tutar ve her gün yeni bir problem var.", "howTo": ["Aşağıdan sente olarak saldırırsın. Gösterilen hamle sayısında matı bul: 3 hamlede mat, senin hamlen, savunanın cevabı ve mat hamlen demek.", "Her hamlen şah olmalı. Şah olmayan ya da çözüm olmayan hamle oynanmaz: başka birini dene.", "Savunan en uzun savunmayla kendisi cevap verir. Sende olmayan her taşı koyabilir, araya taş koymayı hesaba kat.", "İpucu sıradaki hamleyi ve neden işe yaradığını gösterir. Baştan başla taşları yerine koyar.", "Günün problemi 3 hamlede mattır ve her gün değişir."], "tips": ["Önce şaha en az kare bırakan şahlara bak, fedalar dahil.", "Eldeki taşlar tsume için biçilmiş kaftandır: şahın önüne konan bir altın klasik bir bitiriştir.", "Piyon koyarak mat etmek yasak, ama şah çekmek serbest."], "faq": [["Tsume shogi nedir?", "Bir shogi problemi: saldıranın her hamlede şah çekerek belli sayıda hamlede mat etmesi gereken bir pozisyon."], ["Neden her hamle şah olmalı?", "Tsume shogi'nin kuralı bu; problemi kesin, çözümü tek yapar."], ["Bu problemleri kim hazırlıyor?", "GameLake kendi mat aramasıyla üretir ve tek çözümlü olduklarını kontrol eder."]]},
    "spotdiff-hard": {"intro": "Zor farkı bul oyununu ücretsiz oyna: her resimde dokuz fark var ve bazıları küçük. Biraz küçülmüş bir tabak, bir ton farklı bir yastık, öbür yöne dönmüş bir kedi. Otuz sahne, her seferinde yeni bir seviye ve her yanlış dokunuşta 5 saniye ekleyen bir saat.", "howTo": ["İki resim yan yana durur (telefonda üst üste). Dokuz değişiklik dışında aynıdırlar.", "Herhangi bir resimde bir farka dokun. İkisinde de daire içine alınır.", "Yanlış dokunuş süreye 5 saniye ekler, o yüzden dokunmadan önce bak.", "Seviyeyi bitirmek için dokuzunu da bul. 2:10'un altı üç yıldız; sonraki seviye yeni bir resim."], "tips": ["Şerit şerit ilerle: önce iki resmin üst kısmına, sonra ortasına, sonra altına bak.", "Zor seviyede değişiklik küçük olabilir: biraz küçülmüş bir şey, yakın bir renk, ters dönmüş bir şey. Sadece renklere değil, çizgilere de bak.", "Takıldın mı? İpucu için Hops'a dokun. Bir farkın olduğu bölgeyi çember içine alır ve seviye alıştırmaya döner."], "faq": [["Zor seviyeyi zor yapan ne?", "Beş ya da yedi yerine dokuz fark, daha küçük dokunma alanları ve kolay seviyede olmayan ince değişiklikler: biraz küçük bir eşya, yakın bir renk, aynada dönmüş bir şey."], ["Seviyeler tekrar eder mi?", "Hayır. Her seviyenin kendi tohumu var ve 30 sahne her turda başka bir sırayla, başka eşyalarla gelir."], ["Zor seviyeyi arkadaşlarımla oynayabilir miyim?", "Online turlar herkes aynı seviyede yarışsın diye normal resimlerle oynanır. Başlangıç kartından üç arkadaşına kadar davet et."]]},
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
        ["Tombala nasıl oynanır?", "Her oyuncunun sayılı bir kartı olur. Çeken kişi topları tek tek çeker, oyuncular kartlarındaki sayıyı işaretler. Bir sırayı (ya da anlaşılan deseni, ya da tüm kartı) ilk tamamlayan seslenir ve kart çekilen sayılarla kontrol edilir."],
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
    "mapquiz-nl-provinces": {"intro":"Hollanda eyaletleri oyununu ücretsiz oyna: kuzeydeki Groningen ve Frizya'dan güneydeki Zeeland ve Limburg'a kadar Hollanda'nın 12 eyaletine haritada dokun. Çabuk öğrenilen bir harita; sonra Zor moda geçip her adı yaz.","howTo":["Haritanın üstünde bir eyalet adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.","Her seviye bir grup eyaletten oluşur: geçmek için yeterince çoğunu bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 12'sini de öğrenirsin.","İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.","Zor: bir eyalet yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."],"tips":["Kuzeyde Frizya, Groningen ve Drenthe var.","Haritanın ortasındaki Flevoland sudan kazanılmış topraktır ve 1986'da eyalet oldu.","Güneyde batıdan doğuya: Zeeland, Kuzey Brabant ve Limburg."],"faq":[["Hollanda'nın kaç eyaleti var?","12."],["En büyük eyalet hangisi? En küçüğü?","En büyüğü Frizya (suları dahil), en küçüğü Utrecht."],["Adları yazabilir miyim?","Evet, Zor modda: bir eyalet yanar, sen de adını yazarsın."]]},
    "mapquiz-se-counties": {"intro":"İsveç illeri oyununu ücretsiz oyna: en kuzeydeki Norrbotten'den güneydeki Skåne'ye kadar İsveç'in 21 iline (län) ve Gotland adasına haritada dokun. Çabuk öğrenilen bir harita; sonra Zor moda geçip her adı yaz.","howTo":["Haritanın üstünde bir il adı çıkar: ona dokun. Her biri için 3 dokunma hakkın var ve yanlış dokunduğunda hangisine bastığını görürsün.","Her seviyede 10 il var: geçmek için 8'ini bul. İlk seviyelerde en büyükler, sonrakilerde küçükler gelir; sonunda 21'ini de öğrenirsin.","İki parmakla, fare tekerleğiyle ya da + ve − düğmeleriyle yakınlaştır, kaydırmak için sürükle. Çok küçük olanlarda dokunabileceğin bir daire var.","Zor: bir il yanar, sen de adını yazarsın; yazarken öneriler çıkar. Öğret, bakman gereken bölgenin etrafına bir halka çizer."],"tips":["Botni Körfezi kıyısında kuzeyden güneye: Norrbotten, Västerbotten, Västernorrland ve Gävleborg.","Gotland, ana karanın doğusunda, Baltık Denizi'nin ortasındaki adadır.","Batı kıyısında güneyden kuzeye: Skåne, Halland ve Västra Götaland."],"faq":[["İsveç'in kaç ili var?","21."],["En büyük il hangisi? En küçüğü?","En büyüğü Norrbotten, en küçüğü Blekinge."],["Adları yazabilir miyim?","Evet, Zor modda: bir il yanar, sen de adını yazarsın."]]},
    "klaverjassen-amsterdam": {"intro": "Amsterdam kurallarıyla Klaverjassen'i ücretsiz online oyna: ortağın eli alıyorsa koz atmak zorunda değilsin, istersen bir kart atar ya da puan ve roem eklersin. Hops, Pip ve Shelly'ye karşı ortağın. Gerisi klasik Klaverjassen: Vale, 9, As, 10 koz sırası, eldeki roem, nat ve pit, 16 dağıtım.", "howTo": ["Klasik Klaverjassen ile aynı oyun: 32 kart, iki takım, dağıtım başına 8 el ve 16 dağıtım.", "Fark: renge uyamıyorsan ve ortağın eli alıyorsa istediğin kartı oynayabilirsin. Aksi halde koz atmalısın, mümkünse de üstüne koz basmalısın.", "Koz açıldığında mümkünse hep daha yüksek oyna. Küçük koz yalnızca elinde başka kart yoksa atılır.", "Roem elde sayılır, kozu seçen takım yarıdan fazlasını alamazsa nat olur, 8 eli de almak pit'tir."], "tips": ["Ortağın eli alırken özgürlüğünü kullan: eline bir 10 ya da As bırak, veya roemi tamamlayan bir kart.", "Kozlarını rakip takımın aldığı eller için sakla.", "Rakipler de ortaklarının elinde kart atabilir: koz atmayan oyuncunun elinde yine de koz olabilir."], "faq": [["Amsterdam Klaverjassen nedir?", "Ortağın eli zaten alıyorsa koz atmak zorunda olmadığın bir oynanış biçimi. Rotterdam kurallarında renge uyamayınca her zaman koz atmalısın."], ["Amsterdam ile Rotterdam arasında geçiş yapabilir miyim?", "Evet. Kuralları her oyundan önce seç; bu sayfa Amsterdam ile başlar."], ["Amsterdam kurallarını online oynayabilir miyim?", "Evet. Arkadaşlarını davet ederken masa ayarlarında Amsterdam'ı seç."]]},
  },
  fr: {
    "colorbynumber-math": {"intro": "Jouez gratuitement au coloriage magique en ligne : chaque case du dessin contient un calcul, et le résultat est le numéro de la couleur à utiliser. Choisissez additions (CP), additions et soustractions (CE1) ou multiplications et divisions (CE2), puis l'un des 25 dessins en trois tailles. Rien à imprimer, et le dessin vérifie chaque réponse pendant que vous coloriez.", "howTo": ["Choisissez les calculs sur la carte de départ : additions (résultats jusqu'à 10), additions et soustractions (jusqu'à 19 − 9) ou multiplications et divisions (tables jusqu'à 9).", "Faites le calcul d'une case. Le résultat est le numéro d'une couleur de la liste à côté du dessin : choisissez cette couleur.", "Touchez ou glissez sur toutes les cases dont le calcul donne ce nombre. Une case ne prend que sa propre couleur : une erreur n'est jamais coloriée.", "Zoomez avec deux doigts, la molette ou + et − jusqu'à bien lire les calculs. Coloriez toutes les cases pour finir le dessin."], "tips": ["Choisissez une couleur et trouvez tous ses calculs avant de changer : le même résultat revient souvent.", "Commencez en Facile (20 × 20 cases). Difficile en a 48 × 48, beaucoup de calculs d'un coup, et votre progression est enregistrée.", "Toucher une case avec la mauvaise couleur affiche son calcul et son résultat : l'erreur devient un indice."], "faq": [["Qu'est-ce qu'un coloriage magique ?", "Un dessin où chaque case porte un calcul au lieu d'un numéro. En le faisant, on trouve la couleur de la case, et le dessin apparaît petit à petit."], ["Pour quelle classe ?", "Les additions pour le CP, additions et soustractions pour le CE1, multiplications et divisions dès le CE2. Chacun peut choisir le niveau qu'il veut."], ["Faut-il imprimer le coloriage ?", "Non. Il se joue dans le navigateur d'un téléphone, d'une tablette ou d'un ordinateur, et les dessins sont enregistrés au fur et à mesure."]]},
    "shogi-tsume": {"intro": "Résolvez des tsume shogi gratuitement : des problèmes où vous matez le roi en 1, 3 ou 5 coups. Chacun de vos coups doit donner échec, le défenseur a toutes les autres pièces, et un nouveau problème arrive chaque jour.", "howTo": ["Vous attaquez par le bas, en sente. Trouvez le mat dans le nombre de coups indiqué : mat en 3, c'est votre coup, la réponse du défenseur, puis votre coup de mat.", "Chacun de vos coups doit donner échec. Un coup qui n'est pas échec ou pas la solution n'est pas joué : essayez-en un autre.", "Le défenseur répond seul avec la défense la plus longue. Il peut parachuter toute pièce que vous n'avez pas : pensez aux interpositions.", "Indice montre le coup suivant et pourquoi il marche. Recommencer remet les pièces en place.", "Le problème du jour est un mat en 3 ; il change chaque jour."], "tips": ["Regardez d'abord les échecs qui laissent le moins de cases au roi, sacrifices compris.", "Les pièces en réserve sont faites pour le tsume : un or parachuté devant le roi est une finale classique.", "On ne peut pas mater en parachutant un pion, seulement donner échec."], "faq": [["Qu'est-ce que le tsume shogi ?", "Un problème de shogi : une position où l'attaquant doit mater en un nombre fixe de coups, en donnant échec à chaque coup."], ["Pourquoi chaque coup doit-il donner échec ?", "C'est la règle du tsume shogi : le problème reste exact et sa solution unique."], ["Qui crée ces problèmes ?", "GameLake les génère avec sa propre recherche de mat et vérifie qu'ils n'ont qu'une solution."]]},
    "spotdiff-hard": {"intro": "Jouez au jeu des différences en difficile, gratuitement en ligne : chaque image cache neuf différences, et certaines sont minuscules. Une assiette un peu plus petite, un coussin d'une teinte voisine, un chat qui s'est retourné. Trente décors, un nouveau niveau à chaque fois et un chrono qui ajoute 5 secondes à chaque erreur.", "howTo": ["Les deux images sont côte à côte (ou l'une sous l'autre sur un téléphone). Elles sont identiques, sauf neuf changements.", "Touchez une différence sur l'une ou l'autre image. Elle est entourée sur les deux.", "Une erreur ajoute 5 secondes à votre temps : regardez avant de toucher.", "Trouvez les neuf pour finir le niveau. Sous 2:10, c'est trois étoiles ; le niveau suivant est une nouvelle image."], "tips": ["Procédez par bandes : le tiers du haut des deux images, puis le milieu, puis le bas.", "En difficile, un changement peut être petit : un objet un peu plus petit, une couleur voisine, un objet retourné. Comparez les contours, pas seulement les couleurs.", "Bloqué ? Touchez Hops pour un indice. Il entoure la zone où se cache une différence, et le niveau devient un entraînement."], "faq": [["Qu'est-ce qui rend le niveau difficile plus dur ?", "Neuf différences au lieu de cinq ou sept, des zones plus petites et des changements subtils absents du niveau facile : un objet un peu plus petit, une couleur voisine, un objet en miroir."], ["Les niveaux se répètent-ils ?", "Non. Chaque niveau a sa propre graine, et les 30 décors reviennent dans un autre ordre, avec d'autres objets."], ["Puis-je jouer en difficile contre des amis ?", "Les parties en ligne utilisent des images de niveau normal pour que tout le monde joue la même. Invitez jusqu'à trois amis depuis la carte de départ."]]},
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
        ["Comment jouer au loto ?", "Chaque joueur a un carton de numéros. L'animateur tire les boules une à une et les joueurs couvrent le numéro s'il est sur leur carton. Le premier qui complète une ligne (ou le motif convenu, ou le carton plein) l'annonce, et on vérifie avec les numéros tirés."],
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
    "mapquiz-nl-provinces": {"intro":"Jouez gratuitement au quiz des provinces des Pays-Bas : touchez les 12 provinces néerlandaises sur la carte, de Groningue et la Frise au nord à la Zélande et au Limbourg au sud. La carte s'apprend vite ; passez ensuite en Difficile et tapez chaque nom.","howTo":["Le nom d'une province s'affiche au-dessus de la carte : touchez-la. Vous avez 3 essais par province ; après une erreur, vous voyez laquelle vous avez touchée.","Chaque niveau propose un groupe de provinces : trouvez-en assez pour le réussir. Les premiers niveaux proposent les plus grandes, les suivants les plus petites, jusqu'à ce que vous connaissiez les 12.","Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petites ont un cercle que vous pouvez toucher.","Difficile : une province s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."],"tips":["Au nord : la Frise, Groningue et la Drenthe.","Le Flevoland, au centre de la carte, a été gagné sur l'eau et est une province depuis 1986.","Au sud, d'ouest en est : la Zélande, le Brabant-Septentrional et le Limbourg."],"faq":[["Combien de provinces compte les Pays-Bas ?","12."],["Quelle est la plus grande province ? Et la plus petite ?","La Frise est la plus grande (eau comprise), Utrecht la plus petite."],["Peut-on taper les noms ?","Oui, en Difficile : une province s'allume et vous tapez son nom."]]},
    "mapquiz-se-counties": {"intro":"Jouez gratuitement au quiz des comtés de Suède : touchez les 21 comtés (län) suédois sur la carte, du Norrbotten, tout au nord, à la Scanie, au sud, plus l'île de Gotland. La carte s'apprend vite ; passez ensuite en Difficile et tapez chaque nom.","howTo":["Le nom d'un comté s'affiche au-dessus de la carte : touchez-le. Vous avez 3 essais par comté ; après une erreur, vous voyez lequel vous avez touché.","Chaque niveau en compte 10 : trouvez-en 8 pour le réussir. Les premiers niveaux proposent les plus grands, les suivants les plus petits, jusqu'à ce que vous connaissiez les 21.","Zoomez avec deux doigts, la molette de la souris ou + et −, et faites glisser pour vous déplacer. Les plus petits ont un cercle que vous pouvez toucher.","Difficile : un comté s'allume et vous tapez son nom, avec des suggestions pendant la saisie. « Apprends-moi » trace un cercle autour de la zone où chercher."],"tips":["Le long de la côte du golfe de Botnie, du nord au sud : Norrbotten, Västerbotten, Västernorrland et Gävleborg.","Gotland est l'île au large, en mer Baltique, à l'est du continent.","Sur la côte ouest, du sud au nord : la Scanie, Halland et Västra Götaland."],"faq":[["Combien de comtés compte la Suède ?","21."],["Quel est le plus grand comté ? Et le plus petit ?","Le Norrbotten est le plus grand, Blekinge le plus petit."],["Peut-on taper les noms ?","Oui, en Difficile : un comté s'allume et vous tapez son nom."]]},
    "klaverjassen-amsterdam": {"intro": "Jouez au Klaverjassen avec les règles d'Amsterdam, gratuitement en ligne : quand votre partenaire gagne le pli, vous n'avez pas à couper, et vous pouvez vous défausser ou ajouter des points et du roem. Hops est votre partenaire contre Pip et Shelly. Le reste, c'est le Klaverjassen classique : atouts V 9 A 10, roem dans le pli, nat et pit, 16 donnes.", "howTo": ["Le même jeu que le Klaverjassen classique : 32 cartes, deux équipes, 8 plis par donne et 16 donnes.", "La différence : si vous ne pouvez pas fournir et que votre partenaire gagne le pli, vous pouvez jouer n'importe quelle carte. Sinon, vous devez couper, et surcouper si vous le pouvez.", "Quand on joue atout, montez toujours si vous le pouvez. Vous ne sous-coupez que si vous n'avez rien d'autre.", "Le roem compte dans le pli, l'équipe qui a choisi l'atout est nat si elle ne marque pas plus de la moitié, et les 8 plis font un pit."], "tips": ["Quand votre partenaire gagne, profitez de cette liberté : posez un 10 ou un As sur son pli, ou une carte qui complète un roem.", "Gardez vos atouts pour les plis que l'équipe adverse est en train de gagner.", "Vos adversaires peuvent aussi se défausser sur les plis de leur partenaire : un joueur qui n'a pas coupé peut encore avoir des atouts."], "faq": [["Qu'est-ce que le Klaverjassen Amsterdam ?", "Une façon de jouer où l'on n'est pas obligé de couper quand son partenaire gagne déjà le pli. Avec les règles de Rotterdam, on doit toujours couper quand on ne peut pas fournir la couleur."], ["Puis-je passer des règles d'Amsterdam à celles de Rotterdam ?", "Oui. Choisissez les règles avant chaque partie ; cette page démarre sur Amsterdam."], ["Puis-je jouer avec les règles d'Amsterdam en ligne ?", "Oui. Quand vous invitez des amis, choisissez Amsterdam dans les réglages de la table."]]},
  },
  de: {
    "colorbynumber-math": {"intro": "Spiel Malen nach Zahlen mit Rechnen kostenlos online: In jedem Kästchen des Bildes steht eine Aufgabe, und das Ergebnis ist die Nummer der Farbe. Wähl Plus, Plus und Minus oder Mal und Geteilt, dann eins von 25 Bildern in drei Größen. Nichts zum Ausdrucken, und das Bild prüft jede Antwort beim Ausmalen.", "howTo": ["Wähl die Aufgaben auf der Startkarte: Plus (Ergebnisse bis 10), Plus und Minus (bis 19 − 9) oder Mal und Geteilt (Einmaleins bis 9).", "Rechne die Aufgabe eines Kästchens aus. Das Ergebnis ist die Nummer einer Farbe in der Liste neben dem Bild: Nimm diese Farbe.", "Tippe oder wische über alle Kästchen, deren Aufgabe diese Zahl ergibt. Ein Kästchen nimmt nur seine eigene Farbe an, ein Fehler wird also nie ausgemalt.", "Zoom mit zwei Fingern, dem Mausrad oder + und − hinein, bis du die Aufgaben gut lesen kannst. Mal alle Kästchen aus, dann ist das Bild fertig."], "tips": ["Nimm eine Farbe und such alle ihre Aufgaben, bevor du wechselst: Dasselbe Ergebnis kommt immer wieder.", "Fang mit Leicht an (20 × 20 Kästchen). Schwer hat 48 × 48, viele Aufgaben auf einmal, und dein Fortschritt wird gespeichert.", "Tippst du ein Kästchen mit der falschen Farbe an, siehst du Aufgabe und Ergebnis: Der Fehler wird zum Tipp."], "faq": [["Was ist Malen nach Zahlen mit Rechnen?", "Ein Malen-nach-Zahlen-Bild, bei dem in jedem Kästchen statt einer Zahl eine Rechenaufgabe steht. Wer sie löst, weiß, welche Farbe das Kästchen bekommt."], ["Für welche Klasse ist das?", "Plus passt zur 1. Klasse, Plus und Minus zur 2. Klasse, Mal und Geteilt ab der 3. Klasse. Jeder kann jede Stufe wählen."], ["Muss ich etwas ausdrucken?", "Nein. Es läuft im Browser auf Handy, Tablet oder Computer, und deine Bilder werden gespeichert."]]},
    "shogi-tsume": {"intro": "Löse Tsume-Shogi kostenlos: Shogi-Aufgaben, in denen du den König in 1, 3 oder 5 Zügen mattsetzt. Jeder deiner Züge muss Schach geben, der Verteidiger hat alle übrigen Figuren, und jeden Tag gibt es eine neue Aufgabe.", "howTo": ["Du greifst von unten als Sente an. Finde das Matt in der angegebenen Zugzahl: Matt in 3 heißt dein Zug, die Antwort des Verteidigers, dann dein Mattzug.", "Jeder deiner Züge muss Schach geben. Ein Zug, der kein Schach oder nicht die Lösung ist, wird nicht gespielt: Versuch einen anderen.", "Der Verteidiger antwortet von selbst mit der längsten Verteidigung. Er kann jede Figur einsetzen, die du nicht hast, also rechne mit Zwischensetzern.", "Tipp zeigt den nächsten Zug und warum er klappt. Neu anfangen stellt die Figuren zurück.", "Die Tagesaufgabe ist ein Matt in 3 und wechselt jeden Tag."], "tips": ["Schau zuerst auf Schachs, die dem König die wenigsten Felder lassen, Opfer eingeschlossen.", "Figuren in der Hand sind wie gemacht für Tsume: Ein vor den König gesetztes Gold ist ein klassischer Abschluss.", "Mit einem eingesetzten Bauern darfst du Schach geben, aber nicht mattsetzen."], "faq": [["Was ist Tsume-Shogi?", "Eine Shogi-Aufgabe: eine Stellung, in der der Angreifer in einer festen Zugzahl mattsetzen muss und dabei mit jedem Zug Schach gibt."], ["Warum muss jeder Zug Schach geben?", "Das ist die Regel des Tsume-Shogi; so bleibt die Aufgabe genau und die Lösung eindeutig."], ["Wer erstellt die Aufgaben?", "GameLake erzeugt sie mit einer eigenen Mattsuche und prüft, dass es nur eine Lösung gibt."]]},
    "spotdiff-hard": {"intro": "Spiel schwere Suchbilder kostenlos online: Jedes Bild versteckt neun Fehler, und manche sind winzig. Ein Teller ein bisschen kleiner, ein Kissen eine Nuance anders, eine Katze, die sich umgedreht hat. Dreißig Szenen, jedes Mal ein neues Level und eine Uhr, die bei jedem falschen Tipp 5 Sekunden draufrechnet.", "howTo": ["Die beiden Bilder stehen nebeneinander (auf dem Handy untereinander). Bis auf neun Änderungen sind sie gleich.", "Tippe einen Fehler in einem der beiden Bilder an. Er wird in beiden eingekreist.", "Ein falscher Tipp kostet 5 Sekunden, also erst schauen, dann tippen.", "Finde alle neun, um das Level zu schaffen. Unter 2:10 gibt es drei Sterne; das nächste Level ist ein neues Bild."], "tips": ["Arbeite in Streifen: erst das obere Drittel beider Bilder, dann die Mitte, dann unten.", "Auf Schwer kann eine Änderung klein sein: etwas ein bisschen kleiner, eine benachbarte Farbe, etwas gespiegelt. Vergleiche die Umrisse, nicht nur die Farben.", "Hängst du fest? Tippe auf Hops für einen Tipp. Er kreist die Gegend ein, in der ein Fehler steckt, und das Level zählt als Übung."], "faq": [["Was macht Schwer schwerer?", "Neun Fehler statt fünf oder sieben, kleinere Tippflächen und feine Änderungen, die es auf Leicht nicht gibt: etwas etwas kleiner, eine ähnliche Farbe, etwas gespiegelt."], ["Wiederholen sich die Level?", "Nein. Jedes Level hat seinen eigenen Startwert, und die 30 Szenen kommen jedes Mal in anderer Reihenfolge und mit anderen Dingen darin."], ["Kann ich Schwer gegen Freunde spielen?", "Online-Runden spielen mit normalen Bildern, damit alle dasselbe Level lösen. Lade auf der Startkarte bis zu drei Freunde ein."]]},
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
        ["Wie spielt man Bingo?", "Jeder hat eine Karte mit Zahlen. Wer ausruft, zieht die Kugeln einzeln, und alle markieren die Zahl, wenn sie auf ihrer Karte steht. Wer zuerst eine Reihe (oder das vereinbarte Muster oder die volle Karte) hat, ruft Bingo, und die Karte wird mit den gezogenen Zahlen geprüft."],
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
    "mapquiz-nl-provinces": {"intro":"Spiel das Niederlande-Provinzen-Quiz kostenlos: Tippe alle 12 Provinzen der Niederlande auf der Karte an, von Groningen und Friesland im Norden bis Seeland und Limburg im Süden. Die Karte lernst du schnell; danach wechselst du auf Schwer und tippst jeden Namen ein.","howTo":["Über der Karte erscheint der Name einer Provinz: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.","Jedes Level ist eine Gruppe von Provinzen: Finde genug davon, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 12 kennst.","Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.","Schwer: Eine Provinz leuchtet auf und du tippst ihren Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."],"tips":["Im Norden liegen Friesland, Groningen und Drenthe.","Flevoland in der Kartenmitte wurde dem Wasser abgewonnen und ist seit 1986 eine Provinz.","Im Süden, von West nach Ost: Seeland, Nordbrabant und Limburg."],"faq":[["Wie viele Provinzen haben die Niederlande?","12."],["Welche Provinz ist die größte, welche die kleinste?","Friesland ist die größte (mit Wasserfläche), Utrecht die kleinste."],["Kann ich die Namen eintippen?","Ja, auf Schwer: Eine Provinz leuchtet auf und du tippst ihren Namen ein."]]},
    "mapquiz-se-counties": {"intro":"Spiel das Schweden-Provinzen-Quiz kostenlos: Tippe alle 21 Län (Provinzen) Schwedens auf der Karte an, von Norrbotten im hohen Norden bis Schonen im Süden, dazu die Insel Gotland. Die Karte lernst du schnell; danach wechselst du auf Schwer und tippst jeden Namen ein.","howTo":["Über der Karte erscheint der Name eines Läns: Tippe darauf. Du hast 3 Versuche pro Name, und nach einem falschen Tipp siehst du, was du getroffen hast.","Jedes Level hat 10 Namen: Finde 8, um es zu schaffen. Die ersten Level bringen die größten, spätere die kleinen, bis du alle 21 kennst.","Zoome mit zwei Fingern, dem Mausrad oder + und − und ziehe die Karte, um sie zu verschieben. Sehr kleine Gebiete haben einen Kreis zum Antippen.","Schwer: Ein Län leuchtet auf und du tippst seinen Namen ein, mit Vorschlägen beim Schreiben. „Zeig's mir“ zieht einen Ring um die Gegend, in der du suchen musst."],"tips":["Entlang der Küste des Bottnischen Meerbusens, von Nord nach Süd: Norrbotten, Västerbotten, Västernorrland und Gävleborg.","Gotland ist die Insel mitten in der Ostsee, östlich des Festlands.","An der Westküste, von Süd nach Nord: Schonen (Skåne), Halland und Västra Götaland."],"faq":[["Wie viele Län hat Schweden?","21."],["Welches Län ist das größte, welches das kleinste?","Norrbotten ist das größte, Blekinge das kleinste."],["Kann ich die Namen eintippen?","Ja, auf Schwer: Ein Län leuchtet auf und du tippst seinen Namen ein."]]},
    "klaverjassen-amsterdam": {"intro": "Spiel Klaverjassen nach Amsterdam-Regeln kostenlos online: Macht dein Partner den Stich, musst du nicht trumpfen und kannst eine Karte abwerfen oder Punkte und Roem dazugeben. Hops ist dein Partner gegen Pip und Shelly. Alles andere ist klassisches Klaverjassen: Trümpfe B 9 A 10, Roem im Stich, nat und Pit, 16 Runden.", "howTo": ["Dasselbe Spiel wie das klassische Klaverjassen: 32 Karten, zwei Teams, 8 Stiche pro Runde und 16 Runden.", "Der Unterschied: Kannst du nicht bedienen und dein Partner macht gerade den Stich, darfst du jede Karte spielen. Sonst musst du trumpfen und übertrumpfen, wenn du kannst.", "Wird Trumpf ausgespielt, spiel immer höher, wenn du kannst. Untertrumpfen darfst du nur, wenn du nichts anderes hast.", "Roem zählt im Stich, das Team, das den Trumpf gewählt hat, ist nat, wenn es nicht mehr als die Hälfte holt, und alle 8 Stiche sind ein Pit."], "tips": ["Wenn dein Partner gewinnt, nutz die Freiheit: Leg eine 10 oder ein Ass auf seinen Stich oder eine Karte, die Roem vollmacht.", "Heb dir deine Trümpfe für die Stiche auf, die das andere Team gerade gewinnt.", "Auch die Gegner dürfen auf den Stich ihres Partners abwerfen: Wer nicht getrumpft hat, kann trotzdem noch Trümpfe auf der Hand haben."], "faq": [["Was ist Klaverjassen nach Amsterdamer Regeln?", "Eine Spielweise, bei der du nicht trumpfen musst, wenn dein Partner den Stich schon gewinnt. Nach Rotterdam-Regeln musst du immer trumpfen, wenn du nicht bedienen kannst."], ["Kann ich zwischen Amsterdam und Rotterdam wechseln?", "Ja. Wähle die Regeln vor jedem Spiel; diese Seite startet mit Amsterdam."], ["Kann ich nach Amsterdam-Regeln online spielen?", "Ja. Wenn du Freunde einlädst, wähle Amsterdam in den Tischeinstellungen."]]},
  },
  it: {
    "colorbynumber-math": {"intro": "Gioca gratis a colorare con i numeri e le operazioni: ogni casella del disegno contiene un'operazione e il risultato è il numero del colore da usare. Scegli addizioni, addizioni e sottrazioni, o moltiplicazioni e divisioni, poi uno dei 25 disegni in tre misure. Niente da stampare, e il disegno controlla ogni risposta mentre colori.", "howTo": ["Scegli le operazioni nella scheda iniziale: addizioni (risultati fino a 10), addizioni e sottrazioni (fino a 19 − 9) o moltiplicazioni e divisioni (tabelline fino al 9).", "Risolvi l'operazione di una casella. Il risultato è il numero di un colore nella lista accanto al disegno: scegli quel colore.", "Tocca o trascina su tutte le caselle la cui operazione dà quel numero. Ogni casella accetta solo il suo colore, quindi un errore non viene mai colorato.", "Ingrandisci con due dita, la rotellina o + e − finché leggi bene le operazioni. Colora tutte le caselle per finire il disegno."], "tips": ["Scegli un colore e trova tutte le sue operazioni prima di cambiare: lo stesso risultato torna spesso.", "Comincia da Facile (20 × 20 caselle). Difficile ne ha 48 × 48, tante operazioni in una volta, e i progressi restano salvati.", "Se tocchi una casella col colore sbagliato vedi l'operazione e il risultato: l'errore diventa un suggerimento."], "faq": [["Cos'è colorare con i numeri e le operazioni?", "Un disegno da colorare con i numeri in cui ogni casella ha un'operazione al posto del numero. Risolvendola scopri il colore della casella."], ["Per quale classe va bene?", "Le addizioni per la prima elementare, addizioni e sottrazioni per la seconda, moltiplicazioni e divisioni dalla terza. Chiunque può scegliere qualsiasi livello."], ["Devo stampare qualcosa?", "No. Si gioca nel browser di telefono, tablet o computer, e i disegni vengono salvati man mano."]]},
    "shogi-tsume": {"intro": "Risolvi tsume shogi gratis: problemi di shogi in cui dai scacco matto al re in 1, 3 o 5 mosse. Ogni tua mossa deve dare scacco, chi difende ha tutti gli altri pezzi e ogni giorno c'è un problema nuovo.", "howTo": ["Attacchi dal basso come sente. Trova il matto nel numero di mosse indicato: matto in 3 vuol dire la tua mossa, la risposta del difensore e la tua mossa di matto.", "Ogni tua mossa deve dare scacco. Una mossa che non è scacco o non è la soluzione non viene giocata: provane un'altra.", "Il difensore risponde da solo con la difesa più lunga. Può paracadutare ogni pezzo che non hai, quindi conta sulle interposizioni.", "Suggerimento mostra la mossa successiva e perché funziona. Ricomincia rimette i pezzi al loro posto.", "Il problema del giorno è un matto in 3 e cambia ogni giorno."], "tips": ["Guarda prima gli scacchi che lasciano al re meno case, sacrifici compresi.", "I pezzi in mano sono perfetti per lo tsume: un oro paracadutato davanti al re è un finale classico.", "Con un pedone paracadutato puoi dare scacco, ma non matto."], "faq": [["Che cos'è lo tsume shogi?", "Un problema di shogi: una posizione in cui chi attacca deve dare matto in un numero fisso di mosse, dando scacco a ogni mossa."], ["Perché ogni mossa deve dare scacco?", "È la regola dello tsume shogi: rende il problema esatto e la soluzione unica."], ["Chi crea questi problemi?", "Li genera GameLake con una propria ricerca del matto, controllando che abbiano una sola soluzione."]]},
    "spotdiff-hard": {"intro": "Gioca a trova le differenze difficile, gratis online: ogni immagine nasconde nove differenze, e alcune sono piccole. Un piatto un po' più piccolo, un cuscino di una tonalità vicina, un gatto che si è girato. Trenta scene, un livello nuovo ogni volta e un cronometro che aggiunge 5 secondi a ogni tocco sbagliato.", "howTo": ["Le due immagini sono affiancate (sul telefono una sopra l'altra). Sono uguali tranne nove cambiamenti.", "Tocca una differenza su una delle due immagini. Viene cerchiata su entrambe.", "Un tocco sbagliato aggiunge 5 secondi al tuo tempo: guarda prima di toccare.", "Trova tutte e nove per finire il livello. Sotto 2:10 sono tre stelle; il livello successivo è un'immagine nuova."], "tips": ["Procedi a fasce: il terzo in alto di entrambe le immagini, poi il centro, poi il fondo.", "Nel difficile un cambiamento può essere piccolo: qualcosa un po' più piccolo, un colore vicino, qualcosa capovolto. Confronta i contorni, non solo i colori.", "Bloccato? Tocca Hops per un suggerimento. Cerchia la zona dove c'è una differenza, e il livello diventa allenamento."], "faq": [["Cosa rende il difficile più difficile?", "Nove differenze invece di cinque o sette, aree di tocco più piccole e cambiamenti sottili che il facile non usa: un oggetto un po' più piccolo, un colore simile, qualcosa specchiato."], ["I livelli si ripetono?", "No. Ogni livello ha il suo seme, e le 30 scene tornano ogni volta in un altro ordine, con altre cose dentro."], ["Posso giocare al difficile contro gli amici?", "Le partite online usano immagini di livello normale perché tutti giochino lo stesso livello. Invita fino a tre amici dalla scheda iniziale."]]},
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
        ["Come si gioca a tombola?", "Ogni giocatore ha una cartella di numeri. Chi chiama estrae i numeri uno alla volta e i giocatori segnano quelli che hanno. Chi completa per primo una riga (o lo schema concordato, o tutta la cartella) lo annuncia, e si controlla con i numeri estratti."],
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
    "mapquiz-nl-provinces": {"intro":"Gioca gratis al quiz delle province dei Paesi Bassi: tocca tutte le 12 province olandesi sulla cartina, da Groninga e dalla Frisia a nord fino alla Zelanda e al Limburgo a sud. Una cartina che si impara in fretta; poi passa a Difficile e scrivi ogni nome.","howTo":["Sopra la cartina appare il nome di una provincia: toccala. Hai 3 tocchi per ognuna e, se sbagli, vedi cosa hai toccato.","Ogni livello è un gruppo di province: trovane abbastanza per superarlo. I primi livelli usano le più grandi, quelli dopo le più piccole, finché non le conosci tutte e 12.","Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Le più piccole hanno un cerchio che puoi toccare.","Difficile: si illumina una provincia e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."],"tips":["A nord ci sono la Frisia, Groninga e la Drenthe.","Il Flevoland, al centro della cartina, è stato strappato all'acqua ed è provincia dal 1986.","A sud, da ovest a est: Zelanda, Brabante Settentrionale e Limburgo."],"faq":[["Quante province hanno i Paesi Bassi?","12."],["Qual è la provincia più grande? E la più piccola?","La più grande è la Frisia (acqua compresa), la più piccola Utrecht."],["Posso scrivere i nomi?","Sì, in Difficile: si illumina una provincia e ne scrivi il nome."]]},
    "mapquiz-se-counties": {"intro":"Gioca gratis al quiz delle contee svedesi: tocca tutte e 21 le contee (län) della Svezia sulla cartina, dal Norrbotten nell'estremo nord alla Scania a sud, più l'isola di Gotland. Una cartina che si impara in fretta; poi passa a Difficile e scrivi ogni nome.","howTo":["Sopra la cartina appare il nome di una contea: toccala. Hai 3 tocchi per ognuna e, se sbagli, vedi cosa hai toccato.","Ogni livello ne ha 10: trovane 8 per superarlo. I primi livelli usano le più grandi, quelli dopo le più piccole, finché non le conosci tutte e 21.","Fai zoom con due dita, con la rotellina del mouse o con + e −, e trascina per spostarti. Le più piccole hanno un cerchio che puoi toccare.","Difficile: si illumina una contea e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove cercare."],"tips":["Lungo la costa del golfo di Botnia, da nord a sud: Norrbotten, Västerbotten, Västernorrland e Gävleborg.","Gotland è l'isola in mezzo al Baltico, a est della terraferma.","Sulla costa occidentale, da sud a nord: Scania, Halland e Västra Götaland."],"faq":[["Quante contee ha la Svezia?","21."],["Qual è la contea più grande? E la più piccola?","La più grande è il Norrbotten, la più piccola Blekinge."],["Posso scrivere i nomi?","Sì, in Difficile: si illumina una contea e ne scrivi il nome."]]},
    "klaverjassen-amsterdam": {"intro": "Gioca a Klaverjassen con le regole Amsterdam, gratis online: quando il tuo compagno sta vincendo la presa non devi tagliare, così puoi scartare o aggiungere punti e roem. Hops è il tuo compagno contro Pip e Shelly. Il resto è il Klaverjassen classico: briscole J 9 A 10, roem nella presa, nat e pit, 16 mani.", "howTo": ["Lo stesso gioco del Klaverjassen classico: 32 carte, due squadre, 8 prese a mano e 16 mani.", "La differenza: se non puoi rispondere al seme e il tuo compagno sta vincendo la presa, puoi giocare qualsiasi carta. Altrimenti devi tagliare, e sovratagliare se puoi.", "Quando esce una briscola, gioca sempre più alto se puoi. Si taglia con una briscola più bassa solo se non hai altro.", "Il roem conta nella presa, la squadra che ha scelto la briscola è nat se non fa più di metà dei punti, e vincere tutte e 8 le prese è un pit."], "tips": ["Quando il tuo compagno sta vincendo, sfrutta la libertà: lascia un 10 o un Asso sulla sua presa, o una carta che completa un roem.", "Tieni le briscole per le prese che sta vincendo l'altra squadra.", "Anche gli avversari possono scartare sulle prese del compagno: chi non ha tagliato può avere ancora briscole in mano."], "faq": [["Che cos'è il Klaverjassen Amsterdam?", "È un modo di giocare in cui non devi tagliare se il tuo compagno sta già vincendo la presa. Con le regole Rotterdam devi sempre tagliare quando non puoi rispondere al seme."], ["Posso passare dalle regole Amsterdam a quelle Rotterdam?", "Sì. Scegli le regole prima di ogni partita; questa pagina parte con Amsterdam."], ["Posso giocare con le regole Amsterdam online?", "Sì. Quando inviti gli amici, scegli Amsterdam nelle impostazioni del tavolo."]]},
  },
  pl: {
    "colorbynumber-math": {"intro": "Zagraj za darmo w kolorowankę matematyczną online: w każdym kwadracie obrazka jest działanie, a jego wynik to numer koloru. Wybierz dodawanie, dodawanie i odejmowanie albo mnożenie i dzielenie, a potem jeden z 25 obrazków w trzech rozmiarach. Nic nie trzeba drukować, a obrazek sprawdza każdą odpowiedź w trakcie malowania.", "howTo": ["Wybierz działania na karcie startowej: dodawanie (wyniki do 10), dodawanie i odejmowanie (do 19 − 9) albo mnożenie i dzielenie (tabliczka do 9).", "Policz działanie w kwadracie. Wynik to numer koloru z listy obok obrazka: wybierz ten kolor.", "Dotknij albo przeciągnij po wszystkich kwadratach, których działanie daje tę liczbę. Kwadrat przyjmuje tylko swój kolor, więc błąd nigdy się nie pomaluje.", "Powiększ dwoma palcami, kółkiem myszy albo + i −, aż działania będą dobrze widoczne. Pomaluj wszystkie kwadraty, by skończyć obrazek."], "tips": ["Wybierz jeden kolor i znajdź wszystkie jego działania, zanim zmienisz: ten sam wynik wraca wiele razy.", "Zacznij od Łatwego (20 × 20 kwadratów). Trudny ma 48 × 48, czyli bardzo dużo działań naraz, a postęp się zapisuje.", "Dotknięcie kwadratu złym kolorem pokazuje jego działanie i wynik: błąd staje się podpowiedzią."], "faq": [["Czym jest kolorowanka matematyczna?", "To kolorowanka z numerami, w której każdy kwadrat ma działanie zamiast liczby. Gdy je policzysz, wiesz, jakim kolorem go pomalować."], ["Dla której klasy?", "Dodawanie pasuje do klasy 1, dodawanie i odejmowanie do klasy 2, a mnożenie i dzielenie od klasy 3. Każdy może wybrać dowolny poziom."], ["Czy trzeba coś drukować?", "Nie. Gra działa w przeglądarce na telefonie, tablecie i komputerze, a obrazki zapisują się na bieżąco."]]},
    "shogi-tsume": {"intro": "Rozwiązuj tsume shogi za darmo: zadania, w których matujesz króla w 1, 3 lub 5 ruchach. Każdy twój ruch musi dawać szacha, obrońca ma wszystkie pozostałe bierki, a każdego dnia czeka nowe zadanie.", "howTo": ["Atakujesz od dołu jako sente. Znajdź mata w podanej liczbie ruchów: mat w 3 to twój ruch, odpowiedź obrońcy i twój ruch matujący.", "Każdy twój ruch musi dawać szacha. Ruch, który nie jest szachem albo rozwiązaniem, nie zostanie wykonany: spróbuj innego.", "Obrońca odpowiada sam najdłuższą obroną. Może postawić każdą bierkę, której nie masz, więc licz się z zasłonami.", "Podpowiedź pokazuje następny ruch i dlaczego działa. Od nowa ustawia bierki z powrotem.", "Zadanie dnia to mat w 3 i zmienia się codziennie."], "tips": ["Najpierw sprawdzaj szachy, które zostawiają królowi najmniej pól, także z poświęceniem.", "Bierki w ręce są stworzone do tsume: złoty postawiony przed królem to klasyczne zakończenie.", "Postawionym pionem możesz dać szacha, ale nie mata."], "faq": [["Czym jest tsume shogi?", "Zadaniem shogi: pozycją, w której atakujący musi dać mata w określonej liczbie ruchów, dając szacha każdym ruchem."], ["Dlaczego każdy ruch musi być szachem?", "Taka jest zasada tsume shogi; dzięki niej zadanie jest dokładne, a rozwiązanie jedno."], ["Kto tworzy te zadania?", "GameLake generuje je własnym szukaniem mata i sprawdza, że mają jedno rozwiązanie."]]},
    "spotdiff-hard": {"intro": "Zagraj w trudne znajdź różnice za darmo online: każdy obrazek ukrywa dziewięć różnic, a niektóre są drobne. Talerz trochę mniejszy, poduszka o odcień inna, kot, który się odwrócił. Trzydzieści scen, za każdym razem nowy poziom i zegar, który za każde złe dotknięcie dolicza 5 sekund.", "howTo": ["Dwa obrazki są obok siebie (na telefonie jeden nad drugim). Są takie same poza dziewięcioma zmianami.", "Dotknij różnicy na którymkolwiek obrazku. Zostanie zakreślona na obu.", "Złe dotknięcie dolicza 5 sekund, więc najpierw patrz, potem dotykaj.", "Znajdź wszystkie dziewięć, by ukończyć poziom. Poniżej 2:10 masz trzy gwiazdki; następny poziom to nowy obrazek."], "tips": ["Szukaj pasami: najpierw górna część obu obrazków, potem środek, potem dół.", "Na trudnym zmiana bywa mała: coś trochę mniejszego, sąsiedni kolor, coś odwróconego. Porównuj kontury, nie tylko kolory.", "Utknąłeś? Dotknij Hopsa po podpowiedź. Zakreśli obszar z różnicą, a poziom liczy się jako trening."], "faq": [["Co sprawia, że trudny poziom jest trudniejszy?", "Dziewięć różnic zamiast pięciu lub siedmiu, mniejsze pola dotyku i subtelne zmiany, których nie ma na łatwym: coś nieco mniejszego, podobny kolor, coś w lustrzanym odbiciu."], ["Czy poziomy się powtarzają?", "Nie. Każdy poziom ma własne ziarno, a 30 scen wraca w innej kolejności i z innymi rzeczami."], ["Czy mogę grać na trudnym ze znajomymi?", "Rundy online używają obrazków z poziomu normalnego, by wszyscy grali ten sam poziom. Zaproś do trzech znajomych z karty startowej."]]},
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
        ["Jak grać w bingo?", "Każdy gracz ma kartę z liczbami. Prowadzący losuje kule jedna po drugiej, a gracze zaznaczają liczbę, jeśli ją mają. Kto pierwszy ułoży linię (albo umówiony wzór, albo całą kartę), woła Bingo, a kartę sprawdza się z wylosowanymi liczbami."],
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
    "mapquiz-nl-provinces": {"intro":"Zagraj za darmo w quiz o prowincjach Holandii: wskaż na mapie wszystkie 12 prowincji, od Groningen i Fryzji na północy po Zelandię i Limburgię na południu. Tę mapę szybko opanujesz; potem włącz tryb Trudny i wpisuj każdą nazwę.","howTo":["Nad mapą pojawia się nazwa prowincji: dotknij jej. Na każdą prowincję masz 3 próby, a po pomyłce widzisz, w co trafiłeś.","Każdy poziom to grupa prowincji: znajdź ich wystarczająco dużo, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 12.","Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.","Trudny: podświetla się prowincja, a ty wpisujesz jej nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."],"tips":["Na północy leżą Fryzja, Groningen i Drenthe.","Flevoland, w środku mapy, powstał na osuszonym dnie morza i jest prowincją od 1986 roku.","Na południu, z zachodu na wschód: Zelandia, Brabancja Północna i Limburgia."],"faq":[["Ile prowincji ma Holandia?","12."],["Która prowincja jest największa, a która najmniejsza?","Największa jest Fryzja (razem z wodami), najmniejsza Utrecht."],["Czy mogę wpisywać nazwy?","Tak, w trybie Trudnym: podświetla się prowincja, a ty wpisujesz jej nazwę."]]},
    "mapquiz-se-counties": {"intro":"Zagraj za darmo w hrabstwa Szwecji quiz: wskaż na mapie wszystkie 21 hrabstw (län), od Norrbotten na dalekiej północy po Skanię na południu, razem z wyspą Gotlandią. Tę mapę szybko opanujesz; potem włącz tryb Trudny i wpisuj każdą nazwę.","howTo":["Nad mapą pojawia się nazwa hrabstwa: dotknij go. Na każde hrabstwo masz 3 próby, a po pomyłce widzisz, w co trafiłeś.","Każdy poziom to 10 hrabstw: znajdź 8, by go przejść. Pierwsze poziomy to największe, kolejne coraz mniejsze, aż poznasz wszystkie 21.","Przybliżaj dwoma palcami, kółkiem myszy albo przyciskami + i −, a przeciągaj, by przesuwać mapę. Bardzo małe mają kółko, które możesz dotknąć.","Trudny: podświetla się hrabstwo, a ty wpisujesz jego nazwę, z podpowiedziami w trakcie pisania. Naucz mnie zakreśla okrąg wokół obszaru, w którym trzeba szukać."],"tips":["Wzdłuż wybrzeża Zatoki Botnickiej, z północy na południe: Norrbotten, Västerbotten, Västernorrland i Gävleborg.","Gotlandia to wyspa na środku Bałtyku, na wschód od lądu stałego.","Na zachodnim wybrzeżu, z południa na północ: Skania, Halland i Västra Götaland."],"faq":[["Ile hrabstw ma Szwecja?","21."],["Które hrabstwo jest największe, a które najmniejsze?","Największe jest Norrbotten, najmniejsze Blekinge."],["Czy mogę wpisywać nazwy?","Tak, w trybie Trudnym: podświetla się hrabstwo, a ty wpisujesz jego nazwę."]]},
    "klaverjassen-amsterdam": {"intro": "Zagraj w Klaverjassen według zasad Amsterdam, za darmo online: gdy lewę bierze Twój partner, nie musisz przebijać atutem, więc możesz zrzucić kartę albo dorzucić punkty i roem. Hops jest Twoim partnerem przeciwko Pip i Shelly. Reszta to klasyczny Klaverjassen: atuty W 9 A 10, roem w lewie, nat i pit, 16 rozdań.", "howTo": ["Ta sama gra co klasyczny Klaverjassen: 32 karty, dwie drużyny, 8 lew w rozdaniu i 16 rozdań.", "Różnica: jeśli nie możesz dołożyć do koloru, a lewę bierze Twój partner, możesz zagrać dowolną kartę. W przeciwnym razie musisz przebić atutem, a jeśli możesz – przebić wyżej.", "Gdy wyszedł atut, zawsze dokładaj wyższy, jeśli masz. Niższy atut dajesz tylko wtedy, gdy nie masz nic innego.", "Roem liczy się w lewie, drużyna, która wybrała atut, jest nat, jeśli nie zdobędzie ponad połowy punktów, a wzięcie wszystkich 8 lew to pit."], "tips": ["Gdy bierze partner, skorzystaj z wolności: rzuć dziesiątkę lub asa na jego lewę albo kartę, która dopełnia roem.", "Oszczędzaj atuty na lewy, które bierze druga drużyna.", "Rywale też mogą zrzucać karty na lewy swojego partnera: gracz, który nie przebił atutem, może nadal mieć atuty."], "faq": [["Co to jest Klaverjassen Amsterdam?", "Sposób gry, w którym nie musisz przebijać atutem, gdy lewę już bierze Twój partner. Według zasad Rotterdam zawsze musisz przebić atutem, gdy nie możesz dołożyć do koloru."], ["Czy mogę przełączać się między zasadami Amsterdam i Rotterdam?", "Tak. Wybierz zasady przed każdą grą; ta strona startuje z zasadami Amsterdam."], ["Czy mogę grać według zasad Amsterdam online?", "Tak. Gdy zapraszasz znajomych, wybierz Amsterdam w ustawieniach stołu."]]},
  },


  nl: {
    "colorbynumber-math": {"intro": "Speel gratis kleuren op nummer met sommen: in elk vakje van de tekening staat een som, en het antwoord is het nummer van de kleur. Kies plussommen, plus- en minsommen of keer en delen, en dan een van de 25 tekeningen in drie maten. Niets te printen, en de tekening controleert elk antwoord terwijl je kleurt.", "howTo": ["Kies de sommen op de startkaart: plussommen (antwoorden tot 10), plus- en minsommen (tot 19 − 9) of keer en delen (tafels tot 9).", "Reken de som in een vakje uit. Het antwoord is het nummer van een kleur in de lijst naast de tekening: kies die kleur.", "Tik of veeg over alle vakjes waarvan de som dat getal geeft. Een vakje neemt alleen zijn eigen kleur aan, dus een fout wordt nooit gekleurd.", "Zoom in met twee vingers, het muiswiel of + en − tot je de sommen goed kunt lezen. Kleur alle vakjes om de tekening af te maken."], "tips": ["Kies een kleur en zoek al zijn sommen voor je wisselt: hetzelfde antwoord komt steeds terug.", "Begin met Makkelijk (20 × 20 vakjes). Moeilijk heeft 48 × 48, veel sommen in één keer, en je voortgang wordt bewaard.", "Tik je een vakje aan met de verkeerde kleur, dan zie je de som en het antwoord: zo wordt een fout een hint."], "faq": [["Wat is kleuren op nummer met sommen?", "Een kleurplaat op nummer waarin elk vakje een som heeft in plaats van een getal. Reken hem uit en je weet welke kleur het vakje krijgt."], ["Voor welke groep is het?", "Plussommen passen bij groep 3, plus- en minsommen bij groep 4, keer en delen vanaf groep 5. Iedereen kan elk niveau kiezen."], ["Moet ik iets printen?", "Nee. Het werkt in de browser op telefoon, tablet of computer, en je tekeningen worden bewaard."]]},
    "shogi-tsume": {"intro": "Los gratis tsume shogi op: shogi-opgaven waarin je de koning matzet in 1, 3 of 5 zetten. Elke zet van jou moet schaak geven, de verdediger heeft alle andere stukken en elke dag is er een nieuwe opgave.", "howTo": ["Je valt aan van onderen als sente. Vind het mat in het aangegeven aantal zetten: mat in 3 is jouw zet, het antwoord van de verdediger en jouw matzet.", "Elke zet van jou moet schaak zijn. Een zet die geen schaak of niet de oplossing is, wordt niet gespeeld: probeer een andere.", "De verdediger antwoordt zelf met de langste verdediging. Hij kan elk stuk plaatsen dat jij niet hebt, dus reken op tussenzetten.", "Hint laat de volgende zet zien en waarom hij werkt. Opnieuw zet de stukken terug.", "De opgave van de dag is een mat in 3 en wisselt elke dag."], "tips": ["Kijk eerst naar schaakjes die de koning de minste velden laten, offers inbegrepen.", "Stukken in de hand zijn gemaakt voor tsume: een goud vlak voor de koning is een klassiek slot.", "Met een geplaatste pion mag je schaak geven, maar niet matzetten."], "faq": [["Wat is tsume shogi?", "Een shogi-opgave: een stelling waarin de aanvaller in een vast aantal zetten mat moet zetten en elke zet schaak geeft."], ["Waarom moet elke zet schaak zijn?", "Dat is de regel van tsume shogi; zo blijft de opgave precies en de oplossing uniek."], ["Wie maakt deze opgaven?", "GameLake maakt ze met een eigen matzoeker en controleert dat er maar één oplossing is."]]},
    "spotdiff-hard": {"intro": "Speel moeilijke zoek de verschillen gratis online: elk plaatje verstopt negen verschillen, en sommige zijn klein. Een bord net iets kleiner, een kussen een tint anders, een kat die zich heeft omgedraaid. Dertig plekken, steeds een nieuw level en een klok die bij elke foute tik 5 seconden optelt.", "howTo": ["De twee plaatjes staan naast elkaar (op een telefoon onder elkaar). Ze zijn gelijk, op negen veranderingen na.", "Tik een verschil aan op een van de twee plaatjes. Het wordt op allebei omcirkeld.", "Een foute tik telt 5 seconden op, dus kijk voor je tikt.", "Vind alle negen om het level te halen. Onder 2:10 krijg je drie sterren; het volgende level is een nieuw plaatje."], "tips": ["Werk in stroken: eerst het bovenste derde van beide plaatjes, dan het midden, dan onderaan.", "Op Moeilijk kan een verandering klein zijn: iets net kleiner, een kleur ernaast, iets gespiegeld. Vergelijk de omtrekken, niet alleen de kleuren.", "Kom je vast te zitten? Tik op Hops voor een hint. Hij omcirkelt het stuk waar een verschil zit, en het level telt als oefening."], "faq": [["Wat maakt Moeilijk moeilijker?", "Negen verschillen in plaats van vijf of zeven, kleinere tikvlakken en subtiele veranderingen die Makkelijk niet gebruikt: iets net kleiner, een kleur die erop lijkt, iets gespiegeld."], ["Komen de levels terug?", "Nee. Elk level heeft zijn eigen startgetal, en de 30 plekken komen steeds in een andere volgorde terug, met andere dingen erin."], ["Kan ik Moeilijk tegen vrienden spelen?", "Online rondes gebruiken normale plaatjes, zodat iedereen hetzelfde level speelt. Nodig tot drie vrienden uit vanaf de startkaart."]]},
    "xmasquiz-newyear": {
      intro:
        "Een gratis oudejaarsquiz voor tijdens het feest: 40 vragen over hoe de wereld het nieuwe jaar inluidt (12 druiven in Spanje, 108 klokslagen in Japan, kapotgegooide borden in Denemarken), waar onze kalender vandaan komt, geluksgerechten en de scheikunde van vuurwerk. Zet hem op de tv en speel in teams, geef één telefoon door of stuur een link, dan antwoorden tot 8 vrienden op hun eigen telefoon. Een klokje op de startkaart telt af naar jouw eigen middernacht.",
      howTo: [
        "Tik een van de vier antwoorden aan voordat de tijdbalk leeg is: goede antwoorden leveren 100 punten op, plus tot 100 extra voor snelheid.",
        "Na elke vraag zie je het goede antwoord met een leuk weetje over de traditie.",
        "Speel alleen, geef één telefoon door in Feestmodus, of kies Online: dan antwoorden tot 8 mensen tegelijk op hun eigen telefoon.",
      ],
      tips: [
        "Zet de quiz op het grootste scherm en speel in teams: één persoon tikt het antwoord aan waar het team het over eens is.",
        "Begin zo'n half uur voor middernacht: een ronde van 20 vragen is precies op tijd klaar voor de aftelling.",
        "Online krijgt iedereen tegelijk dezelfde vraag en de eerste goede antwoorden scoren een bonus.",
      ],
      faq: [
        ["Is de oudejaarsquiz gratis?", "Ja. Je speelt gratis in je browser op telefoon, tablet, computer of tv, zonder download en zonder account."],
        ["Kunnen we meespelen met vrienden die niet op het feest zijn?", "Ja. Kies Online en stuur de link: tot 8 mensen beantwoorden tegelijk dezelfde vragen, ieder in de eigen taal."],
        ["Waar kan ik de vragen en antwoorden lezen?", "In onze uitleg met nieuwjaarsvragen staan alle 40 vragen met antwoorden, klaar om voor te lezen."],
      ],
    },
    "bingo-newyear": {
      intro:
        "Bingo voor oudejaarsavond, gratis: speel online met vrienden die er niet bij kunnen zijn, of speel het partyspel thuis met de omroeper op de tv en bingokaarten om af te drukken. Gouden ballen en middernachtblauwe kaarten, 75 of 90 ballen en tot 8 spelers online.",
      howTo: [
        "Speel tegen Hops en vrienden op één apparaat, of kies Online en stuur de link (tot 8 spelers).",
        "Streep de nummers af zodra ze worden genoemd; op Makkelijk doet het spel dat voor je.",
        "Roep Bingo als je een rij vol hebt (of bij 90 ballen een volle kaart). Gebruik voor het feest de Omroeper op de tv en druk 6 kaarten af.",
      ],
      tips: [
        "Zet voor een feest de Omroeper op het grootste scherm en laat de stem de nummers voorlezen.",
        "Kleine prijsjes voor een rij, twee rijen en een volle kaart houden iedereen tot het einde bij het spel.",
        "Speel om kwart voor twaalf een snelle ronde, zodat de winnaar vlak voor middernacht wordt gekroond.",
      ],
      faq: [
        ["Is oudejaarsbingo gratis?", "Ja. Je speelt gratis in je browser, zonder geld, zonder aanmelden en zonder download."],
        ["Kan ik bingokaarten voor oud en nieuw afdrukken?", "Ja. Open de Omroeper en kies Afdrukken voor 6 bingokaarten die klaar zijn voor het feest."],
      ],
    },
    "wordsearch-newyear": {
      intro:
        "Woordzoekers voor oud en nieuw, gratis in je browser: zoek de aftelling, de confetti, het vuurwerk en de feestdis. Vier woordenlijsten (oudejaarsavond, vuurwerk, nieuwe start en feestelijk eten), rasters in Makkelijk, Gemiddeld en Moeilijk en bij elk spel een nieuwe puzzel.",
      howTo: [
        "Kies Makkelijk, Gemiddeld of Moeilijk: grotere rasters verbergen meer woorden in meer richtingen.",
        "Sleep over de letters van een woord uit de lijst (of tik op de eerste en laatste letter).",
        "Vind alle woorden om de puzzel af te maken; Hint laat zien waar een woord begint.",
      ],
      tips: [
        "Zoek eerst naar de zeldzame letters: een Z, een X of een dubbele letter valt meteen op.",
        "Lange woorden zoals AFTELLEN zie je makkelijker dan korte.",
        "Op Moeilijk lopen woorden ook achterstevoren en diagonaal: kijk dus in alle richtingen.",
      ],
      faq: [
        ["Is de woordzoeker voor oud en nieuw gratis?", "Ja. Je speelt gratis in je browser op telefoon, tablet of computer, zonder download en zonder printen."],
        ["Is hij geschikt voor kinderen?", "Ja. Makkelijk heeft een klein raster met woorden die alleen horizontaal en verticaal lopen."],
      ],
    },
    "crossword-christmas": {
      intro:
        "Gratis kerstpuzzels met omschrijvingen over de kerstman, rendieren, kerstliedjes, maretak en het kerstdiner. Elke ronde bouwt een nieuw raster uit meer dan 40 kerstwoorden, dus je kunt steeds opnieuw spelen. Kies Makkelijk, Gemiddeld of Moeilijk, tik op een vakje en typ; je hoeft niets te downloaden.",
      howTo: [
        "Kies Makkelijk (5 woorden), Gemiddeld (8) of Moeilijk (12).",
        "Tik op een vakje om een woord te kiezen en lees de omschrijving; tik nog eens om te wisselen tussen horizontaal en verticaal.",
        "Typ het antwoord. Vul elk woord in om de kruiswoordpuzzel op te lossen; Hint toont één letter als je vastzit.",
      ],
      tips: [
        "Begin met de korte woorden: antwoorden van drie of vier letters zoals ELF of STER geven je letters voor de lange woorden.",
        "Omschrijvingen met een open plek (Stille ___) zijn meestal het snelst op te lossen.",
        "Leer het me wijst naar de omschrijving die je nu het makkelijkst kunt kraken.",
      ],
      faq: [
        ["Is de kerstkruiswoordpuzzel gratis?", "Ja. Je speelt gratis in je browser, zonder aanmelden en zonder download, op telefoon en computer."],
        ["Is hij geschikt voor kinderen?", "Ja. Makkelijk heeft vijf korte woorden en de omschrijvingen zijn kindvriendelijk, dus kinderen en volwassenen kunnen samen spelen."],
        ["Krijg ik elke keer een nieuwe kruiswoordpuzzel?", "Ja. Elke ronde kiest woorden uit de kerstlijst en bouwt een nieuw raster."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Gratis kerstlegpuzzels van acht klassieke schilderijen: Jagers in de sneeuw van Bruegel, een Weense kerstmarkt, Kerstavond van Carl Larsson, schaatsers in Central Park, Stille nacht en meer. Kies een schilderij, kies Makkelijk, Gemiddeld of Moeilijk en sleep de stukjes op hun plek. De titel en de schilder staan onder de puzzel en je hoeft niets te downloaden.",
      howTo: [
        "Tik op Afbeelding om een schilderij te kiezen en daarna een formaat: Makkelijk (12 stukjes), Gemiddeld (35) of Moeilijk (63).",
        "Sleep stukjes van de bak naar het bord; een stukje op de juiste plek klikt vast.",
        "Maak de afbeelding af om te winnen. Beginnen met de randen is de klassieke aanpak.",
      ],
      tips: [
        "Zoek eerst de randstukjes bij elkaar en bouw de lijst.",
        "Groepeer stukjes op kleur: lucht, sneeuw, jassen, de kerstboom.",
        "Op Makkelijk en Gemiddeld zie je een vaag spoor van de afbeelding waar de stukjes horen.",
      ],
      faq: [
        ["Mag ik deze kerstschilderijen gratis gebruiken?", "Ja. Ze zijn allemaal publiek domein: de schilders zijn al lang geleden overleden en de afbeeldingen komen uit open collecties van musea en Wikimedia Commons."],
        ["Welke kerstschilderijen zijn er?", "Stille nacht (Viggo Johansen), Jagers in de sneeuw (Pieter Bruegel), Kerstmarkt Am Hof (Carl Wenzel Zajicek), Central Park in de winter (Currier & Ives), Kerstavond (Carl Larsson), de schaatsers van Avercamp, de Straatsburgse kerstmarkt van Schweitzer en de Noorse kerst van Tidemand."],
        ["Kan ik het tegen een vriend opnemen?", "Ja. Kies Online en stuur de link: jullie bouwen allebei tegelijk dezelfde puzzel."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "Kerst Patience is klassieke Klondike patience in kerstsfeer: een dennengroen speeltafel met sneeuw in de hoeken en kaartruggen die eruitzien als cadeautjes. Bouw de vier eindstapels op van Aas tot Heer, gratis en zonder download. Bij Makkelijk draai je één kaart per keer om, bij Gemiddeld en Moeilijk drie.",
      howTo: [
        "Verplaats kaarten op de kolommen in wisselende kleuren, van Heer af terug naar Aas.",
        "Tik op de voorraadstapel om kaarten om te draaien. Zet azen op de eindstapels en bouw elke soort op tot Heer.",
        "Krijg alle kaarten op de eindstapels om te winnen. Ongedaan maken kan altijd.",
      ],
      tips: [
        "Draai eerst de gesloten kaarten om: daar zitten de kaarten die je nodig hebt.",
        "Vul een lege kolom alleen met een Heer die je kunt gebruiken.",
        "Zit je vast? Leer het me laat een goede volgende zet zien.",
      ],
      faq: [
        ["Is Kerst Patience hetzelfde als gewone patience?", "Ja, de regels zijn die van klassieke Klondike. Alleen de tafel en de kaartruggen hebben een kerstthema."],
        ["Is het gratis?", "Ja, gratis in je browser op telefoon, tablet en computer, zonder account."],
        ["Is er ook een kerstspel voor het hele gezin?", "Probeer Kerst Bingo of de Kerstquiz: iedereen speelt tegelijk, op één telefoon of online."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "Kerst Mahjong is Mahjong Solitaire waarbij de stenen als kerstboom zijn gestapeld, met een gouden ster bovenop en rode steenranden op een dieprood kleed. Vind paren van vrije stenen tot de boom kaal is. Elke deal is op te lossen, het is gratis en je hoeft niets te downloaden.",
      howTo: [
        "Tik op twee gelijke stenen die vrij zijn: niets erbovenop en links of rechts een open kant.",
        "Elke twee bloemen passen bij elkaar, en elke twee seizoenen ook.",
        "Haal de hele boom leeg om te winnen. Geen zetten meer? Met Husselen worden de overgebleven stenen door elkaar gehusseld.",
      ],
      tips: [
        "Werk van boven naar beneden: de bovenste lagen maken de meeste stenen vrij.",
        "Zijn er drie dezelfde vrij? Neem het paar waardoor weer een steen vrijkomt.",
        "Makkelijk dimt stenen die je nog niet kunt nemen. Leer het me laat een goed paar zien.",
      ],
      faq: [
        ["Is Kerst Mahjong hetzelfde als gewone Mahjong Solitaire?", "Ja, de regels zijn hetzelfde. De stenen zijn in drie formaten als kerstboom gestapeld, op een kersttafel."],
        ["Is elk bord op te lossen?", "Ja. Elke deal wordt achterwaarts opgebouwd vanaf een leeg bord, dus je kunt hem altijd leegspelen."],
        ["Is het gratis?", "Ja, gratis in je browser op telefoon, tablet en computer, zonder account."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "Een gratis kerst-tekenspel: één speler tekent een kerstwoord (een rendier, een sneeuwbol, de Kerstman die in de schoorsteen vastzit) en alle anderen racen om het te raden. Kerstcharades met een pen in plaats van acteren. Speel online, ieder op je eigen telefoon, of geef één telefoon door aan tafel. Met 2 tot 8 spelers.",
      howTo: [
        "Kies Op één telefoon en geef de telefoon door, of kies Online en stuur de link naar je familie (de kerstwoorden zijn al gekozen).",
        "De tekenaar kiest uit drie kerstwoorden: makkelijk, gemiddeld of moeilijk, voor meer punten.",
        "Iedereen typt gokjes in. Letters die op de goede plek staan, vullen je lege vakjes. Wie het woord als eerste typt, wint de beurt, en de tekenaar krijgt de helft van de punten.",
      ],
      tips: [
        "Teken eerst de vorm en pas daarna de details: een driehoek en een ster zeggen al kerstboom.",
        "Teken bij lange uitdrukkingen de delen op volgorde en laat de gokkers de zin zelf opbouwen.",
        "Gokkers: probeer eerst het meest voor de hand liggende kerstwoord en denk dan aan andere namen die erbij kunnen horen.",
      ],
      faq: [
        ["Hoe speel je een kerst-tekenspel?", "Eén speler tekent een kerstwoord zonder letters of cijfers, de anderen raden. Hier kiest het spel de woorden, houdt het de tijd per tekening bij en telt het de score, online of op één telefoon."],
        ["Is het zoals kerstcharades?", "Ja, maar je tekent in plaats van te acteren. Het werkt goed voor gezinnen, videobellen en feestjes waar niet iedereen wil opstaan."],
        ["Kan familie die ver weg woont meedoen?", "Ja. Kies Online, stuur de link en met maximaal 8 mensen teken en raad je vanaf je eigen telefoon of computer."],
      ],
    },
    "scramble-christmas": {
      intro:
        "Een gratis kerst-anagram om online te spelen: los kerstwoorden als SLEE, SLINGERS, SNEEUWMAN en KERSTBOOM op, steeds één door elkaar gehusseld woord tegelijk. Vier kerstwoordenlijsten (kerst, winterwonderland, kerstetentjes en de werkplaats van de Kerstman), drie levels van Makkelijk tot Moeilijk en bij elk spel nieuwe woorden, dus je hoeft niets uit te printen.",
      howTo: [
        "Kies Makkelijk, Gemiddeld of Moeilijk. Elke ronde heeft 6 tot 8 kerstwoorden binnen één thema, en dat thema is je aanwijzing.",
        "Tik de letters in de goede volgorde om het woord te spellen. Tik op een geplaatste letter om hem terug te zetten.",
        "Los alle woorden op om te winnen. Snelle oplossingen houden je combo gaande. Met een hint wordt de volgende letter voor je geplaatst.",
      ],
      tips: [
        "Zoek eerst naar veelvoorkomende uitgangen: -EN, -ER en -S staan vaak achteraan.",
        "Zeg de letters hardop: soms springt het woord er dan zomaar uit.",
        "Makkelijk toont de eerste letter, handig voor jongere spelers.",
      ],
      faq: [
        ["Is er een afdrukbaar kerst-anagram?", "Deze wordt op het scherm gespeeld en geeft bij elk spel nieuwe woorden. Voor een afdrukbare lijst met antwoorden vind je onze uitleg over kerst-anagrammen met 30 puzzels."],
        ["Is het geschikt voor kinderen?", "Makkelijk gebruikt korte kerstwoorden en toont de eerste letter. Moeilijk heeft lange woorden als KERSTVERLICHTING voor volwassenen."],
        ["Kunnen we tegen elkaar racen?", "Ja. Kies Online en stuur de link: iedereen lost tegelijk dezelfde woorden op."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Kerstbingo, gratis: speel online met familie waar ze ook zijn, speel met Hops en zijn vrienden, of open de Afroeper om thuis een kerstbingo te organiseren met afdrukbare kaarten. Kies bingo met 75 ballen (Amerikaans) of 90 ballen (Brits), streep de nummers af en roep als eerste voor elke prijs.",
      howTo: [
        "Kies 75 of 90 ballen en hoe snel de ballen komen.",
        "Streep de nummers op je kaart af zodra ze worden afgeroepen en claim elke prijs als eerste: een lijn, dan de volle kaart (bij 90 ballen: één lijn, twee lijnen, volle kaart).",
        "Wil je aan tafel spelen? Kies Afroeper, print zes kerstkaarten en toon het bord op de tv.",
      ],
      tips: [
        "Laat de jongste speler in de Afroeper-modus op Volgende bal drukken: dat is hun favoriete klus.",
        "Kleine prijsjes voor elke lijn houden iedereen erbij tot de volle kaart.",
      ],
      faq: [
        ["Hoe speel je kerstbingo?", "Zoals gewone bingo: elke speler heeft een kaart, de nummers worden één voor één getrokken en wie als eerste een lijn of de volle kaart heeft, wint die prijs. Hier in kerstkleuren, online of thuis."],
        ["Kan ik kerstbingokaarten printen?", "Ja. Tik in de Afroeper-modus op Print 6 kaarten voor een vel met nieuwe kaarten en roep het spel af vanaf je telefoon, tablet of tv."],
      ],
    },
    "bingo-caller": {
      intro:
        "Een gratis online bingomachine: trek de ballen één voor één, zie op een bord alle getrokken nummers, laat elk nummer voorlezen en print kaarten voor de spelers. Werkt voor bingo met 75 ballen (Amerikaans) en 90 ballen (Brits, tombola, loto), op telefoon, tablet, laptop of tv.",
      howTo: [
        "Kies 75 of 90 ballen.",
        "Tik op Volgende bal voor elk nummer, of zet Automatisch trekken aan en kies de snelheid.",
        "Controleer de kaart van een winnaar op het bord, waar elk getrokken nummer oplicht. Met Nieuw spel begin je opnieuw.",
      ],
      tips: [
        "Cast het scherm naar een tv, dan ziet iedereen het bord.",
        "Zet Voorlezen aan, dan roept de machine de nummers ook hardop om.",
      ],
      faq: [
        ["Wat is een bingomachine?", "Het apparaat (of de persoon) dat de nummers trekt en omroept. Deze trekt ze willekeurig, toont het bord en leest elk nummer hardop voor."],
        ["Kan ik gratis bingokaarten printen?", "Ja. Tik op 6 kaarten printen voor een vel dat je kunt afdrukken. Print opnieuw voor meer kaarten, elke kaart is anders."],
        ["Hoe speel je bingo?", "Iedere speler heeft een kaart met getallen. De omroeper trekt de ballen een voor een en spelers strepen het getal af als ze het hebben. Wie als eerste een rij (of het afgesproken patroon, of de volle kaart) heeft, roept Bingo, en de kaart wordt nagekeken met de getrokken getallen."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "Een gratis kerst-woordzoeker om online te spelen: vind kerstwoorden als kerstman, slee, rendier, klatergoud en kerststol die horizontaal, verticaal en diagonaal verstopt zijn. Vier kerstwoordlijsten (kerst, winterwonderland, kerstetentje en de werkplaats van de kerstman), drie formaten van Makkelijk tot Moeilijk en elke keer een nieuw raster, dus printen hoeft niet.",
      howTo: [
        "Kies Makkelijk, Gemiddeld of Moeilijk. Elk raster verbergt 8 tot 14 kerstwoorden binnen één thema.",
        "Sleep over een woord, of tik op de eerste en de laatste letter. Woorden lopen horizontaal, verticaal, diagonaal en bij Moeilijk ook achterstevoren.",
        "Vind alle woorden op de lijst om te winnen. Snel vinden houdt je combo in stand en levert meer punten op.",
      ],
      tips: [
        "Zoek eerst naar zeldzame letters, zoals een Z of een X: die vallen meteen op.",
        "Lange woorden zie je het makkelijkst in het begin, voordat het raster vol markeringen staat.",
        "Kom je er niet uit? Een hint laat de eerste letter van een nog niet gevonden woord oplichten.",
      ],
      faq: [
        ["Is er een kerst-woordzoeker om te printen?", "Deze speel je op het scherm en maakt elke keer een nieuw raster, dus je komt nooit zonder. Op telefoon, tablet of computer is hij gratis en hoef je niets te printen."],
        ["Is het geschikt voor kinderen?", "Makkelijk gebruikt korte kerstwoorden in een kleiner raster, wat goed past bij jongere spelers. Moeilijk is een echte uitdaging voor volwassenen."],
        ["Welke kerstwoorden zitten erin?", "Kerst (kerstman, slee, engel, ster), winter (sneeuwman, ijspegel, wanten), kerstetentje (advocaat, pudding, kastanjes) en de werkplaats van de kerstman (speelgoed, lint, Rudolf)."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Kerstfilm-quiz met antwoorden: 24 vragen over de kerstfilms die iedereen kijkt, van Home Alone en Elf tot The Polar Express, Klaus, Die Hard en The Muppet Christmas Carol. Elke vraag heeft vier antwoorden, een klok voor bonuspunten en een Partymodus voor het hele gezin of online spelen met maximaal 8 personen.",
      howTo: [
        "Tik op een van de vier antwoorden voordat de tijdbalk leeg is: goede antwoorden leveren 100 punten op, plus maximaal 100 voor snelheid.",
        "Na elke vraag zie je het goede antwoord, vaak met een leuk weetje.",
        "Speel alleen, geef in Partymodus één telefoon door aan tafel, of kies Online voor maximaal 8 personen die tegelijk antwoorden.",
      ],
      tips: [
        "Lees alle vier de antwoorden voordat je tikt.",
        "Zeg het hardop: al pratend komt het vaak boven.",
        "Zin in een mix? Op de hoofdpagina van de Kerstquiz vind je alle pakketten.",
      ],
      faq: [
        ["Wat zijn goede vragen voor een kerstfilm-quiz?", "Waar het gezin van Kevin in Home Alone naartoe vliegt (Parijs), wie Buddy speelt in Elf (Will Ferrell) en wat het beroep van Jesper in Klaus is (postbode) zitten allemaal in deze quiz, met nog 21 andere vragen."],
        ["Kunnen we samen spelen?", "Ja: in Partymodus geef je één telefoon door aan tafel, en met Online spelen maximaal 8 personen via een link op hun eigen telefoon."],
        ["Is het gratis?", "Ja, gratis in de browser op elke telefoon, tablet of computer, zonder account en zonder download."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Kerstraadsels met antwoorden: 25 ‘Wat ben ik?’-raadsels over dingen die je met Kerst ziet, van de kerstboom en de kerstsok tot de sneeuwman, de schoorsteen en de adventskalender. Je kiest steeds uit vier antwoorden, dus ze zijn leuk voor kinderen en volwassenen.",
      howTo: [
        "Tik op een van de vier antwoorden voordat de tijdbalk leeg is: goede antwoorden leveren 100 punten op, plus maximaal 100 voor snelheid.",
        "Na elke vraag zie je het goede antwoord, vaak met een leuk weetje.",
        "Speel alleen, geef in Partymodus één telefoon door aan tafel, of kies Online voor maximaal 8 personen die tegelijk antwoorden.",
      ],
      tips: [
        "Lees alle vier de antwoorden voordat je tikt.",
        "Zeg het hardop: al pratend komt het vaak boven.",
        "Zin in een mix? Op de hoofdpagina van de Kerstquiz vind je alle pakketten.",
      ],
      faq: [
        ["Welke kerstraadsels zijn leuk voor kinderen?", "‘Ik heb een wortel als neus en kolen als ogen; ik verdwijn als de zon schijnt’ (een sneeuwman) is een favoriet. Op deze pagina staan er 25, elk met vier antwoorden."],
        ["Kunnen we samen spelen?", "Ja: in Partymodus geef je één telefoon door aan tafel, en met Online spelen maximaal 8 personen via een link op hun eigen telefoon."],
        ["Is het gratis?", "Ja, gratis in de browser op elke telefoon, tablet of computer, zonder account en zonder download."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "Een kerst-emojiquiz: raad de kerstfilm of het kerstlied aan de hand van drie of vier emoji, zoals een huis, een jongen en een vliegtuig voor Home Alone. 15 puzzels met elk vier antwoorden, om alleen te spelen, op één telefoon of online met maximaal 8 personen.",
      howTo: [
        "Tik op een van de vier antwoorden voordat de tijdbalk leeg is: goede antwoorden leveren 100 punten op, plus maximaal 100 voor snelheid.",
        "Na elke vraag zie je het goede antwoord, vaak met een leuk weetje.",
        "Speel alleen, geef in Partymodus één telefoon door aan tafel, of kies Online voor maximaal 8 personen die tegelijk antwoorden.",
      ],
      tips: [
        "Lees alle vier de antwoorden voordat je tikt.",
        "Zeg het hardop: al pratend komt het vaak boven.",
        "Zin in een mix? Op de hoofdpagina van de Kerstquiz vind je alle pakketten.",
      ],
      faq: [
        ["Wat is een kerst-emojiquiz?", "Je ziet een paar emoji en raadt de kerstfilm of het kerstlied waar ze voor staan. 🔔🔔🛷 is Jingle Bells; 🏠👦🧳✈️ is Home Alone."],
        ["Kunnen we samen spelen?", "Ja: in Partymodus geef je één telefoon door aan tafel, en met Online spelen maximaal 8 personen via een link op hun eigen telefoon."],
        ["Is het gratis?", "Ja, gratis in de browser op elke telefoon, tablet of computer, zonder account en zonder download."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "Klondike patience met 3 kaarten trekken is de klassieke patience waarbij je telkens drie kaarten van de stapel omdraait en alleen de bovenste kunt spelen. Zo wordt het van oudsher gespeeld, en het is een flinke stap omhoog vanaf 1 kaart trekken. Elke deal hier is gecontroleerd door een solver, dus elk spel dat je start is te winnen.",
      howTo: [
        "Breng alle 52 kaarten naar de vier eindstapels bovenaan en bouw elke kleur op van Aas tot Heer.",
        "Bouw op de zeven kolommen naar beneden in afwisselend rood en zwart (een rode 9 op een zwarte 10). Een hele rij open kaarten kan in één keer mee, en alleen een Heer mag op een lege kolom.",
        "Tik op de stapel om drie kaarten om te draaien. Alleen de bovenste van de drie is speelbaar; speel die, dan komt de kaart eronder vrij.",
        "Is de stapel op, tik dan op de lege plek om de open stapel weer om te draaien en er opnieuw doorheen te gaan, zo vaak als je wilt.",
        "Gemiddeld zijn de vriendelijkere deals met 3 kaarten trekken; Moeilijk zijn de deals waar onze solver het langst over deed. Ongedaan maken kan altijd, en bij Leer het me wijst Hops een goede zet aan en legt uit waarom.",
      ],
      tips: [
        "Leer de stapel kennen: met drie tegelijk zie je steeds elke derde kaart, dus bij elke ronde komen dezelfde kaarten langs, tot je er een van de open stapel speelt. Eén kaart van de open stapel spelen verschuift de hele volgorde en brengt nieuwe kaarten binnen bereik.",
        "Doe eerst alle nuttige zetten op tafel voordat je de stapel omdraait. Een kaart die in een kolom vrijkomt, kan de kaart van de open stapel bereikbaar maken die je nodig hebt.",
        "Laat alleen een kolom leeg als er een Heer klaarstaat om erin te gaan.",
        "Stuur lage kaarten niet te snel naar de eindstapels. Een 3 of 4 op tafel kan de enige plek zijn voor een kaart van de andere kleur uit de open stapel.",
      ],
      faq: [
        ["Wat is Klondike met 3 kaarten trekken?", "Het is Klondike patience met drie kaarten per keer: elke tik op de stapel draait er drie om, en alleen de bovenste is speelbaar. Je kent het ook als draw 3 of patience met 3 kaarten."],
        ["Is 3 kaarten trekken moeilijker dan 1 kaart?", "Ja. Je kunt per ronde maar elke derde kaart bereiken, dus plannen is veel belangrijker. Op GameLake is elke deal met 3 kaarten eerst door een computer opgelost, dus er is altijd een manier om te winnen."],
        ["Hoe vaak mag ik door de stapel heen?", "Zo vaak als je wilt. Is de stapel leeg, tik dan op de plek ervan om de open stapel weer om te draaien."],
        ["Waar kan ik met 1 kaart trekken spelen?", "Op de hoofdpagina van Patience: Makkelijk en Dagelijks draaien één kaart tegelijk om."],
      ],
    },
    "spider-4-suits": {
      intro:
        "Spider Solitaire met 4 kleuren is de expertversie van Spider: alle vier de kleuren, twee spellen kaarten en tien kolommen, en alleen rijen van dezelfde kleur kunnen samen verplaatst worden. Het vraagt geduld en veel Ongedaan maken, en niet elke deal met 4 kleuren is te winnen, en juist daarom voelt een winst zo goed.",
      howTo: [
        "Er worden 104 kaarten gedeeld: 54 over tien kolommen, waarvan alleen de onderste kaart open ligt, en 50 blijven op de stapel voor vijf extra rondes.",
        "Leg elke kaart op een kaart die één waarde hoger is, welke kleur dan ook. Een harten 7 mag op een klaveren 8.",
        "Alleen een rij van dezelfde kleur, in de juiste volgorde, verplaats je als groep. Gemengde rijen moet je kaart voor kaart uit elkaar halen.",
        "Maak je een rij van Heer tot Aas in één kleur compleet, dan verdwijnt die van tafel. Haal alle acht de rijen weg om te winnen.",
        "Tik op de stapel om een kaart op elke kolom te delen (dat kan niet als er een kolom leeg is). Met de levelknoppen wissel je op elk moment tussen 1, 2 en 4 kleuren.",
      ],
      tips: [
        "Bouw in dezelfde kleur zodra je de keus hebt. Een rij van één kleur kan verhuizen; een gemengde zit vast tot je hem ontwart.",
        "Lege kolommen zijn je beste hulpmiddel. Gebruik er een om rijen te verplaatsen en dichte kaarten om te draaien voordat je hem definitief vult.",
        "Pak eerst de kolommen met de meeste dichte kaarten aan; daar zitten de kaarten die je later nodig hebt.",
        "Ruim eerst op voordat je een nieuwe rij deelt: elke deelronde legt een kaart op elke kolom en kan een rij begraven die je bijna af had.",
        "Probeer bij 4 kleuren gerust een route uit en maak Ongedaan als die nergens heen leidt. Ongedaan maken heeft hier geen limiet.",
      ],
      faq: [
        ["Hoe moeilijk is Spider Solitaire met 4 kleuren?", "Het is het moeilijkste Spider-level. Met vier kleuren raken de meeste rijen gemengd, dus je hebt veel minder zetten. Goede spelers winnen een flink deel van hun spellen, maar niet alle."],
        ["Is elk Spider-spel met 4 kleuren te winnen?", "Nee. Sommige deals met 4 kleuren hebben helemaal geen oplossing. Zit je vast na een paar pogingen met Ongedaan maken, begin dan een nieuw spel."],
        ["Wat is het verschil tussen 1, 2 en 4 kleuren?", "Het aantal kleuren in de twee spellen kaarten. Bij 1 kleur is elke kaart een schoppen, dus elke rij kan mee; bij 2 kleuren geldt dat voor ongeveer de helft; bij 4 kleuren moet je zorgvuldig in kleur bouwen om iets te kunnen verplaatsen."],
        ["Is het gratis?", "Ja. Speel Spider Solitaire met 4 kleuren gratis in je browser op telefoon, tablet of computer, zonder download en zonder account."],
      ],
    },
    "spider-1-suit": {
      intro:
        "Spider Solitaire met 1 kleur is de relaxte versie van Spider: twee spellen met alleen schoppen, dus elke rij die je bouwt kan verplaatst worden. Het is de beste manier om te leren hoe Spider werkt, en de meeste spellen zijn te winnen.",
      howTo: [
        "Er worden 104 schoppenkaarten gedeeld: 54 over tien kolommen (alleen de onderste kaart ligt open) en 50 blijven op de stapel voor vijf extra rondes.",
        "Leg elke kaart op de kaart die één waarde hoger is. Met één kleur kan elke rij in de juiste volgorde in één keer mee.",
        "Bouw een volledige rij van Heer tot Aas en die verdwijnt van tafel. Haal alle acht de rijen weg om te winnen.",
        "Tik op de stapel om één nieuwe kaart op elke kolom te delen. Dat kan niet zolang er een kolom leeg is.",
        "Wil je meer uitdaging, schakel dan met de levelknoppen over naar 2 of 4 kleuren.",
      ],
      tips: [
        "Maak eerst dichte kaarten vrij. Elke kaart die je omdraait geeft je meer keuzes.",
        "Met een lege kolom kun je een lange rij splitsen en op een betere plek opnieuw opbouwen.",
        "Leg kaarten op de hoogst mogelijke kaart: een 6 op een 7 is beter dan hem los laten liggen.",
        "Doe eerst de zetten die je hebt voordat je een nieuwe rij deelt; elke deelronde komt bovenop elke kolom te liggen.",
      ],
      faq: [
        ["Is Spider met 1 kleur makkelijk?", "Het is het makkelijkste Spider-level en een goede plek om te beginnen. Je moet nog steeds plannen, maar bijna elk spel is te winnen."],
        ["Wat betekent 1 kleur bij Spider Solitaire?", "Beide spellen bestaan alleen uit schoppen, dus je hoeft nooit op de kleur te letten: elke rij in de juiste volgorde kan mee."],
        ["Hoe win ik Spider Solitaire?", "Maak acht rijen compleet van Heer tot Aas. Elke voltooide rij verdwijnt van tafel, en je hebt gewonnen als de tafel leeg is."],
        ["Kan ik de moeilijkere versies ook spelen?", "Ja. Kies 2 of 4 kleuren met de knoppen boven de tafel, of open de pagina Spider Solitaire met 4 kleuren."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Moeilijke woordzoekers voor als de gewone rasters te makkelijk zijn. Bij Moeilijk krijg je rasters van 12×12 met woorden in alle acht richtingen, ook achterstevoren. Expert gaat naar 14×14 met langere woorden, letters die uit de verborgen woorden zelf komen en valstrikken die als een woord beginnen en dan afbuigen.",
      howTo: [
        "Vind alle woorden uit de lijst die in het raster verstopt zitten. Woorden lopen van links naar rechts, naar beneden, diagonaal en achterstevoren.",
        "Sleep over een woord om het te omcirkelen, of tik op de eerste letter en dan op de laatste.",
        "Moeilijk: raster van 12×12, 11 woorden. Expert: raster van 14×14, 12 woorden van vier letters of meer.",
        "Let op de valstrikken bij Expert: de eerste letters van een echt woord, in een andere richting neergezet en dan afgebroken. Controleer het hele woord voordat je sleept.",
        "Je krijgt drie hints per spel, en bij Leer het me legt Hops uit welk woord je als volgende het makkelijkst vindt en waarom.",
      ],
      tips: [
        "Zoek naar de zeldzaamste letter van een woord, niet naar de eerste. Bij Expert is het raster opgebouwd uit de letters van de verborgen woorden zelf, dus veelvoorkomende beginletters zie je overal.",
        "Kijk ook achterstevoren: lees de laatste twee letters van een woord als een paar, want veel woorden zitten van rechts naar links of van onder naar boven verstopt.",
        "Scan het raster systematisch, rij voor rij of kolom voor kolom, in plaats van heen en weer te springen.",
        "Dubbele letters (zoals LL, SS of EE) vallen sneller op dan losse letters. Zoek daar eerst naar.",
      ],
      faq: [
        ["Wat maakt een woordzoeker moeilijk?", "Een groter raster, meer woorden, woorden in alle acht richtingen (ook achterstevoren) en letters die op echte woorden lijken. Expert heeft ze allemaal."],
        ["In hoeveel richtingen kunnen woorden lopen?", "Acht: van links naar rechts, van rechts naar links, omhoog, omlaag en de vier diagonalen."],
        ["Wat zijn valstrikken?", "Bij Expert staan er een paar valse starts in het raster: het begin van een echt woord dat afbreekt. Daardoor is zoeken op beginletters een stuk lastiger."],
        ["Is het gratis?", "Ja. De moeilijke woordzoeker is gratis in je browser, op telefoon of computer, zonder download en zonder account."],
      ],
    },
    "mapquiz-europe": {"intro": "Speel de Europa-topografiequiz gratis: tik de landen van Europa aan op de kaart, 46 in totaal, van Rusland en Turkije tot de dwergstaten Vaticaanstad, San Marino, Monaco, Liechtenstein en Andorra. Begin met de grote landen en werk level voor level naar de kleine toe, of kies Moeilijk en typ de naam van het land dat oplicht.", "howTo": ["De kaart toont Europa. Boven de kaart verschijnt de naam van een land: tik dat land aan. Je hebt 3 tikken per land.", "Elk level heeft 10 landen: vind er 8 om het level te halen. De eerste levels gebruiken de grootste landen, de latere de kleine.", "Zoom in met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Piepkleine landen hebben een cirkeltje dat je kunt aantikken.", "Moeilijk: een land licht op en jij typt de naam. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Leer eerst de grote landen: Rusland, Oekraïne, Frankrijk, Spanje, Zweden, Duitsland, Finland, Noorwegen en Polen beslaan het grootste deel van de kaart.", "De Balkan is het lastigste stuk: van noordwest naar zuid Slovenië, Kroatië, Bosnië en Herzegovina, Servië, Montenegro, Noord-Macedonië en Albanië, en dan Griekenland.", "Zoom in voor de dwergstaten: San Marino en Vaticaanstad liggen in Italië, Monaco aan de Franse kust, Liechtenstein tussen Zwitserland en Oostenrijk, Andorra tussen Frankrijk en Spanje."], "faq": [["Hoeveel landen staan er op de kaart van Europa?", "46, waaronder Rusland, Turkije en Cyprus, en dwergstaten zoals Vaticaanstad en Monaco."], ["Wat zijn de kleinste landen van Europa?", "Vaticaanstad, Monaco, San Marino, Liechtenstein, Malta en Andorra. Op de kaart hebben ze een cirkeltje dat je kunt aantikken."], ["Kan ik de namen ook typen?", "Ja: bij Moeilijk licht een land op en typ je de naam, met suggesties terwijl je typt."]]},
    "mapquiz-africa": {"intro": "Speel de Afrika-topografiequiz gratis: tik alle 54 landen van Afrika aan op de kaart, van Algerije, het grootste land, tot de eilandstaten Seychellen, Mauritius en Kaapverdië. De levels beginnen met de grootste landen en gaan door naar de kleine. Bij Moeilijk licht een land op en typ je de naam.", "howTo": ["De kaart toont Afrika. Boven de kaart verschijnt de naam van een land: tik dat land aan. Je hebt 3 tikken per land.", "Elk level heeft 10 landen: vind er 8 om het level te halen. De eerste levels gebruiken de grootste landen, de latere de kleine.", "Zoom in met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Piepkleine landen hebben een cirkeltje dat je kunt aantikken.", "Moeilijk: een land licht op en jij typt de naam. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Gebruik de kusten: aan de Middellandse Zee liggen Marokko, Algerije, Tunesië, Libië en Egypte; de Hoorn van Afrika bestaat uit Eritrea, Djibouti en Somalië.", "West-Afrika heeft de meeste kleine landen vlak naast elkaar: volg de kust van Senegal en Gambia tot Nigeria en Kameroen.", "Zes landen zijn eilanden: Kaapverdië, Sao Tomé en Principe, Comoren, Madagaskar, Mauritius en de Seychellen."], "faq": [["Hoeveel landen heeft Afrika?", "54, en ze staan allemaal op deze kaart."], ["Wat is het grootste land van Afrika?", "Algerije, gevolgd door Congo-Kinshasa en Soedan."], ["Welk Afrikaans land ligt binnen een ander land?", "Lesotho wordt helemaal omsloten door Zuid-Afrika, en Gambia wordt op de kust na omsloten door Senegal."]]},
    "mapquiz-asia": {"intro": "Speel de Azië-topografiequiz gratis: tik de 48 landen van Azië aan op de kaart, van Turkije en het Midden-Oosten tot China, India, Japan en Indonesië, plus kleine landen zoals Singapore, Bahrein en de Maldiven. Haal levels van 10 landen of typ de namen bij Moeilijk.", "howTo": ["De kaart toont Azië. Boven de kaart verschijnt de naam van een land: tik dat land aan. Je hebt 3 tikken per land.", "Elk level heeft 10 landen: vind er 8 om het level te halen. De eerste levels gebruiken de grootste landen, de latere de kleine.", "Zoom in met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Piepkleine landen hebben een cirkeltje dat je kunt aantikken.", "Moeilijk: een land licht op en jij typt de naam. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Gebruik China, India en Rusland als ankerpunten en vul daarna de landen eromheen in.", "De vijf “-stans” van Centraal-Azië liggen bij elkaar ten noorden van Afghanistan: Kazachstan, Oezbekistan, Turkmenistan, Kirgizië en Tadzjikistan.", "Zuidoost-Azië bestaat vooral uit schiereilanden en eilanden: Myanmar, Thailand, Laos, Cambodja en Vietnam op het vasteland; Maleisië, Indonesië, de Filipijnen, Brunei, Singapore en Oost-Timor in zee."], "faq": [["Hoeveel landen staan er op de kaart van Azië?", "48, waaronder Rusland en Turkije, die deels in Europa liggen."], ["Wat zijn de kleinste landen van Azië?", "De Maldiven, Singapore en Bahrein; zoom in en tik op hun cirkeltjes."], ["Is er ook een kaart van het Midden-Oosten?", "Ja, het Midden-Oosten heeft een eigen kaart met 16 landen."]]},
    "mapquiz-middle-east": {"intro": "Speel de Topografie quiz over het Midden-Oosten gratis: tik op de kaart de 16 landen van het Midden-Oosten aan, van Egypte en Turkije tot Iran, Saudi-Arabië, Jemen en de Golfstaten. Het is een compacte kaart, ideaal om in een paar minuten uit te spelen, en in de modus Moeilijk typ je elke naam zelf.", "howTo": ["De kaart toont het Midden-Oosten. Boven de kaart verschijnt de naam van een land: tik dat land aan. Je hebt 3 tikken per land.", "Elk level heeft 10 landen: vind er 8 om het level te halen. De eerste levels gebruiken de grootste landen, later komen de kleine.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Piepkleine landen hebben een cirkel die je kunt aantikken.", "Moeilijk: een land licht op en je typt de naam. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Begin met de grote vier: Saudi-Arabië, Iran, Egypte en Turkije.", "Rond de Golf, van noord naar zuid: Koeweit, Bahrein (een eiland, zoom in), Qatar, de Verenigde Arabische Emiraten en Oman.", "Langs de Middellandse Zeekust, van noord naar zuid: Syrië, Libanon en Palestina, met Jordanië landinwaarts."], "faq": [["Welke landen staan op de kaart van het Midden-Oosten?", "Bahrein, Cyprus, Egypte, Iran, Irak, Jordanië, Koeweit, Libanon, Oman, Palestina, Qatar, Saudi-Arabië, Syrië, Turkije, de Verenigde Arabische Emiraten en Jemen."], ["Welk land is het kleinst?", "Bahrein, een eiland in de Golf. Het heeft een cirkel die je kunt aantikken."], ["Hoe lang duurt een level?", "Ongeveer een minuut: 10 landen, 3 tikken per land."]]},
    "mapquiz-north-america": {"intro": "Speel de Topografie quiz over Noord-Amerika gratis: tik op de kaart de 23 landen van Noord-Amerika aan: Canada, de Verenigde Staten en Mexico, de zeven landen van Midden-Amerika en de eilandstaten van het Caribisch gebied. Zoom in op de kleine eilanden, speel levels van 10 landen of typ de namen in de modus Moeilijk.", "howTo": ["De kaart toont Noord-Amerika. Boven de kaart verschijnt de naam van een land: tik dat land aan. Je hebt 3 tikken per land.", "Elk level heeft 10 landen: vind er 8 om het level te halen. De eerste levels gebruiken de grootste landen, later komen de kleine.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Piepkleine landen hebben een cirkel die je kunt aantikken.", "Moeilijk: een land licht op en je typt de naam. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Canada, de Verenigde Staten en Mexico zijn makkelijk; de uitdaging zit in Midden-Amerika en het Caribisch gebied.", "Midden-Amerika loopt van Guatemala en Belize tot aan Panama.", "De Caribische eilanden zijn piepklein op deze kaart: zoom in, of speel de kaart van Midden-Amerika en het Caribisch gebied voor een close-up."], "faq": [["Hoeveel landen liggen er in Noord-Amerika?", "23 onafhankelijke landen, van Canada tot Trinidad en Tobago."], ["Hoort Midden-Amerika bij Noord-Amerika?", "Ja, samen met de Caribische eilanden."], ["Staat Groenland op de kaart?", "Het is te zien, maar wordt niet gevraagd, omdat het deel uitmaakt van het Koninkrijk Denemarken."]]},
    "mapquiz-central-america": {"intro": "Speel de Topografie quiz over Midden-Amerika en het Caribisch gebied gratis: tik op een ingezoomde kaart de 7 landen van Midden-Amerika en de 13 eilandstaten van het Caribisch gebied aan, van Guatemala tot Panama en van de Bahama’s tot Trinidad en Tobago.", "howTo": ["De kaart toont Midden-Amerika en het Caribisch gebied. Boven de kaart verschijnt de naam van een land: tik dat land aan. Je hebt 3 tikken per land.", "Elk level heeft 10 landen: vind er 8 om het level te halen. De eerste levels gebruiken de grootste landen, later komen de kleine.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Piepkleine landen hebben een cirkel die je kunt aantikken.", "Moeilijk: een land licht op en je typt de naam. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Midden-Amerika van noord naar zuid: Guatemala en Belize, El Salvador en Honduras, Nicaragua, Costa Rica, Panama.", "Eerst de grote eilanden: Cuba, Jamaica en Hispaniola, dat Haïti (west) en de Dominicaanse Republiek (oost) delen.", "De kleine eilanden vormen een keten naar het zuidoosten: Saint Kitts en Nevis, Antigua en Barbuda, Dominica, Saint Lucia, Saint Vincent en de Grenadines en Grenada, met Barbados verder naar het oosten en Trinidad en Tobago vlak bij Venezuela."], "faq": [["Hoeveel landen liggen er in Midden-Amerika?", "7: Belize, Costa Rica, El Salvador, Guatemala, Honduras, Nicaragua en Panama."], ["Hoeveel Caribische eilandstaten zijn er?", "13 onafhankelijke eilandstaten, allemaal te vinden op deze kaart."], ["Wat is het grootste Caribische land?", "Cuba."]]},
    "mapquiz-south-america": {"intro": "Speel de Topografie quiz over Zuid-Amerika gratis: tik op de kaart de 12 landen van Zuid-Amerika aan, van Colombia en Venezuela in het noorden tot Chili en Argentinië in het zuiden. Je leert het snel, en in de modus Moeilijk typ je elke naam zelf.", "howTo": ["De kaart toont Zuid-Amerika. Boven de kaart verschijnt de naam van een land: tik dat land aan. Je hebt 3 tikken per land.", "Elk level heeft 10 landen: vind er 8 om het level te halen. De eerste levels gebruiken de grootste landen, later komen de kleine.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Piepkleine landen hebben een cirkel die je kunt aantikken.", "Moeilijk: een land licht op en je typt de naam. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Langs de westkust: Colombia, Ecuador, Peru, Chili.", "Langs de noordkust, van west naar oost: Venezuela, Guyana, Suriname (Frans-Guyana, ernaast, hoort bij Frankrijk).", "Bolivia en Paraguay zijn de twee landen zonder kust; Uruguay ligt tussen Brazilië en Argentinië."], "faq": [["Hoeveel landen liggen er in Zuid-Amerika?", "12 onafhankelijke landen. Frans-Guyana is een overzees gebiedsdeel van Frankrijk."], ["Welk land is het grootst?", "Brazilië, dat ongeveer de helft van het continent beslaat."], ["Welke landen hebben geen zeekust?", "Bolivia en Paraguay."]]},
    "mapquiz-oceania": {"intro": "Speel de Topografie quiz over Oceanië gratis: tik op de kaart Australië, Nieuw-Zeeland, Papoea-Nieuw-Guinea en de eilandstaten van de Stille Oceaan aan, van Palau en Micronesia tot Fiji, Samoa, Tonga en Kiribati. De meeste zijn piepklein, dus zoom in en tik op de cirkels.", "howTo": ["De kaart toont Oceanië. Boven de kaart verschijnt de naam van een land: tik dat land aan. Je hebt 3 tikken per land.", "Elk level heeft 10 landen: vind er 8 om het level te halen. De eerste levels gebruiken de grootste landen, later komen de kleine.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Piepkleine landen hebben een cirkel die je kunt aantikken.", "Moeilijk: een land licht op en je typt de naam. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Australië, Nieuw-Zeeland en Papoea-Nieuw-Guinea zijn makkelijk; de rest zijn eilanden.", "Ten noorden van de evenaar: Palau, Micronesia, de Marshalleilanden en Nauru.", "Ten zuidoosten van Papoea-Nieuw-Guinea: de Salomonseilanden, Vanuatu, Fiji, en verder naar het oosten Tonga en Samoa."], "faq": [["Hoeveel landen staan er op de kaart van Oceanië?", "13: Australië, Fiji, Kiribati, de Marshalleilanden, Micronesia, Nauru, Nieuw-Zeeland, Palau, Papoea-Nieuw-Guinea, Samoa, de Salomonseilanden, Tonga en Vanuatu."], ["Waarom zijn sommige landen cirkels?", "Het zijn eilanden die op deze schaal te klein zijn om te zien: tik op de cirkel of zoom in."], ["Is het moeilijk?", "De eilandstaten wel: gebruik Leer het me om het gebied te zien."]]},
    "mapquiz-us-states": {"intro": "Speel de quiz over de 50 staten van Amerika gratis: tik elke staat van de VS aan op de kaart, van grote staten als Texas en Californië tot het kleine Rhode Island en Delaware. Alaska en Hawaï staan in hun eigen hoekje. Haal levels van 10, of kies Moeilijk en typ de naam van de staat die oplicht.", "howTo": ["Boven de kaart verschijnt de naam van een staat: tik hem aan. Je hebt 3 pogingen per staat, en na een foute tik zie je welke staat je hebt geraakt.", "Elk level heeft er 10: vind er 8 om het te halen. De eerste levels gebruiken de grootste staten, latere de kleine, tot je alle 50 kent.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Hele kleine staten hebben een cirkeltje dat je kunt aantikken.", "Alaska en Hawaï staan linksonder in de hoek, zoals op de meeste kaarten van de VS.", "Moeilijk: een staat licht op en jij typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Begin met de staten met een duidelijke vorm: Florida, Texas, Californië, Michigan en Maine herken je zo.", "Leer de rechthoeken van het westen in rijen: Washington, Oregon, Idaho, Montana; daarna Nevada, Utah, Wyoming, Colorado.", "Nieuw-Engeland is piepklein: zoom in voor Connecticut, Rhode Island, Massachusetts, Vermont en New Hampshire."], "faq": [["Hoeveel staten staan er op de kaart?", "Alle 50. Washington, D.C. is een federaal district en geen staat, dus daar wordt niet naar gevraagd."], ["Welke staat is de grootste? En de kleinste?", "Alaska is de grootste, Rhode Island de kleinste."], ["Waar liggen Alaska en Hawaï?", "Linksonder in de hoek, kleiner getekend en dichterbij, zoals op de meeste kaarten van de VS."]]},
    "mapquiz-es-provinces": {"intro": "Speel de quiz over de provincies van Spanje gratis: tik alle 50 provincies van Spanje aan op de kaart, van A Coruña en Girona tot Cádiz en de Canarische Eilanden. De levels beginnen met de grootste provincies en gaan dan door naar de kleine; op Moeilijk licht een provincie op en typ jij de naam.", "howTo": ["Boven de kaart verschijnt de naam van een provincie: tik hem aan. Je hebt 3 pogingen per provincie, en na een foute tik zie je welke je hebt geraakt.", "Elk level heeft er 10: vind er 8 om het te halen. De eerste levels gebruiken de grootste provincies, latere de kleine, tot je alle 50 kent.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Hele kleine provincies hebben een cirkeltje dat je kunt aantikken.", "De Canarische Eilanden staan in een kader linksonder.", "Moeilijk: een provincie licht op en jij typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Leer eerst de kust: de provincies aan zee vormen een ring om de provincies in het binnenland.", "Groepeer ze per autonome gemeenschap: Andalusië heeft 8 provincies, Castilië en León 9, Catalonië 4 en Galicië 4.", "De Canarische Eilanden (Las Palmas en Santa Cruz de Tenerife) staan in het kader linksonder."], "faq": [["Hoeveel provincies heeft Spanje?", "50, plus de autonome steden Ceuta en Melilla, die niet op deze kaart staan."], ["Welke provincie is de grootste? En de kleinste?", "Badajoz is de grootste, Gipuzkoa de kleinste."], ["Waar liggen de Canarische Eilanden?", "In het kader linksonder, op dezelfde schaal als het vasteland."]]},
    "mapquiz-tr-provinces": {"intro": "Speel de Turkije-kaartquiz gratis: tik alle 81 provincies van Turkije aan op de kaart, van Edirne in het westen tot Hakkari in het oosten. De eerste levels gebruiken de grootste provincies, zoals Konya en Sivas; later komen de kleine aan bod; op Moeilijk licht een provincie op en typ jij de naam.", "howTo": ["Boven de kaart verschijnt de naam van een provincie: tik hem aan. Je hebt 3 pogingen per provincie, en na een foute tik zie je welke je hebt geraakt.", "Elk level heeft er 10: vind er 8 om het te halen. De eerste levels gebruiken de grootste provincies, latere de kleine, tot je alle 81 kent.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Hele kleine provincies hebben een cirkeltje dat je kunt aantikken.", "Moeilijk: een provincie licht op en jij typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Gebruik de kusten: de provincies aan de Zwarte Zee in het noorden, de Egeïsche Zee in het westen en de Middellandse Zee in het zuiden.", "Zoek houvast bij de grote steden: İstanbul, Ankara, İzmir, Bursa en Antalya.", "In het oosten liggen veel middelgrote provincies dicht bij elkaar: leer ze rond het Vanmeer."], "faq": [["Hoeveel provincies heeft Turkije?", "81."], ["Welke provincie is de grootste? En de kleinste?", "Konya is de grootste, Yalova de kleinste."], ["Kan ik de namen typen?", "Ja, op Moeilijk: een provincie licht op en jij typt de naam."]]},
    "mapquiz-br-states": {"intro": "Speel de quiz over de staten van Brazilië gratis: tik de 26 staten en het Federaal District van Brazilië aan op de kaart, van het enorme Amazonas en Pará tot het kleine Sergipe en Alagoas. Haal levels van 10, of kies Moeilijk en typ de naam van de staat die oplicht.", "howTo": ["Boven de kaart verschijnt de naam van een staat: tik hem aan. Je hebt 3 pogingen per staat, en na een foute tik zie je welke staat je hebt geraakt.", "Elk level heeft er 10: vind er 8 om het te halen. De eerste levels gebruiken de grootste staten, latere de kleine, tot je alle 27 kent.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Hele kleine staten hebben een cirkeltje dat je kunt aantikken.", "Moeilijk: een staat licht op en jij typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Begin met de reuzen: Amazonas, Pará, Mato Grosso en Minas Gerais.", "Het noordoosten heeft negen staten langs de kust: leer ze van Maranhão tot en met Bahia.", "Het Federaal District is het kleine vierkantje rond Brasília, binnen Goiás."], "faq": [["Hoeveel staten heeft Brazilië?", "26 staten plus het Federaal District: 27 plekken op deze kaart."], ["Welke staat is de grootste? En de kleinste?", "Amazonas is de grootste, Sergipe de kleinste staat."], ["Waar ligt Brasília?", "In het Federaal District, het kleine gebied dat door Goiás wordt omsloten."]]},
    "mapquiz-fr-departments": {"intro": "Speel de quiz over de departementen van Frankrijk gratis: tik op de kaart alle 96 departementen van Frankrijk op het vasteland en Corsica aan, van Nord en Finistère tot de Alpes-Maritimes en Corse-du-Sud. De eerste levels gebruiken de grootste departementen, latere levels de kleine rond Parijs. Op Moeilijk licht een departement op en typ je de naam.", "howTo": ["Boven de kaart verschijnt de naam van een departement: tik het aan. Je hebt 3 pogingen per departement en na een foute tik zie je welk departement je raakte.", "Elk level heeft er 10: vind er 8 om het te halen. Vroege levels gebruiken de grootste, latere de kleine, tot je alle 96 kent.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Heel kleine departementen hebben een cirkel die je kunt aantikken.", "Moeilijk: een departement licht op en je typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Leer eerst de kust en de grenzen en vul daarna het midden in.", "De departementen rond Parijs zijn piepklein: zoom in voor Parijs, Hauts-de-Seine, Seine-Saint-Denis en Val-de-Marne.", "Veel departementen zijn naar rivieren genoemd: volg de Loire, de Seine of de Garonne."], "faq": [["Hoeveel departementen staan er op de kaart?", "96: de departementen van Frankrijk op het vasteland en Corsica. De 5 overzeese departementen staan niet op deze kaart."], ["Welk departement is het grootst? En het kleinst?", "Op het vasteland is Gironde het grootst en Parijs het kleinst."], ["Kan ik de namen intypen?", "Ja, op Moeilijk: een departement licht op en je typt de naam."]]},
    "mapquiz-de-states": {"intro": "Speel de quiz over de Duitse deelstaten gratis: tik op de kaart alle 16 deelstaten van Duitsland aan, van Sleeswijk-Holstein in het noorden tot Beieren in het zuiden, plus de drie stadstaten Berlijn, Hamburg en Bremen. Een kaart die je snel leert. Schakel daarna over op Moeilijk en typ elke naam.", "howTo": ["Boven de kaart verschijnt de naam van een deelstaat: tik hem aan. Je hebt 3 pogingen per deelstaat en na een foute tik zie je welke je raakte.", "Elk level heeft er 10: vind er 8 om het te halen. Vroege levels gebruiken de grootste, latere de kleine, tot je alle 16 kent.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Heel kleine deelstaten hebben een cirkel die je kunt aantikken.", "Moeilijk: een deelstaat licht op en je typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Beieren en Baden-Württemberg delen het zuiden; Nedersaksen is de grote deelstaat in het noordwesten.", "De drie stadstaten zijn klein: Berlijn ligt midden in Brandenburg, Hamburg en Bremen liggen in het noorden.", "Saarland is de kleine deelstaat aan de Franse grens."], "faq": [["Hoeveel deelstaten heeft Duitsland?", "16."], ["Welke deelstaat is het grootst? En het kleinst?", "Beieren is de grootste, Bremen de kleinste."], ["Welke deelstaten zijn steden?", "Berlijn, Hamburg en Bremen."]]},
    "mapquiz-it-regions": {"intro": "Speel de quiz over de regio's van Italië gratis: tik op de kaart alle 20 regio's van Italië aan, van Valle d'Aosta en Lombardije in het noorden tot Sicilië en Sardinië. Een kaart die je snel leert. Schakel daarna over op Moeilijk en typ de naam van elke regio die oplicht.", "howTo": ["Boven de kaart verschijnt de naam van een regio: tik hem aan. Je hebt 3 pogingen per regio en na een foute tik zie je welke je raakte.", "Elk level heeft er 10: vind er 8 om het te halen. Vroege levels gebruiken de grootste, latere de kleine, tot je alle 20 kent.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Heel kleine regio's hebben een cirkel die je kunt aantikken.", "Moeilijk: een regio licht op en je typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Leer de laars van boven naar beneden: eerst het noorden, dan het midden (Toscane, Umbrië, Marche, Lazio) en dan het zuiden.", "De twee grote eilanden zijn regio's op zich: Sicilië en Sardinië.", "Kleine regio's: Valle d'Aosta, Molise en Ligurië. Zoom in als dat nodig is."], "faq": [["Hoeveel regio's heeft Italië?", "20."], ["Welke regio is het grootst? En het kleinst?", "Sicilië is de grootste, Valle d'Aosta de kleinste."], ["Kan ik de namen intypen?", "Ja, op Moeilijk: een regio licht op en je typt de naam."]]},
    "mapquiz-pl-voivodeships": {"intro": "Speel de quiz over de Poolse woiwodschappen gratis: tik op de kaart alle 16 woiwodschappen van Polen aan, van West-Pommeren en Pommeren aan de Oostzee tot Klein-Polen en Subkarpaten in het zuiden. Een kaart die je snel leert. Schakel daarna over op Moeilijk en typ elke naam.", "howTo": ["Boven de kaart verschijnt de naam van een woiwodschap: tik het aan. Je hebt 3 pogingen per woiwodschap en na een foute tik zie je welke je raakte.", "Elk level heeft er 10: vind er 8 om het te halen. Vroege levels gebruiken de grootste, latere de kleine, tot je alle 16 kent.", "Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Heel kleine woiwodschappen hebben een cirkel die je kunt aantikken.", "Moeilijk: een woiwodschap licht op en je typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."], "tips": ["Aan de Oostzeekust liggen West-Pommeren, Pommeren en Ermland-Mazurië.", "Mazovië, rond Warschau, is het grootste en ligt in het midden-oosten van de kaart.", "In het zuiden, van west naar oost: Neder-Silezië, Opole, Silezië, Klein-Polen en Subkarpaten."], "faq": [["Hoeveel woiwodschappen heeft Polen?", "16."], ["Welk woiwodschap is het grootst? En het kleinst?", "Mazovië is het grootste, Opole het kleinste."], ["Kan ik de namen intypen?", "Ja, op Moeilijk: een woiwodschap licht op en je typt de naam."]]},
    "flags-capitals": {"intro": "Speel de hoofdsteden-quiz gratis: er verschijnt een land met de vlag en jij noemt de hoofdstad, van Parijs en Tokio tot Ouagadougou en Ulaanbaatar. Makkelijk en Gemiddeld geven 4 keuzes, op Moeilijk typ je de hoofdstad zelf, en elk level van 10 brengt minder bekende landen.", "howTo": ["Er verschijnt een land met de vlag: noem de hoofdstad. Makkelijk en Gemiddeld geven 4 keuzes; op Moeilijk typ je hem, met suggesties terwijl je typt.", "Elk level heeft 10 landen van over de hele wereld: heb er 8 goed om het te halen en het volgende te ontgrendelen. Vroege levels gebruiken de bekendste landen, latere de moeilijkere.", "Drie fouten en het level is voorbij. Je level wordt bewaard, dus je kunt later verdergaan.", "Leer het me geeft de eerste letter van de hoofdstad en haalt bij 4 keuzes twee foute antwoorden weg."], "tips": ["Leer de hoofdsteden die niet de grootste stad zijn: Canberra (niet Sydney), Ottawa (niet Toronto), Brasília (niet Rio de Janeiro), Ankara (niet Istanbul), Abuja (niet Lagos).", "Veel hoofdsteden delen de naam van het land: Mexico-Stad, Guatemala-Stad, Panama-Stad, Koeweit-Stad, Singapore, Monaco.", "Leer per regio: begin met Europa (probeer de hoofdsteden-quiz van Europa), dan Zuid-Amerika en daarna Afrika."], "faq": [["Hoeveel hoofdsteden zijn er?", "Eén voor elk van de 194 landen in de quiz. Een paar landen hebben er meer dan één en de quiz accepteert ook de andere namen."], ["Kan ik de namen in mijn eigen taal typen?", "Ja: typ de hoofdstad in je eigen taal of in het Engels. Gangbare spellingen werken ook."], ["Is er een versie alleen voor Europa?", "Ja, de hoofdsteden-quiz van Europa vraagt alleen naar Europese landen."]]},
    "flags-capitals-europe": {"intro": "Speel de quiz over hoofdsteden van Europa gratis: er verschijnt een Europees land met zijn vlag en jij noemt de hoofdstad, van Lissabon en Madrid tot Moskou, Reykjavik en Valletta. Makkelijk en Gemiddeld geven 4 keuzes, op Moeilijk typ je de hoofdstad zelf, en elk level van 10 brengt lastigere landen.", "howTo": ["Er verschijnt een land met zijn vlag: noem de hoofdstad. Makkelijk en Gemiddeld geven 4 keuzes; op Moeilijk typ je hem zelf, met suggesties terwijl je typt.", "Elk level heeft 10 landen uit Europa: heb er 8 goed om het te halen en het volgende level te ontgrendelen. De eerste levels gebruiken de bekendste landen, latere de lastigere.", "Na drie fouten is het level voorbij. Je level wordt bewaard, dus je kunt later verdergaan.", "Leer het me geeft de eerste letter van de hoofdstad en haalt bij 4 keuzes twee foute antwoorden weg."], "tips": ["De lastige: de hoofdstad van Zwitserland is Bern, van Turkije Ankara, van Malta Valletta en van Liechtenstein Vaduz.", "Koppel buren aan elkaar: Bratislava en Wenen zijn de dichtstbijzijnde hoofdsteden van Europa, nog geen 55 km van elkaar.", "De Baltische hoofdsteden van noord naar zuid: Tallinn, Riga, Vilnius."], "faq": [["Welke landen zitten in de Europa-quiz?", "De landen van Europa plus Turkije en Rusland, zoals de meeste quizzen ze rekenen."], ["Wat is de hoofdstad van Zwitserland?", "Bern."], ["Kan ik de namen typen?", "Ja, op Moeilijk: typ de hoofdstad, met suggesties terwijl je typt."]]},
    "wordsearch-kids": {
      intro:
        "Een gratis woordzoeker voor kinderen, met grote letters, korte alledaagse woorden en bij elk woord een plaatje. Zo weten ook beginnende lezers waar ze naar moeten zoeken. Thema’s zijn onder andere huisdieren, boerderijdieren, fruit, speelgoed, kleuren en voertuigen.",
      howTo: [
        "Kijk naar de woorden onderaan. Bij elk woord staat een plaatje als hulp.",
        "Zoek het woord tussen de letters en veeg met je vinger eroverheen, of tik op de eerste en dan op de laatste letter.",
        "Heb je een woord gevonden? Dan licht het op en wordt het van de lijst doorgestreept. Vind ze allemaal om te winnen!",
        "Bij 6 × 6 zitten 4 woorden verstopt die alleen van links naar rechts lopen. Bij 8 × 8 zitten 6 woorden verstopt die horizontaal en verticaal lopen.",
        "Kom je er niet uit? Tik op Leer het me en Hops de schildpad laat zien waar een woord begint.",
      ],
      tips: [
        "Begin met het raster van 6 × 6 en probeer 8 × 8 als het makkelijk gaat.",
        "Zoek eerst de beginletter van een woord en kijk dan naar de letters ernaast.",
        "Zeg elk woord hardop en wijs het plaatje aan voordat je het gaat zoeken.",
        "Voor volwassenen: laat je kind zelf slepen en help door de woorden samen te lezen.",
      ],
      faq: [
        ["Voor welke leeftijd is deze woordzoeker?", "Voor kinderen die leren lezen, ongeveer van 5 tot 9 jaar. Het raster van 6 × 6 past bij beginners en 8 × 8 is net wat uitdagender."],
        ["Hebben kinderen een account nodig?", "Nee. Je speelt meteen in de browser, zonder iets te downloaden en zonder je aan te melden."],
        ["Kunnen kinderen op een tablet of telefoon spelen?", "Ja. Het raster is gemaakt voor aanraking, met grote letters waar je makkelijk overheen kunt slepen."],
        ["Welke thema’s zijn er?", "Huisdieren, boerderijdieren, de dierentuin, de zee, fruit, eten, speelgoed, kleuren, beestjes, de lucht en voertuigen, in acht talen."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Woordzoekers voor Valentijnsdag, gratis in je browser: vind liefdeswoorden, een date night, chocolaatjes en liefdesbriefjes, elke letter op een snoephartje. Vier woordenlijsten, rasters in Makkelijk, Gemiddeld en Moeilijk en bij elk spel een nieuwe puzzel.",
      howTo: ["Kies Makkelijk, Gemiddeld of Moeilijk: grotere rasters verstoppen meer woorden in meer richtingen.", "Sleep over de letters van een woord uit de lijst (of tik op de eerste en de laatste letter).", "Vind alle woorden om de puzzel af te maken; Hint laat zien waar een woord begint."],
      tips: ["Zoek eerst naar zeldzame letters: een Y, een K of een dubbele letter springt eruit.", "Lange woorden zie je makkelijker dan korte.", "Bij Moeilijk lopen woorden ook achterstevoren en schuin: kijk in alle richtingen."],
      faq: [["Is de woordzoeker voor Valentijnsdag gratis?", "Ja. Je speelt gratis in je browser op telefoon, tablet of computer, zonder download en zonder uitprinten."], ["Kunnen we hem samen spelen?", "Ja. Ga naast elkaar zitten en zoek om de beurt woorden: de één ziet een woord, de ander sleept het."]],
    },
    "crossword-valentine": {
      intro:
        "Gratis kruiswoordpuzzels voor Valentijnsdag met aanwijzingen over Cupido, rozen, chocolade, liefdesbrieven en lieve koosnaampjes. Elke ronde bouwt een nieuw raster uit zo’n 40 Valentijnswoorden, op een liefdesbrief van kantpapier. Kies Makkelijk, Gemiddeld of Moeilijk, tik op een vakje en typ.",
      howTo: ["Kies Makkelijk (5 woorden), Gemiddeld (8) of Moeilijk (12).", "Tik op een vakje om een woord te kiezen en de aanwijzing te lezen; tik nog een keer om te wisselen tussen horizontaal en verticaal.", "Typ het antwoord. Vul alle woorden in om de puzzel op te lossen; Hint toont één letter als je vastzit."],
      tips: ["Begin met de korte woorden: die geven je letters voor de lange.", "Veel aanwijzingen gaan over koosnaampjes en cadeaus: denk aan wat in een kaartje of een doos chocolade zit.", "Leer het me wijst de aanwijzing aan die je nu het makkelijkst kunt oplossen."],
      faq: [["Is de kruiswoordpuzzel voor Valentijnsdag gratis?", "Ja. Je speelt gratis in je browser, zonder account en zonder download, op telefoon en computer."], ["Kunnen koppels hem samen oplossen?", "Ja. De één leest de aanwijzingen voor en de ander typt, of wissel na elk woord."], ["Krijg ik elke keer een nieuwe puzzel?", "Ja. Elke ronde kiest woorden uit de Valentijnslijst en bouwt een nieuw raster."]],
    },
    "mapquiz-nl-provinces": {"intro":"Speel de quiz over de provincies van Nederland gratis: tik op de kaart alle 12 provincies aan, van Groningen en Friesland in het noorden tot Zeeland en Limburg in het zuiden. Ideaal om de topografie van Nederland te oefenen. Een kaart die je snel leert. Schakel daarna over op Moeilijk en typ elke naam.","howTo":["Boven de kaart verschijnt de naam van een provincie: tik die aan. Je hebt 3 pogingen per provincie en na een foute tik zie je welke je raakte.","Elk level is een groep provincies: vind er genoeg om het te halen. Vroege levels gebruiken de grootste, latere de kleine, tot je alle 12 kent.","Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Heel kleine provincies hebben een cirkel die je kunt aantikken.","Moeilijk: een provincie licht op en je typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."],"tips":["In het noorden liggen Friesland, Groningen en Drenthe.","Flevoland, midden op de kaart, is aan het water onttrokken en sinds 1986 een provincie.","In het zuiden, van west naar oost: Zeeland, Noord-Brabant en Limburg."],"faq":[["Hoeveel provincies heeft Nederland?","12."],["Welke provincie is de grootste? En de kleinste?","Friesland is de grootste (met water erbij), Utrecht de kleinste."],["Kan ik de namen intypen?","Ja, op Moeilijk: een provincie licht op en je typt de naam."]]},
    "mapquiz-se-counties": {"intro":"Speel de quiz over de Zweedse provincies gratis: tik op de kaart alle 21 provincies (län) van Zweden aan, van Norrbotten in het hoge noorden tot Skåne in het zuiden, plus het eiland Gotland. Een kaart die je snel leert. Schakel daarna over op Moeilijk en typ elke naam.","howTo":["Boven de kaart verschijnt de naam van een provincie: tik die aan. Je hebt 3 pogingen per provincie en na een foute tik zie je welke je raakte.","Elk level heeft er 10: vind er 8 om het te halen. Vroege levels gebruiken de grootste, latere de kleine, tot je alle 21 kent.","Zoom met twee vingers, het muiswiel of + en −, en sleep om te verschuiven. Heel kleine provincies hebben een cirkel die je kunt aantikken.","Moeilijk: een provincie licht op en je typt de naam, met suggesties terwijl je typt. Leer het me tekent een ring om het gebied waar je moet zoeken."],"tips":["Langs de kust van de Botnische Golf, van noord naar zuid: Norrbotten, Västerbotten, Västernorrland en Gävleborg.","Gotland is het eiland midden in de Oostzee, ten oosten van het vasteland.","Aan de westkust, van zuid naar noord: Skåne, Halland en Västra Götaland."],"faq":[["Hoeveel provincies heeft Zweden?","21."],["Welke provincie is de grootste? En de kleinste?","Norrbotten is de grootste, Blekinge de kleinste."],["Kan ik de namen intypen?","Ja, op Moeilijk: een provincie licht op en je typt de naam."]]},
    "klaverjassen-amsterdam": {"intro": "Speel gratis Amsterdams klaverjassen online: gaat je maat, dan hoef je niet te troeven en kun je een kaart wegdoen of punten en roem bijleggen. Hops is je maat tegen Pip en Shelly. Verder is het gewoon klaverjassen: troef boer, nel, aas, tien, roem in de slag, nat en pit, en een boom van 16 potjes.", "howTo": ["Hetzelfde spel als gewoon klaverjassen: 32 kaarten, twee teams, 8 slagen per potje en 16 potjes.", "Het verschil: kun je niet bekennen en heeft je maat de slag, dan mag je elke kaart bijspelen. Anders moet je troeven, en overtroeven als dat kan.", "Wordt er troef gevraagd, dan moet je altijd hoger als dat kan. Ondertroeven alleen als je niets anders hebt.", "Roem telt in de slag, het spelende team gaat nat als het niet meer dan de helft haalt, en alle 8 slagen is pit."], "tips": ["Gaat je maat? Maak gebruik van de vrijheid: leg een tien of aas op zijn slag, of een kaart die roem afmaakt.", "Bewaar je troeven voor de slagen die de tegenpartij haalt.", "Ook de tegenstanders hoeven niet te troeven op de slag van hun maat: wie niet troefde, kan nog troef hebben."], "faq": [["Wat is Amsterdams klaverjassen?", "Een manier van spelen waarbij je niet hoeft te troeven als je maat de slag al heeft. Bij Rotterdams moet je altijd troeven als je niet kunt bekennen."], ["Kan ik wisselen tussen Amsterdams en Rotterdams?", "Ja. Je kiest de regels voor elk spel; deze pagina begint op Amsterdams."], ["Kan ik Amsterdams online spelen?", "Ja. Kies Amsterdams in de tafelinstellingen als je vrienden uitnodigt."]]},
  },
  sv: {
    "colorbynumber-math": {"intro": "Spela måla efter nummer med matte gratis online: i varje ruta på bilden står ett tal, och svaret är numret på färgen. Välj plus, plus och minus eller gånger och delat, och sedan en av 25 bilder i tre storlekar. Inget att skriva ut, och bilden kollar varje svar medan du målar.", "howTo": ["Välj tal på startkortet: plus (svar upp till 10), plus och minus (upp till 19 − 9) eller gånger och delat (tabellerna upp till 9).", "Räkna ut talet i en ruta. Svaret är numret på en färg i listan bredvid bilden: välj den färgen.", "Tryck eller dra över alla rutor vars tal ger det numret. En ruta tar bara sin egen färg, så ett fel målas aldrig.", "Zooma in med två fingrar, mushjulet eller + och − tills du lätt kan läsa talen. Måla alla rutor för att göra klart bilden."], "tips": ["Välj en färg och hitta alla dess tal innan du byter: samma svar kommer igen och igen.", "Börja med Lätt (20 × 20 rutor). Svår har 48 × 48, många tal på en gång, och det du har målat sparas.", "Trycker du på en ruta med fel färg ser du talet och svaret: felet blir en ledtråd."], "faq": [["Vad är måla efter nummer med matte?", "En måla efter nummer-bild där varje ruta har ett tal i stället för en siffra. Räknar du ut det vet du vilken färg rutan ska ha."], ["Vilken årskurs passar det?", "Plus passar årskurs 1, plus och minus årskurs 2 och gånger och delat från årskurs 3. Alla kan välja vilken nivå som helst."], ["Måste jag skriva ut något?", "Nej. Det spelas i webbläsaren på mobil, surfplatta eller dator, och dina bilder sparas."]]},
    "shogi-tsume": {"intro": "Lös tsume shogi gratis: shogiproblem där du gör kungen matt på 1, 3 eller 5 drag. Varje drag du gör måste ge schack, försvararen har alla andra pjäser och det kommer ett nytt problem varje dag.", "howTo": ["Du anfaller nerifrån som sente. Hitta matten på det angivna antalet drag: matt i 3 betyder ditt drag, försvararens svar och ditt mattdrag.", "Varje drag du gör måste ge schack. Ett drag som inte är schack eller inte är lösningen spelas inte: prova ett annat.", "Försvararen svarar själv med det längsta försvaret. Den kan sätta ut varje pjäs du inte har, så räkna med mellanställningar.", "Tips visar nästa drag och varför det fungerar. Börja om ställer tillbaka pjäserna.", "Dagens problem är en matt i 3 och byts varje dag."], "tips": ["Titta först på schackar som lämnar kungen färst rutor, offer inräknade.", "Pjäser i handen är som gjorda för tsume: ett guld utsatt framför kungen är ett klassiskt slut.", "Med en utsatt bonde får du ge schack men inte matt."], "faq": [["Vad är tsume shogi?", "Ett shogiproblem: en ställning där anfallaren måste göra matt på ett bestämt antal drag och ge schack med varje drag."], ["Varför måste varje drag ge schack?", "Det är regeln i tsume shogi; den gör problemet exakt och lösningen unik."], ["Vem gör problemen?", "GameLake tar fram dem med en egen mattsökning och kontrollerar att de bara har en lösning."]]},
    "spotdiff-hard": {"intro": "Spela svåra hitta felen gratis online: varje bild gömmer nio skillnader, och några är små. En tallrik lite mindre, en kudde en nyans annorlunda, en katt som har vänt sig om. Trettio miljöer, en ny nivå varje gång och en klocka som lägger till 5 sekunder för varje fel tryck.", "howTo": ["De två bilderna står bredvid varandra (på en telefon ovanför varandra). De är likadana utom nio ändringar.", "Tryck på en skillnad i någon av bilderna. Den ringas in i båda.", "Ett fel tryck lägger till 5 sekunder, så titta innan du trycker.", "Hitta alla nio för att klara nivån. Under 2:10 ger tre stjärnor; nästa nivå är en ny bild."], "tips": ["Ta det i band: först översta tredjedelen av båda bilderna, sedan mitten, sedan nederst.", "På Svår kan en ändring vara liten: något lite mindre, en närliggande färg, något spegelvänt. Jämför konturerna, inte bara färgerna.", "Fastnat? Tryck på Hops för en ledtråd. Han ringar in området där en skillnad finns, och nivån räknas som träning."], "faq": [["Vad gör Svår svårare?", "Nio skillnader i stället för fem eller sju, mindre tryckytor och små ändringar som Lätt aldrig använder: något lite mindre, en liknande färg, något spegelvänt."], ["Upprepas nivåerna?", "Nej. Varje nivå har sitt eget frö, och de 30 miljöerna kommer i en ny ordning varje gång, med andra saker i."], ["Kan jag spela Svår mot vänner?", "Onlinerundor använder bilder från Normal så att alla spelar samma nivå. Bjud in upp till tre vänner från startkortet."]]},
    "xmasquiz-newyear": {
      intro:
        "Ett gratis nyårsquiz till festen: 40 frågor om hur världen firar nytt år (12 druvor i Spanien, 108 klockslag i Japan, krossade tallrikar i Danmark), var kalendern kommer ifrån, tur-mat och fyrverkeriernas kemi. Visa det på tv:n och spela i lag, skicka en telefon runt i rummet eller dela en länk så att upp till 8 vänner svarar på sina egna telefoner. En liten klocka på startkortet räknar ner till din egen midnatt.",
      howTo: [
        "Tryck på ett av de fyra svaren innan tidsfältet tar slut: rätt svar ger 100 poäng, plus upp till 100 för snabbhet.",
        "Efter varje fråga ser du rätt svar och en rolig fakta om traditionen.",
        "Spela själv, skicka en telefon runt i rummet i Partyläge eller välj Online så att upp till 8 personer svarar samtidigt på sina egna telefoner.",
      ],
      tips: [
        "Visa quizet på den största skärmen och spela i lag: en person trycker på det svar som laget är överens om.",
        "Börja ungefär en halvtimme före midnatt: en runda på 20 frågor tar slut precis lagom till nedräkningen.",
        "Online får alla samma fråga samtidigt, och de första som svarar rätt får en bonus.",
      ],
      faq: [
        ["Är nyårsquizet gratis?", "Ja. Det är gratis i webbläsaren på mobil, surfplatta, dator eller tv, utan nedladdning och utan konto."],
        ["Kan vi spela med vänner som inte är på festen?", "Ja. Välj Online och skicka länken: upp till 8 personer svarar på samma frågor samtidigt, var och en på sitt språk."],
        ["Var kan jag läsa frågorna och svaren?", "I vår guide med nyårsfrågor finns alla 40 med svar, redo att läsas upp."],
      ],
    },
    "bingo-newyear": {
      intro:
        "Nyårsbingo, gratis: spela online med vänner som inte kan vara med, eller kör partyspelet hemma med nummerutroparen på tv:n och utskrivbara bingobrickor. Guldkulor och midnattsblå brickor, 75 eller 90 kulor och upp till 8 spelare online.",
      howTo: [
        "Spela mot Hops och vänner på en enhet, eller välj Online och skicka länken (upp till 8 spelare).",
        "Markera numren när de ropas ut. På Lätt markerar spelet dem åt dig.",
        "Ropa Bingo när du fyllt en rad (eller hela brickan vid 90 kulor). Till festen använder du nummerutroparen på tv:n och skriver ut 6 brickor.",
      ],
      tips: [
        "På fest: visa nummerutroparen på den största skärmen och låt rösten läsa upp numren.",
        "Små priser för en rad, två rader och full bricka gör att alla håller igång till slutet.",
        "Spela en snabb runda klockan 23.45 så att vinnaren hinner koras strax före midnatt.",
      ],
      faq: [
        ["Är nyårsbingot gratis?", "Ja. Det är gratis i webbläsaren, utan pengar, registrering eller nedladdning."],
        ["Kan jag skriva ut bingobrickor till nyår?", "Ja. Öppna nummerutroparen och välj Skriv ut för att få 6 bingobrickor redo till festen."],
      ],
    },
    "wordsearch-newyear": {
      intro:
        "Ordletare med nyårstema, gratis i webbläsaren: hitta nedräkningen, konfettin, fyrverkerierna och festmaten. Fyra ordlistor (nyårsafton, fyrverkerier, nya början och festmat), rutnät för Lätt, Medel och Svår och ett nytt pussel varje spel.",
      howTo: [
        "Välj Lätt, Medel eller Svår: större rutnät gömmer fler ord i fler riktningar.",
        "Dra över bokstäverna i ett ord från listan (eller tryck på dess första och sista bokstav).",
        "Hitta alla ord för att klara pusslet. Ledtråd visar var ett ord börjar.",
      ],
      tips: [
        "Leta efter de ovanliga bokstäverna först: ett Z, ett X eller en dubbelbokstav sticker ut.",
        "Långa ord som NEDRÄKNING är lättare att få syn på än korta.",
        "På Svår går orden också bakåt och diagonalt: skanna åt alla håll.",
      ],
      faq: [
        ["Är nyårsordletaren gratis?", "Ja. Den är gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan att skriva ut något."],
        ["Passar den för barn?", "Ja. Lätt har ett litet rutnät med ord som bara går i sidled och uppifrån och ner."],
      ],
    },
    "crossword-christmas": {
      intro:
        "Gratis julkorsord med ledtrådar om tomten, renarna, julsånger, mistel och julmiddagen. Varje runda bygger ett nytt rutnät av över 40 julord, så du kan spela om och om igen. Välj Lätt, Medel eller Svår, tryck på en ruta och skriv. Du behöver inte ladda ner något.",
      howTo: [
        "Välj Lätt (5 ord), Medel (8) eller Svår (12).",
        "Tryck på en ruta för att välja ett ord och läsa ledtråden. Tryck igen för att växla mellan vågrätt och lodrätt.",
        "Skriv in svaret. Fyll i alla ord för att lösa korsordet. Ledtråd visar en bokstav om du kör fast.",
      ],
      tips: [
        "Börja med de korta orden: svar på tre eller fyra bokstäver som JUL eller SNÖ ger dig bokstäver till de långa.",
        "Ledtrådar där du fyller i ett ord (Jul, jul, strålande ___) brukar gå snabbast.",
        "Lär mig pekar ut den ledtråd som är lättast att knäcka just nu.",
      ],
      faq: [
        ["Är julkorsordet gratis?", "Ja. Det är gratis i webbläsaren, utan registrering och nedladdning, på mobiler och datorer."],
        ["Passar det för barn?", "Ja. Lätt har fem korta ord och ledtrådarna är familjevänliga, så det funkar för barn och vuxna tillsammans."],
        ["Får jag ett nytt korsord varje gång?", "Ja. Varje runda väljer ord från jullistan och bygger ett nytt rutnät."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "Gratis julpussel av åtta klassiska målningar: Bruegels Jägarna i snön, en julmarknad i Wien, Carl Larssons Julafton, skridskoåkare i Central Park, Stilla natt och fler. Välj en målning, välj Lätt, Medel eller Svår och dra bitarna på plats. Titel och konstnär visas under pusslet, och du behöver inte ladda ner något.",
      howTo: [
        "Tryck på Bild för att välja en målning och sedan en storlek: Lätt (12 bitar), Medel (35) eller Svår (63).",
        "Dra bitar från brickan till spelplanen. En bit på rätt plats snäpper fast.",
        "Lägg klart bilden för att vinna. Kanterna först är det klassiska sättet att börja.",
      ],
      tips: [
        "Sortera ut kantbitarna först och bygg ramen.",
        "Gruppera bitarna efter färg: himmel, snö, kappor, granen.",
        "På Lätt och Medel visar en svag skugga av bilden var bitarna hör hemma.",
      ],
      faq: [
        ["Är de här julmålningarna fria att använda?", "Ja. De är alla allmän egendom: konstnärerna dog för länge sedan, och bilderna kommer från museers öppna samlingar och Wikimedia Commons."],
        ["Vilka julmålningar finns det?", "Stilla natt (Viggo Johansen), Jägarna i snön (Pieter Bruegel), Julmarknad Am Hof (Carl Wenzel Zajicek), Central Park på vintern (Currier & Ives), Julafton (Carl Larsson), Avercamps skridskoåkare, Schweitzers julmarknad i Strasbourg och Tidemands norska jul."],
        ["Kan jag tävla mot en vän?", "Ja. Välj Online och skicka länken: ni bygger samma pussel samtidigt."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "Julpatiens är klassisk patiens (Klondike) i julskrud: ett grönt filtbord med snö i hörnen och kortbaksidor som ser ut som julklappar. Bygg de fyra grundhögarna från ess till kung, gratis och utan nedladdning. Lätt vänder ett kort i taget, Medel och Svår vänder tre.",
      howTo: [
        "Flytta kort till kolumnerna i växlande färger, nedåt från kung till ess.",
        "Tryck på högen för att vända kort. Flytta ess till grundhögarna och bygg varje färg upp till kung.",
        "Få alla kort till grundhögarna för att vinna. Ångra finns alltid till hands.",
      ],
      tips: [
        "Vänd de nedvända korten först, för de gömmer korten du behöver.",
        "Fyll en tom kolumn bara med en kung som du kan ha nytta av.",
        "Fastnat? Lär mig visar ett bra nästa drag.",
      ],
      faq: [
        ["Är julpatiens samma sak som vanlig patiens?", "Ja, reglerna är den klassiska patiensen. Bara bordet och kortbaksidorna har julstuk."],
        ["Är det gratis?", "Ja, gratis i webbläsaren på mobil, surfplatta och dator, utan konto."],
        ["Finns det något julspel med kort för hela familjen?", "Testa Julbingo eller Julquiz: alla spelar samtidigt, på en telefon eller online."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "Julmahjong är mahjong med brickorna staplade som en julgran, med en guldstjärna överst och röda brickkanter på en djupröd duk. Para ihop lediga brickor tills granen är kal. Varje spel går att klara, det är gratis och du behöver inte ladda ner något.",
      howTo: [
        "Tryck på två likadana brickor som är lediga: inget ovanpå och en fri sida åt vänster eller höger.",
        "Två valfria blommor passar ihop, och två valfria årstider också.",
        "Rensa hela granen för att vinna. Inga drag kvar? Blanda blandar om brickorna som finns kvar.",
      ],
      tips: [
        "Jobba uppifrån och ned i granen: de översta lagren frigör flest brickor.",
        "När tre likadana är lediga, ta paret som frigör ännu en bricka.",
        "Lätt tonar ned brickor som du inte kan ta än. Lär mig visar ett bra par.",
      ],
      faq: [
        ["Är julmahjong samma sak som vanlig mahjong?", "Ja, reglerna är desamma. Brickorna är staplade som en julgran i tre storlekar, på ett julbord."],
        ["Går alla brädor att lösa?", "Ja. Varje spel byggs baklänges från ett tomt bräde, så det går alltid att klara."],
        ["Är det gratis?", "Ja, gratis i webbläsaren på mobil, surfplatta och dator, utan konto."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "Ett gratis juligt ritspel: en person ritar ett julord (en ren, en snöglob, tomten som fastnat i skorstenen) och alla andra tävlar om att gissa det. Julcharader med penna i stället för mimik. Spela online, var och en på sin telefon, eller skicka en telefon runt bordet. 2 till 8 spelare.",
      howTo: [
        "Välj På samma telefon och skicka telefonen vidare, eller Online och skicka länken till familjen (julorden är redan valda).",
        "Den som ritar väljer ett av tre julord: lätt, medel eller svårt, för mer poäng.",
        "Alla skriver gissningar. Bokstäver på rätt plats fyller i dina luckor. Den som först skriver rätt ord vinner rundan, och den som ritar får hälften av poängen.",
      ],
      tips: [
        "Rita formen först och detaljerna sedan: en triangel och en stjärna säger redan julgran.",
        "För långa uttryck: rita delarna i ordning och låt gissarna bygga ihop meningen.",
        "Gissare: testa det mest självklara julordet först, sedan andra namn det kan gå under.",
      ],
      faq: [
        ["Hur spelar man ett juligt ritspel?", "En person ritar ett julord utan bokstäver eller siffror och de andra gissar. Här väljer spelet orden, tar tid på varje teckning och håller poängen, online eller på en telefon."],
        ["Är det som julcharader?", "Ja, men du ritar i stället för att agera. Det funkar bra för familjen, videosamtal och fester där alla inte vill resa sig upp."],
        ["Kan släkt och vänner långt bort vara med?", "Ja. Välj Online, skicka länken, så kan upp till 8 personer rita och gissa från sina egna telefoner eller datorer."],
      ],
    },
    "scramble-christmas": {
      intro:
        "Ett gratis julanagram att spela online: lista ut julord som SLÄDE, GLITTER, SNÖGUBBE och POLKAGRIS, ett blandat ord i taget. Fyra julordslistor (jul, vintersaga, julmat och tomtens verkstad), tre nivåer från Lätt till Svår och nya ord varje spel, så du behöver inte skriva ut något.",
      howTo: [
        "Välj Lätt, Medel eller Svår. Varje runda har 6 till 8 julord med samma tema, och temat är din ledtråd.",
        "Tryck på bokstäverna i rätt ordning för att stava ordet. Tryck på en placerad bokstav för att ta tillbaka den.",
        "Lös alla ord för att klara rundan. Snabba svar håller kombon igång, och en ledtråd lägger nästa bokstav åt dig.",
      ],
      tips: [
        "Leta efter vanliga ändelser först: -ARE, -NING, -AR och -ER hamnar ofta sist.",
        "Säg bokstäverna högt: när du hör dem kan ordet plötsligt dyka upp.",
        "Lätt visar första bokstaven, vilket passar yngre spelare.",
      ],
      faq: [
        ["Finns det ett julanagram att skriva ut?", "Det här spelar du på skärmen och det ger nya ord varje spel. Vill du ha en utskrivbar lista med svar finns vår guide med julanagram och 30 pussel."],
        ["Passar det barn?", "Lätt har korta julord och visar första bokstaven. Svår har långa ord som MISTEL för de vuxna."],
        ["Kan vi tävla mot varandra?", "Ja. Välj Online och skicka länken: alla löser samma ord samtidigt."],
      ],
    },
    "bingo-christmas": {
      intro:
        "Julbingo, gratis: spela online med familjen var de än är, spela mot Hops och hans vänner, eller öppna Utropare och kör julbingo hemma med utskrivbara brickor. Välj bingo med 75 bollar (amerikanskt) eller 90 bollar (brittiskt), markera numren och ropa först för varje pris.",
      howTo: [
        "Välj 75 eller 90 bollar och hur snabbt bollarna kommer.",
        "Markera numren på din bricka när de ropas ut, och gör anspråk på varje pris först: en rad, sedan hela brickan (90 bollar: en rad, två rader, full bricka).",
        "För ett spel runt bordet väljer du Utropare, skriver ut sex julbrickor och visar tavlan på tv:n.",
      ],
      tips: [
        "Låt den yngsta trycka på Nästa boll i läget Utropare: det är det roligaste jobbet.",
        "Små priser för varje rad får alla att spela vidare ända till full bricka.",
      ],
      faq: [
        ["Hur spelar man julbingo?", "Som vanlig bingo: varje spelare har en bricka, nummer dras ett i taget, och den som först fyller en rad eller hela brickan vinner det priset. Här i julfärger, online eller hemma."],
        ["Kan jag skriva ut brickor till julbingo?", "Ja. I läget Utropare trycker du på Skriv ut 6 brickor för ett ark med nya brickor, och ropar ut spelet från mobilen, surfplattan eller tv:n."],
      ],
    },
    "bingo-caller": {
      intro:
        "En gratis bingomaskin online: dra kulorna en i taget, se alla utropade nummer på en tavla, låt varje nummer läsas upp och skriv ut brickor till spelarna. Fungerar för bingo med 75 kulor (USA) och 90 kulor (Storbritannien, tombola, loto), på mobil, surfplatta, dator eller tv.",
      howTo: [
        "Välj 75 eller 90 kulor.",
        "Tryck på Nästa kula för varje nummer, eller slå på Autodragning och välj hastighet.",
        "Kontrollera vinnarens bricka mot tavlan, där alla utropade nummer är tända. Nytt spel nollställer kulorna.",
      ],
      tips: [
        "Casta skärmen till en tv så att alla ser tavlan.",
        "Slå på Läs upp så hjälper maskinen till att ropa ut numren.",
      ],
      faq: [
        ["Vad är en bingomaskin?", "Det som drar numren och ropar ut dem, förr en person med en trumma, nu ett verktyg. Den här drar numren slumpmässigt, visar tavlan och läser upp varje nummer."],
        ["Kan jag skriva ut bingobrickor gratis?", "Ja. Tryck på Skriv ut 6 kort för ett utskrivbart ark. Skriv ut igen för fler, varje bricka är unik."],
        ["Hur spelar man bingo?", "Varje spelare har en bricka med nummer. Utroparen drar kulorna en i taget och spelarna markerar numret om de har det. Den som först får en rad (eller det avtalade mönstret, eller full bricka) ropar Bingo, och brickan kontrolleras mot de dragna numren."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "En gratis ordletare med jultema att spela online: hitta julord som tomten, släden, renen, glitter och pepparkakor gömda vågrätt, lodrätt och diagonalt. Fyra ordlistor (jul, vintersaga, julmat och tomtens verkstad), tre storlekar från Lätt till Svår och ett nytt rutnät varje spel, så du slipper skriva ut något.",
      howTo: [
        "Välj Lätt, Medel eller Svår. Varje rutnät gömmer 8 till 14 julord ur ett tema.",
        "Dra över ett ord, eller tryck på dess första och sista bokstav. Orden går vågrätt, lodrätt, diagonalt och, på Svår, bakifrån.",
        "Hitta alla ord på listan för att klara spelet. Snabba fynd håller kombon igång och ger fler poäng.",
      ],
      tips: [
        "Börja med ovanliga bokstäver, de sticker ut i rutnätet.",
        "Långa ord är lättast att upptäcka tidigt, innan rutnätet fylls av markeringar.",
        "Kört fast? En ledtråd tänder första bokstaven i ett ord du inte har hittat.",
      ],
      faq: [
        ["Finns det en ordletare med jultema att skriva ut?", "Den här spelas på skärmen och gör ett nytt rutnät varje gång, så du får aldrig slut på pussel. Den är gratis på mobil, surfplatta eller dator och du behöver inte skriva ut något."],
        ["Passar den för barn?", "Lätt har korta julord på ett mindre rutnät, vilket passar yngre spelare. Svår är en riktig utmaning för vuxna."],
        ["Vilka julord finns med?", "Jul (tomte, släde, ängel, stjärna), vinter (snögubbe, istapp, vantar), julmat (glögg, risgrynsgröt, kastanjer) och tomtens verkstad (leksaker, band, Rudolf)."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "Julfilmsquiz med svar: 24 frågor om julfilmerna alla ser, från Ensam hemma och Elf till Polarexpressen, Klaus, Die Hard och Mupparnas julsaga. Fyra svarsalternativ per fråga, en klocka för bonuspoäng och ett Partyläge för familjen eller onlinespel för upp till 8.",
      howTo: [
        "Tryck på ett av de fyra svaren innan tidsstapeln tar slut: rätt svar ger 100 poäng, plus upp till 100 för fart.",
        "Efter varje fråga ser du rätt svar, ofta med en rolig fakta.",
        "Spela själv, turas om på en telefon i Partyläge, eller välj Online för upp till 8 personer som svarar samtidigt.",
      ],
      tips: [
        "Läs alla fyra svaren innan du trycker.",
        "Säg det högt: att prata igenom det väcker minnet.",
        "Vill du ha en blandning? Huvudsidan för Julquiz har alla paket.",
      ],
      faq: [
        ["Vilka är bra frågor till en julfilmsquiz?", "Vart Kevins familj flyger i Ensam hemma (Paris), vem som spelar Buddy i Elf (Will Ferrell) och vad Jesper jobbar med i Klaus (brevbärare) finns alla i quizet, med 21 frågor till."],
        ["Kan vi spela tillsammans?", "Ja: i Partyläge skickas en telefon runt bordet, och med Online kan upp till 8 personer spela från sina egna telefoner via en länk."],
        ["Är det gratis?", "Ja, gratis i webbläsaren på mobil, surfplatta eller dator, utan konto och utan nedladdning."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "Julgåtor med svar: 25 gåtor av typen ”Vem eller vad är jag?” om sådant man ser till jul, från granen och julstrumpan till snögubben, skorstenen och adventskalendern. Varje gåta har fyra svarsalternativ, så de passar både barn och vuxna.",
      howTo: [
        "Tryck på ett av de fyra svaren innan tidsstapeln tar slut: rätt svar ger 100 poäng, plus upp till 100 för fart.",
        "Efter varje fråga ser du rätt svar, ofta med en rolig fakta.",
        "Spela själv, turas om på en telefon i Partyläge, eller välj Online för upp till 8 personer som svarar samtidigt.",
      ],
      tips: [
        "Läs alla fyra svaren innan du trycker.",
        "Säg det högt: att prata igenom det väcker minnet.",
        "Vill du ha en blandning? Huvudsidan för Julquiz har alla paket.",
      ],
      faq: [
        ["Vilka julgåtor passar för barn?", "”Jag har en morot till näsa och kol till ögon, och jag försvinner när solen kommer fram” (en snögubbe) är en favorit. Här finns 25 gåtor, var och en med fyra svarsalternativ."],
        ["Kan vi spela tillsammans?", "Ja: i Partyläge skickas en telefon runt bordet, och med Online kan upp till 8 personer spela från sina egna telefoner via en länk."],
        ["Är det gratis?", "Ja, gratis i webbläsaren på mobil, surfplatta eller dator, utan konto och utan nedladdning."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "En julquiz med emojis: gissa julfilmen eller julsången utifrån tre eller fyra emojis, som ett hus, en pojke och ett flygplan för Ensam hemma. 15 pussel med fyra svarsalternativ vardera, att spela själv, på en telefon eller online med upp till 8.",
      howTo: [
        "Tryck på ett av de fyra svaren innan tidsstapeln tar slut: rätt svar ger 100 poäng, plus upp till 100 för fart.",
        "Efter varje fråga ser du rätt svar, ofta med en rolig fakta.",
        "Spela själv, turas om på en telefon i Partyläge, eller välj Online för upp till 8 personer som svarar samtidigt.",
      ],
      tips: [
        "Läs alla fyra svaren innan du trycker.",
        "Säg det högt: att prata igenom det väcker minnet.",
        "Vill du ha en blandning? Huvudsidan för Julquiz har alla paket.",
      ],
      faq: [
        ["Vad är en julquiz med emojis?", "Du ser några emojis och gissar vilken julfilm eller julsång de står för. 🔔🔔🛷 är Jingle Bells och 🏠👦🧳✈️ är Ensam hemma."],
        ["Kan vi spela tillsammans?", "Ja: i Partyläge skickas en telefon runt bordet, och med Online kan upp till 8 personer spela från sina egna telefoner via en länk."],
        ["Är det gratis?", "Ja, gratis i webbläsaren på mobil, surfplatta eller dator, utan konto och utan nedladdning."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "Patiens med tre kort (Klondike, turn 3) är klassisk patiens där du vänder tre kort åt gången från leken och bara det översta kan spelas. Det är det traditionella sättet att spela och ett rejält steg upp från ett kort i taget. Varje given här har kontrollerats av en lösare, så varje spel du startar går att vinna.",
      howTo: [
        "Flytta alla 52 korten till de fyra högarna högst upp och bygg varje färg från ess till kung.",
        "På de sju kolumnerna bygger du nedåt i omväxlande färger (en röd nia på en svart tia). Hela rader med uppvända kort kan flyttas tillsammans, och bara en kung får läggas i en tom kolumn.",
        "Tryck på leken för att vända tre kort. Bara det översta av de tre kan spelas. Spela det, så blir kortet under fritt.",
        "När leken är slut trycker du på den tomma platsen för att vända tillbaka kasthögen och gå igenom den igen, så många gånger du behöver.",
        "Medel är de snällare givarna med tre kort. Svår är de givar som tog längst tid för vår lösare att knäcka. Ångra finns alltid, och med Lär mig visar Hops ett bra drag och förklarar varför.",
      ],
      tips: [
        "Lär dig leken: när du vänder tre åt gången ser du bara vart tredje kort, så samma kort dyker upp varje varv tills du spelar ett från kasthögen. Spelar du ett enda kort därifrån ändras hela ordningen, och nya kort kommer inom räckhåll.",
        "Gör alla användbara drag på bordet innan du vänder leken. Ett kort som frigörs i en kolumn kan öppna vägen för kortet du behöver från kasthögen.",
        "Spara en tom kolumn bara när en kung är redo att läggas i den.",
        "Skicka inte hem låga kort för snabbt. En trea eller fyra på bordet kan vara den enda platsen för ett kort av andra färgen från kasthögen.",
      ],
      faq: [
        ["Vad är Klondike med tre kort?", "Det är Klondike-patiens där du vänder tre kort åt gången: varje tryck på leken vänder tre kort, och bara det översta kan spelas. Det kallas också turn 3 eller patiens med tre kort."],
        ["Är tre kort svårare än ett kort?", "Ja. Du når bara vart tredje kort varje varv, så det är mycket viktigare att planera. På GameLake har varje giv med tre kort lösts av en dator först, så det finns alltid en väg till vinst."],
        ["Hur många gånger kan jag gå igenom leken?", "Hur många gånger du vill. När leken är slut trycker du på dess plats för att vända tillbaka kasthögen."],
        ["Var kan jag spela med ett kort?", "På huvudsidan för Patiens: Lätt och Dagens pussel vänder ett kort i taget."],
      ],
    },
    "spider-4-suits": {
      intro:
        "Harpan med 4 färger är expertversionen av Harpan: alla fyra färgerna, två kortlekar och tio kolumner, och bara rader i en och samma färg kan flyttas tillsammans. Det krävs tålamod och mycket Ångra, och alla givar med 4 färger går inte att vinna, vilket gör varje seger extra skön.",
      howTo: [
        "104 kort delas ut: 54 i tio kolumner, där bara det understa kortet i varje är uppvänt, och 50 ligger kvar i leken för fem nya givar.",
        "Lägg valfritt kort på ett kort som är ett steg högre, oavsett färg. En hjärter sju kan läggas på en klöver åtta.",
        "Bara en rad i samma färg och i rätt ordning flyttas som en grupp. Blandade rader måste plockas isär ett kort i taget.",
        "Bygg en rad från kung ner till ess i en färg, så försvinner den från bordet. Rensa alla åtta rader för att vinna.",
        "Tryck på leken för att dela ut ett kort på varje kolumn (går inte om en kolumn är tom). Med nivåknapparna kan du när som helst växla mellan 1, 2 och 4 färger.",
      ],
      tips: [
        "Bygg i samma färg så fort du kan välja. En rad i en färg kan flyttas, en blandad sitter fast tills du reder ut den.",
        "Tomma kolumner är ditt bästa verktyg. Använd en för att flytta runt rader och vända nedvända kort innan du fyller den för gott.",
        "Börja med kolumnerna som har flest nedvända kort. De gömmer korten du behöver senare.",
        "Städa upp innan du delar ut en ny rad: varje utdelning lägger ett kort på varje kolumn och kan begrava en rad du var på väg att avsluta.",
        "Med 4 färger lönar det sig att testa ett upplägg och ångra om det inte leder någonstans. Ångra är obegränsat här.",
      ],
      faq: [
        ["Hur svårt är Harpan med 4 färger?", "Det är den svåraste nivån i Harpan. Med fyra färger blir de flesta rader blandade, så du har betydligt färre drag. Duktiga spelare vinner en hel del spel, men inte alla."],
        ["Går alla spel med 4 färger att vinna?", "Nej. Vissa givar med 4 färger saknar lösning helt. Om du kört fast efter att ha testat några upplägg med Ångra är det bara att starta ett nytt spel."],
        ["Vad är skillnaden mellan 1, 2 och 4 färger?", "Antalet färger i de två kortlekarna. Med 1 färg är alla kort spader, så alla rader går att flytta. Med 2 färger gäller det ungefär hälften. Med 4 färger måste du bygga noga i samma färg för att kunna flytta något alls."],
        ["Är det gratis?", "Ja. Spela Harpan med 4 färger gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan konto."],
      ],
    },
    "spider-1-suit": {
      intro:
        "Harpan med 1 färg är den lugna versionen av Harpan: två kortlekar med bara spader, så varje rad du bygger går att flytta. Det är det bästa sättet att lära sig hur Harpan funkar, och de flesta spel går att vinna.",
      howTo: [
        "104 spader delas ut: 54 i tio kolumner (bara det understa kortet är uppvänt) och 50 ligger kvar i leken för fem nya givar.",
        "Lägg valfritt kort på kortet som är ett steg högre. Med en färg flyttas varje rad i rätt ordning tillsammans.",
        "Bygg en hel rad från kung ner till ess, så försvinner den från bordet. Rensa alla åtta rader för att vinna.",
        "Tryck på leken för att dela ut ett nytt kort på varje kolumn. Det går inte om en kolumn är tom.",
        "När du vill ha mer utmaning byter du till 2 eller 4 färger med nivåknapparna.",
      ],
      tips: [
        "Frigör de nedvända korten först. Varje kort du vänder ger dig fler val.",
        "Med en tom kolumn kan du dela en lång rad och bygga upp den på ett bättre ställe.",
        "Lägg kort på det högsta möjliga kortet: en sexa på en sjua är bättre än att lämna den ensam.",
        "Gör de drag du har innan du delar ut en ny rad, för varje utdelning landar överst på alla kolumner.",
      ],
      faq: [
        ["Är Harpan med 1 färg lätt?", "Det är den lättaste nivån i Harpan och ett bra ställe att börja på. Du behöver fortfarande planera, men nästan alla spel går att vinna."],
        ["Vad betyder 1 färg i Harpan?", "Båda kortlekarna består bara av spader, så du behöver aldrig tänka på att matcha färger: vilken rad som helst i rätt ordning kan flyttas."],
        ["Hur vinner jag i Harpan?", "Bygg åtta rader från kung till ess. Varje färdig rad försvinner från bordet, och du vinner när bordet är tomt."],
        ["Kan jag spela de svårare versionerna?", "Ja. Välj 2 färger eller 4 färger med knapparna ovanför bordet, eller öppna sidan Harpan med 4 färger."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "Svåra ordletare för dig som tycker att vanliga rutnät är för enkla. På Svår får du rutnät på 12×12 med ord i alla åtta riktningar, även baklänges. Expert går upp till 14×14 med längre ord, bokstäver hämtade från de dolda orden och lockbeten som börjar som ett ord och sedan spårar ur.",
      howTo: [
        "Hitta alla ord i listan som gömmer sig i rutnätet. Orden kan gå vågrätt, lodrätt, diagonalt och baklänges.",
        "Dra över ett ord för att ringa in det, eller tryck på första bokstaven och sedan på sista.",
        "Svår: rutnät på 12×12, 11 ord. Expert: rutnät på 14×14, 12 ord med fyra bokstäver eller fler.",
        "På Expert gäller det att se upp för lockbeten: första bokstäverna i ett riktigt ord, lagda i en annan riktning och sedan avbrutna. Kontrollera hela ordet innan du drar.",
        "Du får tre ledtrådar per spel, och i Lär mig förklarar Hops vilket ord som är lättast att hitta härnäst och varför.",
      ],
      tips: [
        "Leta efter den ovanligaste bokstaven i ett ord, inte den första. På Expert är rutnätet byggt av de dolda ordens egna bokstäver, så vanliga begynnelsebokstäver finns överallt.",
        "Kolla baklänges också: läs ordets två sista bokstäver som ett par, för många ord gömmer sig från höger till vänster eller nerifrån och upp.",
        "Sök efter ett mönster, rad för rad eller kolumn för kolumn, i stället för att hoppa runt i rutnätet.",
        "Dubbla bokstäver (som LL, SS eller EE) är lättare att få syn på än enstaka. Börja med att jaga dem.",
      ],
      faq: [
        ["Vad gör en ordletare svår?", "Ett större rutnät, fler ord, ord i alla åtta riktningar inklusive baklänges och bokstäver som ser ut som riktiga ord. Expert har allt det här."],
        ["Åt hur många håll kan orden gå?", "Åtta: vänster till höger, höger till vänster, uppåt, nedåt och de fyra diagonalerna."],
        ["Vad är lockbeten?", "På Expert gömmer sig några falska starter i rutnätet: början på ett riktigt ord som bryts av. De gör det mycket svårare att skanna efter första bokstäver."],
        ["Är det gratis?", "Ja. Svår ordletare är gratis i webbläsaren, på mobil eller dator, utan nedladdning och utan konto."],
      ],
    },
    "mapquiz-europe": {"intro": "Spela geografiquiz över Europa gratis: tryck på Europas länder på kartan, 46 stycken, från Ryssland och Turkiet till mikrostaterna Vatikanstaten, San Marino, Monaco, Liechtenstein och Andorra. Börja med de stora länderna och jobba dig ner till de små, nivå för nivå, eller byt till Svår och skriv namnet på landet som lyser upp.", "howTo": ["Kartan visar Europa. Ett lands namn visas ovanför kartan: tryck på det landet. Du får trycka 3 gånger per land.", "Varje nivå har 10 länder: hitta 8 för att klara den. De första nivåerna har de största länderna, de senare de små.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Små länder har en cirkel som du kan trycka på.", "Svår: ett land lyser upp och du skriver dess namn. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Lär dig de stora först: Ryssland, Ukraina, Frankrike, Spanien, Sverige, Tyskland, Finland, Norge och Polen täcker det mesta av kartan.", "Balkan är den svåra delen: från nordväst till söder ligger Slovenien, Kroatien, Bosnien och Hercegovina, Serbien, Montenegro, Nordmakedonien och Albanien, och sedan Grekland.", "Zooma in för mikrostaterna: San Marino och Vatikanstaten ligger inne i Italien, Monaco vid den franska kusten, Liechtenstein mellan Schweiz och Österrike och Andorra mellan Frankrike och Spanien."], "faq": [["Hur många länder finns på Europakartan?", "46, inklusive Ryssland, Turkiet och Cypern samt mikrostater som Vatikanstaten och Monaco."], ["Vilka är Europas minsta länder?", "Vatikanstaten, Monaco, San Marino, Liechtenstein, Malta och Andorra. På kartan har de en cirkel som du kan trycka på."], ["Kan jag skriva namnen i stället?", "Ja: på Svår lyser ett land upp och du skriver dess namn, med förslag medan du skriver."]]},
    "mapquiz-africa": {"intro": "Spela geografiquiz över Afrika gratis: tryck på alla Afrikas 54 länder på kartan, från Algeriet, det största, till önationerna Seychellerna, Mauritius och Kap Verde. Nivåerna börjar med de största länderna och går vidare till de små. På Svår lyser ett land upp och du skriver dess namn.", "howTo": ["Kartan visar Afrika. Ett lands namn visas ovanför kartan: tryck på det landet. Du får trycka 3 gånger per land.", "Varje nivå har 10 länder: hitta 8 för att klara den. De första nivåerna har de största länderna, de senare de små.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Små länder har en cirkel som du kan trycka på.", "Svår: ett land lyser upp och du skriver dess namn. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Använd kusterna: vid Medelhavet ligger Marocko, Algeriet, Tunisien, Libyen och Egypten, och på Afrikas horn Eritrea, Djibouti och Somalia.", "Västafrika har flest små länder tätt ihop: följ kusten från Senegal och Gambia till Nigeria och Kamerun.", "Sex länder är öar: Kap Verde, São Tomé och Príncipe, Komorerna, Madagaskar, Mauritius och Seychellerna."], "faq": [["Hur många länder finns i Afrika?", "54, och alla finns på den här kartan."], ["Vilket är Afrikas största land?", "Algeriet, följt av Kongo-Kinshasa och Sudan."], ["Vilket afrikanskt land ligger inuti ett annat?", "Lesotho är helt omgivet av Sydafrika, och Gambia är omgivet av Senegal förutom kusten."]]},
    "mapquiz-asia": {"intro": "Spela geografiquiz över Asien gratis: tryck på Asiens 48 länder på kartan, från Turkiet och Mellanöstern till Kina, Indien, Japan och Indonesien, plus små länder som Singapore, Bahrain och Maldiverna. Klara nivåer med 10 länder eller skriv namnen på Svår.", "howTo": ["Kartan visar Asien. Ett lands namn visas ovanför kartan: tryck på det landet. Du får trycka 3 gånger per land.", "Varje nivå har 10 länder: hitta 8 för att klara den. De första nivåerna har de största länderna, de senare de små.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Små länder har en cirkel som du kan trycka på.", "Svår: ett land lyser upp och du skriver dess namn. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Utgå från Kina, Indien och Ryssland och fyll sedan i länderna runt omkring.", "Centralasiens fem ”stan”-länder ligger tillsammans norr om Afghanistan: Kazakstan, Uzbekistan, Turkmenistan, Kirgizistan och Tadzjikistan.", "Sydostasien består mest av halvöar och öar: Myanmar, Thailand, Laos, Kambodja och Vietnam på fastlandet, och Malaysia, Indonesien, Filippinerna, Brunei, Singapore och Östtimor ute i havet."], "faq": [["Hur många länder finns på Asienkartan?", "48, inklusive Ryssland och Turkiet, som delvis ligger i Europa."], ["Vilka är Asiens minsta länder?", "Maldiverna, Singapore och Bahrain. Zooma in och tryck på deras cirklar."], ["Finns det en karta över Mellanöstern också?", "Ja, Mellanöstern har en egen karta med 16 länder."]]},
    "mapquiz-middle-east": {"intro": "Spela geografiquiz om Mellanöstern gratis: tryck på Mellanösterns 16 länder på kartan, från Egypten och Turkiet till Iran, Saudiarabien, Jemen och Gulfstaterna. Kartan är liten och går att klara på några minuter, och på Svår skriver du varje namn själv.", "howTo": ["Kartan visar Mellanöstern. Ett lands namn visas ovanför kartan: tryck på det landet. Du har 3 försök per land.", "Varje nivå har 10 länder: hitta 8 för att klara den. De första nivåerna har de största länderna, de senare de små.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Pyttesmå länder har en cirkel som du kan trycka på.", "Svår: ett land lyser upp och du skriver dess namn. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Börja med de fyra stora: Saudiarabien, Iran, Egypten och Turkiet.", "Runt Persiska viken, från norr till söder: Kuwait, Bahrain (en ö, zooma in), Qatar, Förenade arabemiraten och Oman.", "Längs Medelhavskusten, från norr till söder: Syrien, Libanon och Palestina, med Jordanien längre in i landet."], "faq": [["Vilka länder finns på kartan över Mellanöstern?", "Bahrain, Cypern, Egypten, Iran, Irak, Jordanien, Kuwait, Libanon, Oman, Palestina, Qatar, Saudiarabien, Syrien, Turkiet, Förenade arabemiraten och Jemen."], ["Vilket är det minsta landet på kartan?", "Bahrain, en ö i Persiska viken. Den har en cirkel som du kan trycka på."], ["Hur lång tid tar en nivå?", "Ungefär en minut: 10 länder med 3 försök var."]]},
    "mapquiz-north-america": {"intro": "Spela geografiquiz om Nordamerika gratis: tryck på Nordamerikas 23 länder på kartan, Kanada, USA och Mexiko, de sju länderna i Centralamerika och önationerna i Karibien. Zooma in på de små öarna, klara nivåer med 10 länder eller skriv namnen på Svår.", "howTo": ["Kartan visar Nordamerika. Ett lands namn visas ovanför kartan: tryck på det landet. Du har 3 försök per land.", "Varje nivå har 10 länder: hitta 8 för att klara den. De första nivåerna har de största länderna, de senare de små.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Pyttesmå länder har en cirkel som du kan trycka på.", "Svår: ett land lyser upp och du skriver dess namn. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Kanada, USA och Mexiko är enkla. Det är i Centralamerika och Karibien du vinner eller förlorar poäng.", "Centralamerika sträcker sig från Guatemala och Belize ner till Panama.", "Öarna i Karibien är pyttesmå på den här kartan: zooma in, eller spela kartan Centralamerika och Karibien för en närmare bild."], "faq": [["Hur många länder finns i Nordamerika?", "23 självständiga länder, från Kanada till Trinidad och Tobago."], ["Ingår Centralamerika i Nordamerika?", "Ja, tillsammans med öarna i Karibien."], ["Finns Grönland med på kartan?", "Det syns på kartan, men du får ingen fråga om det, eftersom det ingår i Konungariket Danmark."]]},
    "mapquiz-central-america": {"intro": "Spela geografiquiz om Centralamerika och Karibien gratis: tryck på Centralamerikas 7 länder och Karibiens 13 önationer på en närbild av kartan, från Guatemala till Panama och från Bahamas till Trinidad och Tobago.", "howTo": ["Kartan visar Centralamerika och Karibien. Ett lands namn visas ovanför kartan: tryck på det landet. Du har 3 försök per land.", "Varje nivå har 10 länder: hitta 8 för att klara den. De första nivåerna har de största länderna, de senare de små.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Pyttesmå länder har en cirkel som du kan trycka på.", "Svår: ett land lyser upp och du skriver dess namn. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Centralamerika från norr till söder: Guatemala och Belize, El Salvador och Honduras, Nicaragua, Costa Rica, Panama.", "Börja med de stora öarna: Kuba, Jamaica och Hispaniola, som delas av Haiti (i väster) och Dominikanska republiken (i öster).", "De små öarna bildar en kedja i sydost: Saint Kitts och Nevis, Antigua och Barbuda, Dominica, Saint Lucia, Saint Vincent och Grenadinerna och Grenada, med Barbados längre österut och Trinidad och Tobago nära Venezuela."], "faq": [["Hur många länder finns i Centralamerika?", "7: Belize, Costa Rica, El Salvador, Guatemala, Honduras, Nicaragua och Panama."], ["Hur många önationer finns i Karibien?", "13 självständiga önationer, och alla finns på kartan."], ["Vilket är det största landet i Karibien?", "Kuba."]]},
    "mapquiz-south-america": {"intro": "Spela geografiquiz om Sydamerika gratis: tryck på Sydamerikas 12 länder på kartan, från Colombia och Venezuela i norr till Chile och Argentina i söder. Det är snabbt att lära sig, och på Svår skriver du varje namn själv.", "howTo": ["Kartan visar Sydamerika. Ett lands namn visas ovanför kartan: tryck på det landet. Du har 3 försök per land.", "Varje nivå har 10 länder: hitta 8 för att klara den. De första nivåerna har de största länderna, de senare de små.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Pyttesmå länder har en cirkel som du kan trycka på.", "Svår: ett land lyser upp och du skriver dess namn. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Längs västkusten: Colombia, Ecuador, Peru, Chile.", "Längs nordkusten, från väster till öster: Venezuela, Guyana, Surinam (Franska Guyana bredvid är en del av Frankrike).", "Bolivia och Paraguay är de två länderna utan kust. Uruguay ligger mellan Brasilien och Argentina."], "faq": [["Hur många länder finns i Sydamerika?", "12 självständiga länder. Franska Guyana är en utomeuropeisk region i Frankrike."], ["Vilket är det största landet?", "Brasilien, som täcker ungefär halva kontinenten."], ["Vilka länder har ingen kust?", "Bolivia och Paraguay."]]},
    "mapquiz-oceania": {"intro": "Spela geografiquiz om Oceanien gratis: tryck på Australien, Nya Zeeland, Papua Nya Guinea och önationerna i Stilla havet på kartan, från Palau och Mikronesien till Fiji, Samoa, Tonga och Kiribati. De flesta är pyttesmå, så zooma in och tryck på deras cirklar.", "howTo": ["Kartan visar Oceanien. Ett lands namn visas ovanför kartan: tryck på det landet. Du har 3 försök per land.", "Varje nivå har 10 länder: hitta 8 för att klara den. De första nivåerna har de största länderna, de senare de små.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Pyttesmå länder har en cirkel som du kan trycka på.", "Svår: ett land lyser upp och du skriver dess namn. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Australien, Nya Zeeland och Papua Nya Guinea är enkla. Resten är öar.", "Norr om ekvatorn: Palau, Mikronesien, Marshallöarna och Nauru.", "Sydost om Papua Nya Guinea: Salomonöarna, Vanuatu, Fiji, och längre österut Tonga och Samoa."], "faq": [["Hur många länder finns på kartan över Oceanien?", "13: Australien, Fiji, Kiribati, Marshallöarna, Mikronesien, Nauru, Nya Zeeland, Palau, Papua Nya Guinea, Samoa, Salomonöarna, Tonga och Vanuatu."], ["Varför är vissa länder cirklar?", "Det är öar som är för små för att synas i den här storleken: tryck på cirkeln eller zooma in."], ["Är det svårt?", "Önationerna är det: använd Lär mig för att se området."]]},
    "mapquiz-us-states": {"intro": "Spela quizet om USA:s 50 delstater gratis: tryck på varje delstat på kartan, från stora Texas och Kalifornien till lilla Rhode Island och Delaware. Alaska och Hawaii ligger i sitt eget hörn. Klara nivåer med 10 delstater, eller byt till Svår och skriv namnet på delstaten som lyser upp.", "howTo": ["Namnet på en delstat visas ovanför kartan: tryck på den. Du får 3 försök var, och efter ett felaktigt tryck ser du vilken du träffade.", "Varje nivå har 10 delstater: hitta 8 för att klara den. De första nivåerna använder de största, senare kommer de små, tills du kan alla 50.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. De allra minsta har en cirkel du kan trycka på.", "Alaska och Hawaii visas i det nedre vänstra hörnet, som på de flesta kartor över USA.", "Svår: en delstat lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Börja med delstaterna med tydliga konturer: Florida, Texas, Kalifornien, Michigan och Maine är lätta att känna igen.", "Lär dig rektanglarna i väst rad för rad: Washington, Oregon, Idaho, Montana, och sedan Nevada, Utah, Wyoming, Colorado.", "Nya England är pyttelitet: zooma in för Connecticut, Rhode Island, Massachusetts, Vermont och New Hampshire."], "faq": [["Hur många delstater finns på kartan?", "Alla 50. Washington, D.C. är ett federalt distrikt och ingen delstat, så det frågas inte efter."], ["Vilken är den största delstaten? Och den minsta?", "Alaska är störst och Rhode Island minst."], ["Var ligger Alaska och Hawaii?", "I det nedre vänstra hörnet, ritade mindre och närmare, som på de flesta kartor över USA."]]},
    "mapquiz-es-provinces": {"intro": "Spela quizet om Spaniens provinser gratis: tryck på alla 50 provinser på kartan, från A Coruña och Girona till Cádiz och Kanarieöarna. Nivåerna börjar med de största provinserna och går sedan vidare till de små. På Svår lyser en provins upp och du skriver dess namn.", "howTo": ["Namnet på en provins visas ovanför kartan: tryck på den. Du får 3 försök var, och efter ett felaktigt tryck ser du vilken du träffade.", "Varje nivå har 10 provinser: hitta 8 för att klara den. De första nivåerna använder de största, senare kommer de små, tills du kan alla 50.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. De allra minsta har en cirkel du kan trycka på.", "Kanarieöarna visas i en ruta nere till vänster.", "Svår: en provins lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Lär dig kusten först: provinserna längs havet bildar en ring runt de i inlandet.", "Gruppera dem efter autonom region: Andalusien har 8 provinser, Kastilien och León 9, Katalonien 4 och Galicien 4.", "Kanarieöarna (Las Palmas och Santa Cruz de Tenerife) ligger i rutan nere till vänster."], "faq": [["Hur många provinser har Spanien?", "50, plus de autonoma städerna Ceuta och Melilla, som inte finns med på den här kartan."], ["Vilken är den största provinsen? Och den minsta?", "Badajoz är störst och Gipuzkoa minst."], ["Var ligger Kanarieöarna?", "I rutan nere till vänster, i samma skala som fastlandet."]]},
    "mapquiz-tr-provinces": {"intro": "Spela kartspelet om Turkiet (Türkiye) gratis: tryck på alla 81 provinser på kartan, från Edirne i väster till Hakkari i öster. De första nivåerna använder de största provinserna, som Konya och Sivas, senare kommer de små, och på Svår lyser en provins upp och du skriver dess namn.", "howTo": ["Namnet på en provins visas ovanför kartan: tryck på den. Du får 3 försök var, och efter ett felaktigt tryck ser du vilken du träffade.", "Varje nivå har 10 provinser: hitta 8 för att klara den. De första nivåerna använder de största, senare kommer de små, tills du kan alla 81.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. De allra minsta har en cirkel du kan trycka på.", "Svår: en provins lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Utgå från kusterna: provinserna vid Svarta havet i norr, Egeiska havet i väster och Medelhavet i söder.", "Hitta fästpunkter med de stora städerna: İstanbul, Ankara, İzmir, Bursa och Antalya.", "I öster ligger många medelstora provinser tätt ihop: lär dig dem runt Vansjön."], "faq": [["Hur många provinser har Turkiet?", "81."], ["Vilken är den största provinsen? Och den minsta?", "Konya är störst och Yalova minst."], ["Kan jag skriva namnen själv?", "Ja, på Svår: en provins lyser upp och du skriver dess namn."]]},
    "mapquiz-br-states": {"intro": "Spela quizet om Brasiliens delstater gratis: tryck på Brasiliens 26 delstater och Federala distriktet på kartan, från enorma Amazonas och Pará till lilla Sergipe och Alagoas. Klara nivåer med 10 platser, eller byt till Svår och skriv namnet på delstaten som lyser upp.", "howTo": ["Namnet på en delstat visas ovanför kartan: tryck på den. Du får 3 försök var, och efter ett felaktigt tryck ser du vilken du träffade.", "Varje nivå har 10 delstater: hitta 8 för att klara den. De första nivåerna använder de största, senare kommer de små, tills du kan alla 27.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. De allra minsta har en cirkel du kan trycka på.", "Svår: en delstat lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Börja med jättarna: Amazonas, Pará, Mato Grosso och Minas Gerais.", "Nordöstra Brasilien har nio delstater längs kusten: lär dig dem från Maranhão och runt till Bahia.", "Federala distriktet är den lilla fyrkanten runt Brasília, inuti Goiás."], "faq": [["Hur många delstater har Brasilien?", "26 delstater plus Federala distriktet, alltså 27 platser på den här kartan."], ["Vilken är den största delstaten? Och den minsta?", "Amazonas är störst och Sergipe är den minsta delstaten."], ["Var ligger Brasília?", "I Federala distriktet, det lilla området som omges av Goiás."]]},
    "mapquiz-fr-departments": {"intro": "Spela quizet om Frankrikes departement gratis: tryck på alla 96 departement i Frankrike och på Korsika på kartan, från Nord och Finistère till Alpes-Maritimes och Corse-du-Sud. De första nivåerna tar de största departementen, senare nivåer de små runt Paris, och på Svår lyser ett departement upp och du skriver dess namn.", "howTo": ["Ett departements namn visas ovanför kartan: tryck på det. Du får 3 försök på varje, och efter ett felaktigt tryck ser du vilket du träffade.", "Varje nivå har 10 departement: hitta 8 för att klara den. Tidiga nivåer tar de största, senare de små, tills du kan alla 96.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Mycket små departement har en cirkel som du kan trycka på.", "Svår: ett departement lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Lär dig kusten och gränserna först, fyll sedan i mitten.", "Departementen runt Paris är pyttesmå: zooma in för Paris, Hauts-de-Seine, Seine-Saint-Denis och Val-de-Marne.", "Många departement har fått namn efter floder: följ Loire, Seine eller Garonne."], "faq": [["Hur många departement finns på kartan?", "96, departementen på fastlandet i Frankrike och på Korsika. De 5 utomeuropeiska departementen finns inte på den här kartan."], ["Vilket är det största departementet? Och det minsta?", "På fastlandet är Gironde störst och Paris minst."], ["Kan jag skriva namnen?", "Ja, på Svår: ett departement lyser upp och du skriver dess namn."]]},
    "mapquiz-de-states": {"intro": "Spela quizet om Tysklands delstater gratis: tryck på alla 16 delstater i Tyskland på kartan, från Schleswig-Holstein i norr till Bayern i söder, samt de tre stadsstaterna Berlin, Hamburg och Bremen. Det är en snabb karta att lära sig, byt sedan till Svår och skriv varje namn.", "howTo": ["En delstats namn visas ovanför kartan: tryck på den. Du får 3 försök på varje, och efter ett felaktigt tryck ser du vilken du träffade.", "Varje nivå har 10 frågor: hitta 8 för att klara den. Tidiga nivåer tar de största, senare de små, tills du kan alla 16.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Mycket små delstater har en cirkel som du kan trycka på.", "Svår: en delstat lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Bayern och Baden-Württemberg delar på söder, och Niedersachsen är den stora i nordväst.", "De tre stadsstaterna är små: Berlin ligger inuti Brandenburg, Hamburg och Bremen i norr.", "Saarland är den lilla delstaten vid gränsen mot Frankrike."], "faq": [["Hur många delstater har Tyskland?", "16."], ["Vilken är den största delstaten? Och den minsta?", "Bayern är störst och Bremen minst."], ["Vilka delstater är städer?", "Berlin, Hamburg och Bremen."]]},
    "mapquiz-it-regions": {"intro": "Spela quizet om Italiens regioner gratis: tryck på alla 20 regioner i Italien på kartan, från Valle d'Aosta och Lombardiet i norr till Sicilien och Sardinien. Det är en snabb karta att lära sig, byt sedan till Svår och skriv namnet på varje region som lyser upp.", "howTo": ["En regions namn visas ovanför kartan: tryck på den. Du får 3 försök på varje, och efter ett felaktigt tryck ser du vilken du träffade.", "Varje nivå har 10 frågor: hitta 8 för att klara den. Tidiga nivåer tar de största, senare de små, tills du kan alla 20.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Mycket små regioner har en cirkel som du kan trycka på.", "Svår: en region lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Lär dig stöveln uppifrån och ner: norr först, sedan mitten (Toscana, Umbrien, Marche, Lazio) och till sist söder.", "De två stora öarna är egna regioner: Sicilien och Sardinien.", "Små regioner: Valle d'Aosta, Molise och Ligurien. Zooma in om du behöver."], "faq": [["Hur många regioner har Italien?", "20."], ["Vilken är den största regionen? Och den minsta?", "Sicilien är störst och Valle d'Aosta minst."], ["Kan jag skriva namnen?", "Ja, på Svår: en region lyser upp och du skriver dess namn."]]},
    "mapquiz-pl-voivodeships": {"intro": "Spela quizet om Polens vojvodskap gratis: tryck på alla 16 vojvodskap i Polen på kartan, från Västpommern och Pommern vid Östersjön till Lillpolen och Karpaterna i söder. En snabb karta att lära sig, byt sedan till Svår och skriv varje namn.", "howTo": ["Ett vojvodskaps namn visas ovanför kartan: tryck på det. Du får 3 försök på varje, och efter ett felaktigt tryck ser du vilket du träffade.", "Varje nivå har 10 frågor: hitta 8 för att klara den. Tidiga nivåer tar de största, senare de små, tills du kan alla 16.", "Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Mycket små vojvodskap har en cirkel som du kan trycka på.", "Svår: ett vojvodskap lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."], "tips": ["Vid Östersjökusten ligger Västpommern, Pommern och Ermland-Masuren.", "Masovien runt Warszawa är störst och ligger mitt i den östra delen av kartan.", "I söder, från väst till öst: Nedre Schlesien, Opole, Schlesien, Lillpolen och Karpaterna."], "faq": [["Hur många vojvodskap har Polen?", "16."], ["Vilket är det största vojvodskapet? Och det minsta?", "Masovien är störst och Opole minst."], ["Kan jag skriva namnen?", "Ja, på Svår: ett vojvodskap lyser upp och du skriver dess namn."]]},
    "flags-capitals": {"intro": "Spela quizet om världens huvudstäder gratis: ett land och dess flagga visas och du säger vilken huvudstad det har, från Paris och Tokyo till Ouagadougou och Ulan Bator. Lätt och Medel ger 4 svarsalternativ, på Svår skriver du huvudstaden själv, och varje nivå med 10 frågor tar in mindre kända länder.", "howTo": ["Ett land och dess flagga visas: ange huvudstaden. Lätt och Medel ger 4 alternativ, på Svår skriver du själv, med förslag medan du skriver.", "Varje nivå har 10 länder från hela världen: svara rätt på 8 för att klara den och låsa upp nästa. Tidiga nivåer tar de mest kända länderna, senare de svårare.", "Tre fel avslutar nivån. Din nivå sparas, så du kan fortsätta senare.", "Lär mig visar huvudstadens första bokstav och tar bort två felaktiga svar när du har 4 alternativ."], "tips": ["Lär dig huvudstäderna som inte är största stad: Canberra (inte Sydney), Ottawa (inte Toronto), Brasília (inte Rio), Ankara (inte Istanbul), Abuja (inte Lagos).", "Många huvudstäder har samma namn som landet: Mexico City, Guatemala City, Panama City, Kuwait City, Singapore, Monaco.", "Lär dig region för region: börja med Europa (testa sidan med Europas huvudstäder), sedan Sydamerika och därefter Afrika."], "faq": [["Hur många huvudstäder finns det?", "En för vart och ett av de 194 länderna i quizet. Några länder har fler än en, och quizet godkänner även de andra namnen."], ["Kan jag skriva namnen på svenska?", "Ja: skriv huvudstaden på svenska eller engelska. Vanliga stavningar fungerar också."], ["Finns det en version bara för Europa?", "Ja, quizet om Europas huvudstäder frågar bara om europeiska länder."]]},
    "flags-capitals-europe": {"intro": "Spela huvudstadsquizen för Europa gratis: ett europeiskt land visas med sin flagga och du ska komma på huvudstaden, från Lissabon och Madrid till Moskva, Reykjavik och Valletta. Lätt och Medel ger 4 svarsalternativ, på Svår skriver du huvudstaden själv, och varje nivå med 10 länder bjuder på svårare frågor.", "howTo": ["Ett land visas med sin flagga: svara med huvudstaden. Lätt och Medel ger 4 alternativ, på Svår skriver du själv och får förslag medan du skriver.", "Varje nivå har 10 länder i Europa: får du 8 rätt klarar du nivån och låser upp nästa. De första nivåerna har de mest kända länderna, de senare de svårare.", "Tre missar och nivån är slut. Din nivå sparas, så du kan fortsätta senare.", "Lär mig visar huvudstadens första bokstav och tar, när du har 4 alternativ, bort två felaktiga svar."], "tips": ["De klurigaste: Schweiz huvudstad är Bern, Turkiets är Ankara, Maltas är Valletta och Liechtensteins är Vaduz.", "Para ihop grannar: Bratislava och Wien är Europas närmaste huvudstäder, bara cirka 55 km från varandra.", "De baltiska huvudstäderna från norr till söder: Tallinn, Riga, Vilnius."], "faq": [["Vilka länder ingår i Europaquizen?", "Europas länder plus Turkiet och Ryssland, så som de flesta quiz räknar dem."], ["Vad är Schweiz huvudstad?", "Bern."], ["Kan jag skriva in namnen?", "Ja, på Svår: skriv huvudstaden och få förslag medan du skriver."]]},
    "wordsearch-kids": {
      intro:
        "En gratis ordletare för barn, med stora bokstäver, korta vardagliga ord och en bild vid varje ord, så att även nybörjare i läsning vet vad de ska leta efter. Teman som husdjur, djur på gården, frukt, leksaker, färger och fordon.",
      howTo: [
        "Titta på orden längst ner. Varje ord har en bild som hjälp.",
        "Hitta ordet bland bokstäverna och dra fingret över det, eller tryck på första bokstaven och sedan på sista.",
        "När du hittar ett ord lyser det upp och stryks av i listan. Hitta alla så vinner du!",
        "6 × 6 gömmer 4 ord som bara går i sidled, från vänster till höger. 8 × 8 gömmer 6 ord som går i sidled och nedåt.",
        "Kört fast? Tryck på Lär mig så visar sköldpaddan Hops var ett ord börjar.",
      ],
      tips: [
        "Börja med rutnätet 6 × 6 och prova 8 × 8 när det känns lätt.",
        "Leta efter ordets första bokstav och kolla sedan bokstäverna bredvid.",
        "Säg varje ord högt och peka på bilden innan du letar efter det.",
        "Vuxna: låt barnet dra med fingret och hjälp till genom att läsa orden tillsammans.",
      ],
      faq: [
        ["Vilken ålder passar den här ordletaren för?", "Barn som håller på att lära sig läsa, ungefär 5 till 9 år. Rutnätet 6 × 6 passar nybörjare och 8 × 8 är ett steg upp."],
        ["Behöver barnen ett konto?", "Nej. Spelet startar direkt i webbläsaren, utan nedladdning och utan registrering."],
        ["Kan barn spela på surfplatta eller mobil?", "Ja. Rutnätet är gjort för touch, med stora bokstäver som är lätta att dra över."],
        ["Vilka teman finns det?", "Husdjur, djur på gården, djurparken, havet, frukt, mat, leksaker, färger, småkryp, himlen och fordon, på åtta språk."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "Ordletare för alla hjärtans dag, gratis i webbläsaren: hitta kärleksord, dejtkväll, choklad och kärleksbrev, med varje bokstav på ett godishjärta. Fyra ordlistor, rutnät i Lätt, Medel och Svår och ett nytt pussel varje spel.",
      howTo: ["Välj Lätt, Medel eller Svår: större rutnät gömmer fler ord i fler riktningar.", "Dra över bokstäverna i ett ord från listan (eller tryck på dess första och sista bokstav).", "Hitta alla ord för att klara pusslet. Ledtråd visar var ett ord börjar."],
      tips: ["Leta efter ovanliga bokstäver först: ett Å, ett K eller en dubbelbokstav sticker ut.", "Långa ord som ÄLSKLING är lättare att upptäcka än korta som KRAM.", "På Svår går orden även baklänges och diagonalt: skanna åt alla håll."],
      faq: [["Är ordletaren för alla hjärtans dag gratis?", "Ja. Den är gratis i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan att skriva ut något."], ["Kan vi spela den tillsammans?", "Ja. Sätt er sida vid sida och turas om att hitta ord: en upptäcker ordet och den andra drar över det."]],
    },
    "crossword-valentine": {
      intro:
        "Gratis korsord för alla hjärtans dag med ledtrådar om Amor, rosor, choklad, kärleksbrev och smeknamn. Varje omgång bygger ett nytt rutnät av cirka 40 ord om alla hjärtans dag, på ett kärleksbrev i spetspapper. Välj Lätt, Medel eller Svår, tryck på en ruta och skriv.",
      howTo: ["Välj Lätt (5 ord), Medel (8) eller Svår (12).", "Tryck på en ruta för att välja ett ord och läsa ledtråden. Tryck igen för att växla mellan vågrätt och lodrätt.", "Skriv svaret. Fyll i alla ord för att lösa korsordet. Ledtråd visar en bokstav om du kör fast."],
      tips: ["Börja med de korta orden: svar som KRAM eller PUSS ger dig bokstäver till de långa.", "Många ledtrådar handlar om smeknamn och presenter: tänk på vad som får plats i ett kort eller en chokladask.", "Lär mig pekar ut den ledtråd som är lättast att knäcka just nu."],
      faq: [["Är korsordet för alla hjärtans dag gratis?", "Ja. Det är gratis i webbläsaren, utan registrering och nedladdning, på både mobil och dator."], ["Kan par lösa det tillsammans?", "Ja. En läser upp ledtrådarna och den andra skriver, eller byt efter varje ord."], ["Får jag ett nytt korsord varje gång?", "Ja. Varje omgång väljer ord ur listan för alla hjärtans dag och bygger ett nytt rutnät."]],
    },
    "mapquiz-nl-provinces": {"intro":"Spela quizet om Nederländernas provinser gratis: tryck på alla 12 provinser i Nederländerna på kartan, från Groningen och Friesland i norr till Zeeland och Limburg i söder. En snabb karta att lära sig, byt sedan till Svår och skriv varje namn.","howTo":["En provins namn visas ovanför kartan: tryck på den. Du får 3 försök på varje, och efter ett felaktigt tryck ser du vilken du träffade.","Varje nivå är en grupp provinser: hitta tillräckligt många för att klara den. Tidiga nivåer tar de största, senare de små, tills du kan alla 12.","Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Mycket små provinser har en cirkel som du kan trycka på.","Svår: en provins lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."],"tips":["I norr ligger Friesland, Groningen och Drenthe.","Flevoland, mitt på kartan, är land som vunnits från vattnet och har varit en provins sedan 1986.","I söder, från väst till öst: Zeeland, Nordbrabant och Limburg."],"faq":[["Hur många provinser har Nederländerna?","12."],["Vilken är den största provinsen? Och den minsta?","Friesland är störst (med vatten inräknat) och Utrecht minst."],["Kan jag skriva namnen?","Ja, på Svår: en provins lyser upp och du skriver dess namn."]]},
    "mapquiz-se-counties": {"intro":"Spela quizet om Sveriges län gratis: tryck på alla 21 län i Sverige på kartan, från Norrbotten längst i norr till Skåne i söder, plus ön Gotland. En snabb karta att lära sig, byt sedan till Svår och skriv varje namn.","howTo":["Ett läns namn visas ovanför kartan: tryck på det. Du får 3 försök på varje, och efter ett felaktigt tryck ser du vilket du träffade.","Varje nivå har 10 frågor: hitta 8 för att klara den. Tidiga nivåer tar de största, senare de små, tills du kan alla 21.","Zooma med två fingrar, mushjulet eller + och −, och dra för att flytta kartan. Mycket små län har en cirkel som du kan trycka på.","Svår: ett län lyser upp och du skriver dess namn, med förslag medan du skriver. Lär mig ritar en ring runt området där du ska leta."],"tips":["Längs Bottniska viken, från norr till söder: Norrbotten, Västerbotten, Västernorrland och Gävleborg.","Gotland är ön ute i Östersjön, öster om fastlandet.","På västkusten, från söder till norr: Skåne, Halland och Västra Götaland."],"faq":[["Hur många län har Sverige?","21."],["Vilket är det största länet? Och det minsta?","Norrbotten är störst och Blekinge minst."],["Kan jag skriva namnen?","Ja, på Svår: ett län lyser upp och du skriver dess namn."]]},
    "klaverjassen-amsterdam": {"intro": "Spela Klaverjassen med Amsterdamregler gratis online: när din partner tar sticket behöver du inte trumfa, så du kan kasta ett kort eller lägga till poäng och roem. Hops är din partner mot Pip och Shelly. Allt annat är klassisk Klaverjassen: trumf knekt 9 ess 10, roem i sticket, nat och pit, 16 givar.", "howTo": ["Samma spel som klassisk Klaverjassen: 32 kort, två lag, 8 stick per giv och 16 givar.", "Skillnaden: kan du inte bekänna färg och din partner tar sticket får du spela vilket kort som helst. Annars måste du trumfa, och trumfa över om du kan.", "När trumf spelas ut måste du alltid spela högre om du kan. Du undertrumfar bara när du inte har något annat.", "Roem räknas i sticket, laget som valde trumf går nat om det inte får mer än hälften, och alla 8 stick är en pit."], "tips": ["När din partner tar sticket: utnyttja friheten och lägg en tia eller ett ess på deras stick, eller ett kort som fullbordar roem.", "Spara dina trumfer till de stick som motståndarna är på väg att ta.", "Motståndarna kan också kasta kort på sin partners stick: en spelare som inte trumfade kan fortfarande ha trumf på handen."], "faq": [["Vad är Klaverjassen Amsterdam?", "Ett sätt att spela där du inte behöver trumfa när din partner redan tar sticket. Med Rotterdamregler måste du alltid trumfa när du inte kan bekänna färg."], ["Kan jag byta mellan Amsterdam och Rotterdam?", "Ja. Välj regler före varje spel; den här sidan startar med Amsterdam."], ["Kan jag spela med Amsterdamregler online?", "Ja. När du bjuder in vänner väljer du Amsterdam i bordsinställningarna."]]},
  },
  ja: {
    "colorbynumber-math": {"intro": "計算ぬりえを無料でオンラインで遊べます。絵のどのマスにも計算があり、その答えがぬる色の番号です。たし算、たし算とひき算、かけ算とわり算から選んで、25の絵を3つの大きさで。印刷はいりません。ぬるたびに答えが合っているかを絵が確かめてくれます。", "howTo": ["スタート画面で計算を選びます。たし算（答えは10まで）、たし算とひき算（19−9まで）、かけ算とわり算（9の段まで）。", "マスの計算をします。答えは絵の横の色リストの番号です。その色を選びましょう。", "その答えになるマスをタップするか、なぞってぬります。マスは自分の色しか受けつけないので、まちがいはぬられません。", "2本の指、マウスホイール、＋と−で計算が読みやすくなるまで拡大。すべてのマスをぬったら完成です。"], "tips": ["色をひとつ選んで、その色の計算を全部見つけてから次へ。同じ答えが何度も出てきます。", "まずは「かんたん」（20×20マス）から。「むずかしい」は48×48マスで計算がたくさん。進み具合は保存されます。", "ちがう色でマスをタップすると、その計算と答えが出ます。まちがいもヒントになります。"], "faq": [["計算ぬりえとは？", "マスに番号のかわりに計算が書かれたぬりえです。計算をとくと、そのマスの色がわかります。"], ["何年生向けですか？", "たし算は1年生、たし算とひき算は2年生、かけ算とわり算は3年生から。どのレベルでも自由に選べます。"], ["印刷は必要ですか？", "いりません。スマホ、タブレット、パソコンのブラウザで遊べて、ぬった絵は保存されます。"]]},
    "shogi-tsume": {"intro": "詰将棋を無料でオンラインで。王手の連続で相手の玉を詰ませるパズルです。1手詰・3手詰・5手詰から選べて、毎日1問「今日の詰将棋」もあります。攻め方の手はすべて王手、玉方は盤上と攻め方の持ち駒以外の駒をすべて持っています。", "howTo": ["あなたは下側の攻め方（先手）です。表示された手数で玉を詰ませます。3手詰なら、あなたの手・玉方の応手・あなたの詰めの手です。", "あなたの手は必ず王手です。王手でない手や正解でない手は指されないので、別の手を考えましょう。", "玉方はいちばん長く逃れる手を自動で指します。あなたが持っていない駒はすべて合駒に使えるので、合駒も読みに入れましょう。", "「ヒント」で次の一手と理由がわかります。「最初から」で問題の局面に戻ります。", "「今日の詰将棋」は3手詰で、毎日変わります。"], "tips": ["まず玉の逃げ道がいちばん少なくなる王手から考えましょう。捨て駒も候補です。", "持ち駒は詰将棋の主役です。玉の頭に金を打つ「頭金」は基本の詰め方です。", "歩を打って詰ませる「打ち歩詰め」は反則です。歩を打って王手をかけるのはOKです。"], "faq": [["詰将棋とは？", "王手の連続で玉を詰ませる将棋のパズルです。決められた手数で、攻め方は毎回王手をかけます。"], ["なぜ毎回王手なの？", "詰将棋のルールです。こうすることで答えが一つに決まります。"], ["問題はだれが作っているの？", "GameLakeが独自の詰み探索で作り、答えが一つだけになることを確かめています。"]]},
    "spotdiff-hard": {"intro": "難しい間違い探しを無料でオンラインで遊べます。1枚の絵に違いが9か所あり、中には小さな違いもあります。少しだけ小さくなったお皿、ほんの少し色の違うクッション、向きが逆になった猫など。30の場面があり、毎回新しい問題です。間違えてタップすると5秒加算されます。大人の脳トレにどうぞ。", "howTo": ["2枚の絵が左右に並びます（スマホでは上下）。9か所の違いのほかは同じ絵です。", "どちらかの絵の違うところをタップします。両方の絵に丸がつきます。", "まちがったタップは5秒のペナルティです。よく見てからタップしましょう。", "9か所すべて見つけるとクリア。2分10秒以内なら星3つ。次の問題は新しい絵です。"], "tips": ["上・真ん中・下と、帯に分けて2枚を見比べましょう。", "「むずかしい」では、少し小さくなった物、近い色への変化、左右反転などの細かい違いがあります。色だけでなく形や輪郭も比べましょう。", "わからないときはHopsをタップ。違いのある場所を丸で教えてくれます（その問題は練習扱いになります）。"], "faq": [["「むずかしい」は何が難しいの？", "違いが5か所や7か所ではなく9か所で、タップする範囲も小さめ。さらに「かんたん」にはない、少し小さくなった物や似た色への変化、左右反転などの細かい違いが出ます。"], ["同じ問題が出ることはありますか？", "ありません。問題ごとに別の組み合わせで作られ、30の場面も毎回ちがう順番と小物で出てきます。"], ["友だちと対戦できますか？", "オンライン対戦は、全員が同じ問題で競えるように「ふつう」の絵を使います。スタート画面から最大3人の友だちを招待できます。"]]},
    "mapquiz-jp-prefectures": {"intro": "47都道府県を地図で当てる無料の都道府県クイズです。北の北海道から南の沖縄（右下の枠に表示）まで、出てきた都道府県を地図でタップ。レベルごとに覚えていき、慣れたら「むずかしい」で都道府県名を入力してみましょう。", "howTo": ["地図の上に都道府県名が出たら、その場所をタップします。1問につき3回までタップでき、間違えるとどこを押したかが表示されます。", "1レベルは10問で、8問正解でクリア。最初は大きな都道府県、だんだん小さな都道府県が出てきて、最後は47すべてを覚えられます。", "2本の指、マウスホイール、＋と−で拡大・縮小、ドラッグで移動できます。沖縄県は右下の枠の中にあります。", "むずかしい：光った都道府県の名前を入力します。入力中に候補が出ます。「教えて」を押すと探す場所を丸で囲みます。"], "tips": ["まずは地方ごとに覚えるのが近道：北海道、東北、関東、中部、近畿、中国、四国、九州・沖縄。", "海に面していない県は8つ：栃木、群馬、埼玉、山梨、長野、岐阜、滋賀、奈良。", "四国は香川・徳島・愛媛・高知の4県です。"], "faq": [["都道府県はいくつありますか？", "47です。1都（東京都）、1道（北海道）、2府（大阪府・京都府）、43県です。"], ["いちばん大きい都道府県と小さい都道府県は？", "いちばん大きいのは北海道、いちばん小さいのは香川県です。"], ["都道府県名を入力して遊べますか？", "はい。「むずかしい」では光った都道府県の名前を入力して答えます。"]]},
    "mapquiz-kr-provinces": {"intro": "韓国の17の道・広域市を地図で当てる無料の地図クイズです。北西のソウル・京畿道から南の済州島まで、出てきた地域を地図でタップ。レベルごとに覚えていき、慣れたら「むずかしい」で名前を入力してみましょう。", "howTo": ["地図の上に地域名が出たら、その場所をタップします。1問につき3回までタップでき、間違えるとどこを押したかが表示されます。", "1レベルは10問で、8問正解でクリア。最初は大きな道、だんだん小さな広域市が出てきて、最後は17すべてを覚えられます。", "2本の指、マウスホイール、＋と−で拡大・縮小、ドラッグで移動できます。ソウル、仁川、世宗などの市は小さいので拡大しましょう。", "むずかしい：光った地域の名前を入力します。入力中に候補が出ます。「教えて」を押すと探す場所を丸で囲みます。"], "tips": ["まずは9つの道（京畿、江原、忠清北道・南道、全羅北道・南道、慶尚北道・南道、済州）を覚え、そのあと市を当てはめましょう。", "ソウルは京畿道の中にあり、そのすぐ西の海沿いが仁川です。大田と世宗は二つの忠清道のあいだにあります。", "海に面していないのは忠清北道だけです。"], "faq": [["韓国の広域自治体はいくつありますか？", "17です。特別市1（ソウル）、広域市6（釜山・大邱・仁川・光州・大田・蔚山）、特別自治市1（世宗）、道9です。"], ["いちばん大きいのは？小さいのは？", "いちばん大きいのは慶尚北道、いちばん小さいのは世宗です。"], ["名前を入力して遊べますか？", "はい。「むずかしい」では光った地域の名前を入力して答えます。"]]},
    "xmasquiz-newyear": {
      intro:
        "パーティーにぴったりの無料の大みそかクイズです。スペインの12粒のぶどう、日本の除夜の鐘108回、デンマークの割れたお皿など、世界の年越しの風習、暦のはじまり、縁起のいい食べ物、花火の化学まで全40問。テレビに映してチーム戦にしたり、1台のスマホを回したり、リンクを送って最大8人がそれぞれのスマホで答えたりできます。スタート画面の小さな時計が、あなたの地域の午前0時までをカウントダウンします。",
      howTo: [
        "時間バーがなくなる前に4つの答えからひとつをタップします。正解で100点、スピードに応じて最大100点が加算されます。",
        "1問ごとに正解と、その風習にまつわる豆知識が表示されます。",
        "ひとりで遊ぶ、パーティーモードで1台のスマホを回す、またはオンラインで最大8人がそれぞれのスマホで同時に答えることができます。",
      ],
      tips: [
        "いちばん大きな画面に映してチーム戦で遊びましょう。チームで決めた答えを、代表の人がタップします。",
        "午前0時の30分ほど前にスタートするのがおすすめです。20問なら、カウントダウンにちょうど間に合います。",
        "オンラインでは全員に同じ問題が同時に出て、早く正解した人にボーナスが入ります。",
      ],
      faq: [
        ["大みそかクイズは無料ですか？", "はい、無料です。スマホ、タブレット、パソコン、テレビのブラウザですぐ遊べます。ダウンロードもアカウント登録も不要です。"],
        ["パーティーに来られない友だちとも遊べますか？", "はい。オンラインを選んでリンクを送ってください。最大8人が同じ問題に同時に答えられ、それぞれの言語で表示されます。"],
        ["問題と答えはどこで読めますか？", "新年トリビアのガイドに全40問を答え付きで掲載しています。読み上げにも使えます。"],
      ],
    },
    "bingo-newyear": {
      intro:
        "無料の大みそかビンゴです。来られない友だちとオンラインで遊んだり、テレビを読み上げ役にして印刷したビンゴカードでおうちパーティーを開いたりできます。金色のボールと真夜中のブルーのカード、75球・90球に対応し、オンラインは最大8人で遊べます。",
      howTo: [
        "1台でHopsや友だちと対戦するか、オンラインを選んでリンクを送ります（最大8人）。",
        "読み上げられた数字にマークをつけます。かんたんではゲームが自動でマークします。",
        "1列そろったら（90球は全部そろったら）ビンゴ！と宣言します。パーティーではテレビでコーラーを使い、カードを6枚印刷しましょう。",
      ],
      tips: [
        "パーティーでは、いちばん大きな画面にコーラーを映して、音声に数字を読み上げてもらいましょう。",
        "1列、2列、全部そろった人に小さな景品を用意すると、最後までみんなで盛り上がれます。",
        "11時45分にサクッと1ゲームすれば、午前0時の直前に優勝者が決まります。",
      ],
      faq: [
        ["大みそかビンゴは無料ですか？", "はい、無料です。お金もユーザー登録もダウンロードも不要で、ブラウザですぐ遊べます。"],
        ["新年のビンゴカードは印刷できますか？", "はい。コーラーを開いて印刷を選ぶと、パーティー用のビンゴカード6枚が用意できます。"],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "バレンタインのことば探しパズルを、ブラウザで無料で遊べます。愛のことば、デート、チョコレート、ラブレターをさがしましょう。文字はキャンディーハートの上に並んでいます。ことばのリストは4種類、かんたん・ふつう・むずかしいのグリッドがあり、毎回新しいパズルが出ます。",
      howTo: ["かんたん、ふつう、むずかしいから選びます。グリッドが大きいほど、たくさんのことばがいろいろな方向にかくれています。", "リストにあることばの文字の上をなぞります（最初と最後の文字をタップしてもOKです）。", "すべてのことばを見つければクリアです。ヒントを使うと、ことばの始まりの場所がわかります。"],
      tips: ["めずらしい文字から探しましょう。「ッ」や「ー」、濁点のある文字は目立ちます。", "「スイートハート」のような長いことばは、「ハグ」のような短いことばより見つけやすいです。", "むずかしいでは、ことばが逆向きやななめにも並びます。あらゆる方向を探してみましょう。"],
      faq: [["バレンタインのことば探しは無料ですか？", "はい、無料です。スマホ、タブレット、パソコンのブラウザで遊べて、ダウンロードも印刷も不要です。"], ["ふたりでいっしょに遊べますか？", "はい。並んで座って、交代でことばを探しましょう。ひとりが見つけて、もうひとりがなぞります。"]],
    },
    "wordsearch-newyear": {
      intro:
        "新年のことば探しパズルを、ブラウザで無料で遊べます。カウントダウン、紙吹雪、花火、パーティーフードをさがしましょう。ことばのリストは4種類（大みそか、花火、新しいスタート、パーティーフード）。かんたん・ふつう・むずかしいのグリッドがあり、毎回新しいパズルが出ます。",
      howTo: [
        "かんたん、ふつう、むずかしいから選びます。グリッドが大きいほど、たくさんのことばがいろいろな方向にかくれています。",
        "リストにあることばの文字の上をなぞります（最初と最後の文字をタップしてもOKです）。",
        "すべてのことばを見つければクリアです。ヒントを使うと、ことばの始まりの場所がわかります。",
      ],
      tips: [
        "めずらしい文字から探しましょう。「ッ」や「ー」、濁点のある文字は目立ちます。",
        "「カウントダウン」のような長いことばは、短いことばより見つけやすいです。",
        "むずかしいでは、ことばが逆向きやななめにも並びます。あらゆる方向を探してみましょう。",
      ],
      faq: [
        ["新年のことば探しは無料ですか？", "はい、無料です。スマホ、タブレット、パソコンのブラウザで遊べて、ダウンロードも印刷も不要です。"],
        ["子どもにもおすすめですか？", "はい。かんたんは小さなグリッドで、ことばは縦と横にだけ並びます。"],
      ],
    },
    "crossword-valentine": {
      intro:
        "キューピッド、バラ、チョコレート、ラブレター、あまい呼び名などのヒントで解く、無料のバレンタインクロスワードです。レースペーパーのラブレター風の画面で、約40語のバレンタインのことばから毎回新しいグリッドを作ります。かんたん、ふつう、むずかしいを選んで、マスをタップして入力しましょう。",
      howTo: ["かんたん（5語）、ふつう（8語）、むずかしい（12語）から選びます。", "マスをタップすると単語が選ばれてヒントが表示されます。もう一度タップすると、横と縦が切り替わります。", "答えを入力します。すべての単語を埋めればクリアです。困ったときはヒントで1文字がわかります。"],
      tips: ["短いことばから始めましょう。「ハグ」や「キス」のような答えが、長いことばの手がかりになります。", "ヒントには呼び名やプレゼントが多く出ます。カードやチョコレートの箱に入っているものを思い浮かべてみましょう。", "「教えて」を押すと、いま解きやすいヒントを教えてくれます。"],
      faq: [["バレンタインのクロスワードは無料ですか？", "はい、無料です。ユーザー登録もダウンロードも不要で、スマホでもパソコンでも遊べます。"], ["カップルでいっしょに解けますか？", "はい。ひとりがヒントを読み上げてもうひとりが入力したり、1語ごとに交代したりして楽しめます。"], ["毎回ちがうクロスワードになりますか？", "はい。毎回バレンタインのことばリストから単語を選んで、新しいグリッドを作ります。"]],
    },
    "crossword-christmas": {
      intro:
        "サンタ、トナカイ、クリスマスソング、ヤドリギ、クリスマスディナーなどがテーマの、無料のクリスマスクロスワードです。40以上のクリスマスの言葉から毎回新しいマス目をつくるので、何度でも楽しめます。かんたん・ふつう・むずかしいから選んで、マスをタップして入力するだけ。ダウンロードは不要です。",
      howTo: [
        "かんたん（5語）、ふつう（8語）、むずかしい（12語）から選びます。",
        "マスをタップして言葉を選び、ヒントを読みます。もう一度タップするとタテとヨコが切り替わります。",
        "答えを入力しましょう。すべての言葉を埋めたらクリアです。行き詰まったら、ヒントで1文字表示できます。",
      ],
      tips: [
        "まずは短い言葉から。2〜4文字の答えが、長い言葉を解くきっかけになります。",
        "穴埋め形式のヒント（「ジングル___」など）は、いちばん早く解けることが多いです。",
        "「教えて」を押すと、今いちばん解きやすいヒントを教えてくれます。",
      ],
      faq: [
        ["クリスマスクロスワードは無料ですか？", "はい、無料です。登録もダウンロードも不要で、スマホでもパソコンでもブラウザですぐ遊べます。"],
        ["子どもでも遊べますか？", "はい。かんたんは短い5語だけで、ヒントも家族みんなで楽しめる内容です。お子さまと大人がいっしょに遊べます。"],
        ["毎回ちがうクロスワードになりますか？", "はい。毎回クリスマスの言葉リストから言葉を選んで、新しいマス目をつくります。"],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "名画8点から作った、無料のクリスマスジグソーパズルです。ブリューゲルの『雪中の狩人』、ウィーンのクリスマスマーケット、カール・ラーションの『クリスマスイブ』、セントラルパークのスケーター、『きよしこの夜』など、どれも冬の名作ばかり。絵を選んで、かんたん・ふつう・むずかしいから難易度を決め、ピースをドラッグして合わせましょう。パズルの下にはタイトルと画家名が表示されます。ダウンロードは不要です。",
      howTo: [
        "「絵柄」をタップして絵を選び、サイズを決めます。かんたん（12ピース）、ふつう（35ピース）、むずかしい（63ピース）です。",
        "トレイからピースをボードにドラッグします。正しい場所に近づくとぴたっとはまります。",
        "絵を完成させたらクリアです。まずは外枠のピースから始めるのが定番です。",
      ],
      tips: [
        "最初に外枠のピースを集めて、枠を組み立てましょう。",
        "空、雪、コート、クリスマスツリーなど、色ごとにピースを分けると探しやすくなります。",
        "かんたんとふつうでは、ピースの置き場所がうっすらガイドとして表示されます。",
      ],
      faq: [
        ["クリスマスの絵は自由に使えるものですか？", "はい。すべてパブリックドメインです。画家は遠い昔に亡くなっており、絵は美術館のオープンアクセスやウィキメディア・コモンズから選んでいます。"],
        ["どんなクリスマスの絵がありますか？", "ヴィゴ・ヨハンセン『きよしこの夜』、ピーテル・ブリューゲル『雪中の狩人』、カール・ヴェンツェル・ツァジチェク『アム・ホーフのクリスマスマーケット』、カリアー＆アイヴズ『冬のセントラルパーク』、カール・ラーション『クリスマスイブ』、アーフェルカンプのスケーターの絵、シュヴァイツァーのストラスブールのクリスマスマーケット、ティーデマンのノルウェーのクリスマスです。"],
        ["友だちと競争できますか？", "はい。「オンライン」を選んでリンクを送れば、同じパズルをいっしょに同時に組み立てられます。"],
      ],
    },
    "solitaire-christmas": {
      intro:
        "クリスマスソリティアは、ホリデー仕様になった定番のクラシックソリティア（クロンダイク）です。松の緑のフェルト、四隅に雪、プレゼントのように包まれたカードの裏面が楽しい雰囲気をつくります。AからKまで4つの組み札を完成させましょう。無料で、ダウンロードは不要です。かんたんは1枚ずつ、ふつうとむずかしいは3枚ずつめくります。",
      howTo: [
        "場札の列に、赤と黒を交互にしながらKからAへ順番にカードを動かします。",
        "山札をタップしてカードをめくります。Aは組み札に移し、各マークをKまで順に積み上げます。",
        "すべてのカードを組み札に集めたらクリアです。「元に戻す」はいつでも使えます。",
      ],
      tips: [
        "裏向きのカードを先にめくりましょう。必要なカードが隠れています。",
        "空いた列には、使えるKだけを置きましょう。",
        "迷ったら「教えて」で、次のよい一手が分かります。",
      ],
      faq: [
        ["クリスマスソリティアは普通のソリティアと同じですか？", "はい、ルールはクラシックなクロンダイクと同じです。テーブルとカードの裏面だけがクリスマス仕様です。"],
        ["無料ですか？", "はい、無料です。アカウントも不要で、スマホ・タブレット・パソコンのブラウザで遊べます。"],
        ["家族で遊べるクリスマスのゲームはありますか？", "クリスマスビンゴやクリスマスクイズがおすすめです。1台でも、オンラインでも、みんな同時に遊べます。"],
      ],
    },
    "mahjong-christmas": {
      intro:
        "クリスマス麻雀ソリティアは、牌をクリスマスツリーの形に積み上げた麻雀ソリティアです。てっぺんには金の星、牌のふちは赤、背景は深い赤の布。取れる牌を2枚ずつ合わせて、ツリーをすべて消しましょう。どの配牌も必ずクリアできます。無料で、ダウンロードは不要です。",
      howTo: [
        "取れる牌（上に牌がなく、左右どちらかが空いている牌）の同じ絵柄を2枚タップします。",
        "花牌どうし、季節牌どうしは、どれでも組み合わせられます。",
        "ツリーをすべて消したらクリアです。動かせる牌がなくなったら、シャッフルで残りの牌を並べ替えられます。",
      ],
      tips: [
        "ツリーの上から下へ進めましょう。上の段を崩すと、いちばん多くの牌が取れるようになります。",
        "同じ牌が3枚取れるときは、別の牌が取れるようになるペアを選びましょう。",
        "かんたんでは、まだ取れない牌が暗く表示されます。「教えて」でおすすめのペアも分かります。",
      ],
      faq: [
        ["クリスマス麻雀ソリティアは普通の麻雀ソリティアと同じですか？", "はい、ルールは同じです。牌を3つのサイズのクリスマスツリーの形に積み、テーブルもクリスマス仕様になっています。"],
        ["どの盤面もクリアできますか？", "はい。どの配牌も空の盤面から逆算してつくられているので、必ずクリアできます。"],
        ["無料ですか？", "はい、無料です。アカウントも不要で、スマホ・タブレット・パソコンのブラウザで遊べます。"],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "クリスマスのお題で遊べる無料のお絵かきクイズです。1人がトナカイ、スノードーム、煙突に挟まったサンタなどのお題を絵に描き、ほかのみんなが当てるスピード勝負。ジェスチャーの代わりにペンで伝えるクリスマス版です。オンラインで各自のスマホから遊んでも、1台を回しても楽しめます。2〜8人で遊べます。",
      howTo: [
        "「1台で遊ぶ」ならスマホを回し、「オンラインで遊ぶ」ならリンクを家族に送ります（クリスマスのお題はあらかじめ選ばれています）。",
        "絵を描く人は、かんたん・ふつう・むずかしいの3つのクリスマスのお題から1つを選びます。むずかしいほど高得点です。",
        "みんなは答えを入力します。位置が合っている文字は空欄に表示されます。最初に正解した人がそのターンの勝ちで、描いた人にも半分のスコアが入ります。",
      ],
      tips: [
        "まずは形から、細かいところは後で。三角と星を描くだけで、クリスマスツリーだと伝わります。",
        "長いお題は、パーツを順番に描いていくと、答える側が文をつなげやすくなります。",
        "答える人は、まず definitely なクリスマスの定番から言ってみて、ダメなら別の呼び方も試してみましょう。",
      ],
      faq: [
        ["クリスマスのお絵かきクイズはどう遊ぶの？", "1人が文字や数字を使わずにクリスマスのお題を絵に描き、ほかの人が当てます。このゲームではお題の選択、時間の計測、スコア管理をおまかせ。オンラインでも1台でも遊べます。"],
        ["クリスマスのジェスチャーゲームに近いですか？", "はい。動いて伝える代わりに絵で伝えます。家族や友だち、ビデオ通話、立ち上がりたくない人もいるパーティーにぴったりです。"],
        ["遠くにいる家族も参加できますか？", "はい。「オンラインで遊ぶ」を選んでリンクを送れば、最大8人がそれぞれのスマホやパソコンから描いたり答えたりできます。"],
      ],
    },
    "scramble-christmas": {
      intro:
        "クリスマスのことばを並べ替えて遊ぶ、無料のオンラインアナグラムです。「ソリ」「ツリー」「ユキダルマ」「ケーキ」など、バラバラになったクリスマスのことばを1つずつ元に戻します。クリスマス、ウィンターワンダーランド、クリスマスの食べ物、サンタの工房の4つのことばリストに、かんたんからむずかしいまでの3レベル。毎回新しいことばが出るので、印刷は不要です。",
      howTo: [
        "かんたん・ふつう・むずかしいから選びます。1ラウンドは同じテーマのクリスマスのことばが6〜8個。テーマがヒントになります。",
        "文字を順番にタップしてことばを作ります。置いた文字をタップすると戻せます。",
        "すべて解けたら終了です。素早く解くとコンボが続きます。ヒントを使うと次の1文字を置いてくれます。",
      ],
      tips: [
        "まずはよくある語尾を考えましょう。「ー」や「ス」「ル」などは後ろにくることが多いです。",
        "文字を声に出して読んでみると、ことばがひらめくことがあります。",
        "かんたんは最初の1文字が表示されるので、小さなお子さまにおすすめです。",
      ],
      faq: [
        ["印刷できるクリスマスのアナグラムはありますか？", "このゲームは画面上で遊ぶタイプで、毎回新しいことばが出ます。答え付きで印刷したい方は、30問のクリスマスのアナグラム攻略ガイドをご覧ください。"],
        ["子どもでも遊べますか？", "かんたんは短いクリスマスのことばで最初の1文字も表示されます。むずかしいは長いことばが出るので、大人も楽しめます。"],
        ["みんなで競争できますか？", "はい。「オンラインで遊ぶ」を選んでリンクを送ると、全員が同じことばを同時に解きます。"],
      ],
    },
    "bingo-christmas": {
      intro:
        "無料で遊べるクリスマスビンゴです。離れて暮らす家族とオンラインで遊んだり、Hopsと仲間たちと対戦したり、「コーラー」を開いて印刷したカードで自宅のクリスマスビンゴ大会を開いたりできます。75球（アメリカ式）か90球（イギリス式）を選んで、数字に印をつけ、各賞を最初に宣言しましょう。",
      howTo: [
        "75球か90球か、ボールが出るスピードを選びます。",
        "呼ばれた数字をカードにマークして、各賞を最初に宣言します。まずは1列、次にカード全部です（90球は1列、2列、フルハウス）。",
        "みんなで集まって遊ぶときは「コーラー」を選び、クリスマスカードを6枚印刷して、テレビにボードを映します。",
      ],
      tips: [
        "コーラーモードの「次のボール」は、いちばん小さい子に任せましょう。きっと大喜びです。",
        "1列ごとに小さな賞品を用意すると、最後のフルハウスまでみんなが盛り上がります。",
      ],
      faq: [
        ["クリスマスビンゴはどう遊ぶの？", "ふつうのビンゴと同じです。各自がカードを持ち、数字が1つずつ引かれ、1列かカード全部を最初に揃えた人がその賞を獲得します。ここではクリスマスカラーで、オンラインでも自宅でも遊べます。"],
        ["クリスマスビンゴのカードは印刷できますか？", "はい。コーラーモードで「カード6枚を印刷」をタップすると新しいカードが出てきます。スマホ、タブレット、テレビからゲームを進行できます。"],
      ],
    },
    "bingo-caller": {
      intro:
        "無料のオンラインビンゴコーラーです。ボールを1つずつ引き、呼ばれた数字をボードで確認でき、読み上げにも対応。参加者用のカードも印刷できます。75球（アメリカ式）と90球（イギリス式・トンボラ・ロト）に対応し、スマホ、タブレット、パソコン、テレビで使えます。",
      howTo: [
        "75球か90球を選びます。",
        "「次のボール」をタップして1つずつ呼ぶか、「自動コール」をオンにしてスピードを選びます。",
        "当たった人のカードは、呼ばれた数字が光るボードと照らし合わせて確認します。「新しいゲーム」でボールがリセットされます。",
      ],
      tips: [
        "画面をテレビに映すと、全員がボードを見られます。",
        "「読み上げ」をオンにすれば、コーラーも一緒にゲームに参加できます。",
      ],
      faq: [
        ["ビンゴコーラーとは？", "数字を引いて読み上げる人（またはツール）のことです。このコーラーはランダムに数字を引き、ボードを表示し、すべてのコールを読み上げます。"],
        ["ビンゴカードは無料で印刷できますか？", "はい。「カード6枚を印刷」をタップすると印刷用のシートが出ます。もう一度印刷すると、カードの中身はすべて違うものになります。"],
        ["ビンゴのやり方は？", "それぞれ数字の書かれたカードを持ちます。読み上げ役が玉を1つずつ引き、カードにある数字に印をつけます。最初に1列（または決めた形、全部）がそろった人がビンゴと言い、引いた数字と照らし合わせます。"],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "クリスマスのことばを探す、無料のオンラインことば探しです。サンタ、ソリ、トナカイ、モール、ミンスパイなど、たて・よこ・ななめに隠れたクリスマスのことばを見つけましょう。クリスマス、ウィンターワンダーランド、クリスマスの食べ物、サンタの工房の4つのことばリストに、かんたんからむずかしいまでの3つのサイズ。毎回新しい盤面になるので、印刷は不要です。",
      howTo: [
        "かんたん・ふつう・むずかしいから選びます。1つの盤面に同じテーマのクリスマスのことばが8〜14個隠れています。",
        "ことばの上をなぞるか、最初と最後の文字をタップします。ことばはよこ・たて・ななめ、むずかしいでは逆向きにも並びます。",
        "リストのことばをすべて見つけたら終了です。早く見つけるほどコンボが続き、スコアも伸びます。",
      ],
      tips: [
        "「ッ」「ン」「ー」など目立つ文字から探すと見つけやすくなります。",
        "「クリスマスツリー」のような長いことばは、盤面にマークが増える前の序盤に探すのがおすすめです。",
        "困ったときはヒントを使いましょう。まだ見つけていないことばの最初の1文字が光ります。",
      ],
      faq: [
        ["印刷できるクリスマスのことば探しはありますか？", "このゲームは画面上で遊ぶタイプで、毎回新しい盤面が作られるので遊びきれません。スマホ、タブレット、パソコンで無料で遊べて、印刷は不要です。"],
        ["子どもでも遊べますか？", "かんたんは短いクリスマスのことばと小さめの盤面なので、小さなお子さまにぴったり。むずかしいは大人でも歯ごたえがあります。"],
        ["どんなクリスマスのことばが出ますか？", "クリスマス（サンタ、ソリ、エンジェル、スター）、冬（ユキダルマ、ツララ、テブクロ）、クリスマスの食べ物（ケーキ、チキン、クッキー）、サンタの工房（オモチャ、リボン、ルドルフ）です。"],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "答え付きのクリスマス映画クイズ全24問。「ホーム・アローン」「エルフ」「ポーラー・エクスプレス」「クラウス」「ダイ・ハード」「マペットのクリスマス・キャロル」など、みんなが観ている定番クリスマス映画から出題します。答えは4択で、早く答えるとボーナス点が入ります。家族で盛り上がるパーティーモードや、最大8人のオンライン対戦も楽しめます。",
      howTo: [
        "タイムバーがなくなる前に4つの答えから1つをタップしましょう。正解で100点、さらに早さに応じて最大100点が加わります。",
        "1問ごとに正解が表示され、豆知識がつくこともあります。",
        "1人で遊ぶ、パーティーモードで1台を回しながら交代で遊ぶ、オンラインで最大8人が同時に答える、の3つから選べます。",
      ],
      tips: [
        "タップする前に4つの答えをすべて読みましょう。",
        "声に出してみるのがおすすめ。話しながら考えると思い出しやすくなります。",
        "いろいろ遊びたいなら、クリスマスクイズのトップページにすべてのパックがそろっています。",
      ],
      faq: [
        ["クリスマス映画のクイズにはどんな問題がありますか？", "「ホーム・アローン」でケビンの家族が飛行機で向かう先（パリ）、「エルフ」でバディを演じる俳優（ウィル・フェレル）、「クラウス」でイェスペルの仕事（郵便配達員）などを出題します。ほかにも21問あります。"],
        ["みんなで遊べますか？", "はい。パーティーモードなら1台のスマホを回して遊べます。オンラインなら、リンクを共有して最大8人がそれぞれのスマホで参加できます。"],
        ["無料ですか？", "はい、無料です。スマホ、タブレット、パソコンのブラウザで遊べ、登録もダウンロードも必要ありません。"],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "答え付きのクリスマスなぞなぞ全25問。ツリー、靴下、雪だるま、煙突、アドベントカレンダーなど、クリスマスに目にするものが「わたしは何？」と問いかけます。どれも4択なので、子どもから大人まで楽しめます。",
      howTo: [
        "タイムバーがなくなる前に4つの答えから1つをタップしましょう。正解で100点、さらに早さに応じて最大100点が加わります。",
        "1問ごとに正解が表示され、豆知識がつくこともあります。",
        "1人で遊ぶ、パーティーモードで1台を回しながら交代で遊ぶ、オンラインで最大8人が同時に答える、の3つから選べます。",
      ],
      tips: [
        "タップする前に4つの答えをすべて読みましょう。",
        "声に出してみるのがおすすめ。話しながら考えると思い出しやすくなります。",
        "いろいろ遊びたいなら、クリスマスクイズのトップページにすべてのパックがそろっています。",
      ],
      faq: [
        ["子ども向けのクリスマスなぞなぞはありますか？", "「鼻はにんじん、目は石炭。お日さまが出ると消えちゃう。わたしは何？」（答えは雪だるま）が人気です。このページには全25問あり、どれも4択です。"],
        ["みんなで遊べますか？", "はい。パーティーモードなら1台のスマホを回して遊べます。オンラインなら、リンクを共有して最大8人がそれぞれのスマホで参加できます。"],
        ["無料ですか？", "はい、無料です。スマホ、タブレット、パソコンのブラウザで遊べ、登録もダウンロードも必要ありません。"],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "クリスマスの絵文字クイズです。3〜4個の絵文字から、クリスマス映画やクリスマスソングを当てましょう。たとえば、家と男の子と飛行機なら「ホーム・アローン」。全15問、答えは4択で、1人でも、1台のスマホを回しても、最大8人のオンラインでも遊べます。",
      howTo: [
        "タイムバーがなくなる前に4つの答えから1つをタップしましょう。正解で100点、さらに早さに応じて最大100点が加わります。",
        "1問ごとに正解が表示され、豆知識がつくこともあります。",
        "1人で遊ぶ、パーティーモードで1台を回しながら交代で遊ぶ、オンラインで最大8人が同時に答える、の3つから選べます。",
      ],
      tips: [
        "タップする前に4つの答えをすべて読みましょう。",
        "声に出してみるのがおすすめ。話しながら考えると思い出しやすくなります。",
        "いろいろ遊びたいなら、クリスマスクイズのトップページにすべてのパックがそろっています。",
      ],
      faq: [
        ["クリスマスの絵文字クイズとは何ですか？", "いくつかの絵文字を見て、それが表すクリスマス映画やクリスマスソングを当てるクイズです。🔔🔔🛷は「ジングル・ベル」、🏠👦🧳✈️は「ホーム・アローン」です。"],
        ["みんなで遊べますか？", "はい。パーティーモードなら1台のスマホを回して遊べます。オンラインなら、リンクを共有して最大8人がそれぞれのスマホで参加できます。"],
        ["無料ですか？", "はい、無料です。スマホ、タブレット、パソコンのブラウザで遊べ、登録もダウンロードも必要ありません。"],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "クロンダイク・ソリティアの3枚めくりは、山札を3枚ずつめくり、いちばん上の1枚だけが使える昔ながらのルールです。1枚めくりよりぐっと手ごたえがあります。ここに出てくるすべての配置はソルバーでチェック済みなので、どのゲームも必ずクリアできます。",
      howTo: [
        "52枚のカードをすべて、上にある4つの組札に集めましょう。各マークをAからKまで順に積み上げます。",
        "7列の場札では、色を交互にして数字を小さくしながら重ねます（黒の10に赤の9など）。表向きのカードの並びはまとめて動かせます。空いた列に置けるのはKだけです。",
        "山札をタップすると3枚がめくれます。使えるのは3枚のうち一番上の1枚だけ。それを使うと、下の1枚が使えるようになります。",
        "山札がなくなったら、空いた場所をタップして捨て札を山札に戻し、もう一度めくれます。回数に制限はありません。",
        "「ふつう」の配置は3枚めくりでも遊びやすく、「むずかしい」の配置はソルバーが解くのにいちばん時間がかかったものです。「元に戻す」はいつでも使え、「教えて」ではHopsがおすすめの一手と理由を教えてくれます。",
      ],
      tips: [
        "山札の順番を覚えましょう。3枚ずつだと3枚目ごとにしか取れないので、捨て札から1枚使うまでは毎周同じカードが出てきます。捨て札から1枚使うと順番がずれて、新しいカードに手が届きます。",
        "山札をめくる前に、場札でできる動きをすべてやっておきましょう。列で出したカードが、ほしい捨て札を使えるようにしてくれることがあります。",
        "列を空けるのは、置けるKが手元にあるときだけにしましょう。",
        "小さい数字を急いで組札に送らないようにしましょう。場札の3や4が、反対の色の捨て札を置ける唯一の場所になることもあります。",
      ],
      faq: [
        ["クロンダイクの3枚めくりとは何ですか？", "山札を3枚ずつめくって遊ぶクロンダイク・ソリティアです。山札をタップするたびに3枚がめくれ、使えるのは一番上の1枚だけ。「3枚めくり」や「3枚引き」とも呼ばれます。"],
        ["3枚めくりは1枚めくりより難しいですか？", "はい。1周で取れるのは3枚に1枚だけなので、先を読む力がより大切です。GameLakeの3枚めくりの配置は、すべてコンピューターで先に解いてあるので、必ずクリアできます。"],
        ["山札は何回まで繰り返せますか？", "何回でも大丈夫です。山札がなくなったら、その場所をタップして捨て札を戻しましょう。"],
        ["1枚めくりはどこで遊べますか？", "ソリティアのトップページで遊べます。「かんたん」と「デイリー」は1枚ずつめくります。"],
      ],
    },
    "spider-4-suits": {
      intro:
        "4スートのスパイダーソリティアは、スパイダーの上級者向けバージョンです。使うのは4種類のスート、2組のデッキ、10列の場札。同じスートでそろった並びだけがまとめて動かせます。根気と「元に戻す」をたくさん使うことになり、4スートの配置にはクリアできないものもあります。だからこそ、勝てたときの達成感は格別です。",
      howTo: [
        "104枚のカードを配ります。54枚は10列の場札に並べ、各列のいちばん下の1枚だけが表向きです。残りの50枚は山札に置かれ、5回に分けて配れます。",
        "スートに関係なく、ランクが1つ大きいカードの上にカードを置けます。ハートの7はクラブの8の上に置けます。",
        "まとめて動かせるのは、同じスートで順番どおりに並んだカードだけです。スートが混ざった並びは、1枚ずつ動かしてほぐす必要があります。",
        "同じスートでKからAまでそろえると、その並びは場から消えます。8つの並びをすべて消せばクリアです。",
        "山札をタップすると、すべての列に1枚ずつ配られます（空の列があるときは配れません）。レベルボタンでは、1・2・4スートをいつでも切り替えられます。",
      ],
      tips: [
        "選べるときは、できるだけ同じスートでつなげましょう。同じスートの並びは動かせますが、混ざった並びはほぐすまで動かせません。",
        "空の列はいちばん頼りになる道具です。完全に埋めてしまう前に、並びを動かしたり裏向きのカードをめくったりするのに使いましょう。",
        "裏向きのカードが多い列から優先して崩しましょう。あとで必要になるカードが隠れています。",
        "新しい段を配る前に、場札を整理しておきましょう。配るたびに全列へ1枚ずつ乗るので、完成間近の並びが隠れてしまうことがあります。",
        "4スートでは、まず1つの手順を試して、行き詰まったら「元に戻す」でやり直しましょう。ここでは「元に戻す」に回数制限はありません。",
      ],
      faq: [
        ["4スートのスパイダーソリティアはどれくらい難しいですか？", "スパイダーでいちばん難しいレベルです。スートが4種類あるため、並びの多くが混ざってしまい、動かせる手がぐっと少なくなります。上手な人でもすべてに勝てるわけではありませんが、かなりの割合で勝つことができます。"],
        ["4スートのスパイダーソリティアは、すべてクリアできますか？", "いいえ。4スートの配置には、そもそも解けないものがあります。「元に戻す」でいくつか試しても行き詰まったら、新しいゲームを始めましょう。"],
        ["1スート・2スート・4スートの違いは何ですか？", "2組のデッキに含まれるスートの数です。1スートはすべてスペードなので、どの並びも動かせます。2スートでは半分ほどが動かせます。4スートでは、同じスートで丁寧に並べないと動かせません。"],
        ["無料で遊べますか？", "はい。4スートのスパイダーソリティアは、スマホでもタブレットでもパソコンでも、ブラウザで無料で遊べます。ダウンロードもアカウント登録も不要です。"],
      ],
    },
    "spider-1-suit": {
      intro:
        "1スートのスパイダーソリティアは、のんびり遊べるスパイダーです。使うのは2組分のスペードだけなので、作った並びはすべてまとめて動かせます。スパイダーの仕組みを覚えるのにぴったりで、ほとんどのゲームがクリアできます。",
      howTo: [
        "スペード104枚を配ります。54枚は10列の場札に並べ（いちばん下の1枚だけ表向き）、残りの50枚は山札に置かれて5回に分けて配れます。",
        "ランクが1つ大きいカードの上にカードを置きます。スートが1つだけなので、順番どおりの並びはすべてまとめて動かせます。",
        "KからAまでの並びを作ると、その並びは場から消えます。8つの並びをすべて消せばクリアです。",
        "山札をタップすると、すべての列に新しいカードが1枚ずつ配られます。空の列があるときは配れません。",
        "慣れてきたら、レベルボタンで2スートや4スートに切り替えましょう。",
      ],
      tips: [
        "まずは裏向きのカードを減らしましょう。めくるたびに選べる手が増えます。",
        "空の列を作ると、長い並びを分けて、よりよい場所に組み直せます。",
        "カードはできるだけ大きいカードの上に置きましょう。7の上に6を置くほうが、そのままにしておくよりも有利です。",
        "新しい段を配る前に、今ある手を使い切りましょう。配ったカードは全列の上に乗ります。",
      ],
      faq: [
        ["1スートのスパイダーは簡単ですか？", "スパイダーでいちばん簡単なレベルで、最初に遊ぶのにおすすめです。作戦は必要ですが、ほとんどのゲームがクリアできます。"],
        ["スパイダーソリティアの1スートとは何ですか？", "2組のデッキがどちらもスペードだけです。スートをそろえる必要がないので、順番どおりの並びならどれでも動かせます。"],
        ["スパイダーソリティアはどうすれば勝ちですか？", "KからAまでの並びを8つ完成させると勝ちです。完成した並びは場から消え、場札がなくなればクリアです。"],
        ["もっと難しいレベルでも遊べますか？", "はい。場札の上にあるボタンで2スートか4スートを選べます。4スートのスパイダーソリティアのページを開くこともできます。"],
      ],
    },
    "wordsearch-hard": {
      intro:
        "いつものグリッドでは物足りない人のための、むずかしいことば探しです。「むずかしい」は12×12のグリッドで、後ろ向きを含む8方向にことばが隠れています。「エキスパート」は14×14で、ことばも長め。グリッドは隠れたことばの文字で作られていて、ことばの途中で途切れるおとりも仕掛けられています。",
      howTo: [
        "リストにあることばを、グリッドの中からすべて見つけましょう。ことばは横、縦、斜め、そして後ろ向きにも並んでいます。",
        "ことばの上をなぞって囲むか、最初の文字をタップしてから最後の文字をタップします。",
        "むずかしい：12×12のグリッドに11語。エキスパート：14×14のグリッドに、4文字以上のことば12語。",
        "エキスパートでは、おとりに注意しましょう。本物のことばの最初の数文字が別の方向に並び、途中で途切れています。なぞる前に、ことば全体を確かめましょう。",
        "ヒントは1ゲームに3回使えます。「教えて」を押すと、Hopsが次にどのことばが見つけやすいか、その理由といっしょに教えてくれます。",
      ],
      tips: [
        "ことばの最初の文字ではなく、あまり使われない文字から探しましょう。エキスパートのグリッドは隠れたことばの文字で作られているので、よく使う文字はあちこちにあります。",
        "後ろ向きも確認しましょう。ことばの最後の2文字をセットで探すと見つけやすくなります。右から左、下から上に隠れていることもよくあります。",
        "あちこち飛ばずに、1行ずつ、または1列ずつ、順番に目を動かしましょう。",
        "「ッ」「ー」「ン」のような目立つ文字は見つけやすいので、まずそこから探してみましょう。",
      ],
      faq: [
        ["ことば探しが難しくなるのはどんなときですか？", "グリッドが大きい、ことばの数が多い、後ろ向きを含む8方向にことばがある、本物のことばに見えるおとりがある、といった場合です。エキスパートにはこのすべてがそろっています。"],
        ["ことばは何方向に並びますか？", "8方向です。左から右、右から左、上、下、そして4つの斜めです。"],
        ["おとりとは何ですか？", "エキスパートでは、本物のことばの最初の部分だけが途中で途切れた形で、いくつかグリッドに仕掛けられています。最初の文字を目印に探すのが、ぐっと難しくなります。"],
        ["無料で遊べますか？", "はい。むずかしいことば探しは、スマホでもパソコンでもブラウザで無料で遊べます。ダウンロードもアカウント登録も不要です。"],
      ],
    },
    "mapquiz-europe": {"intro": "ヨーロッパの地図クイズを無料で遊べます。ロシアやトルコから、バチカン市国、サンマリノ、モナコ、リヒテンシュタイン、アンドラといった極小国まで、全46か国を地図上でタップしましょう。大きな国から小さな国へレベルごとに進めるほか、「むずかしい」に切り替えて、光った国の名前を入力することもできます。", "howTo": ["地図にはヨーロッパが表示されます。上に国名が出るので、その国をタップしましょう。1か国につきタップは3回までです。", "各レベルは10か国で、8か国正解でクリアです。最初のレベルは大きな国、後のレベルは小さな国が出ます。", "拡大は2本指、マウスホイール、＋と－で、ドラッグで移動できます。小さな国にはタップできる丸印があります。", "むずかしい：国が光るので、その名前を入力します。「教えて」を押すと、探す場所を輪で囲んでくれます。"], "tips": ["まずは大きな国から覚えましょう。ロシア、ウクライナ、フランス、スペイン、スウェーデン、ドイツ、フィンランド、ノルウェー、ポーランドで地図の大部分を占めます。", "難所はバルカン半島です。北西から南へ、スロベニア、クロアチア、ボスニア・ヘルツェゴビナ、セルビア、モンテネグロ、北マケドニア、アルバニア、そしてギリシャの順に並んでいます。", "極小国は拡大して探しましょう。サンマリノとバチカン市国はイタリアの中、モナコはフランスの海岸沿い、リヒテンシュタインはスイスとオーストリアの間、アンドラはフランスとスペインの間にあります。"], "faq": [["ヨーロッパの地図には何か国ありますか？", "全部で46か国です。ロシア、トルコ、キプロスのほか、バチカン市国やモナコなどの極小国も含まれます。"], ["ヨーロッパで一番小さい国はどこですか？", "バチカン市国、モナコ、サンマリノ、リヒテンシュタイン、マルタ、アンドラです。地図上ではタップできる丸印が付いています。"], ["国名を入力して答えることはできますか？", "はい。「むずかしい」では国が光るので、その名前を入力します。入力中は候補も表示されます。"]]},
    "mapquiz-africa": {"intro": "アフリカの地図クイズを無料で遊べます。最大の国アルジェリアから、セーシェル、モーリシャス、カーボベルデといった島国まで、アフリカ54か国すべてを地図上でタップしましょう。レベルは大きな国から始まり、だんだん小さな国へ進みます。「むずかしい」では光った国の名前を入力します。", "howTo": ["地図にはアフリカが表示されます。上に国名が出るので、その国をタップしましょう。1か国につきタップは3回までです。", "各レベルは10か国で、8か国正解でクリアです。最初のレベルは大きな国、後のレベルは小さな国が出ます。", "拡大は2本指、マウスホイール、＋と－で、ドラッグで移動できます。小さな国にはタップできる丸印があります。", "むずかしい：国が光るので、その名前を入力します。「教えて」を押すと、探す場所を輪で囲んでくれます。"], "tips": ["海岸線を手がかりにしましょう。地中海沿いにはモロッコ、アルジェリア、チュニジア、リビア、エジプトが、「アフリカの角」にはエリトリア、ジブチ、ソマリアがあります。", "小さな国が最も密集しているのは西アフリカです。セネガルとガンビアからナイジェリア、カメルーンまで、海岸沿いにたどっていきましょう。", "島国は6つあります。カーボベルデ、サントメ・プリンシペ、コモロ、マダガスカル、モーリシャス、セーシェルです。"], "faq": [["アフリカには何か国ありますか？", "54か国で、この地図にはそのすべてが入っています。"], ["アフリカで一番大きい国はどこですか？", "アルジェリアです。次いでコンゴ民主共和国、スーダンの順に大きい国です。"], ["他の国にすっぽり囲まれている国はありますか？", "レソトは南アフリカに完全に囲まれています。ガンビアも、海岸を除いてセネガルに囲まれています。"]]},
    "mapquiz-asia": {"intro": "アジアの地図クイズを無料で遊べます。トルコや中東から、中国、インド、日本、インドネシア、さらにシンガポール、バーレーン、モルディブなどの小さな国まで、アジア48か国を地図上でタップしましょう。10問ずつのレベルをクリアしたり、「むずかしい」で国名を入力したりして楽しめます。", "howTo": ["地図にはアジアが表示されます。上に国名が出るので、その国をタップしましょう。1か国につきタップは3回までです。", "各レベルは10か国で、8か国正解でクリアです。最初のレベルは大きな国、後のレベルは小さな国が出ます。", "拡大は2本指、マウスホイール、＋と－で、ドラッグで移動できます。小さな国にはタップできる丸印があります。", "むずかしい：国が光るので、その名前を入力します。「教えて」を押すと、探す場所を輪で囲んでくれます。"], "tips": ["まず中国、インド、ロシアを目印にして、その周りの国を埋めていきましょう。", "中央アジアの5つの「〜スタン」は、アフガニスタンの北にまとまっています。カザフスタン、ウズベキスタン、トルクメニスタン、キルギス、タジキスタンです。", "東南アジアは半島と島が中心です。大陸側にはミャンマー、タイ、ラオス、カンボジア、ベトナムが、海側にはマレーシア、インドネシア、フィリピン、ブルネイ、シンガポール、東ティモールがあります。"], "faq": [["アジアの地図には何か国ありますか？", "48か国です。一部がヨーロッパにもまたがるロシアとトルコも含まれます。"], ["アジアで一番小さい国はどこですか？", "モルディブ、シンガポール、バーレーンです。拡大して丸印をタップしましょう。"], ["中東の地図もありますか？", "はい。中東には16か国の専用地図があります。"]]},
    "mapquiz-middle-east": {"intro": "中東の地図クイズを無料で遊べます。エジプトやトルコから、イラン、サウジアラビア、イエメン、湾岸諸国まで、中東16か国を地図上でタップしましょう。コンパクトな地図なので数分でクリアできます。「むずかしい」では国名を入力します。", "howTo": ["地図には中東が表示されます。上に国名が出るので、その国をタップしましょう。1か国につきタップは3回までです。", "各レベルは10か国で、8か国正解でクリアです。最初のレベルは大きな国、後のレベルは小さな国が出ます。", "拡大は2本指、マウスホイール、＋と－で、ドラッグで移動できます。小さな国にはタップできる丸印があります。", "むずかしい：国が光るので、その名前を入力します。「教えて」を押すと、探す場所を輪で囲んでくれます。"], "tips": ["まずは大きな4か国、サウジアラビア、イラン、エジプト、トルコから覚えましょう。", "ペルシャ湾岸は北から南へ、クウェート、バーレーン（島なので拡大してください）、カタール、アラブ首長国連邦、オマーンの順です。", "地中海沿岸は北から南へ、シリア、レバノン、パレスチナの順で、ヨルダンはその内陸側にあります。"], "faq": [["中東の地図にはどの国がありますか？", "バーレーン、キプロス、エジプト、イラン、イラク、ヨルダン、クウェート、レバノン、オマーン、パレスチナ、カタール、サウジアラビア、シリア、トルコ、アラブ首長国連邦、イエメンです。"], ["中東で一番小さい国はどこですか？", "ペルシャ湾に浮かぶ島国のバーレーンです。タップできる丸印が付いています。"], ["1レベルにどれくらいかかりますか？", "約1分です。10か国で、1か国につきタップは3回までです。"]]},
    "mapquiz-north-america": {"intro": "地図クイズ「北アメリカ」を無料で遊べます。カナダ、アメリカ合衆国、メキシコ、中央アメリカの7か国、カリブ海の島国まで、北アメリカの23か国を地図上でタップしましょう。小さな島は拡大してタップ、10問ずつのレベルをクリア、むずかしいでは国名を入力します。", "howTo": ["地図に北アメリカが表示されます。国名が上に出るので、その国をタップしましょう。1か国につき3回までタップできます。", "1レベルは10か国で、8か国正解でクリアです。最初のレベルは大きな国、後のレベルは小さな国が出ます。", "2本指、マウスホイール、または＋と－で拡大し、ドラッグで移動できます。小さな国にはタップできる丸印があります。", "むずかしい：国が光るので、国名を入力します。「教えて」を使うと、探す場所が輪で示されます。"], "tips": ["カナダ、アメリカ合衆国、メキシコは簡単です。難しいのは中央アメリカとカリブ海です。", "中央アメリカは、グアテマラとベリーズからパナマまで続いています。", "カリブ海の島々はこの地図ではとても小さいので、拡大するか、「中央アメリカ・カリブ海」の地図で近くから見てみましょう。"], "faq": [["北アメリカには何か国ありますか？", "カナダからトリニダード・トバゴまで、独立国は23か国です。"], ["中央アメリカは北アメリカに含まれますか？", "はい、カリブ海の島々とあわせて北アメリカに含まれます。"], ["グリーンランドは地図にありますか？", "地図には表示されますが、デンマーク王国の一部なので出題されません。"]]},
    "mapquiz-central-america": {"intro": "地図クイズ「中央アメリカ・カリブ海」を無料で遊べます。グアテマラからパナマまでの中央アメリカ7か国と、バハマからトリニダード・トバゴまでのカリブ海の島国13か国を、拡大した地図でタップしましょう。", "howTo": ["地図に中央アメリカとカリブ海が表示されます。国名が上に出るので、その国をタップしましょう。1か国につき3回までタップできます。", "1レベルは10か国で、8か国正解でクリアです。最初のレベルは大きな国、後のレベルは小さな国が出ます。", "2本指、マウスホイール、または＋と－で拡大し、ドラッグで移動できます。小さな国にはタップできる丸印があります。", "むずかしい：国が光るので、国名を入力します。「教えて」を使うと、探す場所が輪で示されます。"], "tips": ["中央アメリカは北から順に、グアテマラとベリーズ、エルサルバドルとホンジュラス、ニカラグア、コスタリカ、パナマです。", "まずは大きな島から。キューバ、ジャマイカ、そしてイスパニョーラ島（西がハイチ、東がドミニカ共和国）です。", "小さな島々は南東に連なっています。セントクリストファー・ネイビス、アンティグア・バーブーダ、ドミニカ国、セントルシア、セントビンセント・グレナディーン、グレナダ、さらに東にバルバドス、ベネズエラの近くにトリニダード・トバゴがあります。"], "faq": [["中央アメリカには何か国ありますか？", "7か国です。ベリーズ、コスタリカ、エルサルバドル、グアテマラ、ホンジュラス、ニカラグア、パナマです。"], ["カリブ海の島国はいくつありますか？", "独立国は13か国で、すべてこの地図に入っています。"], ["カリブ海で一番大きな国はどこですか？", "キューバです。"]]},
    "mapquiz-south-america": {"intro": "地図クイズ「南アメリカ」を無料で遊べます。北のコロンビアやベネズエラから南のチリやアルゼンチンまで、南アメリカの12か国を地図上でタップしましょう。すぐに覚えられて、むずかしいでは国名を入力します。", "howTo": ["地図に南アメリカが表示されます。国名が上に出るので、その国をタップしましょう。1か国につき3回までタップできます。", "1レベルは10か国で、8か国正解でクリアです。最初のレベルは大きな国、後のレベルは小さな国が出ます。", "2本指、マウスホイール、または＋と－で拡大し、ドラッグで移動できます。小さな国にはタップできる丸印があります。", "むずかしい：国が光るので、国名を入力します。「教えて」を使うと、探す場所が輪で示されます。"], "tips": ["西海岸は北から、コロンビア、エクアドル、ペルー、チリの順です。", "北の海岸は西から東へ、ベネズエラ、ガイアナ、スリナムです（隣のフランス領ギアナはフランスの一部です）。", "海に面していないのはボリビアとパラグアイの2か国です。ウルグアイはブラジルとアルゼンチンの間にあります。"], "faq": [["南アメリカには何か国ありますか？", "独立国は12か国です。フランス領ギアナはフランスの海外県です。"], ["一番大きな国はどこですか？", "ブラジルで、大陸の約半分を占めています。"], ["海に面していない国はどこですか？", "ボリビアとパラグアイです。"]]},
    "mapquiz-oceania": {"intro": "地図クイズ「オセアニア」を無料で遊べます。オーストラリア、ニュージーランド、パプアニューギニアのほか、パラオやミクロネシアからフィジー、サモア、トンガ、キリバスまで、太平洋の島国を地図上でタップしましょう。ほとんどが小さな島なので、拡大して丸印をタップしてください。", "howTo": ["地図にオセアニアが表示されます。国名が上に出るので、その国をタップしましょう。1か国につき3回までタップできます。", "1レベルは10か国で、8か国正解でクリアです。最初のレベルは大きな国、後のレベルは小さな国が出ます。", "2本指、マウスホイール、または＋と－で拡大し、ドラッグで移動できます。小さな国にはタップできる丸印があります。", "むずかしい：国が光るので、国名を入力します。「教えて」を使うと、探す場所が輪で示されます。"], "tips": ["オーストラリア、ニュージーランド、パプアニューギニアは簡単で、ほかは島国です。", "赤道より北にあるのは、パラオ、ミクロネシア連邦、マーシャル諸島、ナウルです。", "パプアニューギニアの南東には、ソロモン諸島、バヌアツ、フィジーがあり、さらに東にトンガとサモアがあります。"], "faq": [["オセアニアの地図には何か国ありますか？", "13か国です。オーストラリア、フィジー、キリバス、マーシャル諸島、ミクロネシア連邦、ナウル、ニュージーランド、パラオ、パプアニューギニア、サモア、ソロモン諸島、トンガ、バヌアツです。"], ["丸印になっている国があるのはなぜですか？", "この大きさでは見えないほど小さな島だからです。丸印をタップするか、拡大してみましょう。"], ["むずかしいですか？", "島国は少し難しめです。「教えて」を使うと、探す場所がわかります。"]]},
    "mapquiz-us-states": {"intro": "アメリカ50州クイズが無料で遊べます。テキサスやカリフォルニアのような大きな州から、ロードアイランドやデラウェアのような小さな州まで、地図上のすべての州をタップしましょう。アラスカとハワイは専用のコーナーにあります。10問ずつのレベルをクリアするか、むずかしいモードで光った州の名前を入力して挑戦できます。", "howTo": ["地図の上に州の名前が表示されるので、その州をタップします。チャンスは1問につき3回で、間違えるとどの州をタップしたかが表示されます。", "1レベルは10問で、8問見つければクリアです。最初は大きな州、だんだん小さな州が出題され、最終的に50州すべてを覚えられます。", "拡大は2本指、マウスホイール、または＋と−で行い、ドラッグで動かせます。とても小さな州には、タップできる丸印が付いています。", "アラスカとハワイは、アメリカの多くの地図と同じように左下のコーナーに表示されます。", "むずかしい：州が光るので、その名前を入力します。入力中は候補が表示されます。「教えて」を使うと、探す場所が円で示されます。"], "tips": ["まずは輪郭が特徴的な州から。フロリダ、テキサス、カリフォルニア、ミシガン、メーンは見つけやすい州です。", "西部の四角い州は、列ごとに覚えましょう。ワシントン、オレゴン、アイダホ、モンタナ。その下にネバダ、ユタ、ワイオミング、コロラドが並びます。", "ニューイングランドは小さな州が集まっています。拡大して、コネチカット、ロードアイランド、マサチューセッツ、バーモント、ニューハンプシャーを探しましょう。"], "faq": [["地図には何州ありますか？", "50州すべてです。ワシントンD.C.は州ではなく連邦直轄区なので、出題されません。"], ["いちばん大きい州と小さい州はどこですか？", "いちばん大きいのはアラスカ、いちばん小さいのはロードアイランドです。"], ["アラスカとハワイはどこにありますか？", "左下のコーナーにあります。ほとんどのアメリカ地図と同じく、小さく、本土の近くに描かれています。"]]},
    "mapquiz-es-provinces": {"intro": "スペイン県クイズが無料で遊べます。ア・コルーニャやジローナからカディス、カナリア諸島まで、スペイン全50県を地図でタップしましょう。レベルは大きな県から始まり、だんだん小さな県が出題されます。むずかしいモードでは、光った県の名前を入力します。", "howTo": ["地図の上に県の名前が表示されるので、その県をタップします。チャンスは1問につき3回で、間違えるとどの県をタップしたかが表示されます。", "1レベルは10問で、8問見つければクリアです。最初は大きな県、だんだん小さな県が出題され、最終的に50県すべてを覚えられます。", "拡大は2本指、マウスホイール、または＋と−で行い、ドラッグで動かせます。とても小さな県には、タップできる丸印が付いています。", "カナリア諸島は左下の枠の中に表示されます。", "むずかしい：県が光るので、その名前を入力します。入力中は候補が表示されます。「教えて」を使うと、探す場所が円で示されます。"], "tips": ["まずは海岸線から。海沿いの県が、内陸の県をぐるりと囲んでいます。", "自治州ごとにまとめると覚えやすくなります。アンダルシアは8県、カスティーリャ・イ・レオンは9県、カタルーニャは4県、ガリシアは4県です。", "カナリア諸島（ラス・パルマスとサンタ・クルス・デ・テネリフェ）は、左下の枠の中にあります。"], "faq": [["スペインにはいくつ県がありますか？", "50県です。このほかに自治都市のセウタとメリリャがありますが、この地図には含まれません。"], ["いちばん大きい県と小さい県はどこですか？", "いちばん大きいのはバダホス、いちばん小さいのはギプスコアです。"], ["カナリア諸島はどこにありますか？", "左下の枠の中にあり、本土と同じ縮尺で表示されます。"]]},
    "mapquiz-tr-provinces": {"intro": "トルコ地図ゲームが無料で遊べます。西のエディルネから東のハッカリまで、トルコ全81県を地図でタップしましょう。最初のレベルはコンヤやスィヴァスなど大きな県から、後半は小さな県も登場します。むずかしいモードでは、光った県の名前を入力します。", "howTo": ["地図の上に県の名前が表示されるので、その県をタップします。チャンスは1問につき3回で、間違えるとどの県をタップしたかが表示されます。", "1レベルは10問で、8問見つければクリアです。最初は大きな県、だんだん小さな県が出題され、最終的に81県すべてを覚えられます。", "拡大は2本指、マウスホイール、または＋と−で行い、ドラッグで動かせます。とても小さな県には、タップできる丸印が付いています。", "むずかしい：県が光るので、その名前を入力します。入力中は候補が表示されます。「教えて」を使うと、探す場所が円で示されます。"], "tips": ["海岸線を手がかりにしましょう。北は黒海、西はエーゲ海、南は地中海に面した県があります。", "大都市を目印にします。イスタンブール、アンカラ、イズミル、ブルサ、アンタルヤが覚えやすい目印です。", "東部には中くらいの県が密集しています。ワン湖のまわりから順に覚えましょう。"], "faq": [["トルコにはいくつ県がありますか？", "81県です。"], ["いちばん大きい県と小さい県はどこですか？", "いちばん大きいのはコンヤ、いちばん小さいのはヤロヴァです。"], ["名前を入力して答えられますか？", "はい、むずかしいモードで可能です。県が光るので、その名前を入力します。"]]},
    "mapquiz-br-states": {"intro": "ブラジル州クイズが無料で遊べます。巨大なアマゾナスやパラーから、小さなセルジッペやアラゴアスまで、ブラジルの26州と連邦区を地図でタップしましょう。10問ずつのレベルをクリアするか、むずかしいモードで光った州の名前を入力して挑戦できます。", "howTo": ["地図の上に州の名前が表示されるので、その州をタップします。チャンスは1問につき3回で、間違えるとどの州をタップしたかが表示されます。", "1レベルは10問で、8問見つければクリアです。最初は大きな州、だんだん小さな州が出題され、最終的に27すべてを覚えられます。", "拡大は2本指、マウスホイール、または＋と−で行い、ドラッグで動かせます。とても小さな州には、タップできる丸印が付いています。", "むずかしい：州が光るので、その名前を入力します。入力中は候補が表示されます。「教えて」を使うと、探す場所が円で示されます。"], "tips": ["まずは巨大な州から。アマゾナス、パラー、マットグロッソ、ミナスジェライスです。", "北東部の9州は海岸沿いに並んでいます。マラニャンからバイーアまで、順に覚えましょう。", "連邦区は、ゴイアス州の中にあるブラジリアのまわりの小さな四角い地域です。"], "faq": [["ブラジルにはいくつ州がありますか？", "26州と連邦区で、この地図では全部で27か所です。"], ["いちばん大きい州と小さい州はどこですか？", "いちばん大きいのはアマゾナス、州でいちばん小さいのはセルジッペです。"], ["ブラジリアはどこにありますか？", "連邦区にあり、ゴイアス州に囲まれた小さな地域です。"]]},
    "mapquiz-fr-departments": {"intro": "フランスの県クイズを無料で遊べます。地図上で、フランス本土とコルシカ島の96県をタップしましょう。北のノール県やフィニステール県から、アルプ＝マリティーム県、コルス＝デュ＝シュド県まで出題されます。最初のレベルは面積の大きい県、後半のレベルはパリ周辺の小さな県が中心です。「むずかしい」では県が光るので、その名前を入力して答えます。", "howTo": ["地図の上に県の名前が出ます。その県をタップしましょう。チャンスは1問につき3回で、まちがえると、タップした県がどこだったか表示されます。", "1レベルは10問で、8問見つければクリアです。最初は大きな県、だんだん小さな県が出て、96県すべてを覚えるまで続きます。", "2本指、マウスホイール、＋と－のボタンで拡大でき、ドラッグで移動できます。とても小さな県には、タップできる丸印があります。", "むずかしい：県が光るので、名前を入力します。入力中は候補が表示されます。「教えて」を使うと、探す範囲が輪で示されます。"], "tips": ["まず海岸線と国境の県を覚えて、そのあと内陸の県を埋めていきましょう。", "パリ周辺の県はとても小さいので、パリ、オー＝ド＝セーヌ、セーヌ＝サン＝ドニ、ヴァル＝ド＝マルヌは拡大して探しましょう。", "川の名前がついた県が多いので、ロワール川、セーヌ川、ガロンヌ川をたどると見つけやすくなります。"], "faq": [["地図には県がいくつありますか？", "96県です。フランス本土とコルシカ島の県で、海外県の5県はこの地図には含まれません。"], ["いちばん大きい県と小さい県は？", "本土でいちばん大きいのはジロンド県、いちばん小さいのはパリです。"], ["名前を入力して答えられますか？", "はい、「むずかしい」では県が光るので、その名前を入力して答えます。"]]},
    "mapquiz-de-states": {"intro": "ドイツの州クイズを無料で遊べます。北のシュレースヴィヒ＝ホルシュタイン州から南のバイエルン州まで、ドイツ全16州と、ベルリン、ハンブルク、ブレーメンの3つの都市州を地図上でタップしましょう。短時間で覚えやすい地図です。慣れたら「むずかしい」に切り替えて、名前を入力してみましょう。", "howTo": ["地図の上に州の名前が出ます。その州をタップしましょう。チャンスは1問につき3回で、まちがえると、タップした州がどこだったか表示されます。", "1レベルは10問で、8問見つければクリアです。最初は大きな州、だんだん小さな州が出て、16州すべてを覚えるまで続きます。", "2本指、マウスホイール、＋と－のボタンで拡大でき、ドラッグで移動できます。とても小さな州には、タップできる丸印があります。", "むずかしい：州が光るので、名前を入力します。入力中は候補が表示されます。「教えて」を使うと、探す範囲が輪で示されます。"], "tips": ["南部はバイエルン州とバーデン＝ヴュルテンベルク州、北西部で大きいのはニーダーザクセン州です。", "3つの都市州は小さめです。ベルリンはブランデンブルク州の中にあり、ハンブルクとブレーメンは北にあります。", "ザールラント州はフランスとの国境にある小さな州です。"], "faq": [["ドイツにはいくつ州がありますか？", "16州です。"], ["いちばん大きい州と小さい州は？", "いちばん大きいのはバイエルン州、いちばん小さいのはブレーメンです。"], ["都市の州はどれですか？", "ベルリン、ハンブルク、ブレーメンです。"]]},
    "mapquiz-it-regions": {"intro": "イタリアの州クイズを無料で遊べます。北のヴァッレ・ダオスタ州やロンバルディア州から、シチリア州、サルデーニャ州まで、イタリア全20州を地図上でタップしましょう。短時間で覚えやすい地図です。慣れたら「むずかしい」に切り替えて、光った州の名前を入力してみましょう。", "howTo": ["地図の上に州の名前が出ます。その州をタップしましょう。チャンスは1問につき3回で、まちがえると、タップした州がどこだったか表示されます。", "1レベルは10問で、8問見つければクリアです。最初は大きな州、だんだん小さな州が出て、20州すべてを覚えるまで続きます。", "2本指、マウスホイール、＋と－のボタンで拡大でき、ドラッグで移動できます。とても小さな州には、タップできる丸印があります。", "むずかしい：州が光るので、名前を入力します。入力中は候補が表示されます。「教えて」を使うと、探す範囲が輪で示されます。"], "tips": ["長靴の形を上から順に覚えましょう。北部、中部（トスカーナ、ウンブリア、マルケ、ラツィオ）、南部の順です。", "2つの大きな島は、それぞれ独立した州です。シチリア州とサルデーニャ州です。", "小さな州はヴァッレ・ダオスタ州、モリーゼ州、リグーリア州です。必要なら拡大して探しましょう。"], "faq": [["イタリアにはいくつ州がありますか？", "20州です。"], ["いちばん大きい州と小さい州は？", "いちばん大きいのはシチリア州、いちばん小さいのはヴァッレ・ダオスタ州です。"], ["名前を入力して答えられますか？", "はい、「むずかしい」では州が光るので、その名前を入力して答えます。"]]},
    "mapquiz-pl-voivodeships": {"intro": "ポーランドの県クイズを無料で遊べます。バルト海沿いの西ポモージェ県やポモージェ県から、南の小ポーランド県、ポトカルパチェ県まで、ポーランド全16県（ヴォイヴォドシップ）を地図上でタップしましょう。短時間で覚えやすい地図です。慣れたら「むずかしい」に切り替えて、名前を入力してみましょう。", "howTo": ["地図の上に県の名前が出ます。その県をタップしましょう。チャンスは1問につき3回で、まちがえると、タップした県がどこだったか表示されます。", "1レベルは10問で、8問見つければクリアです。最初は大きな県、だんだん小さな県が出て、16県すべてを覚えるまで続きます。", "2本指、マウスホイール、＋と－のボタンで拡大でき、ドラッグで移動できます。とても小さな県には、タップできる丸印があります。", "むずかしい：県が光るので、名前を入力します。入力中は候補が表示されます。「教えて」を使うと、探す範囲が輪で示されます。"], "tips": ["バルト海沿岸には、西ポモージェ県、ポモージェ県、ヴァルミア＝マズールィ県があります。", "ワルシャワを含むマゾフシェ県は最大の県で、地図の中央から東寄りにあります。", "南部は西から東へ、下シロンスク県、オポーレ県、シロンスク県、小ポーランド県、ポトカルパチェ県の順に並びます。"], "faq": [["ポーランドにはいくつ県がありますか？", "16県です。"], ["いちばん大きい県と小さい県は？", "いちばん大きいのはマゾフシェ県、いちばん小さいのはオポーレ県です。"], ["名前を入力して答えられますか？", "はい、「むずかしい」では県が光るので、その名前を入力して答えます。"]]},
    "flags-capitals": {"intro": "世界の首都クイズを無料で遊べます。国名と国旗が出るので、その首都を答えましょう。パリや東京から、ワガドゥグーやウランバートルまで出題されます。「かんたん」と「ふつう」は4択、「むずかしい」は首都名を入力します。10問ごとのレベルが進むほど、なじみの薄い国が登場します。", "howTo": ["国名と国旗が出るので、その首都を答えましょう。「かんたん」と「ふつう」は4択、「むずかしい」は入力式で、入力中は候補が表示されます。", "1レベルは世界各地の10か国で、8問正解すればクリアして次のレベルに進めます。最初は有名な国、後半は難しい国が出ます。", "3回まちがえるとレベル終了です。レベルは保存されるので、あとから続きを遊べます。", "「教えて」を使うと、首都の最初の文字が表示されます。4択のときは、まちがいの選択肢が2つ消えます。"], "tips": ["最大の都市ではない首都を覚えましょう。キャンベラ（シドニーではない）、オタワ（トロントではない）、ブラジリア（リオではない）、アンカラ（イスタンブールではない）、アブジャ（ラゴスではない）などです。", "国名と同じ名前の首都も多くあります。メキシコシティ、グアテマラシティ、パナマシティ、クウェートシティ、シンガポール、モナコなどです。", "地域ごとに覚えるのがおすすめです。まずヨーロッパ（ヨーロッパの首都クイズのページもどうぞ）、次に南アメリカ、そしてアフリカへ進みましょう。"], "faq": [["首都はいくつありますか？", "クイズに出る194か国それぞれに1つずつです。首都が複数ある国もあり、その場合は別の名前でも正解になります。"], ["日本語で入力できますか？", "はい、首都名は日本語でも英語でも入力できます。よくある表記ゆれにも対応しています。"], ["ヨーロッパだけのバージョンはありますか？", "はい、ヨーロッパの首都クイズでは、ヨーロッパの国だけが出題されます。"]]},
    "flags-capitals-europe": {"intro": "ヨーロッパ首都クイズを無料で遊べます。ヨーロッパの国とその国旗が出るので、首都を答えましょう。リスボン、マドリードから、モスクワ、レイキャビク、バレッタまで出題されます。かんたんとふつうは4択、むずかしいは首都を入力します。10か国ごとにレベルが上がり、だんだん難しい国が登場します。", "howTo": ["国とその国旗が表示されるので、首都を答えます。かんたんとふつうは4択、むずかしいは入力式で、入力中に候補が表示されます。", "各レベルはヨーロッパの10か国。8問正解でクリアし、次のレベルが解放されます。最初のレベルは有名な国、後のレベルほど難しい国が出ます。", "3回間違えるとレベル終了です。レベルは自動で保存されるので、続きから遊べます。", "「教えて」を使うと、首都の最初の文字が表示されます。4択のときは、間違いの選択肢も2つ消えます。"], "tips": ["まぎらわしい首都に注意。スイスはベルン、トルコはアンカラ、マルタはバレッタ、リヒテンシュタインはファドゥーツです。", "近い首都をセットで覚えましょう。ブラチスラバとウィーンは約55kmしか離れておらず、ヨーロッパで最も近い首都どうしです。", "バルト三国の首都は、北から順にタリン、リガ、ビリニュスです。"], "faq": [["ヨーロッパクイズにはどの国が出ますか？", "ヨーロッパの国々に加えて、一般的なクイズと同じようにトルコとロシアも出題されます。"], ["スイスの首都はどこですか？", "ベルンです。"], ["名前を入力して答えられますか？", "はい、むずかしいでは首都を入力します。入力中に候補も表示されます。"]]},
    "wordsearch-kids": {
      intro:
        "大きな文字と短いやさしい言葉で遊べる、子ども向けの無料ことば探しです。どの言葉にも絵がついているので、ひらがなを読み始めたばかりのお子さんでも、探す言葉がわかります。テーマはペット、牧場の動物、くだもの、おもちゃ、色、のりものなどです。",
      howTo: [
        "下にある言葉を見てみましょう。どの言葉にも、ヒントになる絵がついています。",
        "文字の中から言葉を見つけて、指でなぞります。最初の文字と最後の文字を順にタップしてもOKです。",
        "言葉を見つけると光って、リストから消えます。全部見つけたらクリアです！",
        "6 × 6 には、左から右へ横にだけ並ぶ言葉が4つかくれています。8 × 8 には、横と縦に並ぶ言葉が6つかくれています。",
        "困ったときは「教えて」をタップ。カメのHopsが、言葉の始まりの場所を教えてくれます。",
      ],
      tips: [
        "まずは 6 × 6 から始めて、なれてきたら 8 × 8 に挑戦しましょう。",
        "言葉の最初の文字を探して、その隣の文字を確かめてみましょう。",
        "探す前に、言葉を声に出して読み、絵を指さしてみましょう。",
        "保護者の方へ：なぞる操作はお子さんにまかせて、いっしょに言葉を読んであげてください。",
      ],
      faq: [
        ["このことば探しは何歳向けですか？", "文字を読み始めた5〜9歳くらいのお子さん向けです。6 × 6 は初心者向け、8 × 8 は少しステップアップした内容です。"],
        ["子どもでもアカウントは必要ですか？", "いいえ、必要ありません。ブラウザですぐに遊べて、ダウンロードも登録もいりません。"],
        ["タブレットやスマホでも遊べますか？", "はい。タッチ操作に合わせて作られていて、大きな文字なのでなぞりやすいです。"],
        ["どんなテーマがありますか？", "ペット、牧場の動物、動物園、海、くだもの、食べ物、おもちゃ、色、虫、空、のりものがあり、8つの言語で遊べます。"],
      ],
    },
    "mapquiz-nl-provinces": {"intro":"オランダの州クイズを無料で遊べます。北のフローニンゲンやフリースラントから、南のゼーラントやリンブルフまで、オランダの12州を地図上でタップしましょう。地図で手軽に覚えたら、むずかしいで州名の入力にも挑戦できます。","howTo":["地図の上に州の名前が表示されるので、その場所をタップします。1問につき3回までタップでき、間違えたときはどの州を選んだかが表示されます。","各レベルは州のグループです。十分な数を見つけるとクリアになります。最初のレベルは大きな州、後のレベルほど小さな州が出て、12州すべてを覚えられます。","ズームは2本指、マウスホイール、または＋と−で、移動はドラッグです。とても小さな州には、タップできる丸印があります。","むずかしい：州が光るので、名前を入力します。入力中に候補が表示されます。「教えて」を使うと、探す場所に輪が表示されます。"],"tips":["北部にはフリースラント、フローニンゲン、ドレンテがあります。","地図の中央にあるフレヴォラントは、水域を干拓してできた州で、1986年に州になりました。","南部は西から東へ、ゼーラント、ノールト・ブラバント、リンブルフの順です。"],"faq":[["オランダにはいくつ州がありますか？","12州です。"],["いちばん大きい州と小さい州は？","いちばん大きいのはフリースラント（水域を含む）、いちばん小さいのはユトレヒトです。"],["名前を入力して答えられますか？","はい、むずかしいでは、光った州の名前を入力します。"]]},
    "mapquiz-se-counties": {"intro":"スウェーデンの県クイズを無料で遊べます。最北のノールボッテンから南のスコーネまで、さらに島のゴットランドを含む、スウェーデンの21県（ラーン）を地図上でタップしましょう。地図で手軽に覚えたら、むずかしいで県名の入力にも挑戦できます。","howTo":["地図の上に県の名前が表示されるので、その場所をタップします。1問につき3回までタップでき、間違えたときはどの県を選んだかが表示されます。","各レベルは10問で、8問見つけるとクリアです。最初のレベルは大きな県、後のレベルほど小さな県が出て、21県すべてを覚えられます。","ズームは2本指、マウスホイール、または＋と−で、移動はドラッグです。とても小さな県には、タップできる丸印があります。","むずかしい：県が光るので、名前を入力します。入力中に候補が表示されます。「教えて」を使うと、探す場所に輪が表示されます。"],"tips":["ボスニア湾沿いの海岸は、北から南へ、ノールボッテン、ヴェステルボッテン、ヴェステルノールランド、イェヴレボリの順です。","ゴットランドは、本土の東、バルト海に浮かぶ島です。","西海岸は南から北へ、スコーネ、ハッランド、ヴェストラ・イェータランドの順です。"],"faq":[["スウェーデンにはいくつ県がありますか？","21県です。"],["いちばん大きい県と小さい県は？","いちばん大きいのはノールボッテン、いちばん小さいのはブレーキンゲです。"],["名前を入力して答えられますか？","はい、むずかしいでは、光った県の名前を入力します。"]]},
    "klaverjassen-amsterdam": {"intro": "アムステルダムルールのクラバージャスを無料でオンラインで遊べます。味方が勝っているトリックでは切り札を出さなくてよいので、カードを捨てたり、点数やロームを上乗せしたりできます。Hopsがあなたのパートナーで、PipとShellyが相手チームです。ほかはクラシックなクラバージャスのまま。切り札はJ・9・A・10の順、トリックの中でロームを数え、ナットとピットもあり、全16ディールです。", "howTo": ["クラシックなクラバージャスと同じゲームです。32枚のカードを使い、2チームに分かれて、1ディール8トリック、全16ディールで戦います。", "違うのはここです。同じスートを出せないとき、味方がそのトリックで勝っているなら、どのカードを出してもかまいません。そうでなければ切り札を出し、出せるならより強い切り札で上から重ねます。", "切り札が出されたら、出せるときは必ず、より強い切り札を出します。他に切り札がないときだけ、弱い切り札を出せます。", "ロームはそのトリックの中で数えます。切り札を決めたチームが得点の半分を超えられなかった場合は「ナット」、8トリックすべてを取ると「ピット」です。"], "tips": ["味方が勝っているときは、この自由さを活かしましょう。味方のトリックに10やAを乗せたり、ロームがそろうカードを出したりできます。", "切り札は、相手チームが勝っているトリックのためにとっておきましょう。", "相手も、味方が勝っているトリックでは好きなカードを捨てられます。切り札を出さなかった人が、まだ切り札を持っていることもあります。"], "faq": [["アムステルダムルールのクラバージャスとは？", "味方がすでにトリックで勝っているときは、切り札を出さなくてよい遊び方です。ロッテルダムルールでは、同じスートを出せないとき、必ず切り札を出さなければなりません。"], ["アムステルダムルールとロッテルダムルールは切り替えられますか？", "はい。ゲームを始める前にルールを選べます。このページはアムステルダムルールで始まります。"], ["アムステルダムルールをオンラインで遊べますか？", "はい。友だちを招待するときに、テーブル設定でアムステルダムを選んでください。"]]},
  },
  ko: {
    "colorbynumber-math": {"intro": "계산 숫자 색칠하기를 무료로 즐겨 보세요. 그림의 칸마다 계산 문제가 있고, 그 답이 칠할 색깔 번호예요. 덧셈, 덧셈과 뺄셈, 곱셈과 나눗셈 중에서 고르고, 25가지 그림을 세 가지 크기로 골라요. 인쇄할 필요가 없고, 칠할 때마다 그림이 답을 확인해 줘요.", "howTo": ["시작 카드에서 계산을 고르세요. 덧셈(답 10까지), 덧셈과 뺄셈(19−9까지), 곱셈과 나눗셈(9단까지).", "칸의 계산을 풀어요. 답은 그림 옆 색깔 목록의 번호예요. 그 색을 고르세요.", "그 답이 나오는 칸을 모두 누르거나 문질러 칠해요. 칸은 자기 색만 받으니 틀린 답은 칠해지지 않아요.", "두 손가락, 마우스 휠, + 와 − 로 계산이 잘 보일 때까지 확대해요. 모든 칸을 칠하면 그림이 완성돼요."], "tips": ["색 하나를 골라 그 색의 계산을 다 찾은 뒤 바꾸세요. 같은 답이 여러 번 나와요.", "쉬움(20×20칸)부터 시작하세요. 어려움은 48×48칸이라 계산이 아주 많아요. 진행 상황은 저장돼요.", "틀린 색으로 칸을 누르면 그 계산과 답이 보여요. 실수가 힌트가 돼요."], "faq": [["계산 숫자 색칠하기가 뭐예요?", "칸에 숫자 대신 계산 문제가 적힌 숫자 색칠하기 그림이에요. 문제를 풀면 그 칸의 색을 알 수 있어요."], ["몇 학년에게 맞나요?", "덧셈은 1학년, 덧셈과 뺄셈은 2학년, 곱셈과 나눗셈은 3학년부터예요. 누구나 원하는 단계를 고를 수 있어요."], ["인쇄해야 하나요?", "아니요. 휴대폰, 태블릿, 컴퓨터의 브라우저에서 바로 하고, 칠한 그림은 저장돼요."]]},
    "shogi-tsume": {"intro": "쓰메쇼기를 무료로 온라인에서 풀어 보세요. 1수·3수·5수 안에 왕을 외통으로 잡는 쇼기 문제예요. 내 수는 모두 장군이어야 하고, 수비 쪽은 나머지 말을 전부 가지고 있으며, 매일 새 문제가 나와요.", "howTo": ["나는 아래쪽 공격(선수)이에요. 표시된 수 안에 외통을 찾아요. 3수 외통이면 내 수, 수비의 응수, 내 외통 수예요.", "내 수는 반드시 장군이어야 해요. 장군이 아니거나 정답이 아닌 수는 두어지지 않으니 다른 수를 찾아봐요.", "수비는 가장 오래 버티는 수를 스스로 둬요. 내가 가지지 않은 말은 모두 막는 데 쓸 수 있으니 그것도 계산해요.", "힌트는 다음 수와 이유를 알려 줘요. 처음부터는 말을 원래대로 돌려요.", "오늘의 문제는 3수 외통이고 매일 바뀌어요."], "tips": ["왕이 갈 칸을 가장 많이 줄이는 장군부터 찾아요. 희생수도 후보예요.", "손에 든 말은 쓰메쇼기의 주인공이에요. 왕 바로 앞에 금장을 내려놓는 건 기본 외통이에요.", "보병을 내려놓아 외통시키는 건 반칙이에요. 보병으로 장군만 부르는 건 괜찮아요."], "faq": [["쓰메쇼기가 뭐예요?", "정해진 수 안에, 매 수 장군을 부르며 왕을 외통으로 잡는 쇼기 문제예요."], ["왜 매 수 장군이어야 해요?", "쓰메쇼기의 규칙이에요. 그래야 답이 하나로 정해져요."], ["문제는 누가 만들어요?", "GameLake가 자체 외통 탐색으로 만들고 답이 하나인지 확인해요."]]},
    "spotdiff-hard": {"intro": "어려운 틀린그림찾기를 무료로 즐겨 보세요. 그림마다 다른 곳이 9군데 숨어 있고, 아주 작은 것도 있어요. 조금 작아진 접시, 살짝 다른 색의 쿠션, 반대로 돌아앉은 고양이처럼요. 장면은 30가지, 매번 새 문제가 나오고, 잘못 누르면 시간이 5초 늘어나요.", "howTo": ["두 그림이 나란히 있어요(휴대폰에서는 위아래). 9군데만 빼고 똑같아요.", "어느 그림이든 다른 곳을 누르세요. 두 그림 모두에 동그라미가 그려져요.", "잘못 누르면 5초가 더해지니 잘 보고 누르세요.", "9군데를 모두 찾으면 단계 완료. 2분 10초 안에 찾으면 별 3개, 다음 단계는 새 그림이에요."], "tips": ["위, 가운데, 아래 순서로 띠를 나눠서 두 그림을 비교하세요.", "어려움 단계에는 조금 작아진 물건, 비슷한 색, 좌우로 뒤집힌 것처럼 작은 차이도 있어요. 색만 보지 말고 모양도 비교하세요.", "막히면 홉스를 누르세요. 다른 곳이 있는 부분에 동그라미를 쳐 주고, 그 단계는 연습이 돼요."], "faq": [["어려움 단계는 뭐가 더 어렵나요?", "다른 곳이 5군데나 7군데가 아니라 9군데이고, 누를 곳도 더 작아요. 쉬움에는 없는 작은 차이, 즉 조금 작아진 물건, 비슷한 색, 뒤집힌 물건도 나와요."], ["같은 문제가 또 나오나요?", "아니요. 단계마다 따로 만들어지고, 30가지 장면도 매번 다른 순서와 다른 물건으로 나와요."], ["친구와 어려움 단계로 대결할 수 있나요?", "온라인 대결은 모두 같은 단계를 풀도록 보통 그림을 써요. 시작 카드에서 친구를 3명까지 초대하세요."]]},
    "mapquiz-jp-prefectures": {"intro": "일본 도도부현 퀴즈를 무료로 즐겨 보세요. 북쪽의 홋카이도부터 남쪽의 오키나와(별도 상자에 그려져 있어요)까지, 지도에서 일본의 47개 도도부현을 모두 눌러 보세요. 레벨별로 하나씩 익힌 다음, 어려움으로 바꿔서 이름을 직접 입력해 보세요.", "howTo": ["지도 위에 도도부현 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 도도부현이, 나중에는 작은 곳이 나와서 결국 47개를 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 오키나와는 오른쪽 아래 상자에 있어요.", "어려움: 도도부현 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["먼저 지방부터 익히세요. 홋카이도, 도호쿠, 간토, 주부, 간사이, 주고쿠, 시코쿠, 규슈, 오키나와예요.", "바다에 닿지 않는 도도부현은 8곳이에요. 도치기, 군마, 사이타마, 야마나시, 나가노, 기후, 시가, 나라예요.", "시코쿠는 네 곳으로 된 섬이에요. 가가와, 도쿠시마, 에히메, 고치예요."], "faq": [["일본에는 도도부현이 몇 개 있나요?", "47개예요. 도쿄(도), 홋카이도(도), 오사카와 교토(부), 그리고 43개의 현이에요."], ["가장 큰 곳과 가장 작은 곳은 어디인가요?", "가장 큰 곳은 홋카이도, 가장 작은 곳은 가가와예요."], ["이름을 입력할 수도 있나요?", "네, 어려움에서요. 도도부현 하나에 불이 들어오면 그 이름을 입력하면 돼요."]]},
    "mapquiz-kr-provinces": {"intro": "대한민국 지도 퀴즈를 무료로 즐겨 보세요. 북서쪽의 서울과 경기도부터 남쪽의 제주도까지, 대한민국 지도에서 17개 시·도를 모두 눌러 보세요. 레벨별로 하나씩 익힌 다음, 어려움으로 바꿔서 이름을 직접 입력해 보세요.", "howTo": ["지도 위에 시·도 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 도가, 나중에는 작은 광역시가 나와서 결국 17개를 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 서울, 인천, 세종 같은 시는 작으니 확대해서 찾아보세요.", "어려움: 시·도 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["먼저 9개 도(경기도, 강원도, 충청북도, 충청남도, 전라북도, 전라남도, 경상북도, 경상남도, 제주도)를 익히고, 그 안에 시를 채워 넣으세요.", "서울은 경기도 안에 있고, 바로 서쪽 바닷가가 인천이에요. 대전과 세종은 충청북도와 충청남도 사이에 있어요.", "바다에 닿지 않는 도는 충청북도 하나뿐이에요."], "faq": [["대한민국에는 시·도가 몇 개 있나요?", "17개예요. 특별시 1곳(서울), 광역시 6곳(부산, 대구, 인천, 광주, 대전, 울산), 특별자치시 1곳(세종), 그리고 도 9곳이에요. 강원, 전북, 제주는 지금 특별자치도라고 불러요."], ["가장 큰 곳과 가장 작은 곳은 어디인가요?", "가장 큰 곳은 경상북도, 가장 작은 곳은 세종이에요."], ["이름을 입력할 수도 있나요?", "네, 어려움에서요. 시·도 하나에 불이 들어오면 그 이름을 입력하면 돼요."]]},
    "xmasquiz-newyear": {
      intro:
        "파티를 위한 무료 새해 전야 퀴즈예요. 세계 곳곳의 새해맞이(스페인의 포도 12알, 일본의 종 108번, 덴마크의 접시 깨기), 달력의 유래, 행운의 음식, 불꽃놀이의 화학까지 40개의 상식 문제가 나와요. TV에 띄워 팀끼리 하거나, 휴대폰 하나를 돌려 가며 하거나, 링크를 보내 최대 8명의 친구가 각자 휴대폰으로 답할 수 있어요. 시작 카드의 작은 시계가 내가 있는 곳의 자정까지 남은 시간을 세어 줘요.",
      howTo: [
        "시간 막대가 다 줄어들기 전에 네 가지 답 중 하나를 누르세요. 맞히면 100점, 빨리 맞힐수록 최대 100점을 더 받아요.",
        "문제마다 정답과 함께 그 풍습에 관한 재미있는 이야기가 나와요.",
        "혼자 하거나, 파티 모드에서 휴대폰 하나를 돌려 가며 하거나, 온라인을 골라 최대 8명이 각자 휴대폰으로 동시에 답할 수 있어요.",
      ],
      tips: [
        "가장 큰 화면에 띄우고 팀으로 해 보세요. 팀이 정한 답을 한 사람이 누르면 돼요.",
        "자정 30분쯤 전에 시작하세요. 20문제 한 판이 끝나면 딱 카운트다운 시간이에요.",
        "온라인에서는 모두가 같은 문제를 동시에 받고, 먼저 맞힌 사람이 보너스를 받아요.",
      ],
      faq: [
        ["새해 전야 퀴즈는 무료인가요?", "네. 휴대폰, 태블릿, 컴퓨터, TV의 브라우저에서 무료로 할 수 있어요. 다운로드도 계정도 필요 없어요."],
        ["파티에 오지 못한 친구와도 할 수 있나요?", "네. 온라인을 골라 링크를 보내세요. 최대 8명이 같은 문제를 동시에, 각자 자기 언어로 풀 수 있어요."],
        ["문제와 정답은 어디서 볼 수 있나요?", "새해 상식 가이드에 40문제가 정답과 함께 모두 있어서 소리 내어 읽기 좋아요."],
      ],
    },
    "bingo-newyear": {
      intro:
        "무료 새해 전야 빙고예요. 함께하지 못하는 친구와 온라인으로 하거나, TV에 호출기를 띄우고 인쇄한 빙고 카드로 집에서 파티 게임을 할 수 있어요. 금색 공과 자정빛 파란 카드, 75볼 또는 90볼, 온라인 최대 8명까지 가능해요.",
      howTo: [
        "한 기기에서 홉스와 친구들을 상대로 하거나, 온라인을 골라 링크를 보내세요(최대 8명).",
        "번호가 불리면 표시하세요. 쉬움에서는 게임이 대신 표시해 줘요.",
        "한 줄을 채우면(90볼은 카드 전체) 빙고를 외치세요. 파티에서는 TV에 호출기를 띄우고 카드 6장을 인쇄하세요.",
      ],
      tips: [
        "파티에서는 호출기를 가장 큰 화면에 띄우고 음성이 번호를 읽게 하세요.",
        "한 줄, 두 줄, 전체 빙고에 작은 상품을 걸면 모두가 끝까지 즐겨요.",
        "11시 45분에 빠르게 한 판 하면 자정 직전에 우승자가 나와요.",
      ],
      faq: [
        ["새해 전야 빙고는 무료인가요?", "네. 브라우저에서 무료로 할 수 있어요. 돈도, 가입도, 다운로드도 필요 없어요."],
        ["새해 빙고 카드를 인쇄할 수 있나요?", "네. 호출기를 열고 인쇄를 고르면 파티용 빙고 카드 6장이 나와요."],
      ],
    },
    "wordsearch-valentine": {
      intro:
        "브라우저에서 무료로 즐기는 밸런타인데이 단어 찾기예요. 사랑의 단어, 데이트, 초콜릿, 러브레터를 찾아보세요. 글자마다 캔디 하트 위에 있어요. 단어 목록 4개, 쉬움·보통·어려움 판, 그리고 매 게임 새로운 퍼즐이 나와요.",
      howTo: ["쉬움, 보통, 어려움 중에 고르세요. 판이 클수록 더 많은 단어가 더 많은 방향으로 숨어 있어요.", "목록에 있는 단어의 글자를 따라 끌어 보세요(또는 첫 글자와 마지막 글자를 누르세요).", "단어를 모두 찾으면 퍼즐 완성이에요. 힌트를 누르면 단어가 시작하는 곳을 보여 줘요."],
      tips: ["드문 글자부터 찾아보세요. 잘 안 쓰는 글자나 같은 글자가 두 번 나오는 곳이 눈에 띄어요.", "'밸런타인데이'처럼 긴 단어가 '포옹'처럼 짧은 단어보다 찾기 쉬워요.", "어려움에서는 단어가 거꾸로, 대각선으로도 놓여요. 모든 방향을 살펴보세요."],
      faq: [["밸런타인 단어 찾기는 무료인가요?", "네. 휴대폰, 태블릿, 컴퓨터의 브라우저에서 무료로 할 수 있어요. 다운로드도 인쇄도 필요 없어요."], ["함께 할 수 있나요?", "네. 나란히 앉아 번갈아 단어를 찾아보세요. 한 사람이 단어를 찾으면 다른 사람이 끌어서 표시해요."]],
    },
    "wordsearch-newyear": {
      intro:
        "브라우저에서 무료로 즐기는 새해 단어 찾기예요. 카운트다운, 색종이, 불꽃놀이, 파티 음식을 찾아보세요. 단어 목록 4개(새해 전야, 불꽃놀이, 새로운 시작, 파티 음식), 쉬움·보통·어려움 판, 그리고 매 게임 새로운 퍼즐이 나와요.",
      howTo: [
        "쉬움, 보통, 어려움 중에 고르세요. 판이 클수록 더 많은 단어가 더 많은 방향으로 숨어 있어요.",
        "목록에 있는 단어의 글자를 따라 끌어 보세요(또는 첫 글자와 마지막 글자를 누르세요).",
        "단어를 모두 찾으면 퍼즐 완성이에요. 힌트를 누르면 단어가 시작하는 곳을 보여 줘요.",
      ],
      tips: [
        "드문 글자부터 찾아보세요. 잘 안 쓰는 글자나 같은 글자가 두 번 나오는 곳이 눈에 띄어요.",
        "'카운트다운'처럼 긴 단어가 짧은 단어보다 찾기 쉬워요.",
        "어려움에서는 단어가 거꾸로, 대각선으로도 놓여요. 모든 방향을 살펴보세요.",
      ],
      faq: [
        ["새해 단어 찾기는 무료인가요?", "네. 휴대폰, 태블릿, 컴퓨터의 브라우저에서 무료로 할 수 있어요. 다운로드도 인쇄도 필요 없어요."],
        ["아이들에게도 좋은가요?", "네. 쉬움은 판이 작고 단어가 가로와 세로로만 놓여 있어요."],
      ],
    },
    "crossword-valentine": {
      intro:
        "큐피드, 장미, 초콜릿, 러브레터, 달콤한 애칭에 관한 단서가 나오는 무료 밸런타인데이 십자말풀이예요. 판마다 밸런타인 단어 약 40개로 새 판을 만들고, 레이스 종이 러브레터 위에 펼쳐져요. 쉬움, 보통, 어려움 중에 고르고 칸을 눌러 입력하세요.",
      howTo: ["쉬움(5단어), 보통(8단어), 어려움(12단어) 중에 고르세요.", "칸을 누르면 단어를 고르고 단서를 읽을 수 있어요. 한 번 더 누르면 가로와 세로가 바뀌어요.", "답을 입력하세요. 모든 단어를 채우면 완성이에요. 막히면 힌트가 글자 하나를 보여 줘요."],
      tips: ["짧은 단어부터 시작하세요. '포옹'이나 '뽀뽀' 같은 답이 긴 단어의 글자를 알려 줘요.", "단서 중에는 애칭과 선물이 많아요. 카드나 초콜릿 상자에 들어갈 것을 떠올려 보세요.", "알려 줘를 누르면 지금 가장 풀기 쉬운 단서를 짚어 줘요."],
      faq: [["밸런타인 십자말풀이는 무료인가요?", "네. 휴대폰과 컴퓨터의 브라우저에서 무료로 할 수 있어요. 가입도 다운로드도 필요 없어요."], ["커플이 함께 풀 수 있나요?", "네. 한 사람이 단서를 소리 내어 읽고 다른 사람이 입력하거나, 단어마다 번갈아 해 보세요."], ["매번 새로운 십자말풀이가 나오나요?", "네. 판마다 밸런타인 단어 목록에서 단어를 골라 새 판을 만들어요."]],
    },
    "crossword-christmas": {
      intro:
        "산타, 순록, 캐럴, 겨우살이, 크리스마스 저녁 식사에 관한 단서가 나오는 무료 크리스마스 십자말풀이예요. 판마다 40개가 넘는 크리스마스 단어로 새 판을 만들어서 몇 번이고 다시 즐길 수 있어요. 쉬움, 보통, 어려움 중에 고르고 칸을 눌러 입력하세요. 다운로드할 것은 없어요.",
      howTo: [
        "쉬움(5단어), 보통(8단어), 어려움(12단어) 중에 고르세요.",
        "칸을 누르면 단어를 고르고 단서를 읽을 수 있어요. 한 번 더 누르면 가로와 세로가 바뀌어요.",
        "답을 입력하세요. 모든 단어를 채우면 완성이에요. 막히면 힌트가 글자 하나를 보여 줘요.",
      ],
      tips: [
        "짧은 단어부터 시작하세요. '요정'이나 '썰매' 같은 두세 글자 답이 긴 단어의 글자를 알려 줘요.",
        "빈칸 채우기 단서(징글 ___)가 보통 가장 빨리 풀려요.",
        "알려 줘를 누르면 지금 가장 풀기 쉬운 단서를 짚어 줘요.",
      ],
      faq: [
        ["크리스마스 십자말풀이는 무료인가요?", "네. 휴대폰과 컴퓨터의 브라우저에서 무료로 할 수 있어요. 가입도 다운로드도 필요 없어요."],
        ["아이들에게도 좋은가요?", "네. 쉬움은 짧은 단어 5개이고 단서도 온 가족이 보기 좋아서 아이와 어른이 함께하기 좋아요."],
        ["매번 새로운 십자말풀이가 나오나요?", "네. 판마다 크리스마스 단어 목록에서 단어를 골라 새 판을 만들어요."],
      ],
    },
    "jigsaw-christmas": {
      intro:
        "고전 명화 8점으로 만든 무료 크리스마스 직소퍼즐이에요. 브뤼헐의 '눈 속의 사냥꾼', 빈의 크리스마스 마켓, 칼 라르손의 '크리스마스 이브', 센트럴 파크의 스케이트 타는 사람들, '고요한 밤' 등이 있어요. 그림을 고르고 쉬움, 보통, 어려움 중에 고른 다음 조각을 끌어다 맞추세요. 퍼즐 아래에 제목과 화가가 나오고, 다운로드할 것은 없어요.",
      howTo: [
        "그림을 눌러 명화를 고른 다음 크기를 고르세요. 쉬움(12조각), 보통(35조각), 어려움(63조각)이에요.",
        "트레이에서 조각을 판으로 끌어 오세요. 맞는 자리에 놓으면 딱 맞춰져요.",
        "그림을 완성하면 승리예요. 가장자리부터 맞추는 게 전통적인 시작 방법이에요.",
      ],
      tips: [
        "가장자리 조각부터 골라 틀을 만드세요.",
        "하늘, 눈, 외투, 크리스마스트리처럼 색깔별로 조각을 모으세요.",
        "쉬움과 보통에서는 그림이 희미하게 비쳐서 조각이 들어갈 자리를 알려 줘요.",
      ],
      faq: [
        ["이 크리스마스 그림들은 무료로 써도 되나요?", "네. 모두 퍼블릭 도메인이에요. 화가들이 오래전에 세상을 떠났고, 그림은 박물관의 오픈 액세스 컬렉션과 위키미디어 공용에서 가져왔어요."],
        ["어떤 크리스마스 그림이 있나요?", "'고요한 밤'(비고 요한센), '눈 속의 사냥꾼'(피터르 브뤼헐), '암 호프의 크리스마스 마켓'(카를 벤첼 자이체크), '겨울의 센트럴 파크'(커리어 앤 아이브스), '크리스마스 이브'(칼 라르손), 아베르캄프의 스케이트 타는 사람들, 슈바이처의 스트라스부르 크리스마스 마켓, 티데만의 노르웨이 크리스마스예요."],
        ["친구와 대결할 수 있나요?", "네. 온라인을 골라 링크를 보내세요. 둘이 같은 퍼즐을 동시에 맞춰요."],
      ],
    },
    "solitaire-christmas": {
      intro:
        "크리스마스 솔리테어는 연말 분위기로 꾸민 클래식 클론다이크 솔리테어예요. 구석에 눈이 쌓인 소나무색 펠트 테이블과 선물처럼 포장된 카드 뒷면이 있어요. 네 개의 파운데이션을 A부터 K까지 쌓아 보세요. 무료이고 다운로드도 필요 없어요. 쉬움은 카드를 한 장씩, 보통과 어려움은 세 장씩 넘겨요.",
      howTo: [
        "K부터 A까지 내려가며 색을 번갈아 열에 카드를 옮기세요.",
        "더미를 눌러 카드를 넘기세요. A를 파운데이션으로 옮기고 무늬별로 K까지 쌓으세요.",
        "모든 카드를 파운데이션으로 옮기면 승리예요. 되돌리기는 언제든 할 수 있어요.",
      ],
      tips: [
        "뒤집힌 카드부터 펼치세요. 필요한 카드가 그 밑에 숨어 있어요.",
        "빈 열은 쓸 수 있는 K가 있을 때만 채우세요.",
        "막혔나요? 알려 줘를 누르면 좋은 다음 수를 보여 줘요.",
      ],
      faq: [
        ["크리스마스 솔리테어는 일반 솔리테어와 같나요?", "네, 규칙은 클래식 클론다이크 그대로예요. 테이블과 카드 뒷면만 크리스마스 테마예요."],
        ["무료인가요?", "네, 휴대폰, 태블릿, 컴퓨터의 브라우저에서 무료로 할 수 있어요. 계정도 필요 없어요."],
        ["온 가족이 할 만한 크리스마스 게임이 있나요?", "크리스마스 빙고나 크리스마스 퀴즈를 해 보세요. 휴대폰 하나로 또는 온라인으로 모두가 함께 즐길 수 있어요."],
      ],
    },
    "mahjong-christmas": {
      intro:
        "크리스마스 마작은 패를 크리스마스트리 모양으로 쌓은 마작 솔리테어예요. 꼭대기에는 금색 별이, 짙은 빨간 천 위에는 빨간 옆면의 패가 놓여 있어요. 자유로운 패를 같은 짝끼리 맞춰 트리를 비워 보세요. 모든 판은 다 풀 수 있고, 무료이며 다운로드할 것도 없어요.",
      howTo: [
        "자유로운 같은 패 두 개를 누르세요. 위에 아무것도 없고 왼쪽이나 오른쪽이 비어 있어야 해요.",
        "꽃패는 아무 두 개나 짝이 되고, 계절패도 마찬가지예요.",
        "트리를 모두 비우면 승리예요. 둘 곳이 없나요? 섞기를 누르면 남은 패를 섞어 줘요.",
      ],
      tips: [
        "트리 위에서부터 아래로 풀어 가세요. 위층을 치울수록 많은 패가 자유로워져요.",
        "같은 패 세 개가 자유로우면 다른 패를 풀어 주는 짝을 가져가세요.",
        "쉬움에서는 아직 가져갈 수 없는 패가 흐리게 보이고, 알려 줘를 누르면 좋은 짝을 보여 줘요.",
      ],
      faq: [
        ["크리스마스 마작은 일반 마작 솔리테어와 같나요?", "네, 규칙은 같아요. 패가 세 가지 크기의 크리스마스트리 모양으로 크리스마스 테이블 위에 쌓여 있을 뿐이에요."],
        ["모든 판을 풀 수 있나요?", "네. 모든 판은 빈 판에서 거꾸로 만들어서 언제나 다 풀 수 있어요."],
        ["무료인가요?", "네, 휴대폰, 태블릿, 컴퓨터의 브라우저에서 무료로 할 수 있어요. 계정도 필요 없어요."],
      ],
    },
    "hopsketch-christmas": {
      intro:
        "무료 크리스마스 그림 맞추기 게임이에요. 한 사람이 크리스마스 단어(순록, 스노글로브, 굴뚝에 낀 산타)를 그리면 나머지가 먼저 맞히려고 경쟁해요. 몸짓 대신 펜으로 하는 크리스마스 몸으로 말해요 게임이에요. 각자 휴대폰으로 온라인에서 하거나, 휴대폰 하나를 돌려 가며 할 수 있어요. 2~8명이 함께해요.",
      howTo: [
        "같은 기기를 골라 휴대폰을 돌리거나, 온라인을 골라 가족에게 링크를 보내세요(크리스마스 단어가 이미 골라져 있어요).",
        "그리는 사람은 크리스마스 단어 세 개 중 하나를 골라요. 쉬움, 보통, 어려움이 있고 어려울수록 점수가 높아요.",
        "모두 답을 입력해요. 맞는 자리의 글자는 내 빈칸을 채워 줘요. 단어를 가장 먼저 입력한 사람이 그 차례를 이기고, 그린 사람은 절반의 점수를 받아요.",
      ],
      tips: [
        "모양부터 그리고 세부는 나중에 그리세요. 삼각형과 별 하나만으로도 크리스마스트리라는 걸 알 수 있어요.",
        "긴 문구는 부분을 차례로 그려서 맞히는 사람들이 문장을 만들어 가게 하세요.",
        "맞히는 사람은 가장 뻔한 크리스마스 단어부터 입력하고, 그다음 다른 이름을 떠올려 보세요.",
      ],
      faq: [
        ["크리스마스 그림 맞추기 게임은 어떻게 하나요?", "한 사람이 글자나 숫자 없이 크리스마스 단어를 그리고, 나머지가 맞혀요. 여기서는 게임이 단어를 고르고, 그림마다 시간을 재고, 점수를 매겨 줘요. 온라인으로도, 휴대폰 하나로도 할 수 있어요."],
        ["크리스마스 몸으로 말해요 게임과 비슷한가요?", "네, 하지만 몸짓 대신 그림을 그려요. 가족 모임, 영상 통화, 모두가 일어나고 싶어 하지는 않는 파티에 잘 맞아요."],
        ["멀리 사는 가족도 참여할 수 있나요?", "네. 온라인을 골라 링크를 보내면 최대 8명이 각자 휴대폰이나 컴퓨터로 그리고 맞힐 수 있어요."],
      ],
    },
    "scramble-christmas": {
      intro:
        "온라인으로 즐기는 무료 크리스마스 단어 섞기예요. 썰매, 반짝이, 눈사람, 지팡이사탕 같은 크리스마스 단어의 뒤섞인 글자를 하나씩 바로잡아 보세요. 크리스마스 단어 목록 4개(크리스마스, 겨울 왕국, 크리스마스 음식, 산타의 작업실), 쉬움부터 어려움까지 3단계, 그리고 매 게임 새로운 단어가 나와서 인쇄할 것이 없어요.",
      howTo: [
        "쉬움, 보통, 어려움 중에 고르세요. 한 판에 한 가지 주제에서 크리스마스 단어 6~8개가 나오고, 주제가 바로 단서예요.",
        "글자를 순서대로 눌러 단어를 만드세요. 놓은 글자를 누르면 되돌아가요.",
        "모든 단어를 풀면 끝이에요. 빨리 풀면 콤보가 이어지고, 힌트를 쓰면 다음 글자를 놓아 줘요.",
      ],
      tips: [
        "자주 쓰는 끝 글자부터 찾아보세요. 단어 끝에 잘 오는 글자가 있어요.",
        "글자를 소리 내어 읽어 보세요. 들으면 단어가 떠오르기도 해요.",
        "쉬움에서는 첫 글자를 보여 줘서 어린 아이들에게 좋아요.",
      ],
      faq: [
        ["인쇄할 수 있는 크리스마스 단어 섞기가 있나요?", "이 게임은 화면에서 하고 매 게임 새 단어가 나와요. 정답이 있는 인쇄용 목록은 퍼즐 30개가 담긴 크리스마스 단어 섞기 가이드를 보세요."],
        ["아이들에게도 좋은가요?", "쉬움은 짧은 크리스마스 단어를 쓰고 첫 글자를 보여 줘요. 어려움에는 '크리스마스트리'처럼 긴 단어가 나와서 어른에게 좋아요."],
        ["서로 대결할 수 있나요?", "네. 온라인을 골라 링크를 보내세요. 모두가 같은 단어를 동시에 풀어요."],
      ],
    },
    "bingo-christmas": {
      intro:
        "무료 크리스마스 빙고예요. 어디에 있든 가족과 온라인으로 하거나, 홉스와 친구들을 상대로 하거나, 호출기를 열어 인쇄용 카드로 집에서 크리스마스 빙고를 진행할 수 있어요. 75볼(미국식) 또는 90볼(영국식) 빙고를 고르고, 번호를 표시하고, 상마다 가장 먼저 외치세요.",
      howTo: [
        "75볼 또는 90볼과 공이 나오는 속도를 고르세요.",
        "번호가 불리면 카드에 표시하고, 상마다 가장 먼저 가져가세요. 한 줄, 그다음 카드 전체예요(90볼: 한 줄, 두 줄, 전체 빙고).",
        "식탁에 둘러앉아 할 때는 호출기를 고르고, 크리스마스 카드 6장을 인쇄하고, TV에 판을 띄우세요.",
      ],
      tips: [
        "호출기 모드에서 다음 공 누르기는 가장 어린 사람에게 맡기세요. 다들 제일 좋아하는 일이에요.",
        "줄마다 작은 상품을 걸면 전체 빙고까지 모두가 계속 즐겨요.",
      ],
      faq: [
        ["크리스마스 빙고는 어떻게 하나요?", "일반 빙고와 같아요. 각자 카드를 한 장씩 갖고, 번호를 하나씩 뽑아서 한 줄이나 카드 전체를 가장 먼저 채운 사람이 그 상을 받아요. 여기서는 크리스마스 색으로, 온라인이나 집에서 할 수 있어요."],
        ["크리스마스 빙고 카드를 인쇄할 수 있나요?", "네. 호출기 모드에서 카드 6장 인쇄를 누르면 새 카드가 담긴 종이가 나오고, 휴대폰, 태블릿, TV로 게임을 진행할 수 있어요."],
      ],
    },
    "bingo-caller": {
      intro:
        "무료 온라인 빙고 호출기예요. 공을 하나씩 뽑고, 불린 번호를 모두 판에서 보고, 번호마다 소리 내어 읽게 하고, 참가자용 카드를 인쇄할 수 있어요. 75볼(미국식)과 90볼(영국식, 톰볼라, 로토) 빙고 모두 휴대폰, 태블릿, 노트북, TV에서 할 수 있어요.",
      howTo: [
        "75볼 또는 90볼을 고르세요.",
        "번호를 부를 때마다 다음 공을 누르거나, 자동 호출을 켜고 속도를 고르세요.",
        "우승자의 카드를 판과 맞춰 보세요. 불린 번호에는 모두 불이 들어와 있어요. 새 게임을 누르면 공이 처음으로 돌아가요.",
      ],
      tips: [
        "화면을 TV로 띄워서 모두가 판을 볼 수 있게 하세요.",
        "소리 내어 읽기를 켜면 진행자도 함께 게임을 즐길 수 있어요.",
      ],
      faq: [
        ["빙고 호출기가 뭔가요?", "번호를 뽑아 알려 주는 사람(또는 도구)이에요. 이 호출기는 번호를 무작위로 뽑고, 판을 보여 주고, 번호마다 소리 내어 읽어 줘요."],
        ["빙고 카드를 무료로 인쇄할 수 있나요?", "네. 카드 6장 인쇄를 누르면 인쇄용 종이가 나와요. 더 필요하면 다시 인쇄하세요. 카드마다 모두 달라요."],
        ["빙고는 어떻게 하나요?", "각자 숫자가 적힌 판을 가져요. 진행자가 공을 하나씩 뽑으면 자기 판에 있는 숫자에 표시해요. 한 줄(또는 정한 모양, 판 전체)을 가장 먼저 채운 사람이 빙고를 외치고, 뽑힌 숫자와 맞춰 봐요."],
      ],
    },
    "wordsearch-christmas": {
      intro:
        "온라인으로 즐기는 무료 크리스마스 단어 찾기예요. 산타, 썰매, 순록, 반짝이, 진저브레드 같은 크리스마스 단어가 가로, 세로, 대각선으로 숨어 있어요. 크리스마스 단어 목록 4개(크리스마스, 겨울 왕국, 크리스마스 음식, 산타의 작업실), 쉬움부터 어려움까지 세 가지 크기, 그리고 매 게임 새로운 판이 나와서 인쇄할 것이 없어요.",
      howTo: [
        "쉬움, 보통, 어려움 중에 고르세요. 판마다 한 가지 주제에서 크리스마스 단어 8~14개가 숨어 있어요.",
        "단어를 따라 밀거나, 첫 글자와 마지막 글자를 누르세요. 단어는 가로, 세로, 대각선으로, 어려움에서는 거꾸로도 놓여요.",
        "목록의 단어를 모두 찾으면 끝이에요. 빨리 찾을수록 콤보가 이어지고 점수가 올라가요.",
      ],
      tips: [
        "드문 글자부터 찾아보세요. 잘 안 쓰는 글자나 같은 글자가 이어진 곳이 눈에 띄어요.",
        "'크리스마스트리'처럼 긴 단어는 판이 표시로 가득 차기 전, 초반에 찾기 가장 쉬워요.",
        "막혔나요? 힌트를 쓰면 아직 못 찾은 단어의 첫 글자에 불이 들어와요.",
      ],
      faq: [
        ["인쇄할 수 있는 크리스마스 단어 찾기가 있나요?", "이 게임은 화면에서 하고 매번 새 판을 만들어서 끝이 없어요. 휴대폰, 태블릿, 컴퓨터에서 무료로 할 수 있고 인쇄도 필요 없어요."],
        ["아이들에게도 좋은가요?", "쉬움은 작은 판에 짧은 크리스마스 단어가 나와서 어린 아이들에게 좋고, 어려움은 어른에게도 진짜 도전이에요."],
        ["어떤 크리스마스 단어가 나오나요?", "크리스마스(산타, 썰매, 천사, 별), 겨울(눈사람, 고드름, 벙어리장갑), 크리스마스 음식(에그노그, 푸딩, 군밤), 산타의 작업실(장난감, 리본, 루돌프)이에요."],
      ],
    },
    "xmasquiz-movies": {
      intro:
        "정답이 있는 크리스마스 영화 퀴즈예요. '나 홀로 집에', '엘프'부터 '폴라 익스프레스', '클라우스', '다이 하드', '머펫의 크리스마스 캐롤'까지 누구나 보는 크리스마스 영화에 관한 24문제가 나와요. 문제마다 답이 네 개, 보너스 점수를 주는 시계, 가족 파티 모드, 최대 8명이 하는 온라인 플레이가 있어요.",
      howTo: [
        "시간 막대가 다 줄어들기 전에 네 가지 답 중 하나를 누르세요. 맞히면 100점, 빨리 맞힐수록 최대 100점을 더 받아요.",
        "문제마다 정답이 나오고, 재미있는 이야기가 함께 나올 때가 많아요.",
        "혼자 하거나, 파티 모드에서 휴대폰 하나로 번갈아 하거나, 온라인을 골라 최대 8명이 동시에 답할 수 있어요.",
      ],
      tips: [
        "누르기 전에 네 가지 답을 모두 읽어 보세요.",
        "소리 내어 말해 보세요. 말하다 보면 기억이 떠올라요.",
        "섞어서 하고 싶나요? 크리스마스 퀴즈 메인 페이지에 모든 문제 묶음이 있어요.",
      ],
      faq: [
        ["좋은 크리스마스 영화 퀴즈 문제는 뭐가 있나요?", "'나 홀로 집에'에서 케빈 가족이 간 곳(파리), '엘프'에서 버디를 연기한 배우(윌 페럴), '클라우스'에서 예스퍼의 직업(우체부)이 모두 이 퀴즈에 있고, 21문제가 더 있어요."],
        ["함께 할 수 있나요?", "네. 파티 모드에서는 휴대폰 하나를 돌려 가며 하고, 온라인에서는 링크로 최대 8명이 각자 휴대폰으로 할 수 있어요."],
        ["무료인가요?", "네, 어떤 휴대폰, 태블릿, 컴퓨터든 브라우저에서 무료로 할 수 있어요. 계정도 다운로드도 필요 없어요."],
      ],
    },
    "xmasquiz-riddles": {
      intro:
        "정답이 있는 크리스마스 수수께끼예요. 트리와 양말부터 눈사람, 굴뚝, 대림절 달력까지, 크리스마스에 볼 수 있는 것들에 관한 '나는 누구일까요?' 수수께끼 25개가 나와요. 문제마다 고를 답이 네 개 있어서 아이와 어른 모두 즐길 수 있어요.",
      howTo: [
        "시간 막대가 다 줄어들기 전에 네 가지 답 중 하나를 누르세요. 맞히면 100점, 빨리 맞힐수록 최대 100점을 더 받아요.",
        "문제마다 정답이 나오고, 재미있는 이야기가 함께 나올 때가 많아요.",
        "혼자 하거나, 파티 모드에서 휴대폰 하나로 번갈아 하거나, 온라인을 골라 최대 8명이 동시에 답할 수 있어요.",
      ],
      tips: [
        "누르기 전에 네 가지 답을 모두 읽어 보세요.",
        "소리 내어 말해 보세요. 말하다 보면 기억이 떠올라요.",
        "섞어서 하고 싶나요? 크리스마스 퀴즈 메인 페이지에 모든 문제 묶음이 있어요.",
      ],
      faq: [
        ["아이들을 위한 크리스마스 수수께끼는 뭐가 있나요?", "'코는 당근, 눈은 석탄이에요. 해가 뜨면 사라져요'(눈사람)가 인기예요. 이 페이지에는 25개가 있고, 문제마다 답이 네 개예요."],
        ["함께 할 수 있나요?", "네. 파티 모드에서는 휴대폰 하나를 돌려 가며 하고, 온라인에서는 링크로 최대 8명이 각자 휴대폰으로 할 수 있어요."],
        ["무료인가요?", "네, 어떤 휴대폰, 태블릿, 컴퓨터든 브라우저에서 무료로 할 수 있어요. 계정도 다운로드도 필요 없어요."],
      ],
    },
    "xmasquiz-emoji": {
      intro:
        "크리스마스 이모지 퀴즈예요. 집, 남자아이, 비행기면 '나 홀로 집에'처럼, 이모지 서너 개를 보고 크리스마스 영화나 노래를 맞혀 보세요. 답이 네 개씩인 퍼즐 15개가 있고, 혼자, 휴대폰 하나로 돌려 가며, 또는 온라인으로 최대 8명이 할 수 있어요.",
      howTo: [
        "시간 막대가 다 줄어들기 전에 네 가지 답 중 하나를 누르세요. 맞히면 100점, 빨리 맞힐수록 최대 100점을 더 받아요.",
        "문제마다 정답이 나오고, 재미있는 이야기가 함께 나올 때가 많아요.",
        "혼자 하거나, 파티 모드에서 휴대폰 하나로 번갈아 하거나, 온라인을 골라 최대 8명이 동시에 답할 수 있어요.",
      ],
      tips: [
        "누르기 전에 네 가지 답을 모두 읽어 보세요.",
        "소리 내어 말해 보세요. 말하다 보면 기억이 떠올라요.",
        "섞어서 하고 싶나요? 크리스마스 퀴즈 메인 페이지에 모든 문제 묶음이 있어요.",
      ],
      faq: [
        ["크리스마스 이모지 퀴즈가 뭔가요?", "이모지 몇 개를 보고 그것이 나타내는 크리스마스 영화나 노래를 맞히는 거예요. 🔔🔔🛷는 '징글벨', 🏠👦🧳✈️는 '나 홀로 집에'예요."],
        ["함께 할 수 있나요?", "네. 파티 모드에서는 휴대폰 하나를 돌려 가며 하고, 온라인에서는 링크로 최대 8명이 각자 휴대폰으로 할 수 있어요."],
        ["무료인가요?", "네, 어떤 휴대폰, 태블릿, 컴퓨터든 브라우저에서 무료로 할 수 있어요. 계정도 다운로드도 필요 없어요."],
      ],
    },
    "solitaire-turn-3": {
      intro:
        "클론다이크 솔리테어 3장 넘기기는 더미에서 카드를 세 장씩 넘기고 맨 위 카드만 낼 수 있는 클래식 솔리테어예요. 전통적인 방식이고, 1장 넘기기보다 확실히 한 단계 어려워요. 여기 있는 모든 판은 풀이 프로그램으로 확인했기 때문에, 시작하는 모든 게임은 이길 수 있어요.",
      howTo: [
        "52장의 카드를 모두 위쪽 네 개의 파운데이션으로 옮기세요. 무늬별로 A부터 K까지 쌓아요.",
        "일곱 개의 열에서는 색을 번갈아 내림차순으로 쌓으세요(검은 10 위에 빨간 9). 앞면이 보이는 카드 묶음은 한꺼번에 옮길 수 있고, 빈 열에는 K만 놓을 수 있어요.",
        "더미를 누르면 카드 세 장이 넘어가요. 세 장 중 맨 위 카드만 낼 수 있고, 그 카드를 내면 아래 카드를 낼 수 있게 돼요.",
        "더미가 다 떨어지면 빈 자리를 눌러 버린 카드를 다시 뒤집고 한 번 더 넘기세요. 필요한 만큼 몇 번이든 할 수 있어요.",
        "보통 판은 비교적 쉬운 3장 넘기기 게임이고, 어려움 판은 풀이 프로그램이 가장 오래 걸린 판이에요. 되돌리기는 언제든 할 수 있고, 알려 줘를 누르면 홉스가 좋은 수를 짚어 주고 이유도 설명해 줘요.",
      ],
      tips: [
        "더미의 순서를 익히세요. 세 장씩 넘기면 세 번째 카드마다 보게 되니까, 버린 카드에서 한 장을 내기 전까지는 매번 같은 카드가 나와요. 버린 카드 한 장을 내면 순서 전체가 바뀌어서 새 카드에 손이 닿아요.",
        "더미를 넘기기 전에 테이블에서 쓸모 있는 수를 모두 두세요. 열에서 풀려난 카드 하나가 필요한 버린 카드의 자리를 만들어 줄 수 있어요.",
        "빈 열은 K를 바로 놓을 수 있을 때만 비워 두세요.",
        "낮은 카드를 너무 빨리 파운데이션으로 보내지 마세요. 테이블의 3이나 4가 다른 색 버린 카드를 놓을 유일한 자리일 수도 있어요.",
      ],
      faq: [
        ["클론다이크 3장 넘기기가 뭔가요?", "카드를 세 장씩 넘기는 클론다이크 솔리테어예요. 더미를 누를 때마다 세 장이 넘어가고 맨 위 카드만 낼 수 있어요. 드로우 3 또는 3장 솔리테어라고도 해요."],
        ["3장 넘기기가 1장 넘기기보다 어렵나요?", "네. 한 바퀴에 세 번째 카드마다만 손이 닿아서 계획이 훨씬 중요해요. GameLake에서는 모든 3장 넘기기 판을 컴퓨터가 먼저 풀어 봤기 때문에 언제나 이길 방법이 있어요."],
        ["더미를 몇 번이나 넘길 수 있나요?", "원하는 만큼 몇 번이든요. 더미가 비면 그 자리를 눌러 버린 카드를 다시 뒤집으세요."],
        ["1장 넘기기는 어디서 하나요?", "솔리테어 메인 페이지에서요. 쉬움과 오늘의 게임은 카드를 한 장씩 넘겨요."],
      ],
    },
    "spider-4-suits": {
      intro:
        "4무늬 스파이더 카드놀이는 스파이더의 고수 버전이에요. 네 가지 무늬, 카드 두 벌, 열 개의 열이 있고, 같은 무늬로 이어진 묶음만 한꺼번에 옮길 수 있어요. 인내심과 수많은 되돌리기가 필요하고, 모든 4무늬 판을 이길 수 있는 건 아니에요. 그래서 이겼을 때 더 짜릿해요.",
      howTo: [
        "카드 104장을 나눠요. 54장은 열 개의 열에 놓이고 각 열의 맨 아래 카드만 앞면이 보여요. 나머지 50장은 더미에 남아 다섯 번 더 나눠요.",
        "어떤 카드든 무늬와 상관없이 한 단계 높은 카드 위에 놓을 수 있어요. 하트 7을 클로버 8 위에 놓을 수 있어요.",
        "같은 무늬로 순서대로 이어진 묶음만 한꺼번에 옮길 수 있어요. 무늬가 섞인 묶음은 한 장씩 풀어야 해요.",
        "한 무늬로 K부터 A까지 묶음을 완성하면 테이블에서 사라져요. 여덟 묶음을 모두 치우면 승리예요.",
        "더미를 누르면 모든 열에 카드가 한 장씩 놓여요(빈 열이 있으면 안 돼요). 레벨 버튼으로 언제든 1무늬, 2무늬, 4무늬를 바꿀 수 있어요.",
      ],
      tips: [
        "고를 수 있을 때는 늘 같은 무늬로 쌓으세요. 같은 무늬 묶음은 움직일 수 있지만, 섞인 묶음은 풀기 전까지 꼼짝 못 해요.",
        "빈 열은 가장 좋은 도구예요. 빈 열로 묶음을 옮기고 뒤집힌 카드를 펼친 다음에 완전히 채우세요.",
        "뒤집힌 카드가 가장 많은 열부터 공략하세요. 나중에 필요한 카드가 그 밑에 숨어 있어요.",
        "새 줄을 나누기 전에 정리하세요. 나눌 때마다 모든 열에 카드가 한 장씩 떨어져서 거의 완성한 묶음을 덮어 버릴 수 있어요.",
        "4무늬에서는 한 가지 길을 시도해 보고 막히면 되돌리세요. 여기서는 되돌리기에 제한이 없어요.",
      ],
      faq: [
        ["4무늬 스파이더 카드놀이는 얼마나 어렵나요?", "가장 어려운 스파이더 레벨이에요. 무늬가 넷이라 대부분의 묶음이 섞이게 돼서 둘 수 있는 수가 훨씬 적어요. 잘하는 사람은 꽤 많이 이기지만 전부 이기지는 못해요."],
        ["4무늬 스파이더는 모든 판을 이길 수 있나요?", "아니요. 4무늬 판 중에는 아예 풀 수 없는 판도 있어요. 되돌리기로 몇 가지 길을 시도해도 막히면 새 게임을 시작하세요."],
        ["1무늬, 2무늬, 4무늬는 뭐가 다른가요?", "카드 두 벌에 들어 있는 무늬의 수예요. 1무늬는 모든 카드가 스페이드라 어떤 묶음이든 옮길 수 있고, 2무늬는 약 절반이 그렇고, 4무늬는 무엇이든 옮기려면 무늬를 맞춰 신중하게 쌓아야 해요."],
        ["무료인가요?", "네. 휴대폰, 태블릿, 컴퓨터의 브라우저에서 4무늬 스파이더 카드놀이를 무료로 할 수 있어요. 다운로드도 계정도 필요 없어요."],
      ],
    },
    "spider-1-suit": {
      intro:
        "1무늬 스파이더 카드놀이는 편하게 즐기는 스파이더예요. 카드 두 벌이 모두 스페이드라서 쌓은 묶음은 전부 옮길 수 있어요. 스파이더를 배우기에 가장 좋은 방법이고, 대부분의 판을 이길 수 있어요.",
      howTo: [
        "스페이드 104장을 나눠요. 54장은 열 개의 열에 놓이고(맨 아래 카드만 앞면), 50장은 더미에 남아 다섯 번 더 나눠요.",
        "어떤 카드든 한 단계 높은 카드 위에 놓을 수 있어요. 무늬가 하나라서 순서대로 이어진 묶음은 모두 한꺼번에 옮겨져요.",
        "K부터 A까지 묶음을 완성하면 테이블에서 사라져요. 여덟 묶음을 모두 치우면 승리예요.",
        "더미를 누르면 모든 열에 새 카드가 한 장씩 놓여요. 빈 열이 있으면 나눌 수 없어요.",
        "더 어려운 게 하고 싶으면 레벨 버튼으로 2무늬나 4무늬로 바꾸세요.",
      ],
      tips: [
        "뒤집힌 카드부터 풀어 주세요. 한 장 펼칠 때마다 선택지가 늘어나요.",
        "빈 열이 있으면 긴 묶음을 나눠서 더 좋은 자리에 다시 쌓을 수 있어요.",
        "카드는 놓을 수 있는 가장 높은 카드 위에 두세요. 6은 그냥 두는 것보다 7 위에 놓는 게 나아요.",
        "새 줄을 나누기 전에 둘 수 있는 수를 다 두세요. 나눌 때마다 모든 열 위에 카드가 떨어져요.",
      ],
      faq: [
        ["1무늬 스파이더는 쉬운가요?", "가장 쉬운 스파이더 레벨이라 시작하기 좋아요. 계획은 여전히 필요하지만 거의 모든 판을 이길 수 있어요."],
        ["스파이더 카드놀이에서 1무늬는 무슨 뜻인가요?", "카드 두 벌이 모두 스페이드뿐이라서 무늬를 맞출 걱정이 없어요. 순서대로 이어진 묶음은 무엇이든 옮길 수 있어요."],
        ["스파이더 카드놀이는 어떻게 이기나요?", "K부터 A까지 묶음 여덟 개를 완성하세요. 완성한 묶음은 테이블에서 사라지고, 테이블이 다 비면 승리예요."],
        ["더 어려운 버전도 할 수 있나요?", "네. 테이블 위의 버튼으로 2무늬나 4무늬를 고르거나, 4무늬 스파이더 카드놀이 페이지를 열어 보세요."],
      ],
    },
    "wordsearch-hard": {
      intro:
        "평범한 판이 너무 쉬울 때 즐기는 어려운 단어 찾기예요. 어려움은 12×12 판에 거꾸로를 포함해 여덟 방향 모두로 단어가 놓여요. 고수는 14×14 판에 더 긴 단어가 나오고, 숨은 단어의 글자로 판을 채우며, 단어처럼 시작했다가 끊기는 함정도 있어요.",
      howTo: [
        "판에 숨은 목록의 단어를 모두 찾으세요. 단어는 가로, 세로, 대각선, 거꾸로 놓일 수 있어요.",
        "단어를 따라 끌어서 동그라미를 치거나, 첫 글자와 마지막 글자를 차례로 누르세요.",
        "어려움: 12×12 판에 11단어. 고수: 14×14 판에 네 글자 이상인 12단어예요.",
        "고수에서는 함정을 조심하세요. 진짜 단어의 앞 글자들이 다른 방향으로 놓였다가 끊겨 있어요. 끌기 전에 단어 전체를 확인하세요.",
        "게임마다 힌트를 세 번 쓸 수 있고, 알려 줘를 누르면 홉스가 다음에 찾기 가장 쉬운 단어와 그 이유를 설명해 줘요.",
      ],
      tips: [
        "첫 글자 말고 단어에서 가장 드문 글자를 찾으세요. 고수에서는 숨은 단어의 글자로 판을 채워서 흔한 첫 글자가 사방에 있어요.",
        "거꾸로도 확인하세요. 많은 단어가 오른쪽에서 왼쪽으로, 아래에서 위로 숨어 있으니 단어의 마지막 두 글자를 짝으로 읽어 보세요.",
        "판 여기저기를 옮겨 다니지 말고, 한 줄씩 또는 한 열씩 차례로 훑어보세요.",
        "같은 글자가 두 번 이어진 곳은 글자 하나보다 찾기 쉬워요. 그런 곳부터 찾아보세요.",
      ],
      faq: [
        ["단어 찾기가 어려워지는 이유는 뭔가요?", "더 큰 판, 더 많은 단어, 거꾸로를 포함한 여덟 방향, 그리고 진짜 단어처럼 보이는 글자들 때문이에요. 고수에는 이 모든 게 들어 있어요."],
        ["단어는 몇 방향으로 놓일 수 있나요?", "여덟 방향이에요. 왼쪽에서 오른쪽, 오른쪽에서 왼쪽, 위, 아래, 그리고 대각선 네 방향이에요."],
        ["함정이 뭔가요?", "고수에서는 판에 가짜 시작이 몇 개 심어져 있어요. 진짜 단어의 앞부분이 이어지다 끊기는 거예요. 첫 글자로 훑기가 훨씬 어려워져요."],
        ["무료인가요?", "네. 어려운 단어 찾기는 휴대폰이나 컴퓨터의 브라우저에서 무료로 할 수 있어요. 다운로드도 계정도 필요 없어요."],
      ],
    },
    "mapquiz-europe": {"intro": "유럽 지도 퀴즈를 무료로 즐겨 보세요. 러시아와 튀르키예부터 바티칸 시국, 산마리노, 모나코, 리히텐슈타인, 안도라 같은 초소형 국가까지, 지도에서 유럽 46개 나라를 눌러 보세요. 큰 나라부터 시작해 레벨별로 작은 나라까지 익히거나, 어려움으로 바꿔 불이 들어온 나라의 이름을 입력해 보세요.", "howTo": ["지도에 유럽이 나와요. 위에 나라 이름이 나오면 그 나라를 누르세요. 나라마다 3번까지 누를 수 있어요.", "레벨마다 10개 나라가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 나라가, 나중에는 작은 나라가 나와요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 나라에는 누를 수 있는 동그라미가 있어요.", "어려움: 나라 하나에 불이 들어오면 이름을 입력하세요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["큰 나라부터 익히세요. 러시아, 우크라이나, 프랑스, 스페인, 스웨덴, 독일, 핀란드, 노르웨이, 폴란드가 지도의 대부분을 차지해요.", "발칸반도가 어려운 부분이에요. 북서쪽에서 남쪽으로 슬로베니아, 크로아티아, 보스니아 헤르체고비나, 세르비아, 몬테네그로, 북마케도니아, 알바니아, 그리고 그리스예요.", "초소형 국가는 확대해서 보세요. 산마리노와 바티칸 시국은 이탈리아 안에, 모나코는 프랑스 해안에, 리히텐슈타인은 스위스와 오스트리아 사이에, 안도라는 프랑스와 스페인 사이에 있어요."], "faq": [["유럽 지도에는 몇 개 나라가 있나요?", "46개예요. 러시아, 튀르키예, 키프로스와 바티칸 시국, 모나코 같은 초소형 국가도 들어 있어요."], ["유럽에서 가장 작은 나라는 어디인가요?", "바티칸 시국, 모나코, 산마리노, 리히텐슈타인, 몰타, 안도라예요. 지도에서 누를 수 있는 동그라미로 표시돼요."], ["이름을 입력해서 할 수도 있나요?", "네. 어려움에서 나라 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요."]]},
    "mapquiz-africa": {"intro": "아프리카 지도 퀴즈를 무료로 즐겨 보세요. 가장 큰 나라 알제리부터 섬나라 세이셸, 모리셔스, 카보베르데까지, 지도에서 아프리카 54개 나라를 모두 눌러 보세요. 레벨은 큰 나라부터 시작해 작은 나라로 넘어가요. 어려움에서는 나라 하나에 불이 들어오면 이름을 입력해요.", "howTo": ["지도에 아프리카가 나와요. 위에 나라 이름이 나오면 그 나라를 누르세요. 나라마다 3번까지 누를 수 있어요.", "레벨마다 10개 나라가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 나라가, 나중에는 작은 나라가 나와요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 나라에는 누를 수 있는 동그라미가 있어요.", "어려움: 나라 하나에 불이 들어오면 이름을 입력하세요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["해안선을 활용하세요. 지중해에는 모로코, 알제리, 튀니지, 리비아, 이집트가, 아프리카의 뿔에는 에리트레아, 지부티, 소말리아가 있어요.", "서아프리카에는 작은 나라들이 가장 많이 붙어 있어요. 세네갈과 감비아부터 나이지리아와 카메룬까지 해안을 따라가 보세요.", "섬나라는 여섯 곳이에요. 카보베르데, 상투메 프린시페, 코모로, 마다가스카르, 모리셔스, 세이셸이에요."], "faq": [["아프리카에는 몇 개 나라가 있나요?", "54개이고, 이 지도에 모두 있어요."], ["아프리카에서 가장 큰 나라는 어디인가요?", "알제리이고, 그다음이 콩고 민주 공화국과 수단이에요."], ["다른 나라 안에 있는 아프리카 나라는 어디인가요?", "레소토는 남아프리카 공화국에 완전히 둘러싸여 있고, 감비아는 해안을 빼면 세네갈에 둘러싸여 있어요."]]},
    "mapquiz-asia": {"intro": "아시아 지도 퀴즈를 무료로 즐겨 보세요. 튀르키예와 중동부터 중국, 인도, 일본, 인도네시아, 그리고 싱가포르, 바레인, 몰디브 같은 작은 나라까지, 지도에서 아시아 48개 나라를 눌러 보세요. 10개씩 레벨을 깨거나 어려움에서 이름을 입력해 보세요.", "howTo": ["지도에 아시아가 나와요. 위에 나라 이름이 나오면 그 나라를 누르세요. 나라마다 3번까지 누를 수 있어요.", "레벨마다 10개 나라가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 나라가, 나중에는 작은 나라가 나와요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 나라에는 누를 수 있는 동그라미가 있어요.", "어려움: 나라 하나에 불이 들어오면 이름을 입력하세요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["중국, 인도, 러시아를 기준으로 잡고 그 주변 나라를 채워 가세요.", "중앙아시아의 다섯 '~스탄'은 아프가니스탄 북쪽에 모여 있어요. 카자흐스탄, 우즈베키스탄, 투르크메니스탄, 키르기스스탄, 타지키스탄이에요.", "동남아시아는 대부분 반도와 섬이에요. 본토에는 미얀마, 태국, 라오스, 캄보디아, 베트남이, 바다에는 말레이시아, 인도네시아, 필리핀, 브루나이, 싱가포르, 동티모르가 있어요."], "faq": [["아시아 지도에는 몇 개 나라가 있나요?", "48개예요. 일부가 유럽에 걸쳐 있는 러시아와 튀르키예도 들어 있어요."], ["아시아에서 가장 작은 나라는 어디인가요?", "몰디브, 싱가포르, 바레인이에요. 확대해서 동그라미를 누르세요."], ["중동 지도도 있나요?", "네, 중동은 16개 나라가 있는 별도의 지도가 있어요."]]},
    "mapquiz-middle-east": {"intro": "중동 지도 퀴즈를 무료로 즐겨 보세요. 이집트와 튀르키예부터 이란, 사우디아라비아, 예멘, 걸프 국가까지, 지도에서 중동 16개 나라를 눌러 보세요. 짧은 지도라 몇 분이면 끝낼 수 있고, 어려움에서는 이름을 하나씩 입력해야 해요.", "howTo": ["지도에 중동이 나와요. 위에 나라 이름이 나오면 그 나라를 누르세요. 나라마다 3번까지 누를 수 있어요.", "레벨마다 10개 나라가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 나라가, 나중에는 작은 나라가 나와요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 나라에는 누를 수 있는 동그라미가 있어요.", "어려움: 나라 하나에 불이 들어오면 이름을 입력하세요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["큰 네 나라부터 시작하세요. 사우디아라비아, 이란, 이집트, 튀르키예예요.", "걸프 주변은 북쪽에서 남쪽으로 쿠웨이트, 바레인(섬이니 확대하세요), 카타르, 아랍에미리트, 오만이에요.", "지중해 해안을 따라 북쪽에서 남쪽으로 시리아, 레바논, 팔레스타인이 있고, 안쪽에 요르단이 있어요."], "faq": [["중동 지도에는 어떤 나라가 있나요?", "바레인, 키프로스, 이집트, 이란, 이라크, 요르단, 쿠웨이트, 레바논, 오만, 팔레스타인, 카타르, 사우디아라비아, 시리아, 튀르키예, 아랍에미리트, 예멘이에요."], ["가장 작은 나라는 어디인가요?", "걸프만에 있는 섬나라 바레인이에요. 누를 수 있는 동그라미가 있어요."], ["한 레벨에 얼마나 걸리나요?", "1분 정도예요. 10개 나라, 나라마다 3번까지 누를 수 있어요."]]},
    "mapquiz-north-america": {"intro": "북아메리카 지도 퀴즈를 무료로 즐겨 보세요. 캐나다, 미국, 멕시코, 중앙아메리카 7개 나라, 카리브해 섬나라까지, 지도에서 북아메리카 23개 나라를 눌러 보세요. 작은 섬은 확대하고, 10개씩 레벨을 깨거나, 어려움에서 이름을 입력해 보세요.", "howTo": ["지도에 북아메리카가 나와요. 위에 나라 이름이 나오면 그 나라를 누르세요. 나라마다 3번까지 누를 수 있어요.", "레벨마다 10개 나라가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 나라가, 나중에는 작은 나라가 나와요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 나라에는 누를 수 있는 동그라미가 있어요.", "어려움: 나라 하나에 불이 들어오면 이름을 입력하세요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["캐나다, 미국, 멕시코는 쉬워요. 점수는 중앙아메리카와 카리브해에서 갈려요.", "중앙아메리카는 과테말라와 벨리즈에서 파나마까지 이어져요.", "카리브해 섬들은 이 지도에서 아주 작아요. 확대하거나, 더 가까이 보이는 중앙아메리카와 카리브해 지도를 해 보세요."], "faq": [["북아메리카에는 몇 개 나라가 있나요?", "캐나다부터 트리니다드 토바고까지 독립국 23개예요."], ["중앙아메리카도 북아메리카에 속하나요?", "네, 카리브해 섬들과 함께 속해요."], ["그린란드도 지도에 있나요?", "지도에 보이긴 하지만 문제로는 나오지 않아요. 덴마크 왕국의 일부이기 때문이에요."]]},
    "mapquiz-central-america": {"intro": "중앙아메리카와 카리브해 지도 퀴즈를 무료로 즐겨 보세요. 과테말라부터 파나마까지, 바하마부터 트리니다드 토바고까지, 가까이 확대한 지도에서 중앙아메리카 7개 나라와 카리브해 섬나라 13개를 눌러 보세요.", "howTo": ["지도에 중앙아메리카와 카리브해가 나와요. 위에 나라 이름이 나오면 그 나라를 누르세요. 나라마다 3번까지 누를 수 있어요.", "레벨마다 10개 나라가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 나라가, 나중에는 작은 나라가 나와요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 나라에는 누를 수 있는 동그라미가 있어요.", "어려움: 나라 하나에 불이 들어오면 이름을 입력하세요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["중앙아메리카는 북쪽에서 남쪽으로 과테말라와 벨리즈, 엘살바도르와 온두라스, 니카라과, 코스타리카, 파나마예요.", "큰 섬부터 찾으세요. 쿠바, 자메이카, 그리고 아이티(서쪽)와 도미니카 공화국(동쪽)이 나눠 쓰는 히스파니올라섬이에요.", "작은 섬들은 남동쪽으로 사슬처럼 이어져요. 세인트키츠 네비스, 앤티가 바부다, 도미니카 연방, 세인트루시아, 세인트빈센트 그레나딘, 그레나다가 있고, 동쪽 멀리 바베이도스, 베네수엘라 가까이에 트리니다드 토바고가 있어요."], "faq": [["중앙아메리카에는 몇 개 나라가 있나요?", "7개예요. 벨리즈, 코스타리카, 엘살바도르, 과테말라, 온두라스, 니카라과, 파나마예요."], ["카리브해 섬나라는 몇 개인가요?", "독립 섬나라 13개이고, 이 지도에 모두 있어요."], ["카리브해에서 가장 큰 나라는 어디인가요?", "쿠바예요."]]},
    "mapquiz-south-america": {"intro": "남아메리카 지도 퀴즈를 무료로 즐겨 보세요. 북쪽의 콜롬비아와 베네수엘라부터 남쪽의 칠레와 아르헨티나까지, 지도에서 남아메리카 12개 나라를 눌러 보세요. 금방 익힐 수 있고, 어려움에서는 이름을 하나씩 입력해야 해요.", "howTo": ["지도에 남아메리카가 나와요. 위에 나라 이름이 나오면 그 나라를 누르세요. 나라마다 3번까지 누를 수 있어요.", "레벨마다 10개 나라가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 나라가, 나중에는 작은 나라가 나와요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 나라에는 누를 수 있는 동그라미가 있어요.", "어려움: 나라 하나에 불이 들어오면 이름을 입력하세요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["서쪽 해안을 따라 내려가면 콜롬비아, 에콰도르, 페루, 칠레예요.", "북쪽 해안을 서쪽에서 동쪽으로 가면 베네수엘라, 가이아나, 수리남이에요(옆의 프랑스령 기아나는 프랑스 땅이에요).", "바다에 닿지 않는 나라는 볼리비아와 파라과이 둘이에요. 우루과이는 브라질과 아르헨티나 사이에 있어요."], "faq": [["남아메리카에는 몇 개 나라가 있나요?", "독립국 12개예요. 프랑스령 기아나는 프랑스의 해외 레지옹이에요."], ["가장 큰 나라는 어디인가요?", "브라질이에요. 대륙의 약 절반을 차지해요."], ["바다에 닿지 않는 나라는 어디인가요?", "볼리비아와 파라과이예요."]]},
    "mapquiz-oceania": {"intro": "오세아니아 지도 퀴즈를 무료로 즐겨 보세요. 오스트레일리아, 뉴질랜드, 파푸아뉴기니, 그리고 팔라우와 미크로네시아부터 피지, 사모아, 통가, 키리바시까지 태평양 섬나라를 지도에서 눌러 보세요. 대부분 아주 작으니 확대해서 동그라미를 누르세요.", "howTo": ["지도에 오세아니아가 나와요. 위에 나라 이름이 나오면 그 나라를 누르세요. 나라마다 3번까지 누를 수 있어요.", "레벨마다 10개 나라가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 나라가, 나중에는 작은 나라가 나와요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 나라에는 누를 수 있는 동그라미가 있어요.", "어려움: 나라 하나에 불이 들어오면 이름을 입력하세요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["오스트레일리아, 뉴질랜드, 파푸아뉴기니는 쉬워요. 나머지는 섬이에요.", "적도 북쪽에는 팔라우, 미크로네시아, 마셜 제도, 나우루가 있어요.", "파푸아뉴기니 남동쪽에는 솔로몬 제도, 바누아투, 피지가 있고, 더 동쪽에 통가와 사모아가 있어요."], "faq": [["오세아니아 지도에는 몇 개 나라가 있나요?", "13개예요. 오스트레일리아, 피지, 키리바시, 마셜 제도, 미크로네시아, 나우루, 뉴질랜드, 팔라우, 파푸아뉴기니, 사모아, 솔로몬 제도, 통가, 바누아투예요."], ["왜 어떤 나라는 동그라미로 나오나요?", "이 크기에서는 보이지 않을 만큼 작은 섬이라서예요. 동그라미를 누르거나 확대하세요."], ["어렵나요?", "섬나라는 어려워요. 알려 줘를 눌러 지역을 확인하세요."]]},
    "mapquiz-us-states": {"intro": "50개 주 퀴즈를 무료로 즐겨 보세요. 텍사스, 캘리포니아 같은 큰 주부터 작은 로드아일랜드와 델라웨어까지, 지도에서 미국의 모든 주를 눌러 보세요. 알래스카와 하와이는 따로 구석에 있어요. 10개씩 레벨을 깨거나, 어려움으로 바꿔 불이 들어온 주의 이름을 입력해 보세요.", "howTo": ["지도 위에 주 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 주가, 나중에는 작은 주가 나와서 결국 50개를 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.", "알래스카와 하와이는 대부분의 미국 지도처럼 왼쪽 아래 구석에 나와요.", "어려움: 주 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["모양이 뚜렷한 주부터 시작하세요. 플로리다, 텍사스, 캘리포니아, 미시간, 메인은 찾기 쉬워요.", "서부의 네모난 주들은 줄 단위로 익히세요. 워싱턴, 오리건, 아이다호, 몬태나, 그다음 네바다, 유타, 와이오밍, 콜로라도예요.", "뉴잉글랜드는 아주 작아요. 코네티컷, 로드아일랜드, 매사추세츠, 버몬트, 뉴햄프셔는 확대해서 보세요."], "faq": [["지도에는 몇 개 주가 있나요?", "50개 모두 있어요. 워싱턴 D.C.는 주가 아니라 연방 특별구라서 문제로 나오지 않아요."], ["가장 큰 주와 가장 작은 주는 어디인가요?", "가장 큰 주는 알래스카, 가장 작은 주는 로드아일랜드예요."], ["알래스카와 하와이는 어디에 있나요?", "대부분의 미국 지도처럼 왼쪽 아래 구석에 더 작고 가깝게 그려져 있어요."]]},
    "mapquiz-es-provinces": {"intro": "스페인 주 퀴즈를 무료로 즐겨 보세요. 아코루냐와 지로나부터 카디스와 카나리아 제도까지, 지도에서 스페인의 50개 주를 모두 눌러 보세요. 레벨은 큰 주부터 시작해 작은 주로 넘어가요. 어려움에서는 주 하나에 불이 들어오면 이름을 입력해요.", "howTo": ["지도 위에 주 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 주가, 나중에는 작은 주가 나와서 결국 50개를 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.", "카나리아 제도는 왼쪽 아래 상자에 나와요.", "어려움: 주 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["해안부터 익히세요. 바다에 닿은 주들이 내륙의 주들을 고리처럼 둘러싸고 있어요.", "자치 지방별로 묶어 보세요. 안달루시아는 8개 주, 카스티야 레온은 9개, 카탈루냐는 4개, 갈리시아는 4개예요.", "카나리아 제도(라스팔마스와 산타크루스데테네리페)는 왼쪽 아래 상자에 있어요."], "faq": [["스페인에는 주가 몇 개 있나요?", "50개예요. 자치 도시 세우타와 멜리야도 있지만 이 지도에는 없어요."], ["가장 큰 주와 가장 작은 주는 어디인가요?", "가장 큰 주는 바다호스, 가장 작은 주는 기푸스코아예요."], ["카나리아 제도는 어디에 있나요?", "왼쪽 아래 상자에 본토와 같은 축척으로 나와요."]]},
    "mapquiz-tr-provinces": {"intro": "튀르키예 지도 게임을 무료로 즐겨 보세요. 서쪽의 에디르네부터 동쪽의 하카리까지, 지도에서 튀르키예의 81개 주를 모두 눌러 보세요. 처음에는 코냐, 시바스 같은 큰 주가 나오고, 나중에는 작은 주가 나와요. 어려움에서는 주 하나에 불이 들어오면 이름을 입력해요.", "howTo": ["지도 위에 주 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 주가, 나중에는 작은 주가 나와서 결국 81개를 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.", "어려움: 주 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["해안을 활용하세요. 북쪽에는 흑해, 서쪽에는 에게해, 남쪽에는 지중해에 닿은 주들이 있어요.", "이스탄불, 앙카라, 이즈미르, 부르사, 안탈리아 같은 큰 도시를 기준으로 잡으세요.", "동부에는 중간 크기의 주가 많이 붙어 있어요. 반 호수 주변부터 익히세요."], "faq": [["튀르키예에는 주가 몇 개 있나요?", "81개예요."], ["가장 큰 주와 가장 작은 주는 어디인가요?", "가장 큰 주는 코냐, 가장 작은 주는 얄로바예요."], ["이름을 입력할 수도 있나요?", "네, 어려움에서요. 주 하나에 불이 들어오면 그 이름을 입력하면 돼요."]]},
    "mapquiz-br-states": {"intro": "브라질 주 퀴즈를 무료로 즐겨 보세요. 거대한 아마조나스와 파라부터 작은 세르지피와 알라고아스까지, 지도에서 브라질의 26개 주와 연방구를 눌러 보세요. 10개씩 레벨을 깨거나, 어려움으로 바꿔 불이 들어온 주의 이름을 입력해 보세요.", "howTo": ["지도 위에 주 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 주가, 나중에는 작은 주가 나와서 결국 27곳을 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.", "어려움: 주 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["큰 주부터 시작하세요. 아마조나스, 파라, 마투그로수, 미나스제라이스예요.", "북동부에는 해안을 따라 9개 주가 있어요. 마라냥부터 바이아까지 돌아가며 익히세요.", "연방구는 고이아스 안, 브라질리아 주변의 작은 네모예요."], "faq": [["브라질에는 주가 몇 개 있나요?", "26개 주와 연방구가 있어서 이 지도에는 27곳이 있어요."], ["가장 큰 주와 가장 작은 주는 어디인가요?", "가장 큰 주는 아마조나스, 가장 작은 주는 세르지피예요."], ["브라질리아는 어디에 있나요?", "고이아스에 둘러싸인 작은 지역인 연방구에 있어요."]]},
    "mapquiz-fr-departments": {"intro": "프랑스 데파르트망 퀴즈를 무료로 즐겨 보세요. 노르와 피니스테르부터 알프마리팀과 코르스뒤쉬드까지, 지도에서 프랑스 본토와 코르시카의 96개 데파르트망을 눌러 보세요. 처음에는 큰 데파르트망이, 나중에는 파리 주변의 작은 곳이 나와요. 어려움에서는 데파르트망 하나에 불이 들어오면 이름을 입력해요.", "howTo": ["지도 위에 데파르트망 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 곳이, 나중에는 작은 곳이 나와서 결국 96개를 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.", "어려움: 데파르트망 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["해안과 국경부터 익히고, 그다음 가운데를 채우세요.", "파리 주변 데파르트망은 아주 작아요. 파리, 오드센, 센생드니, 발드마른은 확대해서 보세요.", "많은 데파르트망이 강 이름을 따요. 루아르강, 센강, 가론강을 따라가 보세요."], "faq": [["지도에는 데파르트망이 몇 개 있나요?", "프랑스 본토와 코르시카의 데파르트망 96개예요. 해외 데파르트망 5개는 이 지도에 없어요."], ["가장 큰 곳과 가장 작은 곳은 어디인가요?", "본토에서는 지롱드가 가장 크고 파리가 가장 작아요."], ["이름을 입력할 수도 있나요?", "네, 어려움에서요. 데파르트망 하나에 불이 들어오면 그 이름을 입력하면 돼요."]]},
    "mapquiz-de-states": {"intro": "독일 주 퀴즈를 무료로 즐겨 보세요. 북쪽의 슐레스비히홀슈타인부터 남쪽의 바이에른까지, 그리고 도시 주인 베를린, 함부르크, 브레멘까지, 지도에서 독일의 16개 주를 모두 눌러 보세요. 금방 익힐 수 있는 지도예요. 그다음 어려움으로 바꿔 이름을 하나씩 입력해 보세요.", "howTo": ["지도 위에 주 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 주가, 나중에는 작은 주가 나와서 결국 16개를 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.", "어려움: 주 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["남쪽은 바이에른과 바덴뷔르템베르크가 나눠 갖고, 북서쪽의 큰 주는 니더작센이에요.", "도시 주 세 곳은 작아요. 베를린은 브란덴부르크 안에, 함부르크와 브레멘은 북쪽에 있어요.", "자를란트는 프랑스 국경에 있는 작은 주예요."], "faq": [["독일에는 주가 몇 개 있나요?", "16개예요."], ["가장 큰 주와 가장 작은 주는 어디인가요?", "가장 큰 주는 바이에른, 가장 작은 주는 브레멘이에요."], ["도시인 주는 어디인가요?", "베를린, 함부르크, 브레멘이에요."]]},
    "mapquiz-it-regions": {"intro": "이탈리아 주 퀴즈를 무료로 즐겨 보세요. 북쪽의 발레다오스타와 롬바르디아부터 시칠리아와 사르데냐까지, 지도에서 이탈리아의 20개 주를 모두 눌러 보세요. 금방 익힐 수 있는 지도예요. 그다음 어려움으로 바꿔 불이 들어온 주의 이름을 입력해 보세요.", "howTo": ["지도 위에 주 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 주가, 나중에는 작은 주가 나와서 결국 20개를 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.", "어려움: 주 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["장화를 위에서부터 발끝까지 익히세요. 북부, 그다음 중부(토스카나, 움브리아, 마르케, 라치오), 그다음 남부예요.", "큰 섬 두 개는 각각 하나의 주예요. 시칠리아와 사르데냐예요.", "작은 주는 발레다오스타, 몰리세, 리구리아예요. 필요하면 확대하세요."], "faq": [["이탈리아에는 주가 몇 개 있나요?", "20개예요."], ["가장 큰 주와 가장 작은 주는 어디인가요?", "가장 큰 주는 시칠리아, 가장 작은 주는 발레다오스타예요."], ["이름을 입력할 수도 있나요?", "네, 어려움에서요. 주 하나에 불이 들어오면 그 이름을 입력하면 돼요."]]},
    "mapquiz-pl-voivodeships": {"intro": "폴란드 주 퀴즈를 무료로 즐겨 보세요. 발트해의 서포모제와 포모제부터 남쪽의 마워폴스카와 포트카르파치에까지, 지도에서 폴란드의 16개 주(보이보드십)를 모두 눌러 보세요. 금방 익힐 수 있는 지도예요. 그다음 어려움으로 바꿔 이름을 하나씩 입력해 보세요.", "howTo": ["지도 위에 주 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.", "레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 주가, 나중에는 작은 주가 나와서 결국 16개를 모두 익히게 돼요.", "두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.", "어려움: 주 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."], "tips": ["발트해 해안에는 서포모제, 포모제, 바르미아마주리가 있어요.", "바르샤바 주변의 마조프셰가 가장 크고, 지도의 가운데에서 약간 동쪽에 있어요.", "남쪽에는 서쪽에서 동쪽으로 돌니실롱스크, 오폴레, 실롱스크, 마워폴스카, 포트카르파치에가 있어요."], "faq": [["폴란드에는 주가 몇 개 있나요?", "16개예요."], ["가장 큰 주와 가장 작은 주는 어디인가요?", "가장 큰 주는 마조프셰, 가장 작은 주는 오폴레예요."], ["이름을 입력할 수도 있나요?", "네, 어려움에서요. 주 하나에 불이 들어오면 그 이름을 입력하면 돼요."]]},
    "flags-capitals": {"intro": "세계 수도 퀴즈를 무료로 즐겨 보세요. 나라와 국기가 나오면 파리와 도쿄부터 와가두구와 울란바토르까지, 그 나라의 수도를 맞혀 보세요. 쉬움과 보통은 보기가 4개이고, 어려움은 수도를 직접 입력해야 해요. 10문제 레벨마다 덜 알려진 나라가 나와요.", "howTo": ["나라와 국기가 나오면 수도를 맞히세요. 쉬움과 보통은 보기가 4개이고, 어려움에서는 직접 입력하며 입력하는 동안 추천 이름이 나와요.", "레벨마다 세계 곳곳의 10개 나라가 나와요. 8개를 맞히면 통과하고 다음 레벨이 열려요. 처음에는 잘 알려진 나라가, 나중에는 어려운 나라가 나와요.", "세 번 틀리면 레벨이 끝나요. 레벨은 저장되니까 나중에 이어서 할 수 있어요.", "알려 줘를 누르면 수도의 첫 글자를 알려 주고, 보기가 4개일 때는 틀린 답 두 개를 지워 줘요."], "tips": ["가장 큰 도시가 아닌 수도를 익히세요. 캔버라(시드니 아님), 오타와(토론토 아님), 브라질리아(리우 아님), 앙카라(이스탄불 아님), 아부자(라고스 아님)예요.", "나라 이름과 같은 수도도 많아요. 멕시코시티, 과테말라시티, 파나마시티, 쿠웨이트시티, 싱가포르, 모나코예요.", "지역별로 익히세요. 유럽부터 하고(유럽 수도 페이지를 해 보세요), 그다음 남아메리카, 그다음 아프리카예요."], "faq": [["수도는 몇 개 있나요?", "퀴즈에 나오는 194개 나라마다 하나씩이에요. 수도가 둘 이상인 나라도 몇 곳 있는데, 다른 이름도 정답으로 인정해요."], ["내 언어로 이름을 입력할 수 있나요?", "네. 수도를 내 언어나 영어로 입력하세요. 흔히 쓰는 표기도 정답이에요."], ["유럽만 나오는 버전도 있나요?", "네, 유럽 수도 퀴즈는 유럽 나라만 나와요."]]},
    "flags-capitals-europe": {"intro": "유럽 수도 퀴즈를 무료로 즐겨 보세요. 유럽 나라와 국기가 나오면 리스본과 마드리드부터 모스크바, 레이캬비크, 발레타까지, 그 나라의 수도를 맞혀 보세요. 쉬움과 보통은 보기가 4개이고, 어려움은 수도를 직접 입력해야 해요. 10문제 레벨마다 더 어려운 문제가 나와요.", "howTo": ["나라와 국기가 나오면 수도를 맞히세요. 쉬움과 보통은 보기가 4개이고, 어려움에서는 직접 입력하며 입력하는 동안 추천 이름이 나와요.", "레벨마다 유럽의 10개 나라가 나와요. 8개를 맞히면 통과하고 다음 레벨이 열려요. 처음에는 잘 알려진 나라가, 나중에는 어려운 나라가 나와요.", "세 번 틀리면 레벨이 끝나요. 레벨은 저장되니까 나중에 이어서 할 수 있어요.", "알려 줘를 누르면 수도의 첫 글자를 알려 주고, 보기가 4개일 때는 틀린 답 두 개를 지워 줘요."], "tips": ["헷갈리는 곳: 스위스의 수도는 베른, 튀르키예는 앙카라, 몰타는 발레타, 리히텐슈타인은 파두츠예요.", "이웃끼리 짝지어 보세요. 브라티슬라바와 빈은 유럽에서 가장 가까운 수도로, 약 55km밖에 떨어져 있지 않아요.", "발트 3국의 수도는 북쪽에서 남쪽으로 탈린, 리가, 빌뉴스예요."], "faq": [["유럽 퀴즈에는 어떤 나라가 나오나요?", "대부분의 퀴즈처럼 유럽 나라에 튀르키예와 러시아를 더했어요."], ["스위스의 수도는 어디인가요?", "베른이에요."], ["이름을 입력할 수도 있나요?", "네, 어려움에서요. 수도를 입력하면 입력하는 동안 추천 이름이 나와요."]]},
    "wordsearch-kids": {
      intro:
        "아이들을 위한 무료 단어 찾기예요. 글자가 크고, 짧은 일상 단어가 나오고, 단어마다 그림이 옆에 있어서 글을 막 배우는 아이도 무엇을 찾아야 할지 알 수 있어요. 반려동물, 농장 동물, 과일, 장난감, 색깔, 탈것 같은 주제가 있어요.",
      howTo: [
        "아래쪽의 단어를 보세요. 단어마다 도움이 되는 그림이 있어요.",
        "글자 속에서 단어를 찾은 다음 손가락으로 따라 밀거나, 첫 글자와 마지막 글자를 차례로 누르세요.",
        "단어를 찾으면 불이 들어오고 목록에서 지워져요. 모두 찾으면 승리예요!",
        "6 × 6 판에는 왼쪽에서 오른쪽 가로로만 놓인 단어 4개가 숨어 있어요. 8 × 8 판에는 가로와 세로로 놓인 단어 6개가 숨어 있어요.",
        "막혔나요? 알려 줘를 누르면 거북이 홉스가 단어가 시작하는 곳을 보여 줘요.",
      ],
      tips: [
        "6 × 6 판부터 시작하고, 쉬워지면 8 × 8 판을 해 보세요.",
        "단어의 첫 글자를 찾은 다음, 그 옆의 글자를 확인하세요.",
        "찾기 전에 단어를 소리 내어 읽고 그림을 가리켜 보세요.",
        "어른들께: 끌기는 아이에게 맡기고, 단어를 함께 읽으며 도와주세요.",
      ],
      faq: [
        ["이 단어 찾기는 몇 살에게 맞나요?", "글을 배우는 아이들, 대략 5~9살이에요. 6 × 6 판은 처음 하는 아이에게 맞고, 8 × 8 판은 한 단계 위예요."],
        ["아이에게 계정이 필요한가요?", "아니요. 브라우저에서 바로 할 수 있고, 다운로드도 가입도 필요 없어요."],
        ["태블릿이나 휴대폰으로도 할 수 있나요?", "네. 판은 터치에 맞게 만들어졌고, 글자가 커서 따라 밀기 쉬워요."],
        ["어떤 주제가 있나요?", "반려동물, 농장 동물, 동물원, 바다, 과일, 음식, 장난감, 색깔, 곤충, 하늘, 탈것이 여덟 개 언어로 있어요."],
      ],
    },
    "mapquiz-nl-provinces": {"intro":"네덜란드 주 퀴즈를 무료로 즐겨 보세요. 북쪽의 흐로닝언과 프리슬란트부터 남쪽의 제일란트와 림뷔르흐까지, 지도에서 네덜란드의 12개 주를 모두 눌러 보세요. 금방 익힐 수 있는 지도예요. 그다음 어려움으로 바꿔 이름을 하나씩 입력해 보세요.","howTo":["지도 위에 주 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.","레벨마다 몇 개 주가 나오고, 충분히 찾으면 통과예요. 처음에는 큰 주가, 나중에는 작은 주가 나와서 결국 12개를 모두 익히게 돼요.","두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.","어려움: 주 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."],"tips":["북쪽에는 프리슬란트, 흐로닝언, 드렌터가 있어요.","지도 가운데의 플레볼란트는 바다를 메워 만든 땅으로, 1986년에 주가 됐어요.","남쪽에는 서쪽에서 동쪽으로 제일란트, 노르트브라반트, 림뷔르흐가 있어요."],"faq":[["네덜란드에는 주가 몇 개 있나요?","12개예요."],["가장 큰 주와 가장 작은 주는 어디인가요?","가장 큰 주는 프리슬란트(물 면적 포함), 가장 작은 주는 위트레흐트예요."],["이름을 입력할 수도 있나요?","네, 어려움에서요. 주 하나에 불이 들어오면 그 이름을 입력하면 돼요."]]},
    "mapquiz-se-counties": {"intro":"스웨덴 주 퀴즈를 무료로 즐겨 보세요. 최북단의 노르보텐부터 남쪽의 스코네, 그리고 고틀란드섬까지, 지도에서 스웨덴의 21개 주(län)를 모두 눌러 보세요. 금방 익힐 수 있는 지도예요. 그다음 어려움으로 바꿔 이름을 하나씩 입력해 보세요.","howTo":["지도 위에 주 이름이 나오면 그곳을 누르세요. 하나에 3번까지 누를 수 있고, 틀리면 어디를 눌렀는지 보여 줘요.","레벨마다 10개가 나오고, 8개를 찾으면 통과예요. 처음에는 큰 주가, 나중에는 작은 주가 나와서 결국 21개를 모두 익히게 돼요.","두 손가락, 마우스 휠 또는 +와 −로 확대하고, 끌어서 이동하세요. 아주 작은 곳에는 누를 수 있는 동그라미가 있어요.","어려움: 주 하나에 불이 들어오면 이름을 입력하세요. 입력하는 동안 추천 이름이 나와요. 알려 줘를 누르면 찾아볼 지역에 동그라미를 그려 줘요."],"tips":["보트니아만 해안을 따라 북쪽에서 남쪽으로 노르보텐, 베스테르보텐, 베스테르노를란드, 예블레보리예요.","고틀란드는 본토 동쪽, 발트해에 떠 있는 섬이에요.","서해안에는 남쪽에서 북쪽으로 스코네, 할란드, 베스트라예탈란드가 있어요."],"faq":[["스웨덴에는 주가 몇 개 있나요?","21개예요."],["가장 큰 주와 가장 작은 주는 어디인가요?","가장 큰 주는 노르보텐, 가장 작은 주는 블레킹에예요."],["이름을 입력할 수도 있나요?","네, 어려움에서요. 주 하나에 불이 들어오면 그 이름을 입력하면 돼요."]]},
    "klaverjassen-amsterdam": {"intro": "암스테르담 규칙의 클라버야센을 온라인에서 무료로 즐겨 보세요. 파트너가 트릭을 이기고 있을 때는 으뜸패를 내지 않아도 돼서, 카드를 버리거나 점수와 룸을 더할 수 있어요. 홉스가 내 파트너가 되어 핍과 셸리를 상대해요. 나머지는 모두 클래식 클라버야센이에요. 으뜸패 순서는 J 9 A 10, 트릭 안에서 세는 룸, 나트와 피트, 16판이에요.", "howTo": ["클래식 클라버야센과 같은 게임이에요. 카드 32장, 두 팀, 한 판에 트릭 8번, 모두 16판이에요.", "다른 점: 같은 무늬를 낼 수 없고 파트너가 트릭을 이기고 있으면 아무 카드나 낼 수 있어요. 그렇지 않으면 으뜸패를 내야 하고, 할 수 있으면 더 높은 으뜸패를 내야 해요.", "으뜸패가 리드되면 할 수 있을 때 늘 더 높은 패를 내세요. 더 낮은 으뜸패는 다른 패가 없을 때만 낼 수 있어요.", "룸은 트릭 안에서 세고, 으뜸패를 정한 팀이 절반을 넘게 따지 못하면 나트, 트릭 8번을 모두 따면 피트예요."], "tips": ["파트너가 이기고 있을 때는 그 자유를 활용하세요. 파트너의 트릭에 10이나 A, 또는 룸을 완성하는 카드를 얹으세요.", "으뜸패는 상대 팀이 이기고 있는 트릭을 위해 아껴 두세요.", "상대도 자기 파트너의 트릭에서는 카드를 버릴 수 있어요. 으뜸패를 내지 않은 사람에게도 아직 으뜸패가 있을 수 있어요."], "faq": [["암스테르담 클라버야센이 뭔가요?", "파트너가 이미 트릭을 이기고 있으면 으뜸패를 내지 않아도 되는 방식이에요. 로테르담 규칙에서는 같은 무늬를 낼 수 없으면 언제나 으뜸패를 내야 해요."], ["암스테르담과 로테르담 규칙을 바꿀 수 있나요?", "네. 게임마다 시작 전에 규칙을 고르세요. 이 페이지는 암스테르담 규칙으로 시작해요."], ["암스테르담 규칙으로 온라인에서 할 수 있나요?", "네. 친구를 초대할 때 테이블 설정에서 암스테르담을 고르세요."]]},
  },
};
