import type { GuideSet } from "./types";

const es: GuideSet = {
  labels: { howToPlay: "Cómo se juega", tips: "Consejos para ganar", faq: "Preguntas frecuentes", controls: "Controles", modes: "Modos" },
  games: {
    minesweeper: {
      intro:
        "El Buscaminas de siempre, rehecho para el móvil: despeja el lago sin despertar a los peces globo escondidos bajo los nenúfares. Todos los tableros se resuelven solo con lógica, así que nunca tendrás que adivinar.",
      howTo: [
        "Toca cualquier nenúfar para cavar. El primer toque siempre es seguro y casi siempre abre una buena zona de agua.",
        "Cada número indica cuántos peces globo tocan esa casilla, contando también las diagonales.",
        "Cuando tengas claro que un nenúfar esconde un pez globo, mantenlo pulsado (o cambia al modo Bandera) para marcarlo.",
        "Abre todos los nenúfares seguros para despejar el lago. Si tocas un pez globo, se acaba la partida.",
        "Elige Fácil (9×9, 10 peces globo), Medio (14×10, 24) o Difícil (18×12, 42), o juega el lago Diario, que es el mismo para todo el mundo.",
      ],
      tips: [
        "Empieza por los bordes del agua abierta: un 1 que solo toca un nenúfar cerrado significa que ahí hay un pez globo.",
        "Si un número ya tiene todos sus peces globo marcados con bandera, el resto de nenúfares a su alrededor son seguros.",
        "Fíjate en los patrones 1-2-1 y 1-2-2-1 junto a las paredes: siempre se resuelven de la misma forma.",
        "¿Atascado? El botón Pista te señala un nenúfar que puedes deducir sin riesgo, y el salvavidas te rescata una vez por partida.",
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
        "Cada número equivocado te quita una vida, y tienes tres. Las pistas te explican el siguiente paso lógico en lugar de darte la respuesta sin más.",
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
      ],
      faq: [
        ["¿La sopa de letras es gratis?", "Sí, se juega gratis en el navegador y sin descargas. Cada partida genera una sopa de letras nueva, y también hay una Diaria."],
        ["¿Qué temas hay?", "Cada sopa de letras tiene un tema, por ejemplo la vida en el lago, animales, frutas, el tiempo o deportes, con palabras en tu idioma."],
        ["¿Puedo jugar en el móvil?", "Sí. Está pensada para pantallas táctiles: desliza el dedo sobre una palabra o toca su primera y su última letra."],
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
        "Tres en raya en un tablero de bambú: juega contra Hop, la rana, en tres niveles, o pasa el móvil y juega contra un amigo en la misma pantalla.",
      howTo: [
        "Tú eres la X de bambú y Hop juega con los aros naranjas. Por turnos, cada uno coloca una ficha en una casilla vacía.",
        "Consigue tres fichas tuyas en línea (en horizontal, en vertical o en diagonal) para ganar.",
        "Si se llenan las nueve casillas sin que nadie haga tres en raya, la partida acaba en empate.",
        "Elige Fácil, Medio o Difícil contra Hop, o 2 jugadores para jugar contra un amigo en el mismo dispositivo.",
      ],
      tips: [
        "Si puedes, ocupa el centro en tu primer movimiento: forma parte de cuatro líneas posibles.",
        "Si no puedes ocupar el centro, quédate con una esquina, no un lateral.",
        "Antes de ir a por tu línea, comprueba siempre si Hop está a punto de hacer tres en raya.",
        "Prepara una doble amenaza: dos líneas a las que solo les falte una ficha. Hop solo podrá bloquear una.",
      ],
      faq: [
        ["¿Se puede ganar a Hop en Difícil?", "En Difícil Hop juega a la perfección, así que lo mejor que puedes sacar es un empate. En Fácil y Medio comete errores que puedes aprovechar."],
        ["¿Puedo jugar con un amigo?", "Sí. Elige 2 jugadores y juega por turnos con tu amigo en el mismo móvil u ordenador."],
        ["¿El tres en raya es gratis?", "Sí, se juega gratis en el navegador y sin descargas."],
      ],
    },
    connect4: {
      intro:
        "Conecta 4 gratis online contra Hop, la rana, o contra un amigo. Suelta tus fichas, bloquea a tu rival y sé el primero en alinear cuatro en raya.",
      howTo: [
        "Toca una columna para soltar una ficha. Caerá hasta el hueco libre más bajo.",
        "Tú juegas con las fichas verdes y Hop con las naranjas. Por turnos, una ficha cada uno.",
        "Conecta cuatro fichas tuyas en línea, en horizontal, en vertical o en diagonal, para ganar.",
        "Si el tablero se llena sin que nadie haga cuatro en raya, es empate. Elige Fácil, Medio o Difícil, o 2 jugadores en el mismo dispositivo.",
      ],
      tips: [
        "Juega en la columna central al principio: forma parte de más líneas posibles que ninguna otra.",
        "Antes de cada jugada, mira si Hop puede ganar en su próximo turno y bloquéalo.",
        "Busca amenazas apiladas una encima de otra: si necesitas dos huecos de la misma columna, tu rival puede verse obligado a regalarte el segundo.",
        "Evita soltar una ficha justo debajo de una casilla que tu rival necesita.",
      ],
      faq: [
        ["¿Qué nivel tiene Hop?", "En Fácil calcula un par de jugadas por adelantado, en Medio cuatro y en Difícil seis, lo que supone un auténtico reto."],
        ["¿Puedo jugar a Conecta 4 con dos jugadores?", "Sí. Elige 2 jugadores y pasa el dispositivo al otro jugador en cada turno."],
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil o del ordenador, sin descargas."],
      ],
    },
    chess: {
      intro:
        "Juega al ajedrez online gratis contra Hop en tres niveles de fuerza, o contra un amigo en la misma pantalla. Con todas las reglas, incluidos el enroque, la captura al paso y la coronación.",
      howTo: [
        "Juegas con blancas y mueves primero. Toca una pieza para ver sus movimientos legales y luego toca una casilla resaltada para moverla.",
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
      ],
      faq: [
        ["¿Puedo jugar al ajedrez contra la computadora?", "Sí. Hop juega en Fácil, Medio y Difícil. En Difícil calcula más profundo y no te deja deshacer jugadas."],
        ["¿Pueden jugar dos personas en el mismo dispositivo?", "Sí. Elige 2 jugadores y el tablero se comparte en una misma pantalla."],
        ["¿Este juego de ajedrez es gratis?", "Sí. Se juega gratis en el navegador, sin descargas y sin cuenta."],
      ],
    },
  },
};

export default es;
