import type { GuideSet } from "./types";

const es: GuideSet = {
  labels: { howToPlay: "Cómo se juega", tips: "Consejos para ganar", faq: "Preguntas frecuentes", controls: "Controles", modes: "Modos" },
  games: {
    wordguess: {
      intro:
        "Juega gratis a Adivina la palabra: encuentra la palabra oculta de 5 letras en 6 intentos, con pistas de colores tras cada jugada. Una palabra diaria nueva cada día y partidas de práctica sin límite.",
      howTo: [
        "Escribe una palabra real de 5 letras con el teclado de la pantalla (o el del ordenador) y pulsa Enviar.",
        "Cada casilla cambia de color: naranja significa que la letra está en su sitio, turquesa (con un puntito) que está en la palabra pero en otro sitio, y oscuro que no está.",
        "Usa esas pistas en el siguiente intento. Tienes 6 intentos para encontrar la palabra.",
        "Las tildes no cuentan (ÁRBOL se escribe ARBOL), pero la Ñ es una letra propia.",
        "La palabra diaria es la misma para todos y cambia cada día. Fácil, Medio y Difícil son partidas de práctica que puedes repetir. En Difícil debes reutilizar todas las pistas.",
      ],
      tips: [
        "Empieza con una palabra de cinco letras distintas y frecuentes, como SALTO, CLARO o NIETA.",
        "En el segundo intento prueba letras nuevas en lugar de repetir las que salieron oscuras.",
        "Las vocales A, E y O aparecen en muchísimas palabras: descúbrelas pronto.",
        "¿Atascado? Toca Enséñame (Fácil y Medio) y Hops te explica lo que ya sabes y te sugiere una palabra que encaja con todas las pistas.",
      ],
      faq: [
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
        ["¿Cuándo cambia la palabra diaria?", "A medianoche, en tu hora local. Todos los que juegan en español tienen la misma palabra, así que puedes comparar resultados con el botón Compartir."],
        ["¿Qué significan los colores?", "Naranja: letra correcta en su sitio. Turquesa con punto: la letra está en la palabra pero en otro sitio. Oscuro: la letra no está."],
        ["¿Hay que poner tildes?", "No. Las tildes se ignoran, así que basta con escribir las letras. La Ñ sí cuenta como letra distinta de la N."],
        ["¿Puedo jugar más de una palabra al día?", "Sí. La palabra diaria es una al día, pero en Fácil, Medio y Difícil tienes una palabra nueva para practicar siempre que quieras."],
      ],
    },
    battleship: {
      intro:
        "Juega a Hundir la flota gratis online contra Hops, la rana: esconde tus barquitos de madera en el lago y dispara por turnos hasta que una de las dos flotas se vaya a pique. Es la batalla naval de toda la vida (como se la conoce en Latinoamérica), pensada para jugar en el móvil. También puedes jugar a Hundir la flota online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Hops y tú escondéis cinco barcos cada uno en un lago de 10×10, de 5, 4, 3, 3 y 2 casillas. Los barcos nunca se tocan entre sí.",
        "Pulsa Mezclar barcos hasta que te guste cómo quedan y luego pulsa Empezar batalla.",
        "Toca una casilla del lago de Hops para disparar. Un marcador naranja significa tocado y un aro blanco, agua.",
        "Si tocas un barco (o lo hundes), vuelves a disparar. Cuando fallas, le toca a Hops disparar a tu lago.",
        "Hunde todos los barcos de Hops antes de que él hunda los tuyos y ganarás. Fácil, Medio y Difícil deciden lo bien que apunta Hops.",
      ],
      tips: [
        "Empieza disparando en forma de tablero de ajedrez: todos los barcos miden al menos dos casillas, así que basta con probar una casilla sí y otra no para encontrarlos.",
        "Después de un tocado, dispara a las cuatro casillas de alrededor y, en cuanto consigas el segundo, sigue esa línea.",
        "Como los barcos nunca se tocan, las casillas que rodean a un barco hundido están vacías. No malgastes disparos ahí.",
        "Al final de la partida, piensa dónde podría caber el barco más grande que siga a flote y apunta ahí.",
        "Para jugar online con un amigo, abre la pestaña En línea, elige Jugar con un amigo y envíale el enlace. La partida empieza en cuanto lo abra: los dos colocáis vuestros barcos a la vez y pulsáis ¡Listo!; después cada disparo tiene un reloj de 30 segundos. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento.",
      ],
      faq: [
        ["¿Hundir la flota es gratis?", "Sí. Juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas y sin crear cuenta."],
        ["¿Es muy listo Hops?", "En Fácil, Hops dispara al azar, pero remata los barcos que toca. En Medio busca tus barcos siguiendo un patrón. En Difícil calcula en qué casillas es más probable que estén tus barcos."],
        ["¿Es el clásico juego de hundir barcos?", "Sí. Es el clásico juego naval de adivinar dónde están los barcos, también conocido como batalla naval, pero en un lago tranquilo y con barquitos de juguete."],
        ["¿Puedo jugar a Hundir la flota online con un amigo?", "Sí. Elige En línea y luego Jugar con un amigo, y envía el enlace por mensaje. Tu amigo lo toca y la partida empieza en su móvil o en su ordenador. Partida rápida te busca un rival al azar, y tus victorias contra personas suben a la clasificación En línea."],
        ["¿Hace falta una cuenta para jugar online?", "No. Es gratis y no hay que registrarse: GameLake da a cada jugador un nombre de invitado automáticamente. No hay chat abierto, solo unos emojis amistosos. Si quieres, puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo."],
      ],
    },
    "2048": {
      intro:
        "Juega 2048 gratis online y sin descargas: desliza las fichas, junta los números iguales y ve subiendo hasta conseguir la ficha dorada de 2048. Se aprende en un minuto, engancha muchísimo y está pensado para jugar deslizando el dedo en el móvil.",
      howTo: [
        "Desliza hacia arriba, abajo, la izquierda o la derecha (o usa las flechas del teclado) y todas las fichas del tablero se moverán hasta donde puedan.",
        "Cuando dos fichas con el mismo número se tocan, se fusionan en una sola que vale el doble: 2 y 2 hacen 4, 4 y 4 hacen 8, y así sucesivamente.",
        "Después de cada movimiento aparece un 2 nuevo (o, a veces, un 4) en una casilla vacía.",
        "Consigue la ficha de 2048 para ganar y, si quieres, pulsa Seguir para ir a por una puntuación más alta. La partida termina cuando el tablero está lleno y ya no se puede juntar nada.",
        "Fácil usa un tablero más amplio de 5×5 y Medio el clásico de 4×4; en los dos puedes deshacer tu último movimiento con Deshacer. Difícil y el Diario son de 4×4 y no permiten deshacer.",
      ],
      tips: [
        "Elige una esquina y deja ahí tu ficha más grande. En las buenas partidas todo se va construyendo hacia esa esquina.",
        "Juega casi siempre con dos direcciones (por ejemplo, abajo e izquierda) y usa una tercera solo cuando no te quede otra.",
        "Mantén llena y ordenada la fila que está junto a tu ficha grande, para que las fusiones vayan encadenándose hacia la esquina.",
        "No persigas fusiones pequeñas en el centro del tablero: desordenan tus fichas y te comen el espacio.",
      ],
      faq: [
        ["¿Se puede jugar 2048 gratis?", "Sí. Juega 2048 gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin registrarte."],
        ["¿Qué pasa cuando llego a 2048?", "¡Has ganado! Puedes seguir jugando para llegar a 4096 o más y subir tu puntuación."],
        ["¿Hay un 2048 diario?", "Sí. En el Diario a todo el mundo le salen las mismas fichas nuevas en los mismos sitios, así que la clasificación diaria es una competición justa."],
        ["¿Puedo deshacer un movimiento?", "En Fácil y en Medio puedes deshacer tu último movimiento. Difícil y el Diario no tienen opción de deshacer."],
      ],
    },
    nonograms: {
      intro:
        "Juega gratis a los nonogramas online: usa las pistas numéricas para saber qué casillas pintar y descubre un dibujo oculto, de una ranita a un faro. Todos se resuelven solo con lógica, sin adivinar, en Fácil, Medio, Difícil y un dibujo diario.",
      howTo: [
        "Los números junto a cada fila y sobre cada columna indican los bloques de casillas pintadas de esa línea, en orden. \"3 1\" es un bloque de 3, al menos un hueco y un bloque de 1.",
        "Toca una casilla para pintarla, o arrastra por una fila o columna para pintar varias.",
        "Cambia a ✕ (o mantén pulsado) para marcar las casillas que sabes que están vacías.",
        "Cuando todas las filas y columnas cumplen sus números, el dibujo aparece en color.",
        "Fácil (5×5 a 8×8) y Medio (10×10) muestran los errores al momento; Medio y el diario te dan tres vidas. Difícil (15×15) no comprueba nada hasta que el dibujo esté bien.",
      ],
      tips: [
        "Empieza por los números grandes. En una fila de 10, un 7 cubre siempre las 4 casillas del centro: cuenta desde los dos lados y pinta lo que coincide.",
        "Busca líneas justas: en 10 casillas, \"4 5\" más un hueco suman 10, así que la fila entera está clara.",
        "Cuando una línea tiene todos sus bloques, tacha el resto. La ✕ automática lo hace por ti.",
        "Tacha las casillas a las que ningún bloque puede llegar y las de los lados de un bloque ya completo.",
        "Alterna filas y columnas: cada casilla que pintas o tachas te da pistas en la otra dirección.",
        "¿Atascado? Pulsa Enséñame y Hops te muestra la siguiente casilla y el truco para deducirla.",
      ],
      faq: [
        ["¿Qué es un nonograma?", "Un nonograma es un rompecabezas lógico de dibujos. Las pistas numéricas de cada fila y columna dicen cuántas casillas seguidas van pintadas, y al resolverlas aparece un dibujo de píxeles. También se conocen como hanjie o picross."],
        ["¿Cómo se resuelve un nonograma?", "Empieza por las pistas más grandes y pinta las casillas que el bloque cubre esté donde esté. Tacha las que no pueden ir pintadas y alterna filas y columnas usando lo que vas descubriendo."],
        ["¿Hay que adivinar?", "No. Cada nonograma de GameLake ha sido comprobado por un programa: tiene una sola solución y se puede resolver línea a línea sin adivinar."],
        ["¿Qué significa un 0?", "Que esa línea no tiene ninguna casilla pintada, así que puedes tacharlas todas."],
        ["¿Los nonogramas son gratis?", "Sí. Juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta. Cada día hay un dibujo diario nuevo."],
      ],
    },
    blockpuzzle: {
      intro:
        "Juega gratis a Block Puzzle, el clásico juego de bloques: arrastra bloques de madera a un estanque de 9×9, llena filas, columnas y cuadros de 3×3 para borrarlos y encadena combos para sumar muchos puntos. Sin descargas, pensado para el móvil y con un reto diario.",
      howTo: [
        "Recibes tres piezas a la vez. Arrastra una al tablero y suéltala donde la sombra muestra que caerá.",
        "Llena una fila entera, una columna entera o uno de los nueve cuadros de 3×3 y esos bloques se borran, dejando sitio otra vez.",
        "Borra varias líneas con una sola pieza para hacer un combo, y sigue borrando jugada tras jugada para sumar una racha.",
        "Cuando colocas las tres piezas, llegan tres nuevas. Las piezas no se pueden girar.",
        "La partida termina cuando ninguna pieza cabe. Fácil da piezas más pequeñas y un deshacer; Difícil da formas más raras. El reto diario da a todos las mismas piezas.",
      ],
      tips: [
        "Deja libre el centro del tablero: las piezas grandes, como la barra de 5 o la esquina grande, necesitan sitio.",
        "Antes de colocar, mira las tres piezas y juega primero la más grande mientras aún cabe.",
        "Construye junto a los bordes y las esquinas, y evita dejar huecos sueltos que solo un bloque de 1 podría llenar.",
        "Prepara dos líneas que se borren a la vez para hacer un combo en lugar de borrarlas de una en una.",
        "¿No sabes qué hacer? Toca Enséñame y Hops te muestra un buen sitio y te explica por qué.",
      ],
      faq: [
        ["¿Block Puzzle es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni registro."],
        ["¿Cómo se consiguen puntos?", "Cada bloque que colocas vale un punto. Borrar una línea vale 20, dos a la vez 50, tres a la vez 90, y una racha de jugadas que borran multiplica tus puntos hasta por cuatro."],
        ["¿Cuándo termina la partida?", "Cuando ninguna de las tres piezas cabe en el tablero. Dejar sitio para las piezas grandes es la clave para partidas largas."],
        ["¿Se pueden girar las piezas?", "No. Como en el juego de bloques clásico, las piezas mantienen su forma, así que hay que pensar dónde encaja cada una."],
        ["¿Hay un Block Puzzle diario?", "Sí. En el reto diario todos reciben las mismas piezas en el mismo orden, así que las puntuaciones se pueden comparar. Alcanza la meta para mantener tu racha diaria."],
      ],
    },
    mahjong: {
      intro:
        "Juega al mahjong gratis online, sin descargas: el clásico Mahjong Solitario de emparejar fichas con un toque GameLake, con fichas de loto, nenúfar y koi sobre un lago a la luz de la luna. Todos los tableros están pensados para que se puedan despejar.",
      howTo: [
        "Despeja el tablero emparejando fichas idénticas de dos en dos.",
        "Solo puedes elegir fichas libres: las que no tienen nada encima y tienen libre el lado izquierdo o el derecho.",
        "Toca una ficha libre y luego su pareja, y desaparecen las dos. Cualquier flor empareja con cualquier otra flor, y cualquier estación con cualquier estación.",
        "Fácil tiene 72 fichas y oscurece las que todavía no puedes coger. Medio tiene 108 y Difícil 144, sin oscurecer ninguna.",
        "¿Te has quedado sin parejas? Mezclar recoloca las fichas que quedan en un tablero que todavía se puede terminar.",
      ],
      tips: [
        "Empieza por arriba y por las filas largas: las fichas del centro de una fila son las que más tardan en quedar libres.",
        "Si ves tres o cuatro fichas iguales libres, piénsalo antes de elegir: quédate con la pareja que libere más fichas nuevas.",
        "No te precipites con las parejas fáciles de los bordes si no están bloqueando nada.",
        "Si encadenas parejas rápido, una detrás de otra, haces un combo y ganas puntos extra.",
      ],
      faq: [
        ["¿Se pueden despejar todos los tableros de Mahjong?", "Sí. Cada tablero se crea jugando una partida completa al revés, así que siempre hay una forma de despejarlo. Al mezclar, eso se sigue cumpliendo."],
        ["¿Qué fichas puedo emparejar?", "Fichas idénticas, como dos 5 de loto. Las cuatro flores emparejan entre sí, y las cuatro estaciones también."],
        ["¿Este Mahjong es gratis?", "Sí. Juega al mahjong gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin crear una cuenta."],
        ["¿Hay un Mahjong diario?", "Sí. El tablero Diario es el mismo para todos ese día y tiene su propia clasificación."],
      ],
    },
    solitaire: {
      intro:
        "Juega gratis online al Solitario clásico (Klondike), pensado para el móvil y el ordenador, sin descargas. Un programa ha comprobado cada reparto de GameLake, así que todas las partidas que empieces se pueden ganar.",
      howTo: [
        "Lleva las 52 cartas a las cuatro fundaciones de arriba, subiendo cada palo del As al Rey.",
        "En las siete columnas, baja alternando colores: un 9 rojo va sobre un 10 negro. Puedes mover juntas todas las cartas boca arriba de una escalera.",
        "Solo un Rey (o una escalera que empiece por un Rey) puede ir a una columna vacía.",
        "Toca el mazo para dar la vuelta a las cartas. En Fácil y en el Diario sacas una carta cada vez; en Medio y Difícil, tres.",
        "Toca una carta para que vaya sola al mejor sitio, o arrástrala adonde quieras. Deshacer está siempre a mano, y con Enséñame Hops te muestra un buen movimiento y te explica por qué.",
      ],
      tips: [
        "Destapa las cartas boca abajo siempre que puedas: son las que suelen bloquear la partida.",
        "No vacíes una columna si no tienes un Rey listo para ocuparla.",
        "Si puedes elegir, juega antes las cartas de las columnas que las del mazo.",
        "No te des prisa en subir las cartas bajas a las fundaciones si aún las necesitas para colocar cartas del otro color.",
      ],
      faq: [
        ["¿Se pueden ganar todas las partidas de Solitario?", "En GameLake, sí. Un ordenador resuelve cada reparto antes de ofrecértelo, así que siempre hay una forma de ganar."],
        ["¿Qué diferencia hay entre sacar 1 y sacar 3?", "Con 1 carta se da la vuelta a una carta del mazo cada vez y es más fácil. Con 3 se destapan tres y solo puedes jugar la de arriba, así que cuesta más planificar."],
        ["¿El Solitario es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin crear una cuenta."],
        ["¿Hay un Solitario diario?", "Sí. El reparto Diario es el mismo para todos ese día y tiene su propia clasificación."],
      ],
    },
    spider: {
      intro:
        "Solitario Spider gratis online con 1, 2 o 4 palos. Dos barajas, diez columnas y la satisfacción de ver salir de la mesa cada escalera completa.",
      howTo: [
        "Limpia la mesa formando ocho escaleras completas del Rey al As de un mismo palo.",
        "Puedes poner cualquier carta sobre otra de un valor más alto, sea del palo que sea. Pero solo se mueven juntas las escaleras del mismo palo.",
        "Cuando completas una escalera del Rey al As de un solo palo, sale de la mesa automáticamente.",
        "Toca el mazo para repartir una carta nueva en cada columna. No puedes repartir mientras haya una columna vacía.",
        "Fácil se juega con 1 palo, Medio con 2 y Difícil con los 4. El Diario usa 2 palos.",
      ],
      tips: [
        "Construye en el mismo palo siempre que puedas: las escaleras de palos mezclados no se pueden mover en bloque.",
        "Las columnas vacías valen oro. Úsalas para desenredar escaleras en vez de llenarlas enseguida.",
        "Destapa las cartas boca abajo antes de repartir otra fila, porque cada reparto tapa las columnas.",
        "Con 2 y 4 palos, Deshacer es tu aliado: prueba una jugada y vuelve atrás si no lleva a nada.",
      ],
      faq: [
        ["¿Con cuántos palos debería jugar?", "Empieza con 1 palo (Fácil) para aprender, pasa a 2 palos (Medio) y prueba con 4 palos (Difícil) cuando busques un reto de verdad."],
        ["¿Por qué no puedo repartir cartas nuevas?", "Todas las columnas necesitan al menos una carta antes de repartir otra fila. Mueve primero una carta a la columna vacía."],
        ["¿El Solitario Spider es gratis?", "Sí, se juega gratis en el navegador de cualquier dispositivo, sin descargas."],
      ],
    },
    freecell: {
      intro:
        "Juega gratis online a FreeCell (Carta Blanca) con los repartos numerados clásicos. Todas las cartas están boca arriba desde el principio, así que todo depende de tu estrategia, y casi todos los repartos tienen solución.",
      howTo: [
        "Lleva todas las cartas a las cuatro fundaciones, subiendo cada palo del As al Rey.",
        "En las ocho columnas, baja alternando colores, por ejemplo un 7 negro sobre un 8 rojo.",
        "Usa las cuatro celdas libres de arriba para dejar cartas sueltas mientras reorganizas.",
        "Puedes mover varias cartas a la vez si tienes suficientes celdas libres y columnas vacías para hacerlo carta a carta.",
        "Toca una carta para llevarla al mejor sitio, o arrástrala. Las cartas que ya no hacen falta suben solas a las fundaciones.",
      ],
      tips: [
        "Las celdas libres se llenan rápido. Úsalas solo cuando un movimiento te acerque claramente a liberar un As o una carta baja.",
        "Una columna vacía vale más que una celda libre: te permite mover escaleras más largas.",
        "Céntrate primero en liberar los Ases y los doses; las cartas bajas enterradas son lo que bloquea la mayoría de partidas.",
        "Piensa unos cuantos movimientos por adelantado antes de empezar. Todas las cartas están a la vista, así que no hay sorpresas.",
      ],
      faq: [
        ["¿Se pueden ganar todas las partidas de FreeCell?", "Casi todas. De los repartos numerados clásicos, solo se sabe que uno (el n.º 11982) no tiene solución, y aquí no se usa."],
        ["¿Qué significan los números de reparto?", "Son los números de reparto clásicos de FreeCell, así que puedes comparar la misma partida con tus amigos."],
        ["¿Carta Blanca es gratis?", "Sí. Juega gratis en el navegador del móvil o del ordenador, sin descargas."],
      ],
    },
    minesweeper: {
      intro:
        "El Buscaminas de siempre, rehecho para el móvil: despeja el lago sin despertar a los peces globo escondidos bajo los nenúfares. Todos los tableros se resuelven solo con lógica, así que nunca tendrás que adivinar.",
      howTo: [
        "Toca cualquier nenúfar para cavar. El primer toque siempre es seguro y casi siempre abre una buena zona de agua.",
        "Cada número indica cuántos peces globo tocan esa casilla, contando también las diagonales.",
        "Cuando tengas claro que un nenúfar esconde un pez globo, mantenlo pulsado (o cambia al modo Bandera) para marcarlo.",
        "Abre todos los nenúfares seguros para despejar el lago. Si tocas un pez globo, se acaba la partida.",
        "Elige Fácil (9×9, 10 peces globo), Medio (14×10, 21) o Difícil (18×12, 36), o juega el lago Diario, que es el mismo para todo el mundo.",
      ],
      tips: [
        "Empieza por los bordes del agua abierta: un 1 que solo toca un nenúfar cerrado significa que ahí hay un pez globo.",
        "Si un número ya tiene todos sus peces globo marcados con bandera, el resto de nenúfares a su alrededor son seguros.",
        "Fíjate en los patrones 1-2-1 y 1-2-2-1 junto a las paredes: siempre se resuelven de la misma forma.",
        "¿Atascado? Toca Enséñame: Hops ilumina los números que debes mirar y los nenúfares que deciden, y te explica por qué, y el salvavidas te rescata una vez por partida.",
      ],
      faq: [
        ["¿El Buscaminas es gratis?", "Sí. El Buscaminas de GameLake se juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin registrarte."],
        ["¿Alguna vez tengo que adivinar?", "No. Cada tablero se genera para que puedas resolverlo con lógica desde el primer toque."],
        ["¿Cómo pongo una bandera en el móvil?", "Mantén pulsado un nenúfar o cambia el botón de modo a Bandera y toca."],
        ["¿Qué es el lago Diario?", "Un tablero al día, igual para todos los jugadores. Tu tiempo y tu puntuación entran en la clasificación del día, y si lo resuelves cada día vas sumando racha."],
      ],
    },
    sudoku: {
      intro:
        "Sudoku gratis online con un puzzle diario nuevo y tres niveles de dificultad. Cada sudoku tiene una única solución y se clasifica según las técnicas que exige, así que Fácil es fácil de verdad y Difícil es difícil de verdad.",
      howTo: [
        "Completa la cuadrícula de 9×9 de modo que cada fila, cada columna y cada caja de 3×3 contenga los números del 1 al 9 una sola vez.",
        "Toca una casilla y después un número para colocarlo. En el ordenador también puedes usar las flechas y las teclas del 1 al 9.",
        "Activa Notas para apuntar los candidatos mientras piensas.",
        "Cada número equivocado te quita una vida, y tienes tres. ¿Atascado? Toca Enséñame: Hops marca los números que debes mirar, ilumina la casilla que toca rellenar y te explica por qué, así aprendes el truco en lugar de recibir la respuesta sin más.",
      ],
      tips: [
        "Primero repasa cada número del 1 al 9 caja por caja: estos \"únicos ocultos\" bastan para resolver casi todos los sudokus fáciles.",
        "Usa las notas en Medio y Difícil. Si dos casillas de una fila solo admiten los mismos dos números, elimina esos números del resto de la fila.",
        "Céntrate en la fila, columna o caja más completa: es la que menos opciones tiene.",
        "Si dudas, deja la casilla vacía. Es mejor hacer una pausa que perder una vida por adivinar.",
      ],
      faq: [
        ["¿Cuántos sudokus hay?", "Ilimitados. Cada vez que pulsas Nueva partida se genera un sudoku nuevo, y además hay un sudoku Diario igual para todos."],
        ["¿Qué diferencia hay entre los niveles?", "Fácil se resuelve buscando únicos, Medio exige trabajar con parejas y Difícil requiere técnicas más avanzadas de parejas y de caja-línea."],
        ["¿Puedo seguir un sudoku más tarde?", "Sí. La partida se guarda en tu dispositivo y continúa justo donde la dejaste."],
      ],
    },
    wordsearch: {
      intro:
        "Sopa de letras gratis con temas distintos en seis idiomas. Encuentra todas las palabras escondidas en la cuadrícula, desde tableros tranquilos de 8×8 hasta sopas de 12×12 con palabras en todas las direcciones.",
      howTo: [
        "Mira la lista de palabras y búscalas una a una en la cuadrícula.",
        "Desliza el dedo o el ratón sobre la palabra, o toca su primera letra y luego la última.",
        "Las palabras encontradas se rodean con un círculo y se tachan de la lista. Encuéntralas todas para terminar.",
        "Fácil esconde 6 palabras en horizontal y en vertical; Medio añade diagonales; Difícil usa una cuadrícula de 12×12 con palabras en las ocho direcciones, también al revés.",
      ],
      tips: [
        "Busca primero las letras poco comunes, como Ñ, Q, Z, X o J. Se ven enseguida y te ayudan a acotar dónde puede estar una palabra.",
        "Busca las dos primeras letras de la palabra juntas, no solo la primera.",
        "En Difícil, recuerda que las palabras pueden ir de derecha a izquierda y de abajo arriba.",
        "Para competir con alguien, abre la pestaña Carrera. Jugar con un amigo te da un enlace para enviárselo; Partida rápida busca a la siguiente persona que juegue en español y, si nadie aparece en 20 segundos, juegas contra Hops. Los dos tenéis la misma sopa de letras y gana quien encuentre antes todas las palabras.",
      ],
      faq: [
        ["¿La sopa de letras es gratis?", "Sí, se juega gratis en el navegador y sin descargas. Cada partida genera una sopa de letras nueva, y también hay una Diaria."],
        ["¿Qué temas hay?", "Cada sopa de letras tiene un tema, por ejemplo la vida en el lago, animales, frutas, el tiempo o deportes, con palabras en tu idioma."],
        ["¿Puedo jugar en el móvil?", "Sí. Está pensada para pantallas táctiles: desliza el dedo sobre una palabra o toca su primera y su última letra."],
        ["¿Hay sopa de letras multijugador?", "Sí. Elige Carrera y luego Jugar con un amigo para enviar un enlace, o Partida rápida para competir con alguien que busque partida en español. Los dos tenéis la misma sopa de letras y gana quien termine primero. Es gratis y no necesitas cuenta."],
      ],
    },
    scramble: {
      intro:
        "Juega gratis a Palabras desordenadas: ordena las letras para formar cada palabra, con un tema como pista. Ocho palabras por ronda de Fácil a Difícil, un reto Diario nuevo cada día y carreras contra un amigo.",
      howTo: [
        "Cada ronda tiene un tema, como Frutas o Animales, y una serie de palabras desordenadas.",
        "Toca las letras en orden para formar la palabra, o escríbelas con el teclado. Toca una letra colocada para devolverla.",
        "Cuando todas las casillas están llenas, se comprueba la palabra. También vale otra palabra real con las mismas letras.",
        "Mezclar revuelve otra vez las letras, Saltar pasa a otra palabra y una Pista coloca la siguiente letra correcta (tres por ronda).",
        "Fácil tiene palabras cortas con la primera letra puesta; Medio, de 4 a 8 letras; Difícil, de 6 a 10. El Diario es igual para todos.",
      ],
      tips: [
        "Busca primero la primera letra. Con ella en su sitio, el resto de la palabra se ve mucho mejor.",
        "Fíjate en las parejas de letras que suelen ir juntas, como CH, LL, RR, QU o las terminaciones -CIÓN y -ADO.",
        "Usa el tema: piensa en unas cuantas palabras que encajen y comprueba cuál tiene estas letras.",
        "¿Te atascas? Mezcla. Ver las letras en otro orden hace que la palabra salte a la vista.",
      ],
      faq: [
        ["¿Cómo se ordenan las palabras desordenadas?", "Empieza por el tema y la primera letra, busca parejas de letras habituales y prueba con las que quedan. Mezclar las letras ayuda a ver la palabra de otra forma."],
        ["¿Es gratis?", "Sí. Se juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta."],
        ["¿Hay un reto diario?", "Sí. El Diario tiene el mismo tema y las mismas palabras para todos ese día y cuenta para tu racha diaria."],
        ["¿Puedo jugar con un amigo?", "Sí. Elige Carrera y luego Jugar con un amigo para enviarle un enlace. Los dos tenéis las mismas letras y gana quien ordene antes todas las palabras."],
      ],
    },
    groups: {
      intro:
        "Agrupar palabras es un juego gratis de conexiones: dieciséis palabras esconden cuatro grupos de cuatro y tienes que descubrir qué las une. Algunas palabras encajan en dos grupos, así que piensa antes de comprobar. Con cuatro errores se acaba la ronda. Hay niveles de Fácil a Difícil, un reto Diario nuevo cada día y carreras contra un amigo.",
      howTo: [
        "Mira las dieciséis palabras y busca cuatro que tengan algo en común: un tipo de cosa, una palabra que completa una expresión o un patrón escondido.",
        "Toca las cuatro palabras y pulsa Comprobar. Si aciertas, se convierten en una barra de color con el nombre del grupo.",
        "Cada fallo te cuesta uno de tus cuatro nenúfares. Si tres de las cuatro eran correctas, Hops te avisa de que te falta una.",
        "Hay cuatro niveles de grupo, en verde lima (el más fácil), turquesa, naranja y violeta (juegos de palabras). Fácil usa los dos primeros; Medio, uno de cada; Difícil, los más complicados.",
        "Mezclar cambia las palabras de sitio y a menudo deja ver una conexión. Con Enséñame, Hops te dice el grupo más fácil que queda y una de sus palabras.",
      ],
      tips: [
        "Busca primero una palabra que solo pueda ir en un grupo y construye el grupo a partir de ella.",
        "Cuidado con las trampas: si cinco palabras parecen encajar en un grupo, una de ellas va en otro.",
        "Prueba a decir las palabras con un hueco delante o detrás, como PEZ ___ o ___ DE MAR.",
        "Mira dentro de las palabras largas: pueden esconder animales, números u otras palabras. El grupo violeta suele ser un juego de palabras.",
      ],
      faq: [
        ["¿Cómo se juega a agrupar palabras?", "Hay que encontrar cuatro grupos de cuatro palabras con algo en común. Eliges cuatro palabras y compruebas; puedes fallar cuatro veces antes de que acabe la ronda."],
        ["¿Hay un reto diario?", "Sí. El tablero Diario es igual para todos ese día y puedes compartir tu resultado con cuadros de colores sin desvelar las respuestas."],
        ["¿Puedo jugar con un amigo?", "Sí. Elige Carrera y luego Jugar con un amigo para enviarle un enlace. Los dos tenéis las mismas palabras y gana quien encuentre antes los cuatro grupos."],
        ["¿Es gratis?", "Sí. Se juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta."],
      ],
    },
    crossword: {
      intro:
        "Un minicrucigrama diario gratis y crucigramas nuevos ilimitados en Fácil, Medio y Difícil. Definiciones cortas y sencillas en tu idioma, para resolver en pocos minutos en el móvil o el ordenador.",
      howTo: [
        "Toca una casilla para seleccionarla y escribe las letras con el teclado de la pantalla o con el teclado físico.",
        "Vuelve a tocar la misma casilla para cambiar entre horizontal y vertical. La definición activa aparece encima del teclado.",
        "Usa las flechas junto a la definición, o las teclas Tab y Enter, para saltar a la siguiente.",
        "Comprobar marca en rojo las letras incorrectas. Revelar te descubre una letra, y tienes tres por crucigrama.",
        "Rellena toda la cuadrícula correctamente para resolverlo. Cuantas menos letras reveles y más rápido vayas, más estrellas ganarás.",
      ],
      tips: [
        "Empieza por las definiciones que tengas claras: las letras que se cruzan te pondrán el resto mucho más fácil.",
        "Las palabras cortas con letras frecuentes (vocales, S, R, N, L) son el mejor punto de partida.",
        "Usa Comprobar antes que Revelar: te dice qué letras están mal sin darte la respuesta.",
      ],
      faq: [
        ["¿Hay un crucigrama nuevo cada día?", "Sí. El crucigrama Diario cambia a medianoche, es el mismo para todos los jugadores y tiene su propia clasificación."],
        ["¿El crucigrama es gratis?", "Sí, totalmente gratis en el navegador, sin descargas y sin necesidad de crear una cuenta."],
        ["¿En qué idiomas están las definiciones?", "En inglés, español, portugués, turco, francés y alemán. Cada versión tiene sus propias palabras y definiciones; no son traducciones."],
      ],
    },
    bubbleshooter: {
      intro:
        "Juega gratis a Bubble Shooter online: apunta, rebota en las paredes y junta tres burbujas del mismo color para explotarlas. Limpia todo el estanque antes de que el techo empuje las burbujas más allá de la línea. Sin descargas y pensado para el móvil.",
      howTo: [
        "Arrastra (o mantén pulsado) por encima del lanzador para apuntar. La línea de puntos muestra adónde irá la burbuja, con un rebote en la pared. Suelta para disparar.",
        "La burbuja se pega donde toca otra burbuja o el techo. Junta tres o más del mismo color y explotan.",
        "Las burbujas que ya no cuelgan del techo caen y dan puntos extra, así que apunta a las que sostienen grupos grandes.",
        "Toca el lanzador (o el botón Cambiar) para usar la siguiente burbuja. Solo salen colores que siguen en el tablero.",
        "Cada pocos disparos el techo baja una fila; los puntos bajo el lanzador hacen la cuenta atrás. Si una burbuja cruza la línea de abajo, pierdes. Explótalas todas para ganar.",
      ],
      tips: [
        "Busca tiros que tiren grupos enteros: explotar tres burbujas arriba de un racimo puede hacer caer diez más.",
        "Usa las paredes. Un tiro con rebote llega detrás de los bloqueos y a huecos a los que no llegas de frente.",
        "Si la burbuja del lanzador no encaja en ningún sitio, cámbiala o déjala donde su color ya está creciendo.",
        "Mantén bajo el centro: las burbujas que se acumulan en medio llegan antes a la línea cuando baja el techo.",
        "Cada color tiene su propio símbolo (corazón, estrella, hoja, gota, luna y flor), así que también puedes guiarte por la forma.",
      ],
      faq: [
        ["¿Cómo se gana en Bubble Shooter?", "Explota todas las burbujas antes de que alguna cruce la línea de abajo. Apunta a las burbujas que sostienen grupos grandes: todo lo que cuelga de ellas cae a la vez y suma puntos extra."],
        ["¿Bubble Shooter es gratis?", "Sí. Juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta."],
        ["¿Qué cambia entre Fácil, Medio y Difícil?", "Fácil usa 4 colores, una línea de puntería completa que muestra dónde se pegará la burbuja y un techo lento. Medio añade un quinto color y Difícil un sexto, con una línea más corta y un techo más rápido."],
        ["¿Hay un nivel diario de burbujas?", "Sí. El nivel Diario es igual para todos los jugadores, cambia a medianoche y tiene su propia clasificación."],
        ["¿Pueden jugar las personas daltónicas?", "Sí. Cada color de burbuja lleva además su propio símbolo, así que puedes juntarlas por la forma."],
      ],
    },
    watersort: {
      intro:
        "Juega gratis a ordenar colores online: vierte agua de colores entre frascos de cristal hasta que cada frasco tenga un solo color. Un puzle tranquilo tipo water sort con cientos de niveles, un reto diario, un frasco extra cuando lo necesites y un botón Enséñame que te muestra el siguiente vertido. Sin descargas y pensado para el móvil.",
      howTo: [
        "Toca un frasco para levantarlo y luego toca otro para verter en él.",
        "El agua solo cae sobre el mismo color o en un frasco vacío. Todas las capas del color de arriba se vierten juntas, tantas como quepan.",
        "Cada frasco tiene 4 capas. Un frasco lleno de un solo color recibe un tapón de nenúfar y queda terminado.",
        "Pon cada color en su propio frasco para ganar. Con menos vertidos ganas más estrellas: iguala la mejor jugada de Hops (el par) para conseguir tres.",
        "Fácil tiene de 4 a 5 colores, Medio de 7 a 8 y Difícil de 10 a 12. Puedes deshacer algunos vertidos y, en Fácil y Medio, añadir un frasco vacío extra por nivel. El reto diario es el mismo para todos.",
      ],
      tips: [
        "Mantén al menos un frasco vacío todo el tiempo que puedas. Es tu mejor herramienta para sacar un color enterrado.",
        "Termina un frasco cuando puedas: un frasco lleno ya no estorba.",
        "Antes de verter en un frasco vacío, mira qué color quedará al descubierto debajo y asegúrate de que tenga adónde ir.",
        "No repartas un color entre dos frascos si no hace falta: juntarlo después cuesta vertidos.",
        "¿Atascado? Toca Enséñame: Hops calcula una jugada ganadora y te explica el siguiente vertido con palabras sencillas.",
      ],
      faq: [
        ["¿Cómo se juega a ordenar colores?", "Toca un frasco y luego otro para verter el agua del primero en el segundo. El agua solo puede caer sobre el mismo color o en un frasco vacío. Ganas cuando cada color está en su propio frasco."],
        ["¿Todos los niveles tienen solución?", "Sí. Un solucionador comprueba cada nivel antes de que lo juegues y descarta los que son demasiado fáciles. El par es el número de vertidos de su mejor solución."],
        ["¿Qué hago si me atasco?", "Deshaz algunos vertidos, añade el frasco extra en Fácil y Medio o reinicia el nivel. Enséñame siempre te muestra un vertido que todavía lleva a la victoria, o te avisa si desde ahí ya no hay solución."],
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni registro."],
        ["¿Pueden jugar las personas daltónicas?", "Sí. Cada color lleva también su propio símbolo (corazón, estrella, gota, hoja, luna y más) en cada capa, así que puedes ordenar por forma."],
      ],
    },
    snake: {
      intro:
        "El clásico juego de la serpiente, Snake, sobre un lago pintado. Guía a la serpiente, come manzanas, bayas y flores de loto doradas, y crece todo lo que puedas sin morderte la cola.",
      howTo: [
        "Para girar, desliza el dedo sobre el tablero, usa las flechas o WASD, o toca la cruceta de la pantalla.",
        "Las manzanas y las bayas valen 10 puntos y te alargan una casilla. Un loto dorado vale 50 y te hace crecer tres.",
        "Come rápido, una pieza tras otra, para subir el multiplicador de combo hasta ×5.",
        "En Fácil y Medio puedes atravesar los bordes y salir por el lado contrario. En Difícil los bordes son paredes y la serpiente va más rápida que nunca.",
        "La partida termina cuando la serpiente se muerde a sí misma (o choca contra una pared en Difícil). Llega a una longitud de 10 para que cuente como victoria.",
      ],
      tips: [
        "Cuando ya seas larga, ve por el exterior del tablero y deja libre el centro.",
        "Planea el giro antes de llegar a la comida, no justo encima: un giro brusco a toda velocidad es como acaban la mayoría de las partidas.",
        "Los lotos dorados duran poco. Ve a por ellos cuando el camino esté despejado, no por un hueco estrecho.",
      ],
      faq: [
        ["¿Puedo jugar a Snake en el móvil?", "Sí. Desliza el dedo en cualquier parte del tablero para girar, o usa la cruceta de la pantalla."],
        ["¿Snake es gratis?", "Sí. Juega gratis en el navegador, sin descargas. Tu mejor puntuación se guarda para cada velocidad."],
        ["¿Qué diferencia hay entre las velocidades?", "Fácil es lenta y permite atravesar los bordes, Medio es más rápida, y Difícil es la más rápida, con paredes sólidas y más puntos."],
      ],
    },
    tictactoe: {
      intro:
        "Tres en raya en un tablero de bambú: juega contra Hops, la rana, en tres niveles, o pasa el móvil y juega contra un amigo en la misma pantalla. También puedes jugar al tres en raya online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Tú eres la X de bambú y Hops juega con los aros naranjas. Por turnos, cada uno coloca una ficha en una casilla vacía.",
        "Consigue tres fichas tuyas en línea (en horizontal, en vertical o en diagonal) para ganar.",
        "Si se llenan las nueve casillas sin que nadie haga tres en raya, la partida acaba en empate.",
        "Elige Fácil, Medio o Difícil contra Hops, o 2 jugadores para jugar contra un amigo en el mismo dispositivo.",
      ],
      tips: [
        "Si puedes, ocupa el centro en tu primer movimiento: forma parte de cuatro líneas posibles.",
        "Si no puedes ocupar el centro, quédate con una esquina, no un lateral.",
        "Antes de ir a por tu línea, comprueba siempre si Hops está a punto de hacer tres en raya.",
        "Prepara una doble amenaza: dos líneas a las que solo les falte una ficha. Hops solo podrá bloquear una.",
        "Para jugar online con un amigo, abre la pestaña En línea, elige Jugar con un amigo y envíale el enlace. La partida empieza en cuanto lo abra y cada jugada tiene un reloj de 30 segundos. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento.",
      ],
      faq: [
        ["¿Se puede ganar a Hops en Difícil?", "En Difícil Hops juega a la perfección, así que lo mejor que puedes sacar es un empate. En Fácil y Medio comete errores que puedes aprovechar."],
        ["¿Puedo jugar con un amigo?", "Sí. Elige 2 jugadores y juega por turnos con tu amigo en el mismo móvil u ordenador."],
        ["¿El tres en raya es gratis?", "Sí, se juega gratis en el navegador y sin descargas."],
        ["¿Puedo jugar al tres en raya online con un amigo?", "Sí. Elige En línea y luego Jugar con un amigo, y envía el enlace por mensaje. Tu amigo lo toca y la partida empieza en su móvil o en su ordenador. Partida rápida te busca un rival al azar, y tus victorias contra personas suben a la clasificación En línea."],
        ["¿Hace falta una cuenta para jugar online?", "No. Es gratis y no hay que registrarse: GameLake da a cada jugador un nombre de invitado automáticamente. No hay chat abierto, solo unos emojis amistosos. Si quieres, puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo."],
      ],
    },
    connect4: {
      intro:
        "4 en raya gratis online contra Hops, la rana, o contra un amigo. Suelta tus fichas, bloquea a tu rival y sé el primero en alinear cuatro en raya. Es el clásico juego que muchos conocen como Conecta 4. También puedes jugar al 4 en raya online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Toca una columna para soltar una ficha. Caerá hasta el hueco libre más bajo.",
        "Tú juegas con las fichas verdes y Hops con las naranjas. Por turnos, una ficha cada uno.",
        "Conecta cuatro fichas tuyas en línea, en horizontal, en vertical o en diagonal, para ganar.",
        "Si el tablero se llena sin que nadie haga cuatro en raya, es empate. Elige Fácil, Medio o Difícil, o 2 jugadores en el mismo dispositivo.",
      ],
      tips: [
        "Juega en la columna central al principio: forma parte de más líneas posibles que ninguna otra.",
        "Antes de cada jugada, mira si Hops puede ganar en su próximo turno y bloquéalo.",
        "Busca amenazas apiladas una encima de otra: si necesitas dos huecos de la misma columna, tu rival puede verse obligado a regalarte el segundo.",
        "Evita soltar una ficha justo debajo de una casilla que tu rival necesita.",
        "Para jugar online con un amigo, abre la pestaña En línea, elige Jugar con un amigo y envíale el enlace. La partida empieza en cuanto lo abra y cada jugada tiene un reloj de 45 segundos. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento.",
      ],
      faq: [
        ["¿Qué nivel tiene Hops?", "En Fácil calcula un par de jugadas por adelantado, en Medio cuatro y en Difícil seis, lo que supone un auténtico reto."],
        ["¿Puedo jugar a 4 en raya con dos jugadores?", "Sí. Elige 2 jugadores y pasa el dispositivo al otro jugador en cada turno."],
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil o del ordenador, sin descargas."],
        ["¿Puedo jugar al 4 en raya online con un amigo?", "Sí. Elige En línea y luego Jugar con un amigo, y envía el enlace por mensaje. Tu amigo lo toca y la partida empieza en su móvil o en su ordenador. Partida rápida te busca un rival al azar, y tus victorias contra personas suben a la clasificación En línea."],
        ["¿Hace falta una cuenta para jugar online?", "No. Es gratis y no hay que registrarse: GameLake da a cada jugador un nombre de invitado automáticamente. No hay chat abierto, solo unos emojis amistosos. Si quieres, puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo."],
      ],
    },
    reversi: {
      intro:
        "Juega Reversi gratis online contra Hops la rana o contra un amigo en la misma pantalla. Coloca tus nenúfares para encerrar las flores de loto rosas de Hops, dales la vuelta y termina con más fichas en el tablero. Fácil, Medio y Difícil, con un botón Enséñame que te muestra una buena jugada y te explica por qué. También puedes jugar al Reversi online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "El tablero tiene 8×8 casillas de agua y empieza con cuatro fichas en el centro, dos de cada color. Tú juegas con los nenúfares verdes y empiezas; Hops juega con las flores de loto rosas.",
        "Toca uno de los puntos para poner una ficha. Los puntos marcan las jugadas válidas: cada jugada debe encerrar al menos una línea de fichas de Hops entre tu ficha nueva y otra tuya, en horizontal, vertical o diagonal.",
        "Todas las fichas encerradas se voltean a tu color, en todas las direcciones a la vez. Una sola jugada puede voltear varias líneas.",
        "Si no tienes ninguna jugada válida, pasas y Hops vuelve a jugar. La partida termina cuando ninguno de los dos puede mover, normalmente con el tablero lleno.",
        "Gana quien tenga más fichas al final. Elige Fácil, Medio o Difícil, o 2 jugadores en un mismo dispositivo, y pulsa Enséñame cuando quieras una pista.",
      ],
      tips: [
        "Quédate con las esquinas. Una ficha en la esquina nunca se puede voltear y te ayuda a dominar los bordes de al lado.",
        "Evita las casillas pegadas a una esquina vacía, sobre todo la diagonal. Jugar ahí suele regalarle la esquina al rival.",
        "No voltees todas las fichas que puedas al principio. Menos fichas suele significar menos jugadas para el rival, y quedarse sin buenas jugadas es como se pierde.",
        "Cuenta las respuestas del rival antes de mover: una jugada que le deja solo una o dos opciones suele ser muy buena.",
        "Cuidado con los bordes. Una ficha segura en el borde es buena, pero una que se puede encerrar por los dos lados es un regalo.",
        "Para jugar online con un amigo, abre la pestaña En línea, elige Jugar con un amigo y envíale el enlace. La partida empieza en cuanto lo abra y cada jugada tiene un reloj de 45 segundos. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento.",
      ],
      faq: [
        ["¿Cuáles son las reglas del Reversi?", "Dos jugadores colocan fichas por turnos en un tablero de 8×8 que empieza con cuatro fichas en el centro. Cada jugada debe encerrar al menos una línea recta de fichas rivales entre la ficha nueva y otra propia; las fichas encerradas cambian a tu color. Si no puedes mover, pasas, y cuando nadie puede mover gana quien tenga más fichas."],
        ["¿Cómo se gana al Reversi?", "Toma las esquinas, no juegues junto a esquinas vacías y deja al rival con pocas jugadas buenas. Tener muchas fichas a mitad de partida importa mucho menos que tener las esquinas y las últimas buenas jugadas."],
        ["¿Reversi es lo mismo que Othello?", "Othello es una marca registrada del mismo juego. Aquí se juega con las reglas estándar: el mismo tablero de 8×8, las mismas cuatro fichas iniciales y la misma regla de volteo."],
        ["¿Qué pasa si no puedes mover en Reversi?", "Pasas el turno y tu rival vuelve a jugar. Si ninguno de los dos puede mover, la partida termina y se cuentan las fichas."],
        ["¿Qué tan bueno es Hops?", "En Fácil comete muchos errores y suele regalar esquinas, en Medio piensa dos jugadas por delante y en Difícil cinco, y juega las últimas diez casillas a la perfección."],
        ["¿El Reversi es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
        ["¿Puedo jugar al Reversi online con un amigo?", "Sí. Elige En línea y luego Jugar con un amigo, y envía el enlace por mensaje. Tu amigo lo toca y la partida empieza en su móvil o en su ordenador. Partida rápida te busca un rival al azar, y tus victorias contra personas suben a la clasificación En línea."],
        ["¿Hace falta una cuenta para jugar online?", "No. Es gratis y no hay que registrarse: GameLake da a cada jugador un nombre de invitado automáticamente. No hay chat abierto, solo unos emojis amistosos. Si quieres, puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo."],
      ],
    },
    chess: {
      intro:
        "Juega al ajedrez online gratis contra Hops en tres niveles de fuerza, o contra un amigo en la misma pantalla. Con todas las reglas, incluidos el enroque, la captura al paso y la coronación. También puedes jugar al ajedrez online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Juegas con blancas y mueves primero. Toca una pieza para ver sus movimientos legales y luego toca una casilla resaltada, o arrastra la pieza.",
        "Cada pieza se mueve a su manera: los peones hacia delante, el caballo en L, el alfil en diagonal, la torre en línea recta, la dama en cualquier dirección y el rey de una en una casilla.",
        "Para ganar, da jaque al rey rival sin que tenga escapatoria (jaque mate).",
        "La partida es tablas por rey ahogado, triple repetición, la regla de los 50 movimientos o material insuficiente para dar mate.",
        "Cuando un peón llega al otro extremo del tablero, eliges en qué pieza se convierte. En Fácil y Medio puedes deshacer jugadas.",
      ],
      tips: [
        "Controla el centro con los peones y saca pronto los caballos y los alfiles.",
        "Enroca en las diez primeras jugadas para tener el rey a salvo.",
        "Antes de cada movimiento, pregúntate qué amenaza la última jugada de tu rival.",
        "En la apertura, no muevas dos veces la misma pieza sin un buen motivo.",
        "Al terminar, toca Revisar partida: Hops califica cada jugada, de Mejor a Error grave, muestra la precisión de cada lado y dibuja con una flecha una jugada mejor.",
        "Para jugar online con un amigo, abre la pestaña En línea, elige Jugar con un amigo y envíale el enlace. La partida empieza en cuanto lo abra. Los colores se alternan en cada partida y cada jugador tiene un reloj de 10 minutos que suma 5 segundos por jugada. Puedes ofrecer tablas o rendirte. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento.",
      ],
      faq: [
        ["¿Puedo jugar al ajedrez contra la computadora?", "Sí. Hops juega en Fácil, Medio y Difícil. En Difícil calcula más profundo y no te deja deshacer jugadas."],
        ["¿Pueden jugar dos personas en el mismo dispositivo?", "Sí. Elige 2 jugadores y el tablero se comparte en una misma pantalla. Antes de la primera jugada puedes tocar el botón del reloj para añadir uno (3 + 2, 5 o 10 minutos)."],
        ["¿Este juego de ajedrez es gratis?", "Sí. Se juega gratis en el navegador, sin descargas y sin cuenta."],
        ["¿Puedo jugar al ajedrez online con un amigo?", "Sí. Elige En línea y luego Jugar con un amigo, y envía el enlace por mensaje. Tu amigo lo toca y la partida empieza en su móvil o en su ordenador. Partida rápida te busca un rival al azar, y tus victorias contra personas suben a la clasificación En línea."],
        ["¿Hace falta una cuenta para jugar online?", "No. Es gratis y no hay que registrarse: GameLake da a cada jugador un nombre de invitado automáticamente. No hay chat abierto, solo unos emojis amistosos. Si quieres, puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo."],
      ],
    },
    checkers: {
      intro:
        "Juega a las damas online gratis contra Hops, la rana, en tres niveles, o contra un amigo en la misma pantalla. Jugamos las damas clásicas de 8×8 con reglas inglesas (damas americanas): comer es obligatorio, hay capturas múltiples y coronación. También puedes jugar a las damas online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Tú juegas con los nenúfares verdes de abajo y empiezas; Hops juega con las fichas de madera. Las fichas solo se colocan en las casillas de agua.",
        "Toca una ficha y luego una casilla brillante, o arrástrala. Un peón avanza una casilla en diagonal hacia delante.",
        "Salta en diagonal sobre una ficha rival hasta la casilla vacía de detrás para comerla. Si puedes comer, es obligatorio, y sigues saltando mientras puedas. Las fichas que deben comer llevan un aro naranja discontinuo.",
        "Al llegar a la última fila, tu ficha corona y se convierte en dama, que avanza y retrocede en diagonal de una casilla en una.",
        "Ojo: en España y Latinoamérica es habitual que la dama vuele varias casillas y que haya que comer el máximo de fichas. Aquí jugamos las reglas clásicas inglesas de 8×8: la dama mueve una casilla y puedes elegir cualquier captura.",
        "Gana quien come todas las fichas rivales o deja al otro sin movimientos. 40 jugadas cada uno sin capturas, o la misma posición tres veces, es empate.",
      ],
      tips: [
        "Mantén tu última fila ocupada el mayor tiempo posible: así Hops no puede coronar.",
        "Las fichas de los laterales no se pueden comer, son un refugio seguro.",
        "Antes de mover, mira si tu ficha queda con una rival delante en diagonal y una casilla vacía detrás.",
        "Aprovecha la captura obligatoria: entrega una ficha para que Hops tenga que comer y prepárate un salto doble.",
        "Si vas ganando, cambia fichas una por una: con menos fichas tu ventaja pesa más.",
        "¿Atascado? Pulsa Enséñame y Hops te marca una buena jugada y te explica por qué.",
        "Para jugar online con un amigo, abre la pestaña En línea, elige Jugar con un amigo y envíale el enlace. La partida empieza en cuanto lo abra y cada jugada tiene un reloj de 45 segundos. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento.",
      ],
      faq: [
        ["¿Cuáles son las reglas de las damas?", "Cada jugador empieza con 12 fichas en las casillas oscuras de un tablero de 8×8. Las fichas avanzan en diagonal y comen saltando sobre una rival. Comer es obligatorio, se puede encadenar saltos y la ficha que llega al final corona como dama, que también va hacia atrás. Gana quien deja al rival sin fichas o sin movimientos."],
        ["¿Es obligatorio comer en las damas?", "Sí. Si puedes comer, debes hacerlo. Si hay varias capturas puedes elegir cuál, pero debes completar todos los saltos."],
        ["¿En qué se diferencian de las damas españolas o internacionales?", "Aquí jugamos las reglas clásicas inglesas de 8×8: los peones solo comen hacia delante, la dama se mueve de una casilla en una y no es obligatorio elegir la captura más larga. Las damas internacionales usan un tablero de 10×10."],
        ["¿Cómo se gana a las damas?", "Come todas las fichas del rival o bloquéalas para que no puedan moverse. Protege tu última fila, evita huecos que permitan saltos dobles y busca coronar pronto."],
        ["¿Puedo jugar a las damas contra la computadora?", "Sí. Hops juega en Fácil, Medio y Difícil. Fácil es ideal para aprender y Difícil piensa muchas jugadas por delante."],
        ["¿Se puede jugar entre dos personas?", "Sí. Elige 2 jugadores y túrnense en el mismo móvil, tableta u ordenador."],
        ["¿Es gratis?", "Sí. Es gratis en el navegador, sin descargas ni registro."],
        ["¿Puedo jugar a las damas online con un amigo?", "Sí. Elige En línea y luego Jugar con un amigo, y envía el enlace por mensaje. Tu amigo lo toca y la partida empieza en su móvil o en su ordenador. Partida rápida te busca un rival al azar, y tus victorias contra personas suben a la clasificación En línea."],
        ["¿Hace falta una cuenta para jugar online?", "No. Es gratis y no hay que registrarse: GameLake da a cada jugador un nombre de invitado automáticamente. No hay chat abierto, solo unos emojis amistosos. Si quieres, puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo."],
      ],
    },
    jigsaw: {
      intro:
        "Juega rompecabezas gratis online: piezas de verdad, con salientes y huecos, cortadas de 16 escenas ilustradas llenas de detalles: zorros, pandas, frailecillos, un arrecife de coral, un puerto y más. Arrastra las piezas al tablero, oye cómo encajan y elige entre 12 y 63 piezas. Sin descargas y pensado para el móvil.",
      howTo: [
        "Elige un modo: Fácil tiene 12 piezas, Medio 35 y Difícil 63. El Diario es la misma imagen y el mismo corte para todos.",
        "Las piezas sueltas esperan en la bandeja bajo el tablero (al lado en pantallas grandes). Desliza la bandeja de lado para ver más.",
        "Arrastra una pieza al tablero. Cuando está cerca de su sitio, encaja con un clic y se queda ahí.",
        "Dos piezas sueltas que van juntas se unen cuando sueltas una al lado de la otra, y luego se mueven juntas.",
        "¿Atascado? Guía muestra la imagen tenue en el tablero, Bordes enseña solo las piezas con un lado recto y Enséñame marca una pieza y dónde va.",
      ],
      tips: [
        "Empieza por las cuatro esquinas y luego el resto del borde: las piezas con un lado recto siempre van en el marco.",
        "Agrupa por colores. Las piezas de cielo van arriba; el agua y la hierba, abajo.",
        "Avanza desde lo que ya tienes: las piezas junto a una zona terminada son las más fáciles de encontrar.",
        "Mira también la forma. Una pieza con salientes a los dos lados va entre dos piezas con huecos.",
        "Une grupitos de piezas fuera del tablero y luego coloca el grupo entero de una vez.",
      ],
      faq: [
        ["¿Los rompecabezas son gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
        ["¿Cuántas piezas tiene cada rompecabezas?", "Fácil tiene 12 piezas, Medio 35, Difícil 63 y el Diario 30."],
        ["¿Puedo elegir la imagen?", "Sí. En Fácil, Medio y Difícil toca Imagen para elegir cualquiera de los dibujos del lago. En el Diario la imagen ya viene elegida."],
        ["¿Qué es la guía?", "Una copia tenue de la imagen terminada sobre el tablero, para ver dónde va cada pieza. Está activada en Fácil, puedes activarla en Medio y en el Diario, y en Difícil no hay."],
        ["¿Hay un rompecabezas diario?", "Sí. Cada día hay un rompecabezas Diario nuevo: la misma imagen y el mismo corte para todos, con su propia clasificación."],
        ["¿Cómo se juega en el móvil?", "El tablero cabe en la pantalla y las piezas esperan en una bandeja debajo. Desliza la bandeja de lado para verlas y arrastra una pieza hacia el tablero."],
      ],
    },
    ludo: {
      intro:
        "Juega gratis al Ludo, el primo del parchís que se juega en todo el mundo, online contra la rana Hops y sus amigos de la charca, o pasa el móvil para jugar de 2 a 4 personas. Tira el dado, lleva tus cuatro fichas por el lago de nenúfares y métenlas en casa antes que nadie. También puedes jugar al Ludo online con amigos, de 2 a 4 jugadores: envíales un enlace y entran desde cualquier móvil u ordenador.",
      howTo: [
        "Elige Fácil, Medio o Difícil para jugar contra 1 a 3 bots, o Amigos para jugar de 2 a 4 personas en un mismo dispositivo. Elige cuántos jugáis y pulsa Empezar.",
        "Toca el dado para tirar. Necesitas un 6 para sacar una ficha de tu charca a su casilla de salida.",
        "Toca una ficha que brille para avanzarla lo que marque el dado. Si solo hay un movimiento posible, se mueve sola.",
        "Con un 6 vuelves a tirar, pero tres 6 seguidos te hacen perder el turno. Cae sobre una ficha rival para mandarla a su charca. Las estrellas y las salidas son seguras.",
        "Da una vuelta al lago y sube por tu pasillo de color. Necesitas el número exacto para llegar a casa. Gana quien meta primero sus cuatro fichas.",
      ],
      tips: [
        "Usa los 6 para sacar fichas pronto: con más fichas en juego tienes más opciones en cada tirada.",
        "No te pares de una a seis casillas por delante de un rival: justo ahí puede caer sobre ti. Las estrellas y las salidas son seguras.",
        "Capturar una ficha que ya ha avanzado mucho es lo que más daño hace a tu rival.",
        "En tu pasillo final nadie puede tocarte, así que da prisa a las fichas en peligro y deja esperar a las que están a salvo.",
        "Activa «Enséñame» y Hops te señalará una buena jugada en cada turno y te explicará por qué.",
        "Para jugar online con amigos, abre la pestaña En línea, elige Jugar con un amigo, escoge 2, 3 o 4 jugadores y envía el enlace. Cuando haya entrado al menos un amigo, puedes pulsar Empezar ya con Hops y Hops ocupa los asientos vacíos. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento. Cada turno tiene un reloj de 20 segundos.",
      ],
      faq: [
        ["¿Es lo mismo que el parchís?", "Se parecen mucho, pero no son iguales. Aquí jugamos al Ludo clásico: se sale con un 6, no hay barreras y no se cuentan casillas extra al comer. En el parchís se sale con un 5 y hay puentes."],
        ["¿Cómo se saca una ficha en el Ludo?", "Hay que sacar un 6. La ficha pasa a tu casilla de salida y, como sacaste un 6, vuelves a tirar."],
        ["¿Qué pasa si saco tres 6 seguidos?", "Tu turno termina enseguida y el tercer 6 no se juega. Tira el siguiente jugador."],
        ["¿Se puede comer en una estrella?", "No. Las estrellas y las casillas de salida son seguras: ahí no se puede comer y pueden compartirlas fichas de distinto color."],
        ["¿Hace falta el número exacto para llegar a casa?", "Sí. Una ficha solo entra en casa con el número justo. Si la tirada es mayor, mueve otra ficha."],
        ["¿Cuántos pueden jugar?", "De dos a cuatro. Contra 1, 2 o 3 bots (Hops, el pato Pip y la tortuga Shelly), o elige Amigos y pasaos el dispositivo."],
        ["¿Los bots juegan bien?", "En Fácil mueven casi al azar, en Medio juegan con cabeza aunque se equivocan de vez en cuando, y en Difícil siempre buscan comer fichas, casillas seguras y el camino más rápido a casa."],
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta. Si sales a mitad, la partida se guarda."],
        ["¿Puedo jugar al Ludo online con amigos?", "Sí. Elige En línea y luego Jugar con un amigo, y envía el enlace por mensaje. Tu amigo lo toca y la partida empieza en su móvil o en su ordenador. En una mesa caben hasta cuatro personas. Partida rápida te busca un rival al azar, y tus victorias contra personas suben a la clasificación En línea."],
        ["¿Hace falta una cuenta para jugar online?", "No. Es gratis y no hay que registrarse: GameLake da a cada jugador un nombre de invitado automáticamente. No hay chat abierto, solo unos emojis amistosos. Si quieres, puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo."],
      ],
    },
    dominoes: {
      intro:
        "Juega al dominó online gratis contra Hops, la rana. Dominó clásico de robar con fichas hasta el doble seis: casa las puntas, quédate sin fichas antes que él y llega a 100 puntos, en Fácil, Medio o Difícil. ¿Prefieres sin robar? Cambia al dominó de bloqueo. Hecho para el móvil, sin descargas. También puedes jugar al dominó online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Tú y Hops recibís 7 fichas de un juego de 28 (doble seis). El resto queda boca abajo en el pozo.",
        "Sale quien tenga el doble más alto (6-6, luego 5-5…). Si nadie tiene dobles, sale la ficha que más pesa.",
        "En tu turno, juega una ficha cuyo número coincida con una de las dos puntas. Las fichas que puedes jugar se levantan: tócala o arrástrala a una punta. Si cabe en las dos, toca la punta que quieras.",
        "¿No te cabe ninguna? Toca el pozo y roba hasta que te quepa una. Si el pozo está vacío, pasas. Con reglas de bloqueo no se roba: simplemente pasas.",
        "Quédate sin fichas para ganar la ronda y sumar los puntos que le queden a Hops. Si nadie puede jugar, hay tranque y gana la mano con menos puntos. Gana la partida quien llegue a 100 (50 en Fácil).",
      ],
      tips: [
        "Quítate pronto las fichas pesadas como el 6-6 o el 6-5: si Hops domina, todos tus puntos son para él.",
        "Juega también los dobles pronto: solo casan con un número y son los que más se atascan.",
        "Guarda fichas de números distintos para poder responder a cualquier punta.",
        "Si tienes varias fichas del mismo número, déjalo en la punta: podrás seguir respondiendo.",
        "Fíjate cuando Hops roba o pasa: no tiene ninguno de los números de las puntas. Déjalos abiertos para que vuelva a robar.",
        "¿Atascado? Pulsa Enséñame: Hops te marca una buena ficha y te explica por qué.",
        "Para jugar online con un amigo, abre la pestaña En línea, elige Jugar con un amigo y envíale el enlace. La partida empieza en cuanto lo abra y cada jugada tiene un reloj de 45 segundos. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento.",
      ],
      faq: [
        ["¿Cómo se juega al dominó?", "Cada jugador toma 7 fichas. Sale el doble más alto y luego se turnan para colocar fichas cuyo número coincida con una punta. Si no puedes jugar, robas del pozo (o pasas si está vacío). Quien se queda primero sin fichas gana la ronda y suma los puntos del rival."],
        ["¿Cómo se cuentan los puntos en el dominó?", "En este dominó de robar, quien gana la ronda suma todos los puntos que quedan en la mano del rival. Si hay tranque, gana quien tiene menos puntos y suma los del otro. La partida es a 100 puntos, o a 50 en Fácil."],
        ["¿Qué pasa si nadie puede jugar?", "Se tranca el juego. Se cuentan las dos manos y gana la ronda quien tenga menos puntos. Si empatan, nadie suma."],
        ["¿Qué diferencia hay entre dominó de robar y de bloqueo?", "En el de robar tomas fichas del pozo cuando no puedes jugar. En el de bloqueo no se roba, solo pasas, así que cerrarle las puntas al rival es todavía más importante."],
        ["¿Cuántas fichas tiene un dominó doble seis?", "28 fichas: todas las parejas de números del 0 al 6 una vez, incluidos los siete dobles del 0-0 al 6-6. En total suman 168 puntos."],
        ["¿Cuál es la mejor estrategia en el dominó?", "Suelta pronto las fichas pesadas y los dobles, guarda números variados, juega hacia el número del que más fichas tienes y recuerda en qué números pasó o robó el rival."],
        ["¿Es gratis?", "Sí. Se juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni registro."],
        ["¿Puedo jugar al dominó online con un amigo?", "Sí. Elige En línea y luego Jugar con un amigo, y envía el enlace por mensaje. Tu amigo lo toca y la partida empieza en su móvil o en su ordenador. Partida rápida te busca un rival al azar, y tus victorias contra personas suben a la clasificación En línea."],
        ["¿Hace falta una cuenta para jugar online?", "No. Es gratis y no hay que registrarse: GameLake da a cada jugador un nombre de invitado automáticamente. No hay chat abierto, solo unos emojis amistosos. Si quieres, puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo."],
      ],
    },
    spacerocks: {
      intro:
        "Rocas espaciales es un juego de naves espaciales gratis: pilota la pequeña nave nenúfar de Hops por un cielo estrellado sobre el lago y rompe las rocas antes de que te choquen. Las rocas grandes se parten en medianas, las medianas en pequeñas, y unos platillos aparecen para dispararte. Juega en el móvil o el ordenador, prueba la oleada diaria o compite online con un amigo.",
      howTo: [
        "Gira con las flechas izquierda y derecha (o A y D), vuela con la flecha arriba (o W) y dispara con Espacio. En el móvil elige Apuntar (toca el cielo donde quieras disparar y Hops gira y dispara solo) o Mando (girar y volar a la izquierda, Disparar a la derecha).",
        "La nave sigue deslizándose cuando sueltas Volar, como en el espacio. Para frenar, date la vuelta y vuela hacia el otro lado.",
        "Todo da la vuelta: si sales por un borde, entras por el contrario. Las rocas y los disparos también.",
        "Las rocas grandes valen 20 puntos y se parten en dos, las medianas 50 y las pequeñas 100. Un platillo grande vale 200 y uno pequeño 1.000.",
        "Rompe todas las rocas para acabar la oleada; la siguiente trae más rocas y más rápidas. Ganas una nave extra cada 10.000 puntos (cada 5.000 en Fácil). Cuando te dan con la última nave, se acaba la partida.",
      ],
      tips: [
        "Quédate cerca del centro y deja que las rocas vengan a ti: casi todas las naves se pierden por volar rápido hacia un montón de rocas.",
        "Rompe las rocas grandes de una en una. Si lo rompes todo a la vez, el cielo se llena de trozos pequeños y rápidos.",
        "Dispara a los platillos en cuanto aparezcan. Te disparan, y el pequeño apunta hacia ti.",
        "Tus disparos también cruzan los bordes, así que puedes darle a una roca al otro lado del cielo.",
        "¿Te cuesta? Activa Enséñame: Hops rodea la roca a vigilar y dibuja una línea de puntos hasta donde debe ir tu disparo. Las partidas con ayuda son de práctica y no cuentan como récord.",
        "Para competir online con alguien, abre la pestaña Carrera. Los dos tenéis las mismas rocas durante 3 minutos y gana la mejor puntuación.",
      ],
      faq: [
        ["¿Cómo se juega en el móvil?", "Elige Apuntar o Mando debajo del cielo. Con Apuntar, toca donde quieras disparar y la nave gira y dispara sola; mantén Volar para moverte. Con Mando tienes botones de girar y volar a la izquierda y Disparar a la derecha."],
        ["¿Rocas espaciales es gratis?", "Sí. Es gratis en el navegador del móvil, la tablet o el ordenador, sin descargas y sin cuenta."],
        ["¿Es el juego arcade original?", "No. Rocas espaciales es un juego propio de GameLake al estilo del clásico arcade de 1979 Asteroids, con reglas parecidas: inercia, bordes que dan la vuelta, rocas que se parten, platillos y naves extra. Activa el Aspecto clásico para ver líneas blancas sobre fondo negro."],
        ["¿Cuántos puntos vale cada roca?", "Las grandes 20, las medianas 50 y las pequeñas 100. Los platillos valen 200 (grande) o 1.000 (pequeño)."],
        ["¿Qué cambia entre Fácil, Medio y Difícil?", "Fácil tiene 5 naves, rocas más lentas, platillos tranquilos y una zona de choque más pequeña. Medio juega como el arcade. Difícil empieza con más rocas y más rápidas, y platillos pequeños con buena puntería desde la oleada 2."],
        ["¿Qué es la oleada diaria?", "Cada día todo el mundo juega la misma partida en Medio, con las mismas rocas en cada oleada. Juégala para mantener tu racha diaria y comparar puntuaciones."],
      ],
    },
    minigolf: {
      intro:
        "Juega gratis al minigolf online: golpea la bola sobre nenúfares, muelles de madera y caminos de piedra, rebótala en las paredes y métela en el hoyo con los menos golpes posibles. Nueve hoyos por recorrido con troncos que se mueven, molinos, cuestas, topes, arena y agua. Juega solo o pasa el móvil entre hasta 4 jugadores. Sin descargas, pensado para móviles.",
      howTo: [
        "Arrastra hacia atrás desde cualquier punto del campo, como un tirachinas. La flecha marca la dirección y la fuerza: cuanto más arrastras, más fuerte es el golpe. Suelta para golpear.",
        "Mete la bola en el hoyo con los menos golpes posibles. Cada hoyo tiene un par, los golpes que necesita un buen jugador.",
        "El agua cuesta un golpe: la bola vuelve al sitio desde el que golpeaste y se suma un golpe de penalización. La arena frena la bola, las cuestas la empujan hacia abajo y los topes la hacen rebotar.",
        "Calcula el momento para pasar los troncos que se mueven y las aspas del molino: si la tocan, la devuelven.",
        "Juega los nueve hoyos. Tu tarjeta muestra cada hoyo frente al par. En Fácil una línea de puntos enseña por dónde empezará a rodar la bola; en Medio y Difícil lo calculas tú.",
      ],
      tips: [
        "Usa las paredes. La bola rebota con el mismo ángulo con el que llega, así que puedes rodear esquinas y obstáculos.",
        "Mejor dejarla cerca que pegar fuerte. Una bola lenta cae en el hoyo; una rápida salta por encima.",
        "Con agua cerca, juega seguro al centro. Dos golpes son mejor que un chapuzón y una penalización.",
        "Mira una vuelta del tronco o del molino antes de golpear y sal justo después de que pase.",
        "Cuesta arriba hace falta más fuerza de la que parece; cuesta abajo, mucha menos.",
        "¿Atascado? Pulsa Enséñame: Hops dibuja una buena línea con su fuerza y te explica por qué funciona.",
      ],
      faq: [
        ["¿Cómo se juega al minigolf?", "Hay que llevar la bola desde la salida hasta el hoyo con los menos golpes posibles. Cada hoyo tiene un par, los golpes que se espera que haga un buen jugador. Tras nueve hoyos gana el total más bajo."],
        ["¿Qué significa par en el minigolf?", "El par es el número de golpes que debería necesitar un buen jugador en un hoyo, normalmente 2 o 3. Uno menos es un birdie, dos menos un eagle y uno más un bogey. Meterla al primer golpe es un hoyo en uno."],
        ["¿Qué pasa si la bola cae al agua?", "Tienes un golpe de penalización y vuelves a jugar desde donde golpeaste. Un chapuzón cuesta dos golpes en total: el golpe y la penalización."],
        ["¿Cómo se hace un hoyo en uno?", "Elige hoyos con el camino al hoyo despejado o con un rebote que lleve directo a él, y golpea suave, para que la bola se pare justo detrás del hoyo. Las bolas rápidas saltan por encima."],
        ["¿Puedo jugar al minigolf con amigos?", "Sí. Elige 2–4 jugadores para pasaros un móvil u ordenador: cada uno termina el hoyo por turnos y la tarjeta guarda los golpes de todos."],
        ["¿Hay un recorrido de minigolf diario?", "Sí. El Diario es un recorrido nuevo de nueve hoyos cada día, igual para todos, con tres hoyos fáciles, tres medios y tres difíciles."],
        ["¿Este minigolf es gratis?", "Sí. Juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta."],
      ],
    },
    brickbreaker: {
      intro:
        "Juega gratis a Brick Breaker online: mueve el tronco, rebota la perla y rompe todas las conchas, piedras y bloques de hielo del lago. Niveles hechos a mano de Fácil a Difícil, cinco potenciadores, combos, un nivel diario nuevo cada día y carreras de puntos online con amigos. Sin descargas y pensado para móviles.",
      howTo: [
        "Arrastra en cualquier parte del lago para mover el tronco a izquierda y derecha. En el ordenador, mueve el ratón o usa las flechas.",
        "Levanta el dedo, haz clic o pulsa Espacio para lanzar la perla. El punto del tronco donde golpea decide el ángulo: el centro la manda recta hacia arriba y los extremos hacia los lados.",
        "Rompe todas las conchas, piedras y bloques de hielo para superar el nivel. Las conchas se rompen de un golpe, las piedras de dos y el hielo de tres. Las rocas con musgo no se rompen nunca: rebota a su alrededor.",
        "Atrapa las burbujas que caen de los ladrillos rotos: Tronco largo, Tres perlas, Perla lenta, Tronco pegajoso y Rana láser. Si se te escapa una, se hunde en el lago.",
        "Si la perla cae por debajo del tronco, pierdes una vida. Supera los cinco niveles de una dificultad, o el nivel diario, antes de quedarte sin perlas.",
      ],
      tips: [
        "Apunta con los extremos del tronco. Golpear la perla cerca de un borde la manda inclinada, y así llegas a los lados y a los huecos entre rocas.",
        "Mete la perla por encima de los ladrillos. Cuando rebota entre la pared de arriba y la parte trasera de los ladrillos, rompe muchos sin esfuerzo y suma un gran combo.",
        "El combo crece mientras la perla rompe ladrillos sin tocar el tronco: cada tres ladrillos sube el multiplicador, hasta ×5.",
        "No persigas todas las burbujas. Vigila primero la perla y coge un potenciador solo cuando la perla esté arriba.",
        "El tronco pegajoso atrapa la perla para que puedas apuntar: mueve el tronco y levanta el dedo para lanzarla donde quieras.",
        "¿Aprendiendo? Pulsa Enséñame: Hops dibuja dónde caerá la perla, un tronco transparente donde atraparla y la línea hasta el ladrillo que golpeará. La perla va un poco más lenta y las partidas con ayuda son de práctica, así que no cuentan para la clasificación.",
        "Activa el Aspecto clásico para ver una pantalla retro de recreativa con filas de ladrillos de colores, una pala plana y una bola cuadrada.",
      ],
      faq: [
        ["¿Cómo se juega a Brick Breaker?", "Mueve el tronco bajo la perla para que rebote hacia arriba y rompe todos los ladrillos. El punto donde cae la perla en el tronco fija su ángulo. Si cae al lago, pierdes una vida."],
        ["¿Cómo se apunta en Brick Breaker?", "Con la parte del tronco donde cae la perla. El centro la manda casi recta hacia arriba; cuanto más cerca de un extremo, más se inclina hacia ese lado, hasta unos 60 grados."],
        ["¿Qué hacen los potenciadores?", "Tronco largo ensancha el tronco, Tres perlas divide la perla en tres, Perla lenta la frena, Tronco pegajoso la atrapa para que apuntes y Rana láser se sienta en el tronco y dispara a los ladrillos."],
        ["¿Brick Breaker es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
        ["¿Hay un nivel diario de Brick Breaker?", "Sí. Cada día a medianoche aparece un nivel diario nuevo, igual para todos los jugadores, así que puedes comparar puntos con tus amigos y en la clasificación."],
        ["¿Puedo jugar contra un amigo?", "Sí. Elige Carrera, luego Jugar con un amigo y envía el enlace. Los dos tenéis los mismos niveles y potenciadores durante dos minutos y medio, y gana la mejor puntuación al acabar el tiempo."],
      ],
    },
    pinball: {
      intro:
        "Un juego de pinball gratis sobre un lago pintado, hecho para móvil y ordenador. Lanza la bola contra los bumpers de loto, los nenúfares y los tres carriles de arriba, enciende H-O-P para el multibola y busca la puntuación más alta. Tres niveles, una mesa del día igual para todos y una carrera online de 3 minutos.",
      howTo: [
        "Lanza la bola con el lanzador: arrastra hacia abajo sobre la mesa y suelta (o mantén Espacio y suelta). Cuanto más tiras, más fuerte sale.",
        "Toca la mitad izquierda o derecha de la mesa para subir ese flipper; mantén el dedo para dejarlo arriba. Con teclado usa ← y → (o Z y M).",
        "Suma puntos con los bumpers de loto, las gomas y los blancos. Pasa por los tres carriles de nenúfar de arriba para subir el multiplicador, hasta ×5.",
        "Golpea los blancos H, O y P para encender el multibola y mete la bola en el tronco de Hops. Entran dos bolas más y el tronco paga un jackpot.",
        "Si la bola cae entre los flippers o por los lados, se pierde. Tienes 3 bolas (5 en Fácil); la partida termina cuando cae la última.",
      ],
      tips: [
        "¿Nuevo en el pinball? Pulsa Enséñame: Hops marca el próximo tiro, pone un punto verde en el flipper y te avisa cuándo golpear. Las partidas con ayuda son práctica y no cuentan para el récord.",
        "Mantén un flipper arriba para atrapar la bola y pararla. Así puedes apuntar con calma.",
        "El punto del flipper decide el tiro: cerca de la base la bola sube casi recta, cerca de la punta cruza la mesa.",
        "No levantes los dos flippers a la vez por costumbre: deja un hueco en el centro.",
        "Lanza con la fuerza justa para pasar por el carril que parpadea: es un tiro de habilidad de 3.000 puntos.",
        "Cada golpe de flipper mueve los carriles encendidos a un lado. Úsalo para poner el carril apagado bajo la bola.",
        "Tumba los cuatro nenúfares para encender los rebotes que salvan la bola en los carriles exteriores.",
      ],
      faq: [
        ["¿Cómo se juega al pinball?", "Lanza la bola con el lanzador y mantenla en juego con los dos flippers de abajo. Cada bumper, blanco y carril que toca suma puntos. Si la bola pasa los flippers se pierde, y cuando cae la última termina la partida. Gana la puntuación más alta."],
        ["¿Cómo muevo los flippers en el móvil?", "Toca y mantén la mitad izquierda de la mesa para el flipper izquierdo y la derecha para el derecho. Puedes usar los dos pulgares. Para lanzar, arrastra hacia abajo y suelta, o toca el carril de salida de la derecha."],
        ["¿Qué es el multibola?", "Enciende H-O-P golpeando los tres blancos de la izquierda y mete la bola en el tronco de Hops. Salen dos bolas más y, mientras tengas más de una, el tronco paga un jackpot de 5.000 puntos (por tu multiplicador)."],
        ["¿Qué es un tiro de habilidad?", "Uno de los carriles de arriba parpadea mientras la bola está en el lanzador. Lanza con la fuerza justa para que la bola pase por él y ganarás 3.000 puntos."],
        ["¿Este pinball tiene tilt?", "No. Aquí no se puede empujar ni sacudir la mesa, así que nunca pierdes una bola por eso. Además, en Fácil los rebotes están siempre encendidos y, tras lanzar, una bola perdida se te devuelve durante más tiempo."],
        ["¿Este pinball es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
        ["¿Puedo jugar al pinball online contra alguien?", "Sí. Elige Carrera para una carrera de puntos de 3 minutos: los dos tenéis la misma mesa y la misma suerte, y gana la puntuación más alta. Envía un enlace para jugar con un amigo."],
      ],
    },
    whackamole: {
      intro:
        "Golpea al topo es el clásico juego de whack a mole en la orilla soleada de un lago: los topos salen de sus agujeros de barro y tienes que darles con un mazo de juguete antes de que se escondan. Los topos dorados valen más, la tortuga dormilona resta puntos y cada ronda dura 60 segundos. Juega gratis en el móvil o el ordenador, prueba la ronda diaria o echa una carrera online con un amigo.",
      howTo: [
        "Toca (o haz clic en) un topo mientras está fuera del agujero. En el ordenador también puedes usar las teclas Q W E, A S D y Z X C, una por agujero, colocadas igual que los agujeros.",
        "Un topo marrón vale 10 puntos y un topo dorado con corona vale 50. Los dorados se esconden antes, así que ve primero a por ellos.",
        "No golpees a la tortuga dormilona del gorro de dormir: resta 25 puntos y corta tu combo. Deja que vuelva a bajar.",
        "Golpea topos seguidos para hacer combo: 5 seguidos duplican tus puntos, 10 los triplican y 20 los multiplican por cuatro. Si se te escapa un topo, el combo vuelve a empezar. Tocar un agujero vacío no resta nada.",
        "Los topos salen más rápido y se esconden antes según pasan los 60 segundos. Al acabar ganas estrellas según tu puntuación: Fácil tiene 6 agujeros, Medio y Difícil tienen 9.",
      ],
      tips: [
        "Deja el dedo o el mazo cerca del centro: así todos los agujeros te quedan cerca.",
        "Si hay dos topos fuera, golpea primero el que salió antes. Será el primero en esconderse.",
        "Ve siempre primero a por el topo dorado: vale lo mismo que cinco topos marrones, y más con combo.",
        "Cuando salga algo verde, mira antes de tocar. La tortuga es más ancha que un topo y lleva un gorro azul.",
        "El combo vale más que cualquier topo suelto: con un combo de 20 cada topo vale 40 puntos.",
        "¿Te cuesta? Activa Enséñame: Hops te señala el próximo topo antes de que salga, te avisa de la tortuga y va un poco más despacio. Las rondas con ayuda son práctica y no cuentan como récord.",
      ],
      faq: [
        ["¿Cómo se juega a Golpea al topo (whack a mole)?", "Los topos salen de los agujeros un momento y tienes que golpearlos antes de que se escondan. Cada topo que golpeas suma puntos. En GameLake la ronda dura 60 segundos, los topos dorados valen 50 puntos, los marrones 10 y golpear a la tortuga resta 25."],
        ["¿Es gratis este juego del topo?", "Sí. Es gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
        ["¿Cómo se consigue una puntuación alta?", "Haz combos. Cinco golpes seguidos duplican los puntos y veinte seguidos los multiplican por cuatro, así que no dejar escapar ningún topo vale más que la rapidez sola. Coge todos los topos dorados y no toques nunca a la tortuga."],
        ["¿Qué cambia entre Fácil, Medio y Difícil?", "Fácil tiene 6 agujeros y topos lentos que se quedan fuera casi dos segundos. Medio tiene 9 agujeros y hasta tres topos a la vez. Difícil tiene 9 agujeros, topos que al final se esconden en medio segundo y más tortugas."],
        ["¿Puedo jugar con un amigo?", "Sí. Abre la pestaña Carrera y envía el enlace a tu amigo, o espera una partida rápida. Los dos tenéis exactamente los mismos topos en el mismo momento durante 60 segundos, veis la puntuación del otro en directo y gana quien haga más puntos."],
        ["¿Qué es la ronda diaria?", "Cada día todo el mundo juega la misma ronda Media, con los mismos topos saliendo por los mismos agujeros. Juégala para mantener tu racha diaria y comparar puntuaciones."],
        ["¿Hay una versión clásica de máquina recreativa?", "Activa Aspecto clásico debajo del juego para ver una máquina recreativa roja con números luminosos para los puntos y el tiempo. Las reglas son las mismas."],
      ],
    },
    airhockey: {
      intro:
        "Juega gratis al Air Hockey online: desliza tu nenúfar por una mesa de lago cristalina y mete la perla en la portería de Hops. Gana quien llegue antes a 7. Hops en Fácil, Medio y Difícil, 2 jugadores en un mismo móvil u ordenador, un modo Enséñame y un Aspecto clásico retro. Sin descargas, hecho para el móvil.",
      howTo: [
        "Arrastra tu nenúfar por tu mitad de la mesa (la de abajo en el móvil, la izquierda en el ordenador). Con ratón, basta con moverlo; también puedes usar W A S D o las flechas.",
        "Mete la perla en la portería de Hops, el hueco al otro lado de la mesa. No puedes pasar de la línea central, así que espera a que la perla llegue a tu lado.",
        "Golpea a través de la perla en lugar de solo tocarla: la velocidad de tu nenúfar pasa a la perla, así que un golpe rápido da un tiro rápido.",
        "Protege tu portería entre tiro y tiro. Colócate en la línea entre la perla y el centro de tu portería, un poco por delante.",
        "Cada gol es un punto, y saca el jugador que ha encajado el gol. Gana el partido quien llegue antes a 7 goles.",
      ],
      tips: [
        "Las carambolas superan a un portero que tapa el centro: apunta a una banda y la perla entra con un ángulo difícil de parar.",
        "No persigas la perla hasta el campo de Hops. Golpéala y vuelve enseguida delante de tu portería.",
        "Nunca empujes la perla desde delante hacia tu propia portería. Si está detrás de tu nenúfar, rodéala primero.",
        "Una perla lenta en tu lado es un tiro gratis: colócate detrás, apunta al lado de la portería que Hops no cubre y golpea.",
        "En Fácil, Hops no sabe leer las carambolas. En Difícil sí, así que mezcla tiros rectos y por banda para despistarlo.",
        "¿Aprendiendo? Pulsa Enséñame: Hops marca dónde ponerte o qué tiro hacer, con una línea de puntos para la perla y una frase que explica por qué. La perla va un poco más lenta y los partidos con ayuda son práctica, así que no cuentan en tu historial.",
        "Activa el Aspecto clásico para jugar en una mesa de recreativa blanca con agujeros de aire, mazos rojo y azul y marcador LED.",
      ],
      faq: [
        ["¿Cómo se juega al Air Hockey?", "Cada jugador tiene un mazo (aquí, un nenúfar) en su mitad de la mesa. Mete el disco (la perla) en la portería contraria y evita que entre en la tuya. Cada gol vale un punto y gana quien llegue antes a 7."],
        ["¿Cuáles son las reglas básicas del hockey de mesa?", "Quédate en tu mitad, marca metiendo el disco del todo en la otra portería, y saca quien ha recibido el gol. En este juego el partido es a 7 goles, que también es la duración habitual en las mesas reales."],
        ["¿Cómo se gana al air hockey?", "Primero defiende: mantén el mazo entre el disco y el centro de tu portería. Luego ataca con carambolas en las bandas y tiros rectos y rápidos al lado de la portería que tu rival no cubre."],
        ["¿Pueden jugar dos personas en el mismo dispositivo?", "Sí. Elige 2 jugadores. En el móvil, un jugador usa la mitad de abajo y el otro la de arriba. En el ordenador, el jugador 1 usa el ratón o W A S D y el jugador 2 las flechas."],
        ["¿El Air Hockey es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
        ["¿Hay una versión para niños?", "Sí. En Fácil, Hops es lento y suele llegar tarde, así que los peques pueden ganar, y Enséñame les muestra dónde ponerse y dónde tirar."],
      ],
    },
    dinorun: {
      intro:
        "Juega gratis al juego del dinosaurio: en Dino Run un dino muy simpático corre por la orilla del lago sin parar. Salta juncos, rocas y troncos, agáchate bajo las libélulas y llega lo más lejos posible mientras sube la velocidad y el día se hace noche. Funciona en el móvil y en el ordenador, con un aspecto clásico en píxeles.",
      howTo: [
        "Toca la orilla (o pulsa Espacio o ↑) para saltar. Mantén pulsado para un salto más alto y largo: lo necesitarás para los troncos largos y para dos obstáculos seguidos.",
        "Desliza hacia abajo (o pulsa ↓, o el botón de agacharse en el móvil) para agacharte. Agáchate bajo las libélulas que vuelan a la altura de la cabeza; las bajas se saltan y las altas pasan por encima.",
        "Si te agachas en el aire, el dino baja rápido: muy útil si saltaste demasiado pronto.",
        "Tu puntuación son los metros recorridos más 10 puntos por cada baya. Algunas bayas flotan en lo alto y hay que saltar para cogerlas.",
        "La carrera se acelera poco a poco y cada 700 m se hace de noche un rato. En Fácil tienes 3 corazones; en Medio, Difícil, el Diario y las carreras online, un golpe termina la partida.",
      ],
      tips: [
        "Mira el lado derecho de la pantalla, no a tu dino: cuanto antes veas el obstáculo, más tranquilo será el salto.",
        "Un toque para juncos y rocas; mantén para los troncos largos. El salto largo dura más en el aire y también pasa una pareja de obstáculos.",
        "Agáchate solo ante libélulas a la altura de la cabeza. Una libélula baja se salta como una roca, y una alta se puede ignorar.",
        "No saltes demasiado pronto: si saltas antes de tiempo caes encima del obstáculo, pero un salto rápido funciona hasta el último momento. Y un salto pulsado justo antes de aterrizar se hace en cuanto tocas el suelo.",
        "Activa Enséñame para practicar: Hops marca el siguiente obstáculo y te grita «salta» o «agáchate» en el momento justo, con el motivo. Las carreras con ayuda no cuentan como récord.",
      ],
      faq: [
        ["¿Cómo se juega al juego del dinosaurio?", "Toca o pulsa Espacio para saltar y desliza hacia abajo o pulsa ↓ para agacharte. Salta juncos, rocas y troncos, agáchate bajo las libélulas y aguanta corriendo todo lo que puedas. Cuanto más lejos, más puntos."],
        ["¿El juego del dinosaurio tiene final?", "No, es un juego de correr infinito: el recorrido nunca se acaba. La velocidad sube hasta un máximo, así que la partida termina cuando chocas con algo."],
        ["¿Cómo se salta más alto?", "Mantén pulsado el salto (deja el dedo apoyado o mantén Espacio) en lugar de dar un toque. Cuanto más lo mantienes, durante un momento, más alto y largo es el salto."],
        ["¿Hay un aspecto clásico?", "Sí. Activa Aspecto clásico para ver píxeles grises sobre fondo blanco, al estilo del famoso juego del dinosaurio sin conexión de los navegadores, con su propio dino y obstáculos en píxeles. De noche los colores se invierten."],
        ["¿Puedo echar una carrera con un amigo?", "Sí. Elige Carrera para correr el mismo recorrido que otro jugador a la vez. Verás su dino fantasma a tu lado, y gana quien llegue más lejos. El servidor repite cada salto y cada agachada para comprobar la distancia, así que no se puede hacer trampa."],
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
      ],
    },
    pingpong: {
      intro:
        "Juega al ping pong gratis online contra Hops la rana en una mesa que flota en el lago. Mueve la paleta, da ángulo con el borde, desliza para darle efecto y gana el peloteo mientras la bola se acelera. Gana quien llegue a 11 con dos puntos de ventaja. Elige Fácil, Medio o Difícil, juega 2 jugadores en el mismo móvil o teclado, o juega en línea con un amigo en tiempo real.",
      howTo: [
        "Arrastra en cualquier parte de la mesa para mover la paleta. En el ordenador, usa el ratón, W/S o las flechas.",
        "Devuelve la bola más allá de la paleta de Hops. El punto donde toca la paleta marca el ángulo: el centro la manda recta y los bordes, hacia los lados.",
        "Mueve la paleta al golpear para darle efecto: la bola se curva en el camino. El peloteo se acelera con cada golpe.",
        "Si la bola pasa una paleta, el otro jugador gana el punto. El saque cambia cada dos puntos, y desde el 10–10, en cada punto.",
        "Gana quien llegue a 11, pero hacen falta dos puntos de ventaja. Elige Fácil, Medio o Difícil, 2 jugadores en un dispositivo, o En línea.",
      ],
      tips: [
        "Fíjate en los bordes laterales: la bola rebota con el mismo ángulo, así que ve a donde volverá, no a donde apunta ahora.",
        "Usa los bordes de la paleta. Una bola con mucho ángulo es mucho más difícil de alcanzar para Hops que una devuelta por el centro.",
        "Apunta lejos de Hops. Si su paleta está a la izquierda, manda la bola al lado derecho de la mesa.",
        "Después de cada golpe, vuelve hacia el centro. Desde ahí llegas a cualquier lado.",
        "En los peloteos largos la bola no para de acelerar, así que muévete en cuanto Hops golpee.",
        "¿Aprendiendo? Pulsa Enséñame: Hops dibuja el camino de la bola, un punto que brilla donde llegará y una paleta fantasma donde debe ir la tuya, con una frase que explica por qué. El juego va un poco más lento y las partidas guiadas son práctica: no cuentan como victorias.",
        "Activa el Aspecto clásico para ver una pantalla arcade en blanco y negro, con paletas cuadradas, bola cuadrada y números pixelados.",
      ],
      faq: [
        ["¿Cómo se juega al ping pong online?", "Mueve la paleta para que la bola rebote y pase la del rival. En el móvil arrastra; en el ordenador usa el ratón, W/S o las flechas. Ganas un punto cada vez que la bola pasa la otra paleta; gana quien llegue a 11 con dos de ventaja."],
        ["¿Cómo se le da efecto a la bola?", "Mueve la paleta de lado justo cuando golpea la bola. Cuanto más rápido deslices, más se curva la bola."],
        ["¿Pueden jugar dos personas en el mismo dispositivo?", "Sí. Elige 2 jugadores: en el móvil, el jugador 1 arrastra en la mitad de abajo y el jugador 2 en la de arriba. En el ordenador la mesa se pone de lado y el jugador 1 usa W y S, y el jugador 2 las flechas."],
        ["¿Puedo jugar al ping pong online con un amigo?", "Sí. Elige En línea, luego Jugar con un amigo, y envía el enlace. Los dos jugáis a la vez, cada uno en su pantalla; la mesa lleva el marcador y decide cada golpe, así que es justo incluso con una conexión lenta. Partida rápida te busca un rival al azar."],
        ["¿Qué tan difícil es Hops?", "En Fácil Hops es lento y calcula mal la bola a menudo, ideal para empezar. Medio es un partido igualado, y en Difícil reacciona rápido, apunta lejos de ti y le da efecto."],
        ["¿Este juego de ping pong es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
      ],
    },
    mancala: {
      intro:
        "Juega al Mancala gratis online en un tablero de madera tallada que flota en el lago. Toma las perlas de uno de tus hoyos y siémbralas alrededor del tablero, una en cada hoyo. Si la última cae en tu almacén repites turno; si cae en un hoyo vacío tuyo, capturas. Juega contra la rana Hops en fácil, medio o difícil, con un amigo en la misma pantalla u online, o resuelve el puzle diario.",
      howTo: [
        "El tablero tiene dos filas de seis hoyos con cuatro piedras cada uno y un almacén en cada extremo. Tus hoyos son la fila de abajo y tu almacén es el de la derecha.",
        "Toca uno de tus hoyos para tomar todas sus piedras. Se siembran de una en una en los hoyos siguientes: hacia la derecha por tu fila, en tu almacén y luego por la fila de arriba. El almacén del rival se salta.",
        "Si la última piedra cae en tu almacén, vuelves a jugar.",
        "Si la última piedra cae en un hoyo vacío de tu lado y el hoyo de enfrente tiene piedras, las capturas todas, junto con la tuya, directamente a tu almacén.",
        "Cuando una fila se queda vacía, la partida termina y cada jugador suma a su almacén las piedras que quedan en su lado. Gana quien tenga más piedras.",
      ],
      tips: [
        "Busca primero los turnos extra. Un hoyo te da otro turno cuando su número de piedras coincide con su distancia al almacén: 1 piedra en el hoyo pegado al almacén, 2 en el anterior, y así.",
        "Juega pronto el hoyo más cercano a tu almacén cuando esté listo. Si mueves antes los lejanos, le puedes añadir una piedra y estropear el turno extra.",
        "Vigila tus hoyos vacíos. Un hoyo vacío con un hoyo lleno enfrente es una captura esperándote, y lo mismo vale para tu rival.",
        "No dejes un montón grande frente a un hoyo vacío del rival. Muévelo, o deja una piedra en su hoyo vacío para bloquear la captura.",
        "Guarda algunas piedras en tu lado al final. Cuando una fila se vacía, las piedras que quedan van a su dueño, así que una fila llena al final vale puntos.",
        "¿Atascado? Pulsa Enséñame: Hops ilumina el mejor hoyo y te dice por qué, sea un turno extra, una captura o un hoyo que proteger. Las partidas guiadas cuentan como práctica.",
        "Activa el aspecto clásico para jugar en un tablero de madera oscura con piedras de cristal.",
      ],
      faq: [
        ["¿Cómo se juega al Mancala?", "En tu turno, toma todas las piedras de uno de tus seis hoyos y siémbralas una a una en los hoyos siguientes, en sentido antihorario, pasando por tu almacén pero no por el del rival. Si la última cae en tu almacén, repites; si cae en un hoyo vacío tuyo, capturas las piedras de enfrente. La partida acaba cuando un lado se vacía y gana quien tenga más piedras."],
        ["¿Cómo se gana al Mancala?", "Encadena turnos extra con los hoyos que terminan justo en tu almacén, prepara capturas con tus hoyos vacíos y protege tus montones de los hoyos vacíos del rival. El botón Enséñame muestra la mejor jugada y el porqué."],
        ["¿Qué pasa si caes en un hoyo vacío?", "Si es tuyo y el hoyo de enfrente tiene piedras, capturas esas piedras y la tuya a tu almacén. Si el de enfrente está vacío, o el hoyo vacío es del rival, no pasa nada y termina tu turno."],
        ["¿Qué reglas usa este Mancala?", "Las reglas habituales del Kalah: 6 hoyos por lado, 4 piedras en cada uno, turno extra al terminar en tu almacén, capturas desde tus hoyos vacíos y, al final, las piedras que quedan van al almacén de su dueño."],
        ["¿Qué es el puzle diario de Mancala?", "Cada día todos reciben la misma posición de final de partida. Mueves tú primero y Hops juega perfecto, pero siempre hay una forma de ganar. Resuélvelo para mantener tu racha diaria; puedes intentarlo las veces que quieras."],
        ["¿Puedo jugar al Mancala online con un amigo?", "Sí. Elige En línea, luego Jugar con un amigo, y envía el enlace. Tu amigo lo abre y la partida empieza; la mesa comprueba cada jugada. La partida rápida te busca un rival al azar y, si nadie llega en 20 segundos, Hops ocupa el asiento."],
        ["¿Qué tan fuerte es Hops?", "En fácil Hops elige muchas veces un hoyo al azar, ideal para niños. En medio mira tres jugadas por delante y en difícil unas once."],
        ["¿El Mancala es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
      ],
    },
    hearts: {
      intro:
        "Juega gratis al juego de Corazones (Hearts) contra la rana Hops y sus amigos Pip y Shelly. Pasa tres cartas, sigue el palo y esquiva los corazones y la reina de picas: cada corazón vale 1 punto y la reina 13. Si te llevas los 26, disparas a la luna. La partida termina cuando alguien llega a 100 y gana quien tenga menos puntos. Elige Fácil, Medio o Difícil, prueba el reparto del día o juega online con 2 a 4 amigos.",
      howTo: [
        "En cada mano recibes 13 cartas. Antes de jugar, toca 3 cartas para pasarlas y pulsa Pasar. Se pasa a la izquierda, a la derecha y al frente, y cada cuarta mano no se pasa.",
        "Quien tiene el 2 de tréboles sale con él en la primera baza. Hacia la izquierda, cada jugador juega una carta.",
        "Hay que seguir el palo: juega una carta del palo que salió si tienes. Si no tienes, puedes jugar cualquiera, y es tu ocasión de tirar la reina de picas o un corazón.",
        "La carta más alta del palo que salió gana la baza, y quien la gana sale en la siguiente. No se puede salir con corazones hasta que se haya jugado alguno antes.",
        "Tras 13 bazas, cada corazón que te llevaste vale 1 punto y la reina de picas 13. Si te llevas todos, disparas a la luna: sumas 0 y los demás 26. A los 100 puntos gana el que tenga menos.",
      ],
      tips: [
        "Pasa la reina de picas salvo que tengas cuatro picas más bajas para esconderla. Pasa también el as y el rey de picas: son las cartas que acaban cazándola.",
        "Pasa un palo corto, por ejemplo dos tréboles, para quedarte sin él. Cuando salga ese palo podrás tirar la reina o un corazón alto.",
        "Escóndete: si tienes que jugar el palo, juega tu carta más alta que siga por debajo de la ganadora. Pierdes la baza y te quitas una carta peligrosa.",
        "En la primera baza nadie puede dar puntos: es un buen momento para soltar tu trébol más alto.",
        "Si no tienes la reina, sal con picas bajas. Quien la tenga puede verse obligado a jugarla, y tú estás a salvo por debajo.",
        "Mira los puntos que lleva cada jugador en la mano (el número pequeño junto a su total). Si uno tiene todos los puntos, llévate un corazón para frenar su luna.",
        "¿Aprendiendo? Pulsa Enséñame: Hops marca las cartas que conviene pasar o jugar y explica por qué. Las partidas con ayuda son de práctica y no cuentan como victorias.",
        "Activa el aspecto clásico para jugar en un tapete verde, con cartas blancas, ventana de puntos gris y las cartas rebotando cuando ganas.",
      ],
      faq: [
        ["¿Cómo se juega a Corazones?", "Cada jugador recibe 13 cartas, pasa 3 y luego juega una carta por baza, siguiendo el palo que salió si puede. Cada corazón que ganas vale 1 punto y la reina de picas 13. Cuando alguien llega a 100, gana el que tenga menos puntos."],
        ["¿Qué es disparar a la luna?", "Si te llevas los 13 corazones y la reina de picas en una mano, disparas a la luna: sumas 0 en esa mano y cada uno de los demás suma 26."],
        ["¿Cuánto vale la reina de picas?", "13 puntos, lo mismo que todos los corazones juntos. Por eso casi todos la pasan o la tiran en una baza que no pueden ganar."],
        ["¿Cuándo se puede salir con corazones?", "Solo cuando los corazones están rotos, es decir, cuando alguien ya ha jugado un corazón en una baza anterior. Si solo te quedan corazones, puedes salir con uno."],
        ["¿Qué es el reparto del día?", "Cada día todos reciben las mismas cartas y los mismos pases. El par son los puntos que se lleva Hops jugando en tu lugar; iguálalo o mejóralo para batir el par."],
        ["¿Puedo jugar a Corazones online con amigos?", "Sí. Elige En línea, luego Jugar con un amigo, escoge 2, 3 o 4 jugadores y envía el enlace. Hops y sus amigos ocupan los asientos libres y la mesa comprueba cada jugada."],
      ],
    },
    spades: {
      intro:
        "Juega a Spades gratis online en pareja con Hops la rana contra Pip y Shelly. Apuesta cuántas bazas harás, sigue el palo y fálla con picas, que ganan a cualquier otro palo. Cumple la apuesta de tu equipo para sumar 10 puntos por baza, evita las bazas de más (sobras) o apuesta Nil y no hagas ninguna. Gana el primer equipo que llega a 500, o a 250 en la partida corta. Elige Fácil, Medio o Difícil, prueba el reparto del día o juega a Spades online con amigos.",
      howTo: [
        "Cada jugador recibe 13 cartas. Tú estás abajo y Hops, tu pareja, enfrente; Pip y Shelly forman el otro equipo.",
        "Apuesta cuántas bazas crees que ganarás, de 1 a 13, o Nil si crees que no harás ninguna. Tu apuesta y la de Hops suman el contrato de tu equipo.",
        "Sale el jugador a la izquierda del que reparte. Sigue el palo que se jugó si puedes; si no, juega cualquier carta, incluida una pica para fallar.",
        "Gana la baza la pica más alta o, si nadie jugó picas, la carta más alta del palo de salida. No se puede salir con picas hasta que alguien haya jugado una sobre otro palo.",
        "Si cumples el contrato sumas 10 puntos por baza apostada, más 1 punto por cada baza de más (una sobra). Si no lo cumples, pierdes 10 puntos por baza apostada. Cada 10 sobras restan 100 puntos.",
        "Un Nil vale 100 puntos si ese jugador no hace ninguna baza y resta 100 si hace alguna. El Nil a ciegas, apostado sin mirar las cartas, vale 200 y solo se permite si tu equipo pierde por 100 o más.",
      ],
      tips: [
        "Cuenta las bazas seguras: ases, reyes protegidos (con otra carta del palo) y picas altas. Suma una por un palo largo de picas y apuesta un poco por debajo, nunca por encima.",
        "Fíjate en la apuesta de Hops. Si apuesta alto, tu equipo necesita menos bazas tuyas; si apuesta Nil, gana tú las bazas que a él le podrían caer.",
        "¿Tienes pocas cartas de un palo? Cuando se te acaben podrás fallar con una pica pequeña. Tener una o dos cartas de un palo vale una baza si te sobran picas.",
        "No acumules sobras que no necesitas. Cuando el contrato esté asegurado, juega bajo y deja que el otro equipo gane bazas.",
        "Haz fallar al rival: cuando necesite todas las bazas, guarda tus cartas altas y falla sus cartas ganadoras.",
        "¿Vas a apostar Nil? Funciona mejor sin ases ni reyes, con pocas picas y cartas bajas en todos los palos. Descarta tus cartas más altas siempre que no puedas seguir el palo.",
        "¿Aprendiendo? Pulsa Enséñame: Hops te sugiere una apuesta o ilumina la carta que conviene jugar y te dice por qué en una línea. Las partidas con ayuda son de práctica y no cuentan como victorias.",
        "Activa el aspecto clásico para jugar en un tapete verde con cartas blancas y una ventana de puntos gris.",
      ],
      faq: [
        ["¿Cómo se juega a Spades?", "Cuatro jugadores en dos parejas apuestan cuántas bazas harán. Luego se juegan 13 bazas siguiendo el palo cuando se puede; las picas siempre son triunfo. Cumple la apuesta de tu equipo y sumas 10 puntos por baza. Gana el primer equipo que llega a 500 puntos."],
        ["¿Cómo se puntúa en Spades?", "El equipo que cumple su apuesta suma 10 puntos por baza apostada y 1 punto por cada baza de más. El que no llega pierde 10 puntos por baza apostada. El Nil vale +100 o −100 y el Nil a ciegas +200 o −200."],
        ["¿Qué son las sobras en Spades?", "Las sobras son las bazas que un equipo hace por encima de su apuesta. Cada una vale 1 punto, pero cada 10 sobras restan 100 puntos, así que buscarlas casi nunca compensa."],
        ["¿Cuándo se puede salir con picas?", "Solo cuando las picas están rotas, es decir, cuando alguien ha jugado una pica sobre otro palo porque no podía seguirlo. Si solo tienes picas, puedes salir con una igualmente."],
        ["¿Qué es el reparto del día?", "Cada día todo el mundo recibe el mismo reparto de Spades y juega una mano con Hops. El par es la puntuación que consigue el equipo de Hops jugando en tu asiento; iguálalo o supéralo."],
        ["¿Puedo jugar a Spades online con amigos?", "Sí. Elige En línea, luego Jugar con un amigo, y envía el enlace. Si sois dos, jugáis uno contra otro con los amigos de Hops como pareja; con cuatro, dos contra dos. Hops y sus amigos ocupan los asientos libres. Partida rápida te busca otro jugador."],
      ],
    },
    pyramid: {
      intro:
        "Juega gratis online al Solitario Pirámide: 28 cartas boca arriba forman una pirámide de siete filas y la despejas quitando parejas de cartas descubiertas que sumen 13. Los reyes valen 13 por sí solos. Cada reparto se ha comprobado con un solucionador y se puede ganar. Elige Fácil, Medio o Difícil (cuántas veces puedes recorrer el mazo), juega el reparto del día o activa el aspecto clásico.",
      howTo: [
        "Quita dos cartas descubiertas que sumen 13. El as vale 1, la J 11 y la Q 12, así que las parejas son A+Q, 2+J, 3+10, 4+9, 5+8 y 6+7. El rey vale 13 solo: tócalo y desaparece.",
        "Una carta de la pirámide está descubierta cuando no tiene ninguna carta encima. Las cartas tapadas se ven más oscuras, así sabes de un vistazo cuáles se pueden jugar.",
        "Toca una carta y luego su pareja, o arrastra una sobre la otra. En Fácil se iluminan las parejas de la carta que elegiste.",
        "Toca el mazo para pasar una carta al montón de al lado. La carta de arriba del montón también se juega: júntala con una carta de la pirámide, o sola si es un rey.",
        "Cuando se acabe el mazo, toca el mazo vacío para dar la vuelta al montón y recorrerlo otra vez: las veces que quieras en Fácil, dos en Medio y en el reparto del día, una en Difícil. La insignia del mazo muestra cuántas te quedan.",
        "Despeja las 28 cartas de la pirámide para ganar. Las cartas que queden en el mazo no importan.",
      ],
      tips: [
        "Primero junta cartas dentro de la pirámide. Las del montón vuelven en la siguiente vuelta; las de la pirámide solo se van cuando las emparejas.",
        "Trabaja de abajo arriba: cada carta baja tapa dos de encima, así que despejar las filas de abajo abre más cartas.",
        "Antes de quitar una pareja, mira qué descubre. Si hay dos posibles, elige la que libera más cartas o las que necesitas.",
        "Cuidado con dos cartas de la misma pareja que se tapan entre sí, como un 4 sobre su único 9. Necesitarás los otros 4 y 9 para ellas, así que no los gastes en otra parte.",
        "En Medio y Difícil, usa la carta del montón cuando encaje: si ya no te quedan vueltas, no volverá.",
        "¿Atascado? Pulsa Enséñame: Hops le pide al solucionador una jugada que mantenga el reparto ganable, la ilumina y te dice por qué en una línea. Si ya no hay forma de ganar, te dice que deshagas algunas jugadas.",
        "Activa el aspecto clásico para jugar en tapete verde con cartas blancas y las cartas rebotando cuando despejas la pirámide.",
      ],
      faq: [
        ["¿Cómo se juega al Solitario Pirámide?", "Quita parejas de cartas descubiertas que sumen 13 (as 1, J 11, Q 12); los reyes se van solos. Saca cartas del mazo cuando necesites nuevas parejas y despeja las 28 cartas de la pirámide para ganar."],
        ["¿Qué cartas suman 13 en el Solitario Pirámide?", "As y Q, 2 y J, 3 y 10, 4 y 9, 5 y 8, 6 y 7. El rey vale 13 por sí solo."],
        ["¿Se pueden ganar todas las partidas del Solitario Pirámide?", "No, muchos repartos al azar no tienen solución. En GameLake cada reparto se ha comprobado con un solucionador según las reglas de su nivel, así que todos se pueden ganar."],
        ["¿Cuántas veces puedo recorrer el mazo?", "Las que quieras en Fácil, dos veces en Medio y en el reparto del día, y una vez en Difícil."],
        ["¿Qué es la Pirámide del día?", "Cada día todos reciben el mismo reparto, con las reglas de Medio. Despéjala para mantener tu racha diaria y comparar tu tiempo con amigos."],
        ["¿El Solitario Pirámide es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin registro."],
      ],
    },
  },
};

export default es;
