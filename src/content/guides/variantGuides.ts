import type { Locale } from "@/lib/i18n";
import type { Guide } from "./types";

/**
 * Page guides for the variation pages (src/lib/variants.ts), keyed by variation id.
 * Each answers the search the page is for ("klondike solitaire turn 3", "solitario spider 4 palos",
 * "caça palavras infantil") and describes exactly what that page plays.
 */
export const variantGuides: Record<Locale, Record<string, Guide>> = {
  en: {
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
    "solitaire-turn-3": {
      intro:
        "Le solitaire 3 cartes, c'est le Klondike classique où la pioche retourne trois cartes à la fois et où seule celle du dessus se joue. C'est la façon traditionnelle de jouer, et un vrai cran au-dessus du tirage par une. Chaque donne de cette page a été vérifiée par un solveur : toutes les parties sont gagnables.",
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
      ],
      faq: [
        ["Qu'est-ce que le solitaire 3 cartes ?", "C'est le Klondike joué avec un tirage par trois : chaque touche sur la pioche retourne trois cartes, et seule celle du dessus est jouable. On dit aussi solitaire tirage 3."],
        ["Est-ce plus difficile que le tirage par une ?", "Oui. À chaque passage, vous n'atteignez qu'une carte sur trois, donc il faut bien plus planifier. Ici, chaque donne en tirage par trois a été résolue par un ordinateur avant de vous être proposée."],
        ["Combien de fois peut-on repasser la pioche ?", "Autant que vous voulez. Quand la pioche est vide, touchez son emplacement pour retourner le talon."],
        ["Où jouer au tirage par une ?", "Sur la page principale du Solitaire : Facile et la partie du jour retournent une carte à la fois."],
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
