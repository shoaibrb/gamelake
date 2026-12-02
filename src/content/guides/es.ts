import type { GuideSet } from "./types";

const es: GuideSet = {
  labels: { howToPlay: "Cómo se juega", tips: "Consejos para ganar", faq: "Preguntas frecuentes", controls: "Controles", modes: "Modos" },
  games: {
    starbattle: {
      intro:
        "Juega gratis a Star Battle online: un juego de lógica en el que cada fila, cada columna y cada color tiene exactamente una estrella, y ninguna toca a otra. Fácil 6×6, Medio 8×8, Difícil 10×10 y un puzle diario nuevo cada día, todos con solución por lógica.",
      howTo: [
        "Pon una estrella en cada fila, cada columna y cada zona de color.",
        "Las estrellas no pueden tocarse, ni siquiera en diagonal.",
        "Toca una casilla una vez para un punto (aquí no hay estrella) y dos para una estrella; arrastra para marcar una línea.",
        "Cuando colocas la última estrella sin romper ninguna regla, la vidriera se ilumina.",
      ],
      tips: [
        "Empieza por las zonas más pequeñas: un color con pocas casillas limita dónde va su estrella.",
        "Cada estrella descarta su fila, su columna, su color y las ocho casillas de alrededor: márcalas enseguida.",
        "Si dos colores solo caben en las mismas dos filas, ningún otro color puede poner su estrella en ellas.",
        "¿Atascado? Toca a Hops para Enséñame: te muestra el siguiente paso y por qué.",
      ],
      faq: [
        ["¿Qué es Star Battle?", "Es un juego de lógica en cuadrícula dividida en zonas de color. Colocas estrellas para que cada fila, columna y zona tenga una y ninguna toque a otra."],
        ["¿Es igual que el juego de las reinas?", "Sigue las mismas reglas que los populares puzles de reinas: una por fila, columna y zona, sin tocarse. Aquí se llama Star Battle, su nombre original."],
        ["¿Hay que adivinar?", "No. Cada puzle tiene una sola solución, comprobada con un solucionador que solo usa lógica."],
        ["¿Hay un puzle diario?", "Sí. Cada día a medianoche sale un nuevo puzle de 8×8, el mismo para todos."],
        ["¿Para qué sirven los puntos?", "Un punto marca una casilla donde no puede ir una estrella. Marcar las casillas descartadas es la forma más rápida de ver dónde tiene que ir la siguiente."],
      ],
    },
    wordhive: {
      intro:
        "Juega gratis a Colmena de palabras: siete letras en un panal y tienes que formar todas las palabras que puedas, siempre con la letra dorada del centro. Una colmena del día nueva cada día y todas las de práctica que quieras.",
      howTo: [
        "Toca las letras (o escríbelas) para formar una palabra de 4 letras o más y pulsa Enviar.",
        "Cada palabra lleva la letra dorada del centro; las demás se pueden repetir.",
        "Las de 4 letras valen 1 punto, las más largas un punto por letra, y una palabra con las siete letras suma 7 más.",
        "Sube de rango de Recién llegada a Reina de la colmena. Al llegar a Abeja obrera completas la colmena y puedes seguir.",
      ],
      tips: [
        "Busca terminaciones frecuentes como -AR, -ER, -ADO o -ERO con las letras de la colmena.",
        "Mezcla las letras de fuera: otro orden te enseña palabras que no veías.",
        "Busca pronto la palabra con las siete letras: es la que más vale.",
        "Toca a Hops para Enséñame y te da las dos primeras letras y la longitud de una palabra pendiente.",
      ],
      faq: [
        ["¿Cómo se juega?", "Forma palabras con las siete letras del panal. Cada palabra necesita al menos 4 letras y la letra del centro."],
        ["¿Es como el juego Spelling Bee?", "Sigue la misma idea que los populares juegos de palabras tipo spelling bee: siete letras, una obligatoria en el centro y rangos según tu puntuación."],
        ["¿Qué palabras valen?", "Palabras comunes del diccionario. Las tildes no cuentan, pero la Ñ es una letra propia. No valen nombres ni abreviaturas."],
        ["¿Es gratis?", "Sí. Juega gratis en el navegador con una colmena nueva cada día."],
        ["¿Qué es un pangrama?", "Una palabra que usa las siete letras de la colmena al menos una vez. Cada colmena tiene al menos uno y vale 7 puntos extra."],
      ],
    },
    tangram: {
      intro:
        "Juega gratis al tangram online: llena cada figura con las siete piezas clásicas, dos triángulos grandes, uno mediano, dos pequeños, un cuadrado y un paralelogramo. Cientos de figuras, tres niveles y un tangram del día nuevo cada día.",
      howTo: [
        "Arrastra las siete piezas de la bandeja a la figura oscura.",
        "Toca una pieza para girarla un octavo de vuelta; Voltear da la vuelta al paralelogramo.",
        "Las piezas se ajustan a las esquinas cuando están cerca.",
        "La figura está resuelta cuando queda llena del todo y nada sobresale.",
      ],
      tips: [
        "Coloca primero los dos triángulos grandes: cubren la mitad de cualquier figura.",
        "Fíjate en las esquinas de 45°: solo un triángulo o el paralelogramo las llenan.",
        "Deja el cuadrado y los triángulos pequeños para los últimos huecos.",
        "En Fácil las líneas dentro de la figura te muestran dónde va cada pieza.",
      ],
      faq: [
        ["¿Cuáles son las siete piezas del tangram?", "Dos triángulos grandes, uno mediano, dos pequeños, un cuadrado y un paralelogramo, todos cortados de un mismo cuadrado."],
        ["¿Hay que usar las siete piezas?", "Sí. Cada figura usa las siete piezas sin que se solapen."],
        ["¿Hay una sola solución?", "A veces hay varias. Cualquier forma de llenar la figura exactamente vale."],
        ["¿Es bueno para niños?", "Sí. Ayuda a entender las formas y el espacio, y en Fácil se ven las líneas de ayuda."],
        ["¿Qué es el tangram?", "Un rompecabezas chino: un cuadrado cortado en siete piezas planas que colocas, sin superponerlas, para rellenar una figura. GameLake tiene más de 500 figuras y un tangram Diario igual para todos."],
        ["¿Qué cambia entre Fácil, Medio y Difícil?", "Fácil dibuja las uniones dentro de la figura, Medio las oculta y Difícil además gira las piezas en la bandeja, así que tienes que encontrar el ángulo de cada una."],
      ],
    },
    spotdiff: {
      intro:
        "Juega gratis a Encuentra las diferencias: dos imágenes parecen iguales, pero algunas cosas cambian. Toca cada diferencia en cualquiera de las dos para pasar el nivel. Los niveles nunca se repiten y se juegan en el estilo que lleves: Tiras cómicas, Taller de acuarela o Diorama de plastilina.",
      howTo: [
        "Mira de una imagen a la otra. Puede faltar algo, cambiar de color o de forma, ser más grande o más pequeño, estar movido, mirar al otro lado o haber más o menos de algo.",
        "Toca la diferencia en cualquiera de las imágenes. Un círculo la marca en las dos y los puntos de abajo cuentan las que quedan.",
        "Un toque equivocado suma 5 segundos, así que mira antes de tocar. Encuéntralas todas para terminar el nivel.",
        "Fácil tiene 5 diferencias grandes, Normal 7 y Difícil 9 más pequeñas y sutiles. El reto diario es una imagen Normal para todos, un intento al día.",
      ],
      tips: [
        "Ve por franjas: compara la parte de arriba, luego el centro y luego la de abajo, objeto por objeto.",
        "Primero los colores, luego cuenta cosas (libros, flores, velas) y después mira hacia dónde miran.",
        "En Difícil busca cambios pequeños: un color parecido, algo un poco más pequeño, un libro menos.",
        "¿Atascado? Toca a Hops: rodea la zona donde se esconde una diferencia. Esa partida no entra en la clasificación.",
      ],
      faq: [
        ["¿Cómo se juega a encontrar las diferencias?", "Compara dos imágenes casi iguales y toca cada lugar donde no coinciden. Encuéntralas todas para terminar; un toque equivocado suma 5 segundos."],
        ["¿Cuántas diferencias hay?", "Fácil tiene 5, Normal 7 y Difícil 9. La imagen diaria tiene 7."],
        ["¿Se repiten los niveles?", "No. Cada nivel tiene su propia escena y sus propias diferencias: el nivel 12 es igual para todos, pero nunca igual al 13."],
        ["¿Cómo desbloqueo los otros estilos?", "Tiras cómicas es gratis. Taller de acuarela se abre en el nivel 10 y Diorama de plastilina en el 20; elígelos en la tarjeta de inicio o en Perfil › Premios."],
        ["¿Puedo jugar con amigos?", "Sí. Online, de 2 a 4 jugadores comparten una imagen: quien toca primero una diferencia se la lleva y un toque equivocado te congela 2 segundos. Gana quien encuentre más."],
      ],
    },
    hidden: {"intro": "Juega gratis a objetos ocultos online: una imagen llena de cosas y una lista de lo que hay que encontrar. Haz zoom, mira en las estanterías y debajo de las mesas, y toca cada cosa al verla. Los niveles nunca se repiten y se juegan en tres estilos que desbloqueas.", "howTo": ["Elige la dificultad: Fácil esconde 6 cosas, Normal 8 y Difícil 10, más pequeñas y escondidas.", "Mira la lista y busca en la imagen. Pellizca o usa la rueda para hacer zoom y arrastra para moverte; el minimapa muestra dónde estás.", "Toca cada cosa al verla. Se tacha de la lista y se marca en la imagen.", "Un toque fallido suma 5 segundos a tu tiempo. Encuentra todo para terminar el nivel."], "tips": ["Recorre cada estante, mostrador y suelo de izquierda a derecha en vez de mirar en todas partes a la vez.", "Busca la forma, no el color: las cosas pueden ser de cualquier color.", "Algo puede estar detrás de otra cosa: si está medio tapado, casi siempre se ve la parte de arriba.", "¿Te atascas? Toca a Hops: rodea la zona donde está una cosa, y el nivel pasa a ser de práctica."], "faq": [["¿Es gratis este juego de objetos ocultos?", "Sí. Todos los niveles, la imagen del día y el modo online son gratis y sin descargas."], ["¿Se repiten los niveles?", "No. Cada nivel se crea en una de 30 escenas, con otro desorden y otras cosas que encontrar."], ["¿Puedo jugar con amigos?", "Sí. Online, de 2 a 4 personas buscan en la misma imagen; quien toca primero se lleva la cosa y un fallo te congela 2 segundos."], ["¿Cómo desbloqueo los otros estilos?", "Mercado de pegatinas es gratis; Tienda de curiosidades se abre en el nivel 10 y Dibujos a lápiz en el 20."]]},
    applegame: {
      intro:
        "Juega gratis al Juego de las Manzanas: arrastra un recuadro sobre manzanas cuyos números sumen exactamente 10 y saldrán de la caja. Tienes 2 minutos para recoger todas las que puedas de una caja de 170.",
      howTo: [
        "Pulsa en la caja y arrastra para dibujar un recuadro. Cuenta cada manzana cuyo centro quede dentro.",
        "Si los números del recuadro suman exactamente 10, las manzanas salen y cada una vale un punto. Cualquier otra suma no hace nada.",
        "Un recuadro puede tener dos manzanas o diez: 1 + 9, 2 + 3 + 5 y 1 + 1 + 2 + 2 + 4 valen. Los huecos vacíos no cuentan.",
        "Clásico te da 2 minutos. Tranquilo no tiene reloj y acaba cuando ningún recuadro suma 10. El reto diario es la misma caja para todos, con manzanas doradas que valen doble.",
      ],
      tips: [
        "Los recuadros grandes con muchos números pequeños son los que más valen: hazlos mientras los números pequeños sigan juntos.",
        "Deja para el final las parejas fáciles (9 + 1, 8 + 2); casi nunca estorban.",
        "Al quitar manzanas se abren huecos, y un recuadro puede cruzar un hueco para unir manzanas que estaban lejos.",
        "Toca a Hops para usar Enséñame: rodea un recuadro que suma 10 y te dice la suma.",
      ],
      faq: [
        ["¿Cómo se juega al juego de las manzanas?", "Arrastra un recuadro sobre manzanas para que sus números sumen exactamente 10. Esas manzanas desaparecen y cada una suma un punto. Consigue todas las que puedas en 2 minutos."],
        ["¿Qué es una buena puntuación?", "60 manzanas dan una estrella, 90 dos y 120 tres. Vaciar la caja entera es muy raro."],
        ["¿Puede un recuadro pasar por huecos vacíos?", "Sí. Solo se suman las manzanas que siguen dentro, así que un recuadro puede cruzar huecos."],
        ["¿Puedo jugar contra un amigo?", "Sí. Reta a un amigo online: los dos tenéis la misma caja y gana quien recoja más manzanas en 2 minutos."],
      ],
    },
    reaction: {
      intro:
        "Mide tu tiempo de reacción gratis: espera a que la pantalla pase de rojo a verde y toca lo más rápido que puedas. Tras cinco intentos verás tu tiempo de reacción medio en milisegundos. La mayoría de la gente queda entre 200 y 300 ms.",
      howTo: [
        "Toca para empezar. La pantalla se pone roja: quédate quieto y espera.",
        "Tras una espera al azar se pone verde. Toca (o pulsa una tecla) en cuanto lo veas.",
        "Si tocas mientras sigue en rojo, ese intento cuenta como demasiado pronto. Cinco intentos forman una prueba y tu media es el resultado.",
        "Elige la prueba al empezar: Vista (de rojo a verde), Sonido (toca al oír un pitido) o Puntería (toca un blanco que aparece en cualquier parte).",
      ],
      tips: [
        "Mira al centro de la pantalla, no a tu dedo, y deja el dedo justo encima del cristal.",
        "No intentes adivinar el momento: la espera cambia cada vez y tocar antes de tiempo te cuesta el intento.",
        "Un ordenador con ratón o teclado suele ser unos milisegundos más rápido que una pantalla táctil.",
        "Para casi todo el mundo el oído es más rápido que la vista. Prueba las dos y compara.",
      ],
      faq: [
        ["¿Cuál es un buen tiempo de reacción?", "En la prueba de Vista, menos de 200 ms es muy rápido, de 200 a 250 ms es rápido y la mayoría promedia entre 250 y 300 ms."],
        ["¿Por qué cambia mi tiempo en cada intento?", "Influyen la atención, el cansancio y el dispositivo. Por eso la prueba usa la media de cinco intentos y no el mejor."],
        ["¿Influye mi móvil en el resultado?", "Un poco. Las pantallas y los paneles táctiles añaden unos milisegundos. Compara tus tiempos en el mismo dispositivo."],
        ["¿Puedo competir con un amigo?", "Sí. Reta a un amigo online: los dos recibís las mismas cinco señales a la vez y ganan los toques más rápidos."],
      ],
    },
    wordtiles: {
      intro:
        "Juega gratis a Fichas de Letras: el clásico juego de palabras de tablero en el que formas palabras como en un crucigrama con siete fichas. Coloca tus fichas en una línea para que se unan a las palabras del tablero, ponlas en las casillas de color para doblar o triplicar una letra o la palabra entera, y usa las siete fichas en un turno para ganar 50 puntos extra. Juega contra Hops en Fácil, Normal o Difícil, pásate el móvil entre dos jugadores con las fichas ocultas, o juega en línea de 2 a 4 personas con un enlace. Cada palabra se comprueba con el diccionario del idioma de la página, y la bolsa se mezcla una sola vez al empezar, igual de justa para todos.",
      howTo: [
        "Elige el nivel de Hops, 2 jugadores en un dispositivo o En línea, y pulsa Jugar. Recibes siete fichas; la primera palabra debe cubrir la estrella del centro.",
        "Arrastra fichas del atril al tablero, o toca una ficha y luego una casilla. Toca una ficha del tablero para recogerla. Las fichas de un turno van en una fila o una columna, sin huecos.",
        "El botón de jugar muestra cuánto vale la jugada. Púlsalo: cada palabra nueva se comprueba y se puntúa, y tu atril se rellena desde la bolsa.",
        "¿Atascado? Cambia algunas fichas (si quedan al menos siete en la bolsa) o pasa. Cuando la bolsa se vacía y alguien usa su última ficha, la partida acaba y gana la puntuación más alta.",
      ],
      tips: [
        "El azul claro dobla la letra, el azul oscuro la triplica, el rosa claro dobla la palabra y el rosa fuerte la triplica. Pon tu letra más valiosa en una casilla de letra que forme dos palabras.",
        "Las palabras cortas pegadas a otra puntúan doble: cada ficha forma también una pequeña palabra cruzada.",
        "Mantén un buen equilibrio: unas tres vocales y cuatro consonantes. Cambia pronto un atril lleno de letras repetidas.",
        "No le abras al rival una casilla de palabra triple. Si tu jugada la deja a su alcance, busca un sitio más tranquilo.",
        "Usar las siete fichas suma 50 puntos extra, así que guarda letras comunes como E, A o S para formar una palabra de siete letras.",
      ],
      faq: [
        ["¿Cómo se juega a Fichas de Letras?", "Por turnos, forma palabras en un tablero de 15 × 15 con las siete fichas de tu atril. Las fichas van en una línea y deben unirse a las palabras que ya hay, la primera pasa por la estrella del centro y cada palabra debe estar en el diccionario. Las casillas de color multiplican los puntos y gana la puntuación más alta."],
        ["¿Para qué sirve la ficha en blanco?", "Hay dos en la bolsa. Una ficha en blanco puede ser la letra que elijas al colocarla, pero vale 0 puntos."],
        ["¿Cuándo termina la partida?", "Cuando la bolsa está vacía y alguien usa su última ficha: gana los puntos que quedan en los atriles de los demás y ellos los pierden. También acaba tras seis turnos seguidos sin puntos."],
        ["¿Qué palabras valen?", "Las de la lista de palabras del idioma de la página: palabras corrientes y sus formas habituales, de al menos dos letras. Sin nombres propios, abreviaturas ni palabrotas."],
        ["¿Puedo jugar en línea con amigos?", "Sí. Pulsa En línea en la tarjeta de inicio para crear una mesa y compartir el enlace, o usa la partida rápida. De 2 a 4 personas, 90 segundos por turno; si se acaba el tiempo pasas, y Hops ocupa los asientos vacíos."],
        ["¿Es gratis?", "Sí, gratis en móvil y ordenador, sin cuenta ni descarga."],
      ],
    },
    wordchain: {
      intro:
        "Juega gratis a la cadena de palabras: di una palabra que empiece por la última letra de la anterior, sin repetir y en menos de 15 segundos. Juega contra Hops en Fácil, Normal o Difícil, pasa el móvil entre 2 y 4 jugadores o prueba el reto diario: una palabra inicial para todos y 60 segundos para hacer la cadena más larga.",
      howTo: [
        "Elige el nivel de Hops, o el número de jugadores en el mismo dispositivo, y pulsa Jugar.",
        "Escribe una palabra que empiece por la letra en rojo al final de la última palabra y pulsa Intro.",
        "Hops (o el siguiente jugador) responde con una palabra que empieza por tu última letra, y así sucesivamente.",
        "Si se acaba el tiempo, te rindes o dejas al otro sin palabra, la cadena termina. Las palabras largas dan sellos más grandes.",
      ],
      tips: [
        "Termina en letras con las que empiezan pocas palabras, como x o z. Hops también tiene solo 15 segundos.",
        "Ten preparadas palabras seguras para letras comunes como a y o, para no quedarte en blanco.",
        "Las palabras largas dan más puntos, pero una corta que termina en una letra difícil puede ganar la partida.",
        "En Difícil, Hops puede jugar una palabra trampa a la que casi nada sigue. Piensa dónde lo dejas con tu palabra.",
      ],
      faq: [
        ["¿Qué palabras valen?", "Las palabras del diccionario del juego con al menos tres letras. Los nombres propios y las repeticiones no cuentan."],
        ["¿Importan las tildes?", "No. La é cuenta como e, así que tras «café» vale una palabra que empiece por e."],
        ["¿Qué es una palabra trampa?", "Una palabra a la que no sigue ninguna del diccionario. En Fácil y Normal no se aceptan para que el juego sea justo; en Difícil se pueden jugar."],
        ["¿Hay reto diario?", "Sí. Cada día todos tienen la misma palabra inicial y encadenas solo durante 60 segundos. Tus puntos van a la clasificación diaria."],
        ["¿Puedo jugar a la cadena de palabras online con amigos?", "Sí. Pulsa En línea en la tarjeta de inicio para crear una mesa y mandar el enlace a tus amigos, o usa Partida rápida para jugar con alguien que juegue en tu idioma. Juegan de 2 a 4 personas por turnos; si se te acaba el tiempo o te rindes, quedas fuera, y gana el último que queda. Hops ocupa los asientos libres."],
      ],
    },
    arrowwords: {
      intro:
        "Juega gratis a los autodefinidos online: las definiciones están dentro de la cuadrícula, y cada casilla de definición señala con una flecha la palabra que define, en horizontal o en vertical. Elige Fácil, Medio o Difícil (cuadrículas de 9, 11 y 13 casillas), haz el autodefinido del día, el mismo para todos, o reta a un amigo: los dos recibís la misma cuadrícula y gana quien la llene antes sin fallos. Sin cuenta, sin descargas, en el móvil o el ordenador.",
      howTo: [
        "Toca una casilla azul (una definición) o cualquier casilla blanca para elegir una palabra. La flecha indica dónde empieza la palabra y hacia dónde va: → horizontal, ↓ vertical.",
        "Escribe la respuesta con el teclado. Las casillas de la palabra se ponen amarillas y el cursor avanza solo después de cada letra.",
        "Toca otra vez la misma casilla, o pulsa Espacio, para pasar de la palabra horizontal a la vertical que se cruzan ahí. Tab salta a la palabra siguiente.",
        "Llena todas las casillas. Cuando la cuadrícula está llena, el juego la revisa: las letras mal se tachan en rojo y una cuadrícula sin fallos está resuelta.",
      ],
      tips: [
        "Empieza por las palabras cortas: las respuestas de dos o tres letras dan letras a las palabras largas que las cruzan.",
        "Se escribe sin tildes, pero la Ñ tiene su propia casilla: AÑO se escribe con Ñ.",
        "En el ordenador, Comprobar tacha las letras mal sin revelar nada. Úsalo antes de atascarte del todo.",
        "¿Sigues atascado? Toca la cara de Hops y escribirá una letra correcta. El autodefinido cuenta entonces como práctica.",
      ],
      faq: [
        ["¿Cómo se juega a los autodefinidos?", "Elige una definición, sigue su flecha y escribe la palabra en las casillas que señala. Las palabras se cruzan como en un crucigrama, así que cada respuesta ayuda con las demás. Llena todas las casillas sin fallos para terminar."],
        ["¿En qué se diferencia de un crucigrama?", "En el crucigrama las definiciones van numeradas en una lista junto a la cuadrícula. En el autodefinido están dentro de la cuadrícula, y una flecha indica la palabra de cada una."],
        ["¿Es gratis?", "Sí. Todos los autodefinidos son gratis, sin cuenta ni descargas, en el móvil y en el ordenador."],
        ["¿Hay un autodefinido nuevo cada día?", "Sí. Cada día todos reciben el mismo de 9 × 9. Tienes un intento, y terminarlo mantiene tu racha diaria."],
        ["¿Cómo funciona el desafío con un amigo?", "Elige Desafío, manda el enlace o usa la partida rápida. Los dos recibís la misma cuadrícula a la vez y gana quien la llene antes sin fallos."],
      ],
    },
    guessfootballer: {
      intro:
        "Juega gratis a Adivina el Jugador: un juego diario de fútbol en el que un futbolista misterioso te espera en una ficha de ojeador y tienes 8 intentos para encontrarlo. Cada nombre que pruebas te da cinco pistas: país, liga, club, posición y año de nacimiento. Verde es igual, ámbar es cerca y las flechas dicen si el misterioso es más joven o mayor. Cada día sale un jugador nuevo para todos, el modo ilimitado te deja seguir y JUGAR UN PARTIDO te enfrenta a un rival que busca al mismo jugador: gana quien use menos intentos.",
      howTo: [
        "Escribe el nombre de un futbolista y elígelo de la lista. Solo están los jugadores de clubes de la Premier League, LaLiga, la Serie A, la Bundesliga y la Ligue 1.",
        "Lee las cinco casillas. Verde con un ✓ es acierto. Ámbar es cerca: misma confederación, nacido con 2 años de diferencia o un club en el que jugó el misterioso.",
        "La casilla del año lleva una flecha: arriba, el misterioso nació después; abajo, antes.",
        "Tienes 8 intentos. Hops te da dos pistas al día: primero el dorsal y luego la primera letra del nombre de su camiseta. Un diario con pistas cuenta como práctica.",
      ],
      tips: [
        "Empieza por un jugador famoso de una gran liga: un solo intento puede darte la liga, la posición y la edad aproximada.",
        "Cuando la liga esté en verde, prueba jugadores de esa liga de clubes distintos y fíjate en la casilla del club: ámbar significa que jugó allí.",
        "La posición acierta o falla, así que elige intentos que también comprueben la posición que dudas.",
        "En un partido el tiempo solo cuenta si los dos lo encontráis en los mismos intentos: piensa antes de cada nombre.",
      ],
      faq: [
        ["¿Cómo se juega a Adivina el Jugador?", "Escribe cualquier futbolista de las cinco grandes ligas europeas y el juego te muestra lo cerca que está del misterioso: país, liga, club, posición y año de nacimiento. Encuéntralo en 8 intentos."],
        ["¿De dónde sale la lista de jugadores?", "De Wikidata, la base de conocimiento libre: más de 2.000 jugadores con club actual en las cinco grandes ligas, de más a menos conocidos."],
        ["¿Es gratis y quién es mi rival?", "Es gratis en móvil y ordenador, sin descargas. JUGAR UN PARTIDO te encuentra un rival en segundos y Jugar con un amigo te da un código para enviar."],
      ],
    },
    footballbingo: {
      intro:
        "Juega gratis al Bingo de Fútbol: cada 7 segundos sale un cromo de futbolista y tienes que pegarlo en una página de álbum de 16 huecos. Cada hueco pide algo: un club en el que ha jugado, su país, la liga en la que juega ahora, su posición, la década en que nació o un título como el Mundial o la Champions. Completa la página antes de perder tus 3 vidas. Cada día hay una página nueva para todos, y JUGAR UNA PARTIDA te enfrenta a un rival con la misma página y el mismo sobre.",
      howTo: [
        "Abre el sobre. El marcador LED muestra el cromo que sale, su reloj de 7 segundos y cuántos de los 24 cromos han salido.",
        "Arrastra el cromo a un hueco donde encaje o toca el hueco. Un club cuenta si juega ahí ahora o jugó antes; la liga es la de ahora.",
        "Un hueco equivocado rompe una de tus 3 vidas. Si tardas, el cromo vuelve al fondo del sobre; la segunda vez desaparece.",
        "Dos cambios devuelven un cromo al sobre al instante. Cada acierto seguido sube tu racha hasta x5.",
      ],
      tips: [
        "Llena primero los huecos difíciles: un club pequeño o un título encajan con pocos jugadores.",
        "Cada hueco tiene al menos un jugador propio en el sobre.",
        "Un hueco equivocado no para el reloj: si dudas, un cambio cuesta menos que una vida.",
      ],
      faq: [
        ["¿Cómo se juega al bingo de fútbol?", "Cada 7 segundos sale un futbolista y lo pegas en un hueco donde encaje: club, país, liga, posición, década o título. Completa los 16 huecos antes de perder 3 vidas."],
        ["¿Hay un bingo nuevo cada día?", "Sí. La página del día es igual para todos y tienes un intento."],
      ],
    },
    goalkeeper: {
      intro:
        "Juega gratis a Portero online: estás bajo los palos con los focos encendidos en una noche de lluvia y una fila de lanzadores te tira uno tras otro. Cada uno corre de forma distinta y la carrera es tu mejor pista: una carrera larga significa potencia, una lenta un tiro colocado o una vaselina, una carrera en diagonal abre el balón hacia fuera. Lánzate, atrapa, blocá un balón raso o desvía a córner un tiro a la escuadra. Tres goles y tu partida termina. JUGAR te busca un rival que defiende exactamente los mismos tiros: gana quien pare más.",
      howTo: [
        "En el móvil, ponlo en horizontal y desliza desde el portero hacia donde va el balón: cuanto más largo el gesto, más se estira. Un toque corto le hace quedarse grande para un tiro al cuerpo.",
        "En el ordenador, pulsa las flechas o W A S D (dos a la vez para una esquina, por ejemplo arriba e izquierda), haz clic en el punto de la portería que quieres cubrir o pulsa Espacio para quedarte grande.",
        "Puedes decidir antes del disparo: elige su lado y sale en el momento en que el lanzador golpea. Si esperas al golpeo, sale al instante, algo más rápido si el balón ya está cerca, pero solo hasta cierto punto.",
        "Dos guantes sobre el balón lo atrapan: blocaje, blocaje en estirada o blocaje abajo. Un guante o la punta de los dedos lo despejan. Un despeje fuera del poste o por encima del larguero sigue siendo parada.",
        "Cada parada vale 100 puntos; un balón atrapado suma 30, una parada con la punta de los dedos 50 y una a la escuadra 50. Las paradas seguidas suben el multiplicador de racha hasta cinco veces.",
      ],
      tips: [
        "Mira las caderas del lanzador en los últimos pasos. Casi siempre apuntan adonde va el balón, pero las del Pillo engañan: contra él, espera al golpeo.",
        "Los tiros rasos junto al poste son los más difíciles de alcanzar. Contra el Cazagoles, tírate pronto, no tarde.",
        "Los tiros lejanos tiemblan y caen al final. No te lances al primer vistazo: dale un instante.",
        "Si no puedes atraparlo, mejor despejarlo fuera que al centro. Apunta tu estirada un poco por fuera de la trayectoria.",
        "La Parada del día tiene quince tiros, los mismos para todos. Hops puede marcar por dónde cruza cada tiro la línea, pero entonces tu partida cuenta como práctica.",
      ],
      faq: [
        ["¿Cómo se juega al juego de portero?", "Desliza (en el móvil) o usa las flechas o un clic (en el ordenador) para lanzarte hacia donde va el tiro, y toca o pulsa Espacio para quedarte grande. Para tantos tiros seguidos como puedas; tres goles terminan la partida."],
        ["¿Hay un reto de portero nuevo cada día?", "Sí. La Parada del día da a todos los mismos quince tiros, una vez al día, y tus puntos van a la clasificación diaria."],
        ["¿Contra quién juego?", "JUGAR te busca un rival que se enfrenta exactamente a los mismos tiros; gana quien hace más paradas y el resultado cuenta en la clasificación online. Jugar con un amigo te da un código para enviarlo a alguien que conozcas."],
        ["¿Es gratis?", "Sí. Portero es gratis en el móvil y el ordenador, sin descargas ni registro para jugar."],
      ],
    },
    footballquiz: {
      intro:
        "Juega gratis al Quiz de Fútbol: una tanda de penaltis en la que cada tiro es una pregunta sobre futbolistas. Las cuatro respuestas están en las esquinas de la portería; acierta y marcas, falla y para el portero. Hay preguntas de clubes, selecciones, ligas, posiciones, edades, plantillas y campeones del Mundial o de la Champions. Tira los diez penaltis de hoy o juega un partido: cinco tiros cada uno y luego muerte súbita.",
      howTo: [
        "Lee la pregunta y toca la respuesta en la esquina a la que quieres tirar. En el ordenador también puedes pulsar del 1 al 4.",
        "Tienes 8 segundos por tiro. Acierto es gol; fallo o nada es parada.",
        "En un partido os turnáis. En el tiro del rival, responde bien antes que él y lo paras.",
        "Tras cinco tiros cada uno gana el que más marque; si hay empate, muerte súbita.",
      ],
      tips: [
        "Las preguntas de clubes cuentan todos los clubes en los que ha jugado.",
        "La liga es donde juega ahora.",
        "En el tiro del rival, la rapidez lo es todo.",
      ],
      faq: [
        ["¿Cómo funciona la tanda del quiz?", "Cada penalti es una pregunta con cuatro respuestas en las esquinas. Acierto es gol, fallo es parada."],
        ["¿Hay un quiz nuevo cada día?", "Sí, diez penaltis iguales para todos, un intento al día."],
      ],
    },
    gkquiz: {
      intro:
        "Juega gratis a las preguntas de cultura general: diez preguntas al día de ciencia, historia, geografía, arte y libros, deporte, naturaleza, comida y espacio. Cada pregunta tiene cuatro respuestas y 15 segundos; un acierto vale 100 puntos y hasta 50 más por rapidez, y después de cada una aparece un dato curioso. El quiz de hoy es el mismo para todos y cambia a medianoche, las rondas de práctica están siempre abiertas y JUGAR UNA PARTIDA te enfrenta a un rival con las mismas diez preguntas.",
      howTo: [
        "Lee la pregunta y toca una de las cuatro respuestas antes de que acabe el tiempo. En el ordenador también puedes pulsar del 1 al 4.",
        "Un acierto vale 100 puntos y hasta 50 más por rapidez. Un fallo o no responder no suma nada.",
        "Tras cada respuesta, la correcta se pone en verde y aparece un dato curioso. Toca Siguiente para pasar a la próxima.",
        "Una vez al día, Hops puede tachar dos respuestas incorrectas en el quiz de hoy o en una práctica. Si aciertas con su ayuda, ganas la mitad.",
      ],
      tips: [
        "Responde en cuanto estés seguro: el bonus por rapidez baja cada segundo y en diez preguntas se nota.",
        "Lee las cuatro respuestas antes de tocar. Las incorrectas parecen buenas, como un país vecino o un pintor de la misma época.",
        "Guarda la ayuda de Hops para un tema que se te dé mal: solo la tienes una vez al día.",
        "El índice del ordenador (o la tarjeta final en el móvil) muestra en qué temas acertaste. Practica los que fallaste.",
      ],
      faq: [
        ["¿Cómo funcionan las preguntas de cultura general?", "Cada día hay diez preguntas de ocho temas, con cuatro respuestas y 15 segundos para elegir. Un acierto vale 100 puntos más hasta 50 por rapidez, así que el máximo es 1.500."],
        ["¿Hay preguntas nuevas cada día?", "Sí. Las diez preguntas de hoy son las mismas para todos y cambian a medianoche. Las 200 preguntas se recorren en un orden nuevo en cada vuelta, así que no repetirás ninguna en semanas."],
        ["¿Puedo jugar con un amigo?", "Sí. Jugar con un amigo te da un código y un enlace; los dos recibís las mismas diez preguntas, aunque juguéis en idiomas distintos, y gana quien sume más puntos."],
        ["¿Quién escribe las preguntas?", "Están escritas para GameLake y comprobadas con obras de referencia, con un dato curioso para cada respuesta. Cada pregunta existe en los doce idiomas del sitio."],
      ],
    },
    footballgrid: {
      intro:
        "Juega gratis a Football Grid: un tres en raya de fútbol en el que cada casilla es una pregunta. Cada fila y cada columna es un país, un club o un logro como ganar el Mundial, y tienes que nombrar a un futbolista que encaje en las dos. Cada día sale una cuadrícula nueva para todos, cuanto más raras tus respuestas mejor puntuación, y JUGAR UN PARTIDO te enfrenta a un rival en un 1 contra 1 donde gana quien haga tres en raya.",
      howTo: [
        "Toca una casilla vacía. Las insignias de arriba de su columna y del principio de su fila te dicen qué necesita el jugador: un club con los colores de su camiseta, la bandera de un país o un trofeo.",
        "Escribe un nombre y elígelo de la lista. Vale si jugó en el club (en cualquier momento de su carrera), representa al país o ganó el trofeo.",
        "La cuadrícula diaria te da doce intentos para nueve casillas: un nombre equivocado gasta un intento y cada jugador solo se puede usar una vez.",
        "JUGAR UN PARTIDO busca un rival. Jugáis por turnos: toca una casilla libre y nombra a un jugador para ganarla. Un nombre equivocado o 20 segundos sin responder pasan el turno, y gana quien haga tres en raya (o tenga más casillas).",
      ],
      tips: [
        "Empieza por la casilla que mejor conozcas. Cada una que llenas abre la cuadrícula y te guarda intentos para las difíciles.",
        "Piensa en jugadores que cambiaron mucho de equipo: un delantero viajero puede valer para dos clubes a la vez.",
        "La rareza es el porcentaje de jugadores que eligió el mismo nombre. Un famoso es seguro; uno olvidado puntúa mejor.",
        "En un partido, la casilla del centro está en cuatro líneas: tómala pronto y bloquea la que necesita tu rival antes de buscar la tuya.",
      ],
      faq: [
        ["¿Cómo se juega al tres en raya de fútbol?", "Cada casilla está donde se cruzan una fila y una columna. Nombra a un futbolista que encaje en las dos, por ejemplo un brasileño que jugó en el Real Madrid. En la cuadrícula diaria llenas las nueve; en un partido dos jugadores se turnan y gana el tres en raya."],
        ["¿De dónde sale la lista de jugadores?", "De Wikidata y de las listas de campeones del Mundial y de la Champions de Wikipedia: más de 23 000 futbolistas que jugaron en los 48 clubes más grandes."],
        ["¿Qué significa el porcentaje?", "Muestra cuántos jugadores de hoy eligieron a ese futbolista para esa casilla. Un 5 % o menos se marca como raro, y tu rareza suma todas las casillas (100 por una fallada): cuanto más baja, mejor."],
        ["¿Es gratis y quién es mi rival?", "Es gratis en el móvil y en el ordenador, sin descargas. JUGAR UN PARTIDO te encuentra un rival en segundos y Jugar con un amigo te da un código para enviar."],
      ],
    },
    colorlines: {
      intro:
        "Juega gratis a Líneas de colores: mueve bolas de cristal por un tablero de 9 × 9 y alinea cinco o más del mismo color en fila, columna o diagonal para quitarlas y sumar puntos. Cada movimiento que no limpia nada trae tres bolas nuevas, así que el tablero se va llenando. Elige Fácil, Normal o Difícil, juega el tablero del día o reta a un amigo a 75 movimientos con las mismas bolas.",
      howTo: [
        "Toca una bola para levantarla y luego una casilla vacía. Solo llega si hay un camino de casillas vacías (arriba, abajo, izquierda o derecha).",
        "Alinea cinco o más bolas del mismo color en fila, columna o diagonal: desaparecen y suman puntos.",
        "Si tu movimiento no limpia nada, las tres bolas de Siguientes caen en casillas vacías al azar.",
        "La partida acaba cuando el tablero se llena. Fácil usa cinco colores, Normal seis y Difícil siete.",
      ],
      tips: [
        "Deja libre el centro del tablero: las bolas de las esquinas cuestan de mover.",
        "Prepara dos o tres líneas a la vez, a una o dos bolas de completarse.",
        "Mira las tres siguientes antes de mover y deja sitio para el color que llega.",
        "¿Atascado? Toca la cara de Hops: te señala un buen movimiento, aunque la partida cuenta como práctica.",
      ],
      faq: [
        ["¿Cómo se juega a Líneas de colores?", "Mueves una bola por turno a una casilla vacía a la que pueda llegar. Cinco o más del mismo color en línea desaparecen y suman. Si no limpias nada entran tres bolas, y la partida acaba con el tablero lleno."],
        ["¿Cuántos puntos da cada línea?", "Cinco bolas dan 10 puntos, seis 12, siete 16, ocho 22 y nueve 30."],
        ["¿Es gratis?", "Sí, gratis en móvil y ordenador, sin cuenta ni descargas."],
        ["¿Cómo funciona el desafío?", "Tú y un amigo recibís las mismas bolas en los mismos sitios. Cada uno juega 75 movimientos y gana quien tenga más puntos."],
      ],
    },
    colorbynumber: {
      intro:
        "Juega gratis a colorear por números: elige un color, rellena cada casilla con su número y mira cómo aparece el dibujo. 25 dibujos hechos para GameLake en tres tamaños, un dibujo nuevo cada día y un modo para pintar el mismo dibujo con hasta cuatro amigos.",
      howTo: [
        "Elige un tamaño en la tarjeta de inicio (20, 32 o 48 casillas por lado) y un dibujo de la galería, o pulsa Empezar a pintar.",
        "Toca un color. Sus casillas se iluminan con un tono suave para que las encuentres.",
        "Toca una casilla con ese número para pintarla o arrastra sobre toda una zona. Solo se pintan las casillas con el número correcto.",
        "Al terminar un color se elige el siguiente. Pinta todas las casillas para acabar el dibujo.",
      ],
      tips: [
        "Arrastra por filas: un solo gesto pinta todas las casillas correctas bajo tu dedo y salta el resto.",
        "Pellizca, usa la rueda o las teclas + y - para acercar los dibujos grandes de 48 × 48; las teclas 1 a 9 eligen colores.",
        "¿Te faltan las últimas casillas? Toca a Hops: te señala la más cercana y la pone a la vista.",
        "Tu progreso se guarda en cada dibujo, así que puedes dejar uno a medias y volver luego.",
      ],
      faq: [
        ["¿Cómo funciona colorear por números?", "Cada casilla tiene un número y cada número es un color de la lista. Elige un color, pinta todas sus casillas y el dibujo aparece a medida que se llenan los colores."],
        ["¿Es gratis?", "Sí. Todos los dibujos y tamaños son gratis, sin cuenta ni descargas, en el móvil o el ordenador."],
        ["¿Puedo pintar con amigos?", "Sí. Elige Pintar juntos, envía el enlace y hasta cuatro personas pintan el mismo dibujo a la vez, cada una con su pincel y un cursor que ven los demás. Hops pinta en los asientos vacíos."],
        ["¿Hay un dibujo del día?", "Sí. Todos reciben el mismo dibujo cada día en tamaño Normal. Termínalo para mantener tu racha diaria."],
      ],
    },
    stop: {
      intro:
        "Juega gratis al Stop online: una letra, ocho categorías y una carrera para rellenarlas todas. Escribe un país, una ciudad, un animal y más que empiecen por la letra y pulsa STOP antes que nadie. Contra Hops en Fácil, Normal o Difícil, con la letra del día o online con 2 a 8 amigos.",
      howTo: [
        "Elige el nivel de Hops y pulsa Jugar. Aparece una letra en la ficha dorada.",
        "Escribe una respuesta por categoría que empiece por esa letra. La marca verde indica que empieza bien.",
        "Cuando tengas las ocho, pulsa STOP. Los demás tienen tres segundos para acabar su palabra.",
        "Después se comparan: una respuesta que nadie más tiene vale 10, una repetida 5 y una vacía o incorrecta 0. Cinco letras hacen una partida.",
      ],
      tips: [
        "Rellena primero lo fácil (nombres, países, animales) y vuelve luego a lo difícil.",
        "Las respuestas raras valen el doble: Marruecos gana a México si todos escriben México.",
        "Vigila a los demás: si alguien va por siete, mejor escribir algo en cada línea que buscar la palabra perfecta.",
        "Colores y cosas de casa tienen pocas opciones con algunas letras. Los matices cuentan: magenta, malva, mostaza.",
      ],
      faq: [
        ["¿Cómo se juega al Stop?", "Se saca una letra y cada uno escribe una palabra por categoría que empiece por ella: país, ciudad, animal, nombre… El primero que las rellena todas dice STOP y las respuestas únicas suman más."],
        ["¿Es lo mismo que el Basta o Tutti Frutti?", "Sí, es el mismo juego de lápiz y papel con otros nombres. Aquí es gratis y no hace falta papel."],
        ["¿Y si no me aceptan una respuesta?", "Hops comprueba las respuestas con su libreta. Si la tuya existe pero no está, pulsa Que cuente: suma puntos y esa partida pasa a ser de práctica para que la clasificación siga siendo justa."],
        ["¿Se puede jugar online con amigos?", "Sí. Pulsa Online en la tarjeta de inicio y envía el enlace. De 2 a 8 personas reciben la misma letra, nadie ve las palabras de los demás hasta el final y cualquiera puede tachar una respuesta dudosa. Hops ocupa los asientos libres."],
        ["¿Hay reto diario?", "Sí. Cada día todos reciben la misma letra y categorías, con 90 segundos para rellenarlas. Tus puntos van a la clasificación diaria."],
      ],
    },
    yutnori: {
      intro:
        "Juega gratis al Yut Nori online, el juego de tablero coreano del Año Nuevo lunar (Seollal). Lanza cuatro palos de madera, mueve tus cuatro fichas por el tablero de 29 casillas y llévalas todas a casa antes que los demás. Juega contra Hops en Fácil, Normal o Difícil, por turnos con 2 a 4 jugadores en un dispositivo o con amigos online.",
      howTo: [
        "Pulsa Lanzar los palos. Las caras planas hacia arriba dan el movimiento: Do 1, Gae 2, Geol 3, Yut 4 (las cuatro) y Mo 5 (ninguna). Si solo cae plano el palo marcado es Back-do: una casilla atrás.",
        "Yut y Mo vuelven a lanzar, así que un turno puede guardar varias tiradas. Úsalas en el orden que quieras: elige una tirada y toca la ficha. En el móvil el primer toque muestra dónde cae y el segundo la mueve.",
        "Cae en una ficha rival para mandarla al inicio y lanza otra vez. Cae en una tuya para apilarlas: a partir de ahí se mueven juntas.",
        "Para justo en una esquina y esa ficha toma el atajo por el centro la próxima vez. Pasa la esquina de salida y la ficha está en casa. Gana quien lleve antes sus cuatro fichas.",
      ],
      tips: [
        "Parar en la primera esquina (5 casillas) es la mejor tirada: la diagonal por el centro acorta el viaje de 20 casillas a 11.",
        "Las pilas son rápidas pero arriesgadas: una captura manda todas sus fichas al inicio.",
        "Guarda Back-do para una ficha recién pasada la salida: una casilla atrás la deja en la esquina de salida, a un paso de casa.",
        "Con varias tiradas guardadas, usa la grande en una ficha que llegue a una esquina y las pequeñas para capturar.",
      ],
      faq: [
        ["¿Cuántas fichas tiene cada jugador?", "Cuatro. Esperan junto al tablero hasta que una tirada las saca."],
        ["¿Qué es Back-do?", "Cuando solo el palo marcado cae plano hacia arriba: mueve una ficha una casilla atrás. Si no tienes fichas en el tablero, no pasa nada."],
        ["¿Puedo jugar con amigos?", "Sí. Hasta cuatro jugadores por turnos en un dispositivo, u online: invita a amigos o usa la partida rápida, y Hops ocupa los asientos libres."],
        ["¿Es justo?", "Cada tirada es al azar. Online los palos los lanza la mesa, así que nadie puede elegir su tirada."],
      ],
    },
    shogi: {
      intro:
        "Juega gratis al shogi online, el ajedrez japonés. Cada bando tiene un rey, dos oros, dos platas, dos caballos, dos lanzas, una torre, un alfil y nueve peones en un tablero de 9 por 9. Lo que lo hace distinto: las piezas que capturas cambian de bando y puedes volver a soltarlas en el tablero. Juega contra Hops en Fácil, Normal o Difícil, dos jugadores en un dispositivo o con un amigo online.",
      howTo: [
        "Elige el nivel de Hops y pulsa Jugar. Eres sente (▲) y empiezas desde abajo.",
        "Toca una de tus piezas: las casillas verdes muestran adónde puede ir. Toca una para mover.",
        "Las piezas capturadas van a tu soporte (komadai). En tu turno, toca una y luego cualquier casilla vacía para soltarla.",
        "Cuando una pieza entra, se mueve o sale de las tres últimas filas, puedes promoverla: el tablero te pregunta. Peones, lanzas y caballos que se quedarían sin movimiento deben promover.",
        "Da jaque mate al rey para ganar. No puedes dejar tu rey en jaque, tener dos peones sin promover en la misma columna ni dar mate soltando un peón.",
      ],
      tips: [
        "Construye un castillo: lleva tu rey a un lado detrás de oros y platas antes de atacar.",
        "La torre y el alfil son tus piezas más fuertes; promovidos se convierten en dragón y caballo dragón, que además mueven una casilla en cualquier dirección.",
        "Una pieza en la mano suele valer más que una en el tablero: puedes soltarla justo donde duele.",
        "Usa Pista mientras aprendes: Hops te muestra una buena jugada y te dice por qué. Deshacer anula tu última jugada.",
      ],
      faq: [
        ["¿En qué se diferencia el shogi del ajedrez?", "Las piezas capturadas vuelven como tuyas, casi todas promueven en las tres últimas filas y no hay enroque ni ahogado: quien no tiene jugada legal pierde."],
        ["¿Qué hace la promoción?", "Peón, lanza, caballo y plata se mueven como un oro al promover. La torre suma un paso en diagonal (dragón) y el alfil un paso recto (caballo dragón). El oro y el rey no promueven."],
        ["¿Qué es el nifu?", "No puedes tener dos peones propios sin promover en la misma columna, así que no puedes soltar un peón donde ya tienes uno."],
        ["¿Y si se repite la posición?", "Cuatro veces la misma posición es sennichite, empate, salvo que un bando diera jaque en cada jugada: entonces ese bando pierde."],
      ],
    },
    go: {
      intro:
        "Juega gratis al Go online, el antiguo juego de tablero del territorio. Dos jugadores colocan por turnos piedras negras y blancas en las intersecciones; las piedras no se mueven, pero un grupo sin puntos vacíos al lado queda capturado. Gana quien rodee más tablero. Juega en 9×9, 13×13 o 19×19 contra Hops en Fácil, Normal o Difícil, a dos en un dispositivo o con un amigo online.",
      howTo: [
        "Elige el tamaño del tablero y el nivel de Hops, y pulsa Jugar. Eres Negro y empiezas.",
        "Toca una intersección para poner una piedra (en el móvil el primer toque la muestra y el segundo la coloca).",
        "Los puntos vacíos junto a un grupo son sus libertades. Si ocupas la última, el grupo queda capturado y sus piedras van a tu cuenco como prisioneros.",
        "No puedes jugar una piedra que quede sin libertades salvo que capture, ni recapturar una sola piedra al instante (ko): juega antes en otro sitio.",
        "Cuando no quede nada grande, pasa. Dos pases seguidos terminan la partida: cuentan territorio y prisioneros, y Blanco recibe 6,5 puntos de komi por jugar segundo.",
      ],
      tips: [
        "Empieza por las esquinas y luego los lados: ahí las piedras hacen territorio con menos esfuerzo.",
        "Mantén tus grupos conectados y dale a cada uno espacio para dos ojos separados: un grupo con dos ojos nunca puede ser capturado.",
        "Antes de atacar, cuenta libertades. Quien tiene más suele ganar la carrera de capturas.",
        "Usa Pista mientras aprendes: Hops marca un buen punto y te dice por qué. Deshacer anula tu última jugada. Empieza en 9×9.",
      ],
      faq: [
        ["¿Cómo se gana al Go?", "Con más puntos al final: los puntos vacíos que rodean tus piedras (territorio) más las piedras capturadas. Blanco suma 6,5 de komi, así que no hay empates."],
        ["¿Qué es el ko?", "Cuando una piedra captura una sola piedra y podría ser recapturada en el acto, el rival debe jugar antes en otro sitio. Así la partida no se repite sin fin."],
        ["¿Con qué tablero empiezo?", "El 9×9 dura unos diez minutos y enseña las reglas rápido. El 13×13 es el siguiente paso y el 19×19 es el tablero completo de los torneos."],
        ["¿Cómo se cuentan las piedras muertas?", "Cuando ambos pasan, GameLake cuenta el tablero: las piedras que no pueden escapar salen como prisioneros y sus puntos cuentan como territorio. La pantalla final muestra el territorio de cada uno."],
      ],
    },
    janggi: {
      intro:
        "Juega gratis al Janggi online, el ajedrez coreano. Cada bando tiene un general en un palacio, dos guardias, dos elefantes, dos caballos, dos carros, dos cañones y cinco soldados en un tablero de 9 por 10 puntos. Atrapa al otro general antes de que caiga el tuyo. Juega contra Hops en Fácil, Normal o Difícil, en un dispositivo entre dos o con un amigo online.",
      howTo: [
        "Elige el nivel de Hops y tu formación (en qué lado empiezan caballos y elefantes) y pulsa Jugar. Empieza el verde (Cho).",
        "Toca una de tus piezas: los puntos muestran adónde puede ir y un anillo marca lo que puedes capturar. Toca un punto para mover.",
        "El general y los guardias no salen del palacio y avanzan un punto por sus líneas, diagonales incluidas. El carro va en línea a cualquier distancia. El cañón debe saltar exactamente una pieza, y nunca otro cañón.",
        "Los caballos mueven uno recto y uno en diagonal; los elefantes uno recto y dos en diagonal. Una pieza en el camino los bloquea. Los soldados van hacia delante o de lado.",
        "Gana el jaque mate. Si no estás en jaque puedes pasar. Si los generales quedan cara a cara en una columna libre, la siguiente jugada debe romperlo o se decide por puntos.",
      ],
      tips: [
        "Los carros son tus piezas más fuertes: abre sus columnas pronto y llévalos al centro.",
        "El cañón necesita una pantalla. Pon una pieza delante para atacar y quita la pantalla cuando un cañón rival te apunte.",
        "Vigila las diagonales del palacio: carros, cañones y soldados entran por ellas.",
        "Cambia piezas cuando vayas por delante en puntos; el rojo (Han) empieza con 1,5 de ventaja por jugar segundo.",
      ],
      faq: [
        ["¿El Janggi es igual que el ajedrez chino?", "Tienen un antepasado común y casi las mismas piezas, pero en el Janggi no hay río, el cañón siempre salta para moverse, los elefantes llegan más lejos y el general empieza en el centro del palacio."],
        ["¿Cuánto vale cada pieza?", "Carro 13, cañón 7, caballo 5, elefante 3, guardia 3, soldado 2. El rojo suma 1,5 por jugar segundo, así que no hay empates."],
        ["¿Puedo pasar el turno?", "Sí, si no estás en jaque. Si los dos pasan seguidos, la partida se decide por puntos."],
        ["¿Qué es el bikjang?", "Cuando los dos generales quedan frente a frente en una columna sin nada entre ellos. El otro bando debe romperlo en su jugada; si no, se decide por puntos."],
      ],
    },
    lanternnight: {
      intro:
        "Juega gratis a Lantern Night: un juego idle clicker de reacciones en cadena, en un pueblo de canales en 3D en noche de fiesta. El pueblo empieza a oscuras, con unos pocos faroles de papel en una cuerda y un farol de poste en el muelle. Toca un farol y su brillo enciende todos los faroles a su alcance; estos encienden los que tienen cerca y la llama sigue corriendo. Cada farol encendido da luz, y cada uno de la cadena da un poco más que el anterior, así que un toque bien elegido vale más que cien rápidos. Gasta la luz en más faroles, más alcance y faroleros que siguen encendiendo mientras no estás. Las cadenas largas suben faroles al cielo y, cuando el cielo se llena, la fiesta pasa a otro pueblo. Sin descargas.",
      howTo: [
        "Pulsa Jugar y toca un farol. Su brillo enciende los de al lado, y estos los siguientes: el número de la cadena aparece sobre el pueblo.",
        "Abre la pestaña Faroles en la barra de abajo y compra faroles de papel. Cada uno va en las cuerdas junto a los demás, así que las cadenas crecen. Los faroles de poste, las luces del puente, los faroles del río, los faroles cometa y el gran farol se abren al reunir luz.",
        "Un farol encendido arde unos segundos, se apaga y se puede volver a encender. Un farol que sigue encendido pasa la llama, pero no da nada.",
        "La pestaña Pueblo mejora todos los faroles: Brillo largo llega más lejos, Papel más claro multiplica la luz, Llama lenta los mantiene encendidos y Tambor de fiesta hace que las cadenas largas paguen más.",
        "La pestaña Ayudantes contrata faroleros. Encienden un farol cada pocos segundos y siguen a media velocidad hasta ocho horas mientras no estás.",
        "Las cadenas de 40 faroles o más suben un farol al cielo y pagan una cuarta parte más. Cuando el cielo se llena, toca Próxima fiesta y elige el siguiente pueblo.",
      ],
      tips: [
        "Si dos grupos de faroles no se unen, un nivel de Brillo largo suele juntarlos en una gran cadena.",
        "Espera a que los faroles se apaguen antes de volver a tocar: un grupo encendido no da nada.",
        "Contrata pronto un farolero: aunque sea uno, el pueblo sigue dando luz.",
        "Los faroles cometa llegan tres veces más lejos y llevan la cadena a la otra orilla.",
        "¿Atascado? Toca a Hops: Teach me marca el farol que empieza la cadena más larga o la compra que antes se paga sola.",
      ],
      faq: [
        ["¿Qué es un juego idle clicker?", "Un juego en el que empiezas tocando y luego gastas lo que ganas en cosas que siguen ganando solas, así que avanza aunque no estés. En Lantern Night la moneda es la luz."],
        ["¿Cómo funcionan las cadenas?", "Cada farol tiene un alcance. Un farol encendido enciende todos los apagados a su alcance, uno tras otro, y cada uno da un poco más que el anterior."],
        ["¿Qué conservo cuando la fiesta cambia de pueblo?", "Un bonus del 50% de luz por cada fiesta terminada, el libro de faroles y tus récords. Luz, faroles y mejoras empiezan de nuevo en un pueblo con otro trazado."],
        ["¿Qué es el libro de faroles?", "Las cadenas de 20 faroles o más a veces encuentran un diseño. Hay 30 y cada uno suma un 3% de luz para siempre."],
        ["¿Sigue avanzando si cierro el juego?", "Sí, si tienes faroleros: encienden faroles a media velocidad hasta ocho horas (más con Noche larga)."],
        ["¿Puedo jugar contra un amigo?", "Sí. Reta a un amigo os da el mismo pueblo durante tres minutos; gana quien reúna más luz."],
      ],
    },
    candycounter: {
      intro:
        "Juega gratis a Candy Counter: un juego idle clicker en una tienda de dulces. Empiezas con un puesto de esquina y un mostrador vacío. Toca el mostrador para sacar azúcar, gástalo en máquinas de dulces que hacen azúcar solas y convierte el puesto en dulcería, tienda de caramelos, confitería y por último un emporio. Cada máquina tiene su sabor, y dos máquinas juntas hacen una mezcla: fresa al lado de limón es limonada rosa, chocolate al lado de menta es chocolate con menta. Arrastra las máquinas por el mostrador para encontrar las 21 mezclas, sirve los pedidos, empieza la hora punta y abre una tienda en una ciudad más grande con estrellas de azúcar que duran para siempre. Sin descargas, y las máquinas siguen trabajando mientras no estás.",
      howTo: [
        "Pulsa Jugar y toca el mostrador: cada toque saca azúcar. Espacio o Intro en un teclado hacen lo mismo.",
        "Abre la pestaña Máquinas abajo y compra el gancho de toffee. Hace azúcar cada segundo. Comprarlo otra vez sube su nivel; cada 25 niveles se duplica.",
        "Cada etapa de la tienda tiene sitio para más máquinas: dos en el puesto, cuatro en la dulcería, cinco en la tienda de caramelos y siete en la confitería.",
        "Las máquinas juntas hacen una mezcla y las dos producen más. Arrastra una máquina a izquierda o derecha para cambiar sus vecinas. Las etiquetas del mostrador muestran cada mezcla y cuánto multiplica.",
        "La primera vez que dos sabores se juntan, la mezcla entra en el recetario: +4% de azúcar para siempre, en todas las tiendas que abras.",
        "De vez en cuando un cliente pide una mezcla. Pon esos dos sabores juntos y toca Servir antes de que se acabe la barra.",
        "La hora punta se llena mientras juegas. Empiézala para tener cinco veces el azúcar durante 30 segundos. En el emporio puedes abrir una tienda en una ciudad más grande y ganar estrellas de azúcar (+50% de azúcar cada una, para siempre).",
      ],
      tips: [
        "Pon tu máquina más grande entre los dos sabores que mejor mezclan con ella: cada máquina cuenta las mezclas de sus dos lados.",
        "Chocolate con naranja y chocolate con menta son las mezclas más fuertes. La vainilla mezcla bien con casi todo.",
        "Prueba parejas nuevas pronto. Cada mezcla del recetario da +4% de azúcar para siempre, aunque luego separes las máquinas.",
        "Guarda la hora punta para justo después de una gran compra, cuando las máquinas producen más.",
        "Los pedidos pagan bien: cuando llegue uno, mueve una máquina, sirve y vuelve a colocarla si quieres.",
        "¿Atascado? Toca a Hops: Teach me te enseña qué máquina mover y adónde, qué pedido servir o la compra que antes se paga sola.",
      ],
      faq: [
        ["¿Qué es un juego idle clicker?", "Un juego en el que empiezas tocando y luego gastas lo que ganas en cosas que siguen ganando solas, así que avanza aunque no estés. En Candy Counter el dinero es azúcar y lo que construyes es una tienda de dulces."],
        ["¿Cómo funcionan las mezclas?", "Cada máquina tiene un sabor. Dos máquinas juntas en el mostrador hacen una mezcla y las dos producen más: desde ×1,25 en una mezcla suave hasta ×2 en naranja con chocolate o chocolate con menta. Una máquina en medio cuenta las mezclas de sus dos lados."],
        ["¿Cuántas mezclas hay?", "21: todas las parejas de los siete sabores (fresa, limón, naranja, arándano, vainilla, chocolate y menta). El recetario muestra las que has encontrado."],
        ["¿Qué conservo al abrir una tienda nueva?", "Las estrellas de azúcar, el recetario y las mejoras de la tienda. El azúcar y las máquinas empiezan de cero, y la tienda nueva crece más rápido."],
        ["¿Sigue avanzando si cierro el juego?", "Sí. Al volver, tus máquinas habrán hecho azúcar a media velocidad durante hasta ocho horas (más con Sacos de azúcar)."],
        ["¿Dónde se guarda mi progreso?", "En este navegador cada pocos segundos, y en tu cuenta de GameLake si tienes una, para seguir desde otro dispositivo."],
        ["¿El juego es igual para todos?", "Sí. Los precios, los pedidos y la hora punta siguen reglas fijas; nada cambia según cuánto o cada cuánto juegues."],
      ],
    },
    starseed: {
      intro:
        "Juega gratis a Starseed: un juego idle clicker en un sistema estelar en 3D de aspecto real. Empiezas como una pequeña enana roja. Toca donde quieras y tu estrella atrae polvo estelar; gástalo en mundos que lo extraen solos y mira cómo tu estrella crece hasta estrella amarilla, estrella blanca y gigante azul. Arrastra las órbitas de los mundos hasta que entren en resonancia y se multipliquen entre sí, toca la estrella cuando se alineen para una llamarada ×10, atrapa cometas para ganar potenciadores y hazte supernova para empezar una estrella mayor con semillas estelares que duran para siempre. Los planetas llevan mapas reales de Marte, la Tierra, Saturno, Júpiter y Neptuno. Sin descargas, y tus mundos siguen trabajando mientras no estás.",
      howTo: [
        "Pulsa Jugar y toca donde quieras en el sistema: cada toque atrae polvo estelar a tu estrella. Espacio o Intro en un teclado hacen lo mismo.",
        "Abre la pestaña Mundos en la barra de abajo y compra un mundo rocoso. Extrae polvo estelar cada segundo. Los mundos helados, con anillos, profundos, oceánicos y los gigantes gaseosos se abren a medida que crece la estrella. Una luna duplica el mundo al que rodea.",
        "Arrastra un mundo hacia dentro o hacia fuera. Cuando dos órbitas vecinas encajan en 2 : 1 o 3 : 2, la órbita se vuelve dorada y todo lo que produces se multiplica. El panel Resonancia muestra cada pareja.",
        "Los mundos afinados se alinean cada 90 segundos. Toca la estrella justo entonces para una llamarada ×10 (×3 si te adelantas o te retrasas un poco).",
        "Toca los cometas cuando crucen el sistema: cada uno da un golpe de polvo estelar y a veces un potenciador.",
        "La pestaña Estrella mejora la propia estrella: toques más grandes, una corona que toca por ti, más cometas, más resonancia y más tiempo fuera.",
        "Con 500B de masa tu gigante azul puede hacerse supernova. Ganas semillas estelares (+50% de polvo cada una, para siempre) y empiezas un sistema nuevo y más rápido.",
      ],
      tips: [
        "Afina pronto. Dos mundos en 2 : 1 ya hacen todo 1,5 veces más fuerte, y cada pareja nueva vuelve a multiplicar.",
        "No todas las parejas caben en 2 : 1: el sistema tiene el espacio que tiene. Mezclando 2 : 1 y 3 : 2 caben los seis mundos afinados.",
        "Vigila el reloj de alineación arriba a la derecha y ten el dedo listo: una llamarada perfecta multiplica todo por diez durante 15 segundos.",
        "Las lunas son baratas para lo que hacen. Compra una en cuanto un mundo sea gran parte de tu producción.",
        "Guarda los potenciadores para un buen momento: una Llamarada solar justo tras una gran compra, Órbitas fijas mientras recolocas mundos.",
        "Esperar un poco más allá de 500B da más semillas. Más semillas hacen el próximo sistema mucho más rápido.",
        "¿No sabes qué hacer? Toca a Hops: Enséñame señala el cometa, la órbita que arrastrar o la compra que antes se paga sola.",
      ],
      faq: [
        ["¿Qué es un juego idle clicker?", "Un juego en el que empiezas tocando y luego gastas lo que ganas en cosas que siguen ganando solas, así que avanza aunque no estés. En Starseed el dinero es polvo estelar y lo que construyes es un sistema estelar."],
        ["¿Qué es la resonancia orbital?", "En los sistemas reales, los planetas vecinos suelen girar en proporciones sencillas, como Neptuno y Plutón en 3 : 2. En Starseed, dos mundos cuyas órbitas encajan en 2 : 1 o 3 : 2 multiplican todo tu polvo estelar."],
        ["¿Qué conservo tras una supernova?", "Tus semillas estelares, la vida que hallaron tus mundos oceánicos, tus potenciadores y las mejoras de la estrella. Los mundos y el polvo vuelven a empezar y el nuevo sistema crece más rápido."],
        ["¿Sigue avanzando si cierro el juego?", "Sí. Al volver, tus mundos han extraído a media velocidad durante hasta ocho horas (más con Noche larga)."],
        ["¿Son reales los planetas?", "La Tierra sí: usa los mapas Blue Marble y Black Marble de la NASA, iluminados por tu estrella. Los demás mundos se hicieron para GameLake, inspirados en Marte, Saturno, Júpiter, Neptuno, un planeta enano helado y la Luna."],
        ["¿Dónde se guarda mi progreso?", "En este navegador cada pocos segundos, y en tu cuenta de GameLake si tienes una, para seguir desde otro dispositivo."],
        ["¿El juego es igual para todos?", "Sí. Los precios, los cometas y las alineaciones siguen reglas fijas; nada cambia según cuánto o cada cuánto juegues."],
      ],
    },
    puddle: {
      intro:
        "Juega gratis a Del Charco al Mar: un juego idle de clics en un valle 3D realista. Toca la nube para que llueva sobre un charco, gasta las gotas en llovizna, arroyos, ríos y cascadas que llueven solos, y mira cómo el agua pasa de charco a estanque, lago, gran lago y por fin mar. Cada gota se queda en el valle, así que gastar nunca encoge el agua, y la cámara se aleja cada vez que crece. Sin descargas, y el valle sigue lloviendo mientras no estás.",
      howTo: [
        "Pulsa Jugar y toca la nube (o cualquier parte del valle). Cada toque hace llover gotas; en el teclado, Espacio o Intro hacen lo mismo.",
        "En la pestaña Lluvia compra lluvia que cae sola: primero llovizna y rocío, luego arroyos, manantiales, ríos, cascadas, deshielo, monzones y mareas a medida que crece el agua.",
        "Haz crecer también la nube: cada nivel hace que cada toque llueva más.",
        "En la pestaña Valle compra cosas para el valle: piedras, juncos, un embarcadero, patos, un bote y más. Cada una aparece en el valle y hace que toda la lluvia sea más fuerte.",
        "Cuando el botón de tormenta esté cargado, púlsalo (o S) para 30 segundos con cinco veces más lluvia.",
        "La escalera de la izquierda muestra charco, estanque, lago, gran lago y mar. Acerca o aleja con + y −, la rueda o dos dedos.",
      ],
      tips: [
        "Compra pronto y a menudo: la lluvia que cae sola hace crecer el agua aunque no toques.",
        "Las cosas del valle multiplican todo; a menudo valen más que otro nivel de lluvia.",
        "Toca mucho en los primeros minutos: al principio casi toda la lluvia viene de tus toques.",
        "Usa la tormenta justo después de comprar mucha lluvia: lo multiplica todo.",
        "Toca a menudo para llenar el libro del valle: cada hallazgo suma un 3 % a toda la lluvia.",
        "¿No sabes qué comprar? Toca a Hops: Enséñame ilumina la compra que antes se paga sola.",
        "Vuelve más tarde: mientras no estás, el valle llueve a media velocidad hasta ocho horas.",
      ],
      faq: [
        ["¿Qué es un juego idle de clics?", "Un juego en el que empiezas tocando y luego gastas lo ganado en cosas que siguen ganando solas, así que avanza aunque no estés. Aquí el dinero son gotas y lo que construyes es un lago."],
        ["¿Gastar gotas hace el lago más pequeño?", "No. El agua crece con todas las gotas que has juntado; las que tienes solo deciden qué puedes comprar."],
        ["¿Sigue avanzando si cierro el juego?", "Sí. Al volver, el valle ha llovido a media velocidad hasta ocho horas."],
        ["¿Qué es el libro del valle?", "Una colección de 28 hallazgos: aves, peces, plantas, animales y cosas curiosas. Aparecen mientras tocas y cada uno hace la lluvia un 3 % más fuerte."],
      ],
    },
    maze: {
      intro:
        "Juega gratis a un laberinto online: lleva el farol por un laberinto de setos de noche, desde el farol de piedra de una esquina hasta la puerta de la luna de la otra. Cada laberinto tiene una sola salida. Elige Fácil, Normal o Difícil (una noche oscura en la que solo tu farol ilumina), prueba el laberinto del día o compite con un amigo en el mismo laberinto.",
      howTo: [
        "Elige un tamaño en la tarjeta de inicio y pulsa Jugar.",
        "Arrastra el dedo o el ratón por los caminos. El farol sigue el camino bajo tu dedo y nunca atraviesa un seto. Con teclado, una flecha te lleva hasta el siguiente cruce.",
        "Encuentra la puerta de la luna en la esquina opuesta. El reloj empieza con tu primer movimiento y se para en la puerta.",
        "En algunos callejones sin salida esperan luciérnagas. Atrapa la mitad para la segunda estrella y todas para la tercera.",
      ],
      tips: [
        "Mira antes de moverte: sigue un camino con la vista y comprueba si llega a la puerta antes de recorrerlo.",
        "Si llegas a un callejón sin salida, vuelve al último cruce. El rastro de luz se acorta al volver, así siempre ves por dónde viniste.",
        "En Difícil la noche es oscura. Avanza a pasos cortos y fíjate en el borde de la luz del farol para ver las aberturas.",
        "¿Atascado? Enséñame ilumina los siguientes pasos hacia la salida, pero esa partida no cuenta para la clasificación.",
      ],
      faq: [
        ["¿Siempre hay una salida?", "Sí. Cada laberinto está hecho para que haya un único camino entre dos puntos cualesquiera, así que siempre hay un camino del inicio a la puerta."],
        ["¿El laberinto del día es igual para todos?", "Sí. Todos tienen el mismo laberinto Normal cada día y hay un solo intento. Tu tiempo va a la clasificación diaria."],
        ["¿Para qué sirven las luciérnagas?", "Son opcionales. Salir da una estrella, la mitad de las luciérnagas otra y todas la tercera. Las clasificaciones solo cuentan tu tiempo."],
        ["¿Puedo jugar contra un amigo?", "Sí. Reta a un amigo online: los dos recibís el mismo laberinto a la vez y gana quien llegue antes a la puerta de la luna."],
      ],
    },
    typing: {
      intro:
        "Practica mecanografía gratis: escribe la línea del papel lo más rápido y preciso que puedas y mira tu velocidad en palabras por minuto y tu precisión. Elige posición de las teclas, palabras comunes, frases cortas o textos largos, y prueba el reto diario: cinco frases, las mismas para todos.",
      howTo: [
        "Elige un tipo de práctica en la tarjeta de inicio y pulsa Jugar.",
        "Escribe la línea del papel en el cuadro de abajo. El reloj empieza con tu primera tecla.",
        "Las letras correctas se ponen verdes y las incorrectas, rojas. Puedes corregir con Retroceso, pero el error cuenta en tu precisión.",
        "Al completar una línea aparece la siguiente. Al final verás tu velocidad, precisión, tiempo y las letras que más fallaste.",
      ],
      tips: [
        "Apoya los índices en la F y la J; los relieves de esas teclas te ayudan a encontrarlas sin mirar.",
        "Mira la pantalla, no el teclado. En el ordenador, el mapa bajo el papel ilumina la siguiente tecla y el dedo que la pulsa.",
        "Ve más despacio hasta casi no fallar. La precisión crea los hábitos que te hacen rápido.",
        "Si miras el teclado al escribir, empieza por Posición de las teclas.",
      ],
      faq: [
        ["¿Cuál es una buena velocidad de escritura?", "Unas 40 palabras por minuto es lo normal. 60 o más es rápido, y muchos profesionales llegan a 70 o 90."],
        ["¿Cómo se cuenta la velocidad?", "Cuenta cada pulsación correcta, y 5 pulsaciones son una palabra. Los errores que dejes en una línea no suman velocidad."],
        ["¿Funciona en el móvil?", "Sí. El teclado del móvil escribe en el cuadro. El mapa del teclado solo aparece en el ordenador, y Posición de las teclas necesita un teclado real."],
        ["¿Puedo competir con un amigo?", "Sí. Reta a un amigo online: los dos escribís las mismas tres frases y gana quien termine primero."],
      ],
    },
    fruitmerge: {
      intro:
        "Juega gratis al juego de la sandía online: suelta fruta en la caja y, cuando dos iguales se tocan, se fusionan en una más grande, desde una cereza hasta la sandía. Mantén la fruta por debajo de la línea roja todo lo que puedas.",
      howTo: [
        "Muévete por encima de la caja y toca (o pulsa Espacio) para soltar la fruta.",
        "Dos frutas iguales que se tocan se fusionan en la siguiente.",
        "Las frutas grandes dan más puntos; la sandía es la más grande.",
        "La partida acaba cuando la fruta se queda por encima de la línea roja.",
      ],
      tips: [
        "Deja las frutas grandes abajo y en los lados, y las pequeñas en el centro.",
        "Mira la siguiente fruta (en la cesta) antes de soltar.",
        "Suelta las frutas pequeñas junto a su pareja para que se fusionen enseguida.",
        "Toca a Hops para Enséñame: te enseña un buen sitio para la fruta que tienes.",
      ],
      faq: [
        ["¿Cómo se consigue una sandía?", "Fusionando dos melones. Cada fruta se une con su gemela en la siguiente: cereza, fresa, uva, limón, naranja, manzana, pera, melocotón, piña, melón y sandía."],
        ["¿Es el juego de la sandía?", "Sí, se juega como el popular juego de fusionar frutas: suelta, une y llega a la sandía."],
        ["¿Cuándo termina la partida?", "Cuando una fruta se queda dos segundos por encima de la línea roja."],
        ["¿Hay partida diaria?", "Sí. La caja del día da a todos la misma fruta en el mismo orden, con un intento al día."],
        ["¿Qué significa suika?", "Suika es sandía en japonés; por eso el juego original de fusionar frutas se llama Suika Game. El Juego de la Sandía se juega igual: fusiona hasta llegar a la sandía."],
        ["¿El juego elige la fruta para que pierda?", "No. La fruta llega en un orden aleatorio fijo que nunca mira tu caja, así que una buena partida depende de dónde la sueltas."],
      ],
    },
    lingle: {
      intro: "Juega gratis a Endless Lingle: adivina una palabra de cinco letras en seis intentos, luego la siguiente y la siguiente, hasta que falles una. Si aciertas pronto, los intentos que sobran pasan a la palabra siguiente. Creado por Bastiaan Burghardt.",
      howTo: [
        "Escribe una palabra real de cinco letras y pulsa Enviar. Verde: letra en su sitio. Dorado (con un punto): está en la palabra, pero en otro sitio. Gris: no está.",
        "Acierta en seis intentos y la siguiente palabra aparece debajo. El tablero guarda todas las que resolviste.",
        "Si te sobran intentos, hasta tres pasan a la siguiente palabra. Se ven como filas discontinuas y como +1, +2 o +3 en el contador.",
        "La partida termina en la primera palabra que no encuentres. Tu marca es cuántas resolviste seguidas.",
      ],
      tips: [
        "Acertar en tres o cuatro intentos suma dos veces: puntúas antes y guardas intentos para una palabra difícil.",
        "Empieza con una palabra de cinco letras distintas y comunes, y prueba cinco letras nuevas en el segundo intento.",
        "¿Atascado? «Enséñame» muestra una palabra que encaja con todas las pistas; la partida pasa a ser de práctica.",
      ],
      faq: [
        ["¿Es gratis Endless Lingle?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas."],
        ["¿Quién creó Endless Lingle?", "Bastiaan Burghardt, un creador independiente de los Países Bajos. Su original está en endlesslingle.com."],
        ["¿Cómo funcionan los intentos extra?", "Si aciertas antes del sexto intento, los que no usaste pasan a la siguiente palabra, hasta tres."],
      ],
    },
    wordguess: {
      intro:
        "Juega gratis a Adivina la palabra: encuentra la palabra oculta de 5 letras en 6 intentos, con pistas de colores tras cada jugada. Una palabra diaria nueva cada día y partidas de práctica sin límite.",
      howTo: [
        "Escribe una palabra real de 5 letras con el teclado de la pantalla (o el del ordenador) y pulsa Enviar.",
        "Cada casilla cambia de color: verde significa que la letra está en su sitio, dorado (con un puntito) que está en la palabra pero en otro sitio, y gris que no está.",
        "Usa esas pistas en el siguiente intento. Tienes 6 intentos para encontrar la palabra.",
        "Las tildes no cuentan (ÁRBOL se escribe ARBOL), pero la Ñ es una letra propia.",
        "La palabra diaria es la misma para todos y cambia cada día. Fácil, Medio y Difícil son partidas de práctica que puedes repetir. En Difícil debes reutilizar todas las pistas.",
      ],
      tips: [
        "Empieza con una palabra de cinco letras distintas y frecuentes, como SALTO, CLARO o NIETA.",
        "En el segundo intento prueba letras nuevas en lugar de repetir las que salieron grises.",
        "Las vocales A, E y O aparecen en muchísimas palabras: descúbrelas pronto.",
        "¿Atascado? Toca Enséñame (Fácil y Medio) y Hops te explica lo que ya sabes y te sugiere una palabra que encaja con todas las pistas.",
      ],
      faq: [
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
        ["¿Cuándo cambia la palabra diaria?", "A medianoche, en tu hora local. Todos los que juegan en español tienen la misma palabra, así que puedes comparar resultados con el botón Compartir."],
        ["¿Qué significan los colores?", "Verde: letra correcta en su sitio. Dorado con punto: la letra está en la palabra pero en otro sitio. Gris: la letra no está."],
        ["¿Hay que poner tildes?", "No. Las tildes se ignoran, así que basta con escribir las letras. La Ñ sí cuenta como letra distinta de la N."],
        ["¿Puedo jugar más de una palabra al día?", "Sí. La palabra diaria es una al día, pero en Fácil, Medio y Difícil tienes una palabra nueva para practicar siempre que quieras."],
      ],
    },
    battleship: {
      intro:
        "Juega a Hundir la flota gratis online contra Hops, la tortuga: esconde tus barquitos de madera en la carta náutica y dispara por turnos hasta que una de las dos flotas se vaya a pique. Es la batalla naval de toda la vida (como se la conoce en Latinoamérica), pensada para jugar en el móvil. También puedes jugar a Hundir la flota online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Hops y tú esconden cinco barcos cada uno en una carta náutica de 10×10, de 5, 4, 3, 3 y 2 casillas. Los barcos nunca se tocan entre sí.",
        "Pulsa Mezclar barcos hasta que te guste cómo quedan y luego pulsa Empezar batalla.",
        "Toca una casilla de las aguas de Hops para disparar. Un marcador naranja significa tocado y un aro blanco, agua.",
        "Si tocas un barco (o lo hundes), vuelves a disparar. Cuando fallas, le toca a Hops disparar a tus aguas.",
        "Hunde todos los barcos de Hops antes de que él hunda los tuyos y ganarás. Fácil, Medio y Difícil deciden lo bien que apunta Hops.",
      ],
      tips: [
        "Empieza disparando en forma de tablero de ajedrez: todos los barcos miden al menos dos casillas, así que basta con probar una casilla sí y otra no para encontrarlos.",
        "Después de un tocado, dispara a las cuatro casillas de alrededor y, en cuanto consigas el segundo, sigue esa línea.",
        "Como los barcos nunca se tocan, las casillas que rodean a un barco hundido están vacías. No malgastes disparos ahí.",
        "Al final de la partida, piensa dónde podría caber el barco más grande que siga a flote y apunta ahí.",
        "Para jugar online con un amigo, abre la pestaña En línea, elige Jugar con un amigo y envíale el enlace. La partida empieza en cuanto lo abra: los dos colocan sus barcos a la vez y pulsan ¡Listo!; después cada disparo tiene un reloj de 30 segundos. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento.",
      ],
      faq: [
        ["¿Hundir la flota es gratis?", "Sí. Juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas y sin crear cuenta."],
        ["¿Es muy listo Hops?", "En Fácil, Hops dispara al azar, pero remata los barcos que toca. En Medio busca tus barcos siguiendo un patrón. En Difícil calcula en qué casillas es más probable que estén tus barcos."],
        ["¿Es el clásico juego de hundir barcos?", "Sí. Es el clásico juego naval de adivinar dónde están los barcos, también conocido como batalla naval, pero en una carta náutica y con barquitos de juguete."],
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
        "Juega gratis a Block Puzzle, el clásico juego de bloques: arrastra bloques de cristal de colores a una vidriera de 9×9, llena filas, columnas y cuadros de 3×3 para borrarlos y encadena combos para sumar muchos puntos. Sin descargas, pensado para el móvil y con un reto diario.",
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
        ["¿El juego da piezas malas a propósito?", "No. Las piezas salen solo de la semilla y de la mezcla fija de cada dificultad, igual para todos. El juego nunca mira cómo juegas para ponértelo más difícil; solo revisa el tablero para que nunca te toque una bandeja en la que no cabe nada. Todo depende de tu habilidad."],
      ],
    },
    mahjong: {
      intro:
        "Juega al mahjong gratis online, sin descargas: el clásico Mahjong Solitario de emparejar fichas con el estilo Porcelana y Peonía de GameLake: los clásicos caracteres, círculos y bambúes pintados como porcelana azul y blanca, en una tranquila casa de té. Todos los tableros están pensados para que se puedan despejar.",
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
        ["¿Qué fichas puedo emparejar?", "Fichas idénticas, como dos 5 de círculos. Las cuatro flores emparejan entre sí, y las cuatro estaciones también."],
        ["¿Este Mahjong es gratis?", "Sí. Juega al mahjong gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin crear una cuenta."],
        ["¿Hay un Mahjong diario?", "Sí. El tablero Diario es el mismo para todos ese día y tiene su propia clasificación."],
        ["¿Qué diferencia hay entre el Mahjong y el Mahjong Solitario?", "El Mahjong clásico es para cuatro jugadores que roban y descartan fichas para formar manos. El Mahjong Solitario usa las mismas fichas en un puzle para uno: emparejar fichas libres hasta vaciar el tablero."],
        ["¿Cómo se juega al Mahjong?", "Toca dos fichas iguales que estén libres (sin nada encima y con un lado abierto) y desaparecen. Cualquier flor va con otra flor y cualquier estación con otra estación. En Fácil se atenúan las fichas que aún no puedes coger."],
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
        ["¿Qué es el Solitario Spider?", "Un solitario con dos barajas y diez columnas. Formas escaleras del Rey al As y cada escalera completa de un solo palo sale de la mesa."],
        ["¿Hay un Solitario Spider diario?", "Sí. La partida Diaria usa dos palos y es la misma para todos ese día, con su propia clasificación."],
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
        ["¿Qué es el FreeCell?", "Un solitario de una baraja en el que las 52 cartas se reparten boca arriba en ocho columnas, con cuatro celdas libres para dejar cartas. Como no hay nada oculto ni mazo, se gana planificando, no por suerte."],
        ["¿Hay un FreeCell diario?", "Sí. La partida Diaria es la misma para todos ese día y tiene su propia clasificación."],
      ],
    },
    minesweeper: {
      intro:
        "El Buscaminas clásico, rehecho para el móvil: despeja el prado sin desenterrar las minas escondidas bajo las casillas. Todos los tableros se resuelven solo con lógica, así que nunca tendrás que adivinar.",
      howTo: [
        "Toca cualquier casilla para cavar. El primer toque siempre es seguro y suele abrir un buen trozo del campo.",
        "Un número indica cuántas minas tocan esa casilla, contando las diagonales.",
        "Cuando estés seguro de que una casilla esconde una mina, mantenla pulsada (o haz clic derecho en el ordenador) para clavar una bandera.",
        "Abre todas las casillas seguras para despejar el campo. Desenterrar una mina termina la partida.",
        "Elige Fácil (9×9, 10 minas), Medio (14×10, 21) o Difícil (18×12, 36), o juega el campo Diario, igual para todos.",
      ],
      tips: [
        "Empieza por los bordes de la zona abierta: un 1 que toca una sola casilla cerrada significa que esa casilla es una mina.",
        "Si un número ya tiene todas sus minas marcadas, el resto de casillas a su alrededor son seguras.",
        "Busca los patrones 1-2-1 y 1-2-2-1 junto a los bordes; siempre se resuelven igual.",
        "¿Atascado? Toca Enséñame: Hops ilumina los números que hay que leer y las casillas que deciden, te explica por qué, y el trébol de la suerte te salva una vez por partida.",
      ],
      faq: [
        ["¿Este Buscaminas es gratis?", "Sí. El Buscaminas de GameLake es gratis en el navegador del móvil, la tableta y el ordenador, sin descargas ni registro."],
        ["¿Alguna vez tengo que adivinar?", "No. Todos los tableros se generan para poder resolverse con lógica desde el primer toque."],
        ["¿Cómo pongo una bandera en el móvil?", "Mantén pulsada una casilla, o cambia el botón de modo a Bandera y toca."],
        ["¿Qué es el campo Diario?", "Un tablero al día, el mismo para todos los jugadores. Tu tiempo y tu puntuación van a la clasificación de hoy, y resolverlo cada día suma a tu racha."],
        ["¿Qué significan los números del Buscaminas?", "Cada número dice cuántas minas tocan esa casilla, contando las ocho vecinas, también en diagonal. Un 1 junto a una sola casilla cerrada indica que ahí hay una mina."],
        ["¿Cómo se juega al Buscaminas?", "Toca una casilla para excavar; la primera siempre es segura. Usa los números para deducir dónde están las minas, márcalas con banderas y abre todas las casillas seguras para ganar."],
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
        ["¿Cómo se juega al sudoku?", "Rellena la cuadrícula de 9×9 para que cada fila, cada columna y cada caja de 3×3 tenga los números del 1 al 9 una sola vez. Empieza por las filas y cajas más llenas: tienen menos opciones."],
        ["¿El sudoku es bueno para el cerebro?", "Es un buen ejercicio diario de lógica, concentración y memoria de trabajo, sobre todo si lo resuelves razonando en vez de adivinar. Es un hábito divertido, no un tratamiento médico."],
      ],
    },
    wordsearch: {
      intro:
        "Sopa de letras gratis con temas distintos en ocho idiomas. Encuentra todas las palabras escondidas en la cuadrícula, desde tableros tranquilos de 8×8 hasta sopas de 12×12 con palabras en todas las direcciones.",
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
        "Para competir con alguien, abre la pestaña Carrera. Jugar con un amigo te da un enlace para enviárselo; Partida rápida busca a la siguiente persona que juegue en español y, si nadie aparece en 20 segundos, juegas contra Hops. Los dos tienen la misma sopa de letras y gana quien encuentre antes todas las palabras.",
      ],
      faq: [
        ["¿La sopa de letras es gratis?", "Sí, se juega gratis en el navegador y sin descargas. Cada partida genera una sopa de letras nueva, y también hay una Diaria."],
        ["¿Qué temas hay?", "Cada sopa de letras tiene un tema, por ejemplo la vida en el lago, animales, frutas, el tiempo o deportes, con palabras en tu idioma."],
        ["¿Puedo jugar en el móvil?", "Sí. Está pensada para pantallas táctiles: desliza el dedo sobre una palabra o toca su primera y su última letra."],
        ["¿Hay sopa de letras multijugador?", "Sí. Elige Carrera y luego Jugar con un amigo para enviar un enlace, o Partida rápida para competir con alguien que busque partida en español. Los dos tienen la misma sopa de letras y gana quien termine primero. Es gratis y no necesitas cuenta."],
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
        ["¿Puedo jugar con un amigo?", "Sí. Elige Carrera y luego Jugar con un amigo para enviarle un enlace. Los dos tienen las mismas letras y gana quien ordene antes todas las palabras."],
      ],
    },
    memory: {
      intro:
        "Juega al juego de memoria gratis online: gira dos cartas cada vez y encuentra todas las parejas. Elige un tablero de 6 a 18 parejas con tesoros de bazar (las cartas Postales cósmicas y Explorador de islas se desbloquean al subir de nivel), supera tu récord en Solo, reta a Hops en Fácil, Medio o Difícil, juega con amigos en el mismo dispositivo u online y prueba el tablero diario, el mismo para todos.",
      howTo: [
        "Todas las cartas empiezan boca abajo. Toca una carta para darle la vuelta y luego toca otra.",
        "Si los dos dibujos son iguales, la pareja es tuya y vuelves a jugar. Si no, las dos cartas se dan la vuelta: ¡recuerda dónde estaban!",
        "En Solo, completa el tablero en el menor número de turnos. Menos turnos dan más estrellas, y se guarda tu récord de cada tamaño.",
        "Contra Hops o con amigos se juega por turnos. Gana quien tenga más parejas cuando se encuentra la última.",
        "El tablero diario tiene las mismas 12 parejas para todos ese día, así puedes comparar tus turnos con tus amigos.",
      ],
      tips: [
        "Empieza por una esquina y recorre el tablero en orden: las posiciones seguidas se recuerdan mejor que al azar.",
        "Di en voz baja el nombre de cada dibujo que aparece (garza, arriba a la izquierda; pato, en el centro) para recordarlo mejor.",
        "Si la pareja de tu primera carta aún no ha salido, gira una carta que nadie haya visto: así siempre aprendes algo nuevo.",
        "Fíjate también en los turnos de Hops: cada carta que gira es información gratis para ti.",
        "¿Atascado? Toca Enséñame y Hops te señala una pareja que ya viste o te dice qué carta probar.",
      ],
      faq: [
        ["¿Cómo se juega al juego de memoria?", "Se ponen todas las cartas boca abajo. En cada turno se giran dos. Si son pareja, te las quedas y vuelves a jugar; si no, se dan la vuelta otra vez. Cuando se encuentran todas, gana quien tenga más parejas."],
        ["¿Cuántas cartas tiene un juego de memoria?", "Aquí eliges: 12 cartas (6 parejas), 16 (8), 20 (10), 24 (12) o 36 cartas (18 parejas). Los tableros pequeños son ideales para niños; 36 cartas es todo un reto."],
        ["¿Es bueno el juego de memoria para niños?", "Sí. Buscar parejas entrena la memoria a corto plazo, la concentración y la atención, y los dibujos no necesitan saber leer. Empieza con 6 parejas y sube cuando resulte fácil."],
        ["¿Cuál es la mejor estrategia?", "Gira cartas nuevas cuando no conozcas ninguna pareja y llévate primero las parejas que ya viste. Recuerda también las cartas que giran tus rivales."],
        ["¿Puedo jugar con amigos?", "Sí. Elige Amigos para jugar de 2 a 4 por turnos en el mismo dispositivo, o En línea para jugar con amigos desde cualquier sitio con un enlace o un código, o con una partida rápida."],
      ],
    },
    drawtogether: {
      intro:
        "Juega gratis a Dibujar juntos: dos personas dibujan un mismo cuadro a la vez, cada una en su móvil u ordenador, y ven los trazos del otro aparecer en directo. Herramientas sencillas y rápidas (lápiz, rotulador transparente, cera, arcoíris, sellos y relleno) que van fluidas por muy detallado que sea el dibujo, y un enlace de invitación gratis sin registrarse. También puedes dibujar a solas en este dispositivo y guardar la imagen.",
      howTo: [
        "Elige Online, crea una mesa y envía el enlace a tu pareja. Cuando lo abra, estarán en el mismo lienzo.",
        "Elige una herramienta debajo del lienzo: Lápiz, Rotulador, Cera, Arcoíris, Sellos, Goma o Rellenar. Luego toca un color, o el último para mezclar el tuyo.",
        "Pinta con el dedo, el ratón o un lápiz. Los trazos de tu pareja aparecen mientras los dibuja, con su nombre junto a su pincel.",
        "Deshacer solo quita tus propias líneas. Con el botón de menú cambias el papel o empiezas un lienzo nuevo (online, los dos tienen que decir que sí).",
        "Toca Guardar para conservar el cuadro terminado en tu dispositivo. No se sube nada.",
      ],
      tips: [
        "Colorea primero las zonas grandes con el Rotulador transparente y luego dibuja los contornos encima con el Lápiz.",
        "Dibuja una forma cerrada con el Lápiz y rellénala con un toque. Los Sellos reparten corazones, estrellas o flores a lo largo de una línea.",
        "Amplía con dos dedos para los detalles pequeños y toca el porcentaje para volver a ver todo el dibujo.",
        "¿Sin ideas? Toca ¿Una idea? y Hops les propone algo para pintar juntos.",
        "Repártanse el trabajo: uno pinta el fondo y el otro lo que va delante. Es una forma divertida de hablar sin palabras.",
      ],
      faq: [
        ["¿Pueden dos personas dibujar en el mismo lienzo online?", "Sí. Elige **Online**, crea una mesa y envía el enlace. Cada uno pinta en su dispositivo y ven los trazos del otro mientras se dibujan, sin cuenta ni app."],
        ["¿Dibujar juntos es gratis?", "Sí, es gratis en el navegador del móvil, la tableta o el ordenador. No hay compras ni nada que instalar."],
        ["¿Mi pareja puede deshacer mis líneas?", "No. Deshacer solo quita tus propias líneas, nunca las de la otra persona. Los dos pueden usar la goma en cualquier parte del dibujo, igual que en papel."],
        ["¿Cómo guardo nuestro dibujo?", "Toca **Guardar**. La imagen se crea en tu dispositivo, con el papel elegido, y se guarda o se comparte desde ahí. No se sube a ningún sitio."],
        ["¿Qué pasa si mi pareja se va?", "El cuadro se queda. Puedes seguir pintando a solas o invitarla de nuevo y la mesa nueva empieza con el mismo cuadro."],
      ],
    },
    lovetester: {
      intro:
        "Juega gratis al Love Tester: una máquina del amor de arcade retro para dos. En vez de adivinar con sus nombres, mide algo real: si pueden tocar al mismo ritmo. Cada uno tiene un botón; cuanto más juntos caigan sus toques, más se calienta el medidor, de Frío polar a Almas gemelas. En un móvil o teclado, o en dos móviles con un enlace.",
      howTo: [
        "Escriban sus nombres, elijan un ritmo (Baile lento, Flechazo pop o Cita rápida) y pulsen Encender la máquina.",
        "Tras la cuenta atrás, los anillos vuelan hacia el corazón. Toca tu botón cuando un anillo llegue. Con teclado, el botón izquierdo es A y el derecho, L.",
        "Cada compás puntúa lo cerca que cayeron sus dos toques entre sí y del ritmo. Los toques juntos llenan el medidor más rápido.",
        "A los 30 segundos la máquina da su veredicto: nivel de amor, cuántas veces estuvieron en sintonía, mejor racha y quién suele adelantarse o retrasarse.",
      ],
      tips: [
        "Miren el mismo anillo, no los pulgares del otro.",
        "Empiecen con Baile lento y prueben uno más rápido cuando tengan el ritmo.",
        "Cuenten el compás en voz alta juntos. Funciona mejor de lo que parece.",
      ],
      faq: [
        ["¿Cómo funciona el Love Tester?", "Mide el ritmo, no los nombres. En cada compás tocan los dos, y cuanto más juntos y a tiempo, más alta la puntuación de amor."],
        ["¿Podemos jugar en dos móviles?", "Sí. Elijan En línea y envía el enlace a tu pareja. Los dos pulsan Listo y la máquina les da la entrada a la vez."],
        ["¿Cómo sacar un 100% en el test del amor?", "Toca a la vez que tu pareja, justo al ritmo, durante toda la ronda. Cuanto más juntos caigan vuestros toques, más sube el medidor; si seguís sincronizados hasta el final, la máquina dice Almas gemelas."],
      ],
    },
    escaperoom: {
      intro:
        "Juega gratis a un escape room online para dos en tu navegador: La casa del relojero. Tú estás encerrado en el estudio y tu amigo en el taller de al lado, y cada habitación guarda las pistas de los candados de la otra. Léele tus relojes, que te lea sus tarros, pasaos un engranaje y una llave por la trampilla y girad las manillas a la vez para salir. Unos 20 minutos, sin descargas, con cada habitación hecha en 3D real. Hay cuatro casos: La casa del relojero, El coche cama (dos compartimentos de un tren nocturno), Suite 214 (dos suites de un gran hotel de los años veinte) y el difícil, La galería nocturna: un museo después del cierre, tres salas y catorce candados.",
      howTo: [
        "Elige un caso, pulsa Jugar con un amigo y envía el enlace de invitación. Cada uno tiene una de sus dos habitaciones.",
        "Arrastra para mirar alrededor de la habitación y toca lo que te llame la atención para verlo de cerca. Los candados se abren desde los primeros planos.",
        "Tus pistas abren sus candados y las suyas los tuyos, así que hablad: escribid en el tubo acústico, mandad un mensaje rápido o llamaos.",
        "Pasad objetos por la trampilla de la pared. Cuando las dos puertas estén abiertas, girad las manillas en el mismo momento para escapar.",
      ],
      tips: [
        "Describe exactamente lo que ves: tamaños, colores, símbolos y el orden de las cosas importan.",
        "¿Atascados? Cada candado tiene tres pistas, de un empujoncito a la solución. Cada tres pistas cuestan una estrella.",
        "Jugad con un ordenador y un móvil, o con dos móviles en el mismo sofá: cada uno necesita su pantalla.",
      ],
      faq: [
        ["¿Cómo se juega a un escape room online para dos?", "Cada jugador abre su habitación en su dispositivo. Las pistas de los candados de una habitación están en la otra, así que os contáis lo que veis y os pasáis objetos por una trampilla hasta abrir las dos puertas."],
        ["¿Este escape room online es gratis?", "Sí. Es gratis, funciona en el navegador del móvil y del ordenador y no necesita descargas ni cuenta."],
        ["¿Puedo jugar a la escape room solo?", "Sí. Pulsa Jugar solo en cualquier caso y juegas las dos salas tú mismo: toca el botón de sala de arriba para cambiar, y lo que pasas por la trampilla llega directo a tu otra sala. Una cerradura que necesita a los dos te da 15 segundos para ir de una puerta a la otra. Las fugas en solitario cuentan en la misma clasificación que las de dos."],
        ["¿Cuánto dura?", "La mayoría de las parejas escapan de La casa del relojero en 15 a 30 minutos. Termina en menos de 18 con pocas pistas para tres estrellas."],
        ["¿Cuántos casos hay?", "Cuatro: La casa del relojero, El coche cama, Suite 214 y La galería nocturna. Cada uno tiene sus habitaciones, sus propios acertijos y su forma de pasar cosas: una trampilla, el hueco bajo una puerta, un montaplatos o una ranura de objetos perdidos."],
        ["¿Por qué es difícil La galería nocturna?", "Cada pista está repartida entre las dos salas, así que nadie abre un candado solo. Tres códigos erróneos seguidos bloquean ese candado 20 segundos, las pistas se abren a los tres minutos y cada una suma dos minutos a vuestro tiempo. Al final os reunís en la cámara acorazada y tiráis de las dos palancas en menos de dos segundos."],
      ],
    },
    twotruths: {
      intro:
        "Juega gratis a Dos verdades y una mentira online: el clásico para conocerse mejor, en pareja, con amigos o en una fiesta. Escribe tres cosas sobre ti, dos verdades y una mentira, y los demás intentan pillar la mentira. ¿Sin ideas? Toca Dame una idea para ver comienzos de frase de cinco packs, de Amigos a Fiesta. Pasen un solo móvil o jueguen cada uno en el suyo con un enlace de invitación.",
      howTo: [
        "Añade los nombres (de 2 a 8), elige un pack y cuántos turnos por jugador, y pulsa Abrir el caso.",
        "Quien cuenta escribe tres frases sobre sí mismo, marca cuál es la mentira y la confirma. Los demás no miran.",
        "Pasa el móvil: cada jugador elige la frase que cree que es la mentira. Antes puedes hacerle una pregunta a quien cuenta.",
        "Se revela la mentira: 10 puntos a cada uno que la pilló y 10 a quien cuenta por cada jugador engañado. Luego cuenta la historia de una verdad.",
      ],
      tips: [
        "Las mejores mentiras son aburridas: un detalle pequeño y creíble funciona mejor que una historia loca.",
        "Haz que una verdad suene tan rara que parezca la mentira.",
        "En línea todos escriben a la vez, así que la ronda va rápida incluso con ocho jugadores.",
      ],
      faq: [
        ["¿Cómo se juega a Dos verdades y una mentira?", "Cada jugador dice tres frases sobre sí mismo: dos son verdad y una es mentira. Los demás adivinan cuál es la mentira. Pillarla da puntos a quien adivina; engañar da puntos a quien cuenta."],
        ["¿Qué ideas sirven para dos verdades y una mentira?", "Funcionan mejor los datos pequeños y concretos: tu primer trabajo, una comida que odias, un sitio donde has estado. Toca Dame una idea en el juego para ver comienzos de frase sobre infancia, viajes, la pareja y más."],
        ["¿Se puede jugar a Dos verdades y una mentira online?", "Sí. Elige En línea, invita a tus amigos o a tu pareja con un enlace y cada uno juega en su móvil. Es gratis y no hace falta descargar nada."],
      ],
    },
    minddial: {
      intro:
        "Juega gratis a Mind Dial: un juego de pistas para 2 a 8 jugadores. Cada carta es una escala entre dos opuestos, como Frío y Caliente. Un jugador ve en secreto dónde está el objetivo y da una pista; los demás giran la aguja para encontrarlo. Se puntúa en equipo, así que es ideal para parejas, amigos y familia. Pásense un móvil o jueguen en varios con un enlace.",
      howTo: [
        "Añade los nombres (de 2 a 8), elige 6 o 10 cartas y pulsa Empezar.",
        "Quien da la pista coge el móvil, mira el objetivo secreto y piensa una pista que encaje en ese punto de la escala. Dila en voz alta o escríbela.",
        "Pasa el móvil: los demás leen la pista, arrastran la aguja hasta donde creen que está el objetivo y confirman.",
        "Aparece el objetivo: 4 puntos en el centro, 3 cerca, 2 casi. Quien da la pista cambia en cada carta. Al final se suman los puntos del equipo.",
      ],
      tips: [
        "Una buena pista está en un punto intermedio: entre Frío y Caliente, «sopa» apunta más caliente que «helado».",
        "Coméntenlo antes de confirmar. Discutir la aguja es la mitad de la diversión.",
        "En varios móviles cada uno pone su aguja y el equipo se lleva la media.",
      ],
      faq: [
        ["¿Cómo se juega a Mind Dial?", "Un jugador ve un punto oculto en una escala entre dos opuestos y da una pista. Los demás giran la aguja hasta donde creen que está. Cuanto más cerca, más puntos para todo el equipo."],
        ["¿Cuántos pueden jugar?", "De 2 a 8, en un móvil compartido o cada uno en el suyo con un enlace de invitación."],
        ["¿Es gratis?", "Sí, gratis y en el navegador, sin descargas ni cuenta."],
      ],
    },
    mash: {
      intro:
        "Juega gratis a MASH en línea: el clásico juego de papel del cole para adivinar el futuro, en una hoja de cuaderno. MASH son las cuatro casas: Mansión, Piso, Chabola y Casa. Escribe cuatro opciones para la luna de miel, el trabajo, la mascota, el vehículo y la cita ideal (o deja nuestras ideas), dibuja la espiral y MASH cuenta hasta tu futuro. ¿En pareja? Escriban las opciones del otro y a reír.",
      howTo: [
        "Escribe de quién es el futuro y rellena cuatro opciones por línea, o toca el dado para nuevas ideas.",
        "Pulsa Dibujar la espiral y toca Para cuando quieras. El número de vueltas es tu número mágico.",
        "MASH va contando por todas las opciones y tacha cada una en la que cae, saltándose las líneas que ya tienen una sola.",
        "Cuando cada línea tiene una opción, ese es tu futuro. Compártelo, vuelve a girar o haz el de tu pareja.",
      ],
      tips: [
        "Mezcla opciones de ensueño con otras absurdas: los futuros graciosos son los mejores para compartir.",
        "En pareja: escribe en secreto las opciones del otro y deja que dibuje la espiral.",
      ],
      faq: [
        ["¿Qué significa MASH?", "Son las iniciales en inglés de Mansion, Apartment, Shack y House: los cuatro sitios donde podrías vivir. Las demás líneas las eliges tú."],
        ["¿Cómo funciona la cuenta?", "Tu número mágico va contando por todas las opciones que quedan y tacha cada una en la que cae, hasta que cada línea tiene una sola."],
        ["¿Qué es el juego MASH?", "Un juego de adivinación en papel de los tiempos del cole: escribes opciones para tu casa, trabajo, mascota y más, dibujas una espiral para sacar un número mágico y cuentas hasta quedarte con un futuro. Es solo para reír."],
        ["¿Cómo se juega al MASH en papel?", "Escribe MASH arriba, pon cuatro opciones en cada lista y dibuja una espiral hasta que alguien diga basta; cuenta sus vueltas. Cuenta las opciones con ese número, tachando la que toque, hasta que quede una en cada lista."],
      ],
    },
    fortune: {
      intro:
        "Juega gratis al comecocos de papel: el clásico del colegio, hecho para dos. Uno mueve el papel, el otro elige un color y dos números, y la última solapa revela la fortuna. Cuatro series (Amor, Nuestro futuro, Retos para dos e Ideas de citas), o escribe tus ocho fortunas y manda el enlace a tu pareja.",
      howTo: [
        "Elige una serie. Tu pareja elige uno de los cuatro colores.",
        "El comecocos se abre una vez por cada letra del color, a lo ancho y a lo alto. Tu pareja elige uno de los números que se ven.",
        "Se abre tantas veces como el número. Tu pareja elige un último número y esa solapa se levanta con la fortuna.",
        "Vuelve a preguntar con el mismo o dobla uno nuevo con ocho fortunas nuevas.",
      ],
      tips: [
        "Túrnense: uno mueve el papel, el otro elige, y luego cambian.",
        "Retos para dos e Ideas de citas son para hacerlos de verdad: prueben uno esta noche.",
        "Haz el tuyo: escribe ocho frases bonitas y manda el enlace para que tu pareja abra el comecocos que hiciste.",
      ],
      faq: [
        ["¿Cómo funciona un comecocos de papel?", "Eliges un color y se abre una vez por letra, eliges un número y se abre tantas veces, y luego eliges un último número y levantas su solapa para leer la fortuna."],
        ["¿Puedo escribir mis propias fortunas?", "Sí. Elige Haz el tuyo, escribe ocho fortunas y juega con ellas o manda el enlace a tu pareja."],
        ["¿Es gratis?", "Sí. Es gratis en el navegador del móvil o del ordenador, sin descargas."],
        ["¿Cómo se hace un comecocos de papel?", "Coge un cuadrado de papel, dobla las cuatro esquinas al centro, dale la vuelta y vuelve a doblarlas al centro. Dóblalo por la mitad en los dos sentidos y mete los dedos en los cuatro bolsillos. Escribe colores fuera, números dentro y un mensaje bajo cada solapa."],
        ["¿Qué escribir en un comecocos?", "Colores en las cuatro caras de fuera, ocho números en las caras de dentro y ocho mensajes bajo las solapas: preguntas, retos o planes. Aquí puedes elegir un paquete o escribir tus propios ocho mensajes."],
      ],
    },
    coupleshow: {
      intro:
        "Juega gratis al show de las parejas: un concurso de tele retro para dos, al estilo de los clásicos programas de recién casados, en un solo móvil. En cada pregunta, la persona de la que trata elige en secreto su respuesta, pasa el móvil y su pareja adivina. Si coincide, suma puntos: 10 en la ronda 1, 20 en la 2 y 30 en la final. Tres rondas, doce preguntas, dos atriles y un gran pulsador rojo.",
      howTo: [
        "Escribid vuestros nombres y pulsad Empezar el show.",
        "La tarjeta dice de quién trata la pregunta. Esa persona elige su respuesta mientras la otra no mira.",
        "Pasad el móvil. La pareja adivina; si coincide, suma los puntos de la ronda.",
        "Pulsad el botón para la siguiente pregunta. Tras tres rondas, la final muestra cuántas habéis acertado.",
      ],
      tips: [
        "No lo penséis mucho: el primer instinto suele acertar.",
        "Hablad de cada fallo. Las sorpresas son lo mejor.",
        "La ronda 3 trata de vosotros y vale el triple, así que todo puede cambiar.",
      ],
      faq: [
        ["¿Cómo se juega un concurso de parejas en casa?", "Uno responde en secreto una pregunta sobre sí mismo, el otro adivina y, si coincide, suma puntos. El show de las parejas lleva las preguntas, los turnos y los puntos en un solo móvil."],
        ["¿Puntuamos los dos?", "Sí. Quien acierta se lleva los puntos, así que los dos suman."],
        ["¿Es gratis?", "Sí. Es gratis en el navegador, sin descargas ni registro."],
        ["¿Cómo se juega a un concurso de parejas en casa?", "Uno responde en secreto una pregunta sobre sí mismo y el otro intenta adivinarla; si coincide, suma puntos. El show de las parejas lleva las preguntas, los turnos y los puntos en un solo móvil."],
        ["¿Cuántas preguntas hay?", "Cada show tiene tres rondas de cuatro preguntas, elegidas de un grupo más grande, así que el siguiente pregunta otras cosas."],
      ],
    },
    duet: {
      intro:
        "Ritmo a Dúo es un juego de ritmo gratis para dos en el navegador. Uno toca la melodía en el keytar, el otro la batería, y las notas bajan por dos pistas al compás de la música. Las notas doradas de dúo bajan por las dos pistas a la vez: tocadlas juntos para llenar la Armonía y activar el modo Dúo con puntos dobles. 24 canciones originales, del vals a la disco, tres dificultades y una banda de tortugas. Jugad en un teclado, en un móvil con tres botones cada uno, o en línea en dos móviles con un enlace de invitación.",
      howTo: [
        "El jugador 1 (rosa, la melodía) toca con A, S y D. El jugador 2 (azul, la batería) toca con J, K y L o las flechas. En el móvil, cada uno tiene tres botones abajo.",
        "Pulsa la tecla del carril justo cuando la nota llega a la línea de abajo. Perfecto, Genial y Bien dan puntos; si una nota pasa de largo, es Fallo.",
        "Las notas doradas bajan por las dos pistas a la vez. Tocadlas juntos y la Armonía sube; los aciertos perfectos también la llenan y los fallos la vacían.",
        "Con la Armonía llena empieza el modo Dúo: cada punto vale el doble durante ocho tiempos. Terminad la canción para una nota de S a D; cada canción abre la siguiente.",
      ],
      tips: [
        "Escuchad además de mirar: las notas de melodía siguen la canción y las de batería siguen el bombo, la caja y el charles.",
        "Contad juntos antes de las notas doradas, en voz alta si hace falta. Acertarlas a la vez vale mucho más que un combo largo en solitario.",
        "Empezad en Fácil: tiene menos notas, sin charles, y caen más despacio.",
      ],
      faq: [
        ["¿Podemos jugar en dos móviles?", "Sí. Elige En línea, crea una mesa y manda el enlace a tu pareja: cada uno toca su parte en su móvil y la canción empieza a la vez en los dos."],
        ["¿Puedo jugar solo?", "No, Ritmo a Dúo está hecho para dos: uno toca la melodía y el otro la batería. En línea puedes jugar con alguien que no está a tu lado."],
        ["¿Cómo se saca una S?", "Acertad cerca del 94 % de las notas entre los dos. Los perfectos cuentan más, y mantener la Armonía llena dobla la puntuación."],
      ],
    },
    armory: {
      intro:
        "Juega gratis a Armory Range: un juego de armas en primera persona en el que montas una armería y limpias un campo de tiro de enemigos. Compra armas, suelta un arma sobre su gemela para mejorarla y sube de una pistola pequeña a rifles con mira, una ametralladora de cinta y una minigun: 16 modelos en tres series y después estrellas sin fin. En el campo el arma dispara sola mientras la mira está sobre un objetivo, así que la habilidad está en dónde apuntas y cuándo recargas. Los tiros a la cabeza pagan el doble, las rachas multiplican tus monedas y la caja de suministros te da un arma gratis cada pocos minutos. Sin descargas, en ordenador o móvil.",
      howTo: [
        "Pulsa Jugar para empezar la siguiente misión. Los enemigos entran por las puertas y se cubren tras cajas y barriles.",
        "Apunta con el ratón o arrastrando el dedo en el móvil. El arma dispara sola mientras la mira está sobre alguien; un clic o mantener el botón también dispara.",
        "El anillo de cada enemigo se llena antes de que te dispare. Abate primero al que tenga el anillo casi lleno y no dejes que tu barra de vida llegue a cero.",
        "Pulsa R (o Recargar en el móvil) para recargar. Pulsa otra vez cuando la barra esté en la marca dorada para una recarga perfecta: cargador lleno al instante y más daño hasta vaciarlo.",
        "Abre la Armería (el botón de arriba o E) para comprar armas. Suelta un arma sobre su gemela para subir de nivel y toca un arma para llevarla en la mano. Cada arma del estante también da monedas.",
        "La pestaña de Munición vende balas pesadas, cargadores ampliados, manos rápidas y puntas huecas. Completa misiones para ganar monedas y hasta tres estrellas, y repite las que ya has superado.",
      ],
      tips: [
        "Apunta a la cabeza: hace el doble de daño y una baja a la cabeza paga el doble.",
        "Mantén la racha: cada tres bajas sin recibir daño sube tu multiplicador de monedas, hasta ×2,5.",
        "Mejora una pareja antes de volver a comprar: los precios suben con cada arma que compras y fusionar no cuesta nada.",
        "Abre la caja de suministros en cuanto tiemble: da un arma gratis, a veces de un nivel más.",
        "Los escudos bloquean los tiros al cuerpo: espera a ver la cabeza o usa un francotirador.",
        "Con un francotirador, un tiro mortal a la cabeza acerca la vista, y uno de un solo disparo ralentiza el tiempo un instante.",
        "Recarga entre oleadas, no en mitad del combate, e intenta acertar siempre la marca dorada.",
      ],
      faq: [
        ["¿Armory Range es gratis?", "Sí. Se juega en el navegador en gamelake.com, sin descargas ni registro, en ordenador, tableta o móvil."],
        ["¿Cómo mejoro un arma?", "Suelta un arma sobre otra del mismo nivel en la armería. La pareja se convierte en un arma del nivel siguiente, con más daño y más monedas por segundo."],
        ["¿Cuántas armas hay?", "Dieciséis modelos, de la pistola Pip a la minigun Spinner, en tres series: Field, Mk II con anillo dorado y Mk III con anillo cian. Pasado el nivel 48, las armas ganan estrellas."],
        ["¿Conservo las monedas si fallo una misión?", "Sí. Cada baja paga al momento y te la quedas, ganes o pierdas. Completar una misión añade un bonus y hasta tres estrellas."],
        ["¿Gana monedas mientras no juego?", "Sí. Tu estante sigue ganando a mitad de ritmo hasta dos horas con el juego cerrado."],
        ["¿Tengo que hacer clic para disparar?", "No. El arma dispara sola mientras la mira está sobre un objetivo, así que puedes centrarte en apuntar, buscar la cabeza y recargar."],
        ["¿Puedo jugar contra un amigo?", "Sí. Desafía a un amigo os da a los dos los mismos enemigos y la misma arma prestada durante dos minutos; ganan las bajas, los tiros a la cabeza y terminar rápido y con vida."],
      ],
    },
    riftpatrol: {
      intro:
        "Juega gratis a Rift Patrol: un shooter sobre raíles en el que los monstruos salen por grietas abiertas en toda una calle de la ciudad. La cámara te lleva calle arriba, parada a parada, y gira hacia donde aparecen: una grieta en la calzada, otra junto a un garaje, la puerta de un patio oscuro o un agujero en el cielo que deja caer un diablillo delante de ti. Tú apuntas y disparas. Cuando un monstruo va a atacar, una mira se cierra sobre él, verde, amarilla y roja: dispárale antes de que se fije. Despeja una parada y su grieta se cierra. Los tiros a la cabeza llenan la Furia, que ralentiza el tiempo. El mapa 1 termina con el Rey Bruto.",
      howTo: [
        "Pulsa Jugar: la cámara sube por la Calle Cuarta hasta la primera grieta.",
        "Apunta y haz clic para disparar, o toca en el móvil. Tienes seis balas: R, clic derecho o el botón Recargar.",
        "Cuando un monstruo va a atacar, una mira se cierra sobre él de verde a rojo. Dispara antes de que se fije o pierdes una vida.",
        "Despeja cada parada y la cámara gira hacia el siguiente lugar. Al final, dispara a los ojos del Rey Bruto cuando levanta la maza.",
      ],
      tips: [
        "Apunta a la cabeza: doble daño, doble puntos y llena la Furia.",
        "Dispara primero a la mira más roja, no al más cercano.",
        "Si se abre una grieta en el cielo, un diablillo va a caer delante de ti.",
        "Recarga mientras la cámara se mueve, no cuando una mira está roja.",
      ],
      faq: [
        ["¿Rift Patrol es gratis?", "Sí. Se juega en el navegador, sin descargas ni registro, en ordenador o móvil."],
        ["¿Qué significa la mira sobre un monstruo?", "Que va a atacar. Empieza verde y amplia, se cierra en amarillo y se pone roja justo antes del golpe."],
        ["¿Cómo venzo al Rey Bruto?", "Dispara a sus ojos brillantes cuando levanta la maza: dos impactos lo aturden. Abate a los diablillos que llama."],
      ],
    },
    hardest: {
      intro:
        "Juega gratis a El Juego Más Difícil: un juego de esquivar visto desde arriba en el que llevas un cubo rojo desde la zona verde de salida hasta la meta dorada mientras esferas azules recorren el suelo siguiendo patrones fijos. Recoge todas las monedas, descansa en las zonas verdes y cuenta tus fallos a lo largo de 40 niveles en cuatro mundos. ¿Es el juego más difícil del mundo? Supera el mundo Tormenta y nos cuentas. Sin descargas, en ordenador o en el móvil.",
      howTo: [
        "Elige un mundo y un nivel en la pantalla de inicio y pulsa Jugar. Cada nivel que superas abre el siguiente.",
        "Muévete con las flechas o WASD. En el móvil, apoya el dedo en cualquier parte y arrástralo hacia donde quieras ir; el cubo se mueve mientras mantienes el dedo y se para al soltarlo.",
        "Tocar una esfera azul es un fallo: vuelves a la última zona verde que alcanzaste y las monedas que cogiste desde entonces vuelven a su sitio. Un cubo rojo fantasma marca el lugar.",
        "Recoge todas las monedas doradas y llega a la meta dorada para superar el nivel. Pulsa R o el botón de reinicio de la barra para empezar el nivel de nuevo cuando quieras.",
      ],
      tips: [
        "Observa antes de moverte. Cada esfera repite el mismo camino a la misma velocidad, así que un hueco que se abre una vez se volverá a abrir.",
        "Quédate quieto en una zona verde hasta que las esferas estén donde quieres y luego sal de un tirón.",
        "Coge una moneda y vuelve directo a una zona segura: una moneda solo cuenta cuando llegas con ella a una zona verde.",
        "Sigue a una esfera por su carril en lugar de ir hacia ella. Justo detrás de una esfera es el sitio más seguro.",
        "Usa los cubos fantasma. Si se amontonan en un punto, ahí está el fallo de tu ritmo.",
        "Moverse en diagonal no es más rápido que en línea recta: corta esquinas solo si el camino es más corto.",
        "¿Atascado? Enséñame envía el fantasma de Hops por el nivel a tu lado. Síguelo una vez y luego inténtalo solo; esa partida no cuenta para la clasificación.",
      ],
      faq: [
        ["¿El juego es justo?", "Sí. Las esferas siguen patrones fijos que dependen solo del tiempo, nunca de dónde estás. Cada nivel lo superó un jugador de prueba que puede llegar un poco antes o después en cada movimiento, así que todos se ganan con habilidad."],
        ["¿Los fallos cuestan algo?", "No. Los fallos se cuentan, no se castigan. Sin fallos ganas tres estrellas, con hasta tres fallos dos, y si no, una."],
        ["¿Cuántos niveles hay?", "Cuarenta niveles en cuatro mundos de diez: Patrulla, Engranajes, Laberinto y Tormenta."],
        ["¿Puedo jugar en el móvil?", "Sí. Sujeta el móvil en vertical y el nivel gira para que la salida quede abajo; arrastra en cualquier parte de la pantalla para moverte."],
        ["¿Qué cuenta la clasificación?", "Las estrellas que has ganado en todos los niveles superados, así que menos fallos en más niveles te hacen subir."],
      ],
    },
    streetfootball: {
      intro:
        "Fútbol callejero es un juego de fútbol 3D gratis en tu navegador: un uno contra uno en una pista dentro de un viejo almacén. Corre, salta, cabecea, volea el balón en el aire, entra en barrida y llena tu barra Súper para un tiro en llamas que derriba al rival. Pulsa Jugar y tendrás rival en segundos, o manda a un amigo el enlace de la pantalla de inicio y jugad en línea. Un partido dura 90 segundos; si hay empate, gana el siguiente gol. Sin descargas ni registro.",
      howTo: [
        "Muévete con A y D (o las flechas) y salta con W. La portería que atacas está al fondo; la tuya, detrás de ti.",
        "Pulsa Espacio para chutar. En el suelo es un tiro a puerta; en el aire, una volea. Mantén hacia la portería para un tiro fuerte y raso, o hacia atrás para una vaselina.",
        "Pulsa E para saltar y cabecear. Un cabezazo en lo alto del salto lo manda hacia la portería.",
        "Pulsa S para hacer una barrida. Si llegas antes al balón, sale disparado; si solo derribas al jugador, es falta. La segunda falta es amarilla y la tercera roja, que da un gol al rival.",
        "Con el balón detrás, pulsa Espacio: desde la altura de la rodilla haces una chilena; en el suelo, un giro que acaba en tiro. Si corres hacia atrás sobre un balón rodando, giras con él solo.",
        "Cada buen toque llena tu barra Súper. Cuando está llena, tu siguiente tiro o cabezazo es un Súper: el balón arde y derriba a quien toque.",
      ],
      tips: [
        "No persigas el balón hasta tu propia portería: pásalo y deja que el giro lo saque.",
        "Guarda el Súper para un balón frente a la portería. Si golpea al rival lo derriba, pero rebota.",
        "Haz barridas solo si llegas antes al balón. Con dos faltas estás a una de regalar un gol.",
        "Los cabezazos ganan los balones altos. Salta pronto cuando el balón caiga hacia ti.",
      ],
      faq: [
        ["¿Puedo jugar con un amigo?", "Sí. La pantalla de inicio tiene un enlace listo para tu amigo: envíaselo y el partido empieza en las dos pantallas cuando lo abra."],
        ["¿Puedo jugar en el móvil?", "Sí. Pon el móvil en horizontal; los botones de la pantalla sirven para moverse, saltar, cabecear, hacer barrida y chutar."],
        ["¿Por qué no contó el balón que quedó encima de la portería?", "Solo cuenta el gol si el balón entra por debajo del larguero. La parte de arriba está cerrada con red y el balón vuelve al juego."],
        ["¿Está terminado el juego?", "Es una prueba: es nuevo y aún se está ajustando. Si algo no va bien, avísanos con Informar de un problema bajo el juego."],
      ],
    },
    penalty: {
      intro:
        "Tanda de penaltis es un juego de penaltis en 3D gratis en tu navegador. Cinco tiros cada uno contra Hops y luego muerte súbita: tiras y paras. Desliza a través del balón para colocar el tiro, curva el gesto para meterla con efecto en la escuadra o pica una vaselina si el portero se tira antes. En la portería, lee la carrera del lanzador y lánzate al golpeo. Juega contra Hops en Fácil, Normal o Difícil, o contra un amigo en línea con un enlace. Sin descargas, sin registro y sin dinero: solo fútbol.",
      howTo: [
        "Para tirar, desliza desde el balón hacia el punto de la portería que quieres. Cuanto más rápido, más fuerte; solo cuenta el último gesto, así que suelta con el dedo aún en movimiento.",
        "Curva el gesto para darle efecto: si se arquea a la izquierda, el balón se va a la izquierda; a la derecha, a la derecha. Un gesto recto va recto.",
        "Pulsa Vaselina (o mantén Mayús en el ordenador) para una vaselina que cae bajo el larguero, ideal contra un portero que se tira antes.",
        "En la portería, desliza hacia donde quieres lanzarte. Hazlo al golpeo: si te tiras antes, un buen lanzador lo ve y tira al otro lado.",
        "Cada uno lanza cinco penaltis. Si hay empate, muerte súbita: un tiro cada uno hasta que uno marque y el otro falle.",
      ],
      tips: [
        "Raso y fuerte a una esquina supera al portero más veces que un tiro flojo a la escuadra. Guarda las escuadras para cuando le des de verdad.",
        "Cambia de esquina. En Normal y Difícil, Hops recuerda dónde tiras y empieza a acertar.",
        "Fíjate en la carrera: una carrera abierta desde un lado suele cruzar el balón. Toca la cara de Hops para una pista.",
      ],
      faq: [
        ["¿Puedo tirar penaltis contra un amigo?", "Sí. Elige Jugar en línea y mándale el enlace. Los dos elegís a la vez, tiro y estirada, y el penalti se ve en las dos pantallas."],
        ["¿Es un juego de apuestas?", "No. Es un juego de fútbol gratis sin dinero, sin apuestas y sin premios. Juegas por el marcador y tu puesto en la clasificación."],
        ["¿Puedo jugar en el móvil?", "Sí. Sujeta el móvil en vertical y desliza con el pulgar. En el ordenador se juega con el ratón."],
        ["¿Cómo le doy efecto al balón?", "Haz que tu gesto se curve. Cuanto más se arquee, más efecto, y lo ves en el medidor mientras deslizas."],
      ],
    },
    pool: {
      intro:
        "Billar es un juego de billar americano (bola 8) gratis y en tu navegador. Rompe el triángulo, quédate con lisas o rayadas, limpia tu grupo y emboca la 8 en la tronera que cantes. La mesa se comporta como una de verdad: la blanca admite efecto natural, retro y lateral, las bolas se arrastran un poco al chocar entre sí y rebotan con precisión en las bandas. Juega contra Hops en nivel Fácil, Medio o Difícil, o pasa el móvil a un amigo para jugar a dobles... perdón, uno contra uno. Sin descargas y sin registro.",
      howTo: [
        "Arrastra por cualquier parte de la mesa para girar el taco alrededor de la blanca. El dedo no «salta» a una posición: el taco gira según lo que muevas. Toca una bola para apuntar directo a ella y usa la barra de debajo de la mesa para los ajustes finos.",
        "Tira hacia abajo de la barra de potencia de la derecha y suelta para golpear. Cuanto más la bajes, más fuerte sale el tiro. En la vista cenital también puedes agarrar el taco por detrás de la bola y echarlo hacia atrás.",
        "Toca la blanca en la esquina para darle efecto: golpea abajo para que retroceda (retro), arriba para que siga (seguido), y a izquierda o derecha para efecto lateral.",
        "La primera bola que embocas después de la salida define tu grupo: lisas (1–7) o rayadas (9–15). Emboca las siete y después la 8. Antes de tirar a la 8 eliges la tronera, y si cae en otra, pierdes la partida.",
        "Las faltas dan bola en mano al rival: meter la blanca, tocar primero una bola del grupo contrario, no tocar ninguna bola, o que ninguna bola llegue a banda después del contacto.",
      ],
      tips: [
        "Piensa siempre en la siguiente jugada: al embocar una bola, ¿dónde se va a quedar la blanca? Un poco de retro o de seguido te deja la siguiente bola fácil.",
        "En la salida, pega de lleno a la bola de cabeza y con fuerza. Una rotura floja deja el triángulo apretado y le regala la mesa abierta al rival.",
        "Si no tienes un tiro claro, juega una defensiva: deja la blanca escondida detrás de tus bolas para que el rival no tenga línea de tiro.",
      ],
      faq: [
        ["¿Puedo jugar al billar con un amigo?", "Sí. Elige «Pasar y jugar» y pásale el móvil después de cada turno, o compartid el mismo ordenador."],
        ["¿Qué pasa si meto la 8 antes de tiempo?", "Pierdes la partida, como en el billar americano de verdad. La única excepción es meterla en la salida: en ese caso la 8 vuelve a colocarse en el punto de cabeza."],
        ["¿Cómo le doy efecto a la bola blanca?", "Toca la bola blanca de la esquina y arrastra el punto rojo: abajo para retro, arriba para seguido, y a los lados para efecto lateral. La punta del taco se mueve en consecuencia."],
        ["¿Puedo jugar desde el móvil?", "Sí. Billar se juega en vertical en el móvil, con la mesa ocupando la pantalla de arriba abajo y los controles al alcance de tus pulgares."],
      ],
    },
    seesaw: {
      intro:
        "Balancín es un juego cooperativo de equilibrio para dos, gratis en tu navegador. Dos amigos comparten una tabla sobre un apoyo: salta sobre un extremo y el otro lanza a tu pareja por los aires. Usa esos lanzamientos para recoger todos los premios de la pantalla. Juega en un teclado, en un móvil con un mando para cada uno, o en línea en dos móviles con un enlace. 36 niveles en tres mundos, con pingüinos, conejitos o sal y pimienta.",
      howTo: [
        "El jugador 1 se mueve con A y D, salta con W y pisa fuerte con S. El jugador 2 usa las flechas. En el móvil, cada uno usa un lado de la pantalla.",
        "Ponte en un extremo del balancín. Cuando tu pareja caiga sobre el otro, tu extremo sube y te lanza por los aires.",
        "Cuanto más fuerte la caída, más alto el lanzamiento: déjate caer desde un bloque alto o pulsa abajo en el aire para dar un pisotón.",
        "Mientras vuelas, ve a izquierda o derecha para alcanzar un premio o una repisa. Recoge todos los premios para superar el nivel; hazlo rápido para tres estrellas.",
      ],
      tips: [
        "Antes de lanzar, comprueba que quien va a volar está justo en la punta de la tabla: ahí es donde lanza más alto.",
        "¿Has fallado? La tabla se queda inclinada hacia tu lado, así que tu pareja solo tiene que volver a saltar.",
        "¿Lejos? Elige En línea y envía el enlace: cada uno juega en su móvil.",
      ],
      faq: [
        ["¿Podemos jugar en dos móviles?", "Sí. Elige En línea, crea una mesa y envía el enlace a tu pareja: cada uno juega en su propio móvil."],
        ["¿Pueden jugar dos personas en un móvil?", "Sí. En Dos jugadores cada uno tiene botones en su lado de la pantalla: izquierda, derecha, saltar y pisotón."],
        ["¿Cómo consigo tres estrellas?", "Recoge todos los premios rápido. Cada nivel tiene un tiempo objetivo: bátelo para tres estrellas o tarda un poco más para dos."],
      ],
    },
    threelegged: {
      intro:
        "Carrera a tres piernas es un juego gratis de carrera a tres piernas por parejas, en el navegador. Tu pareja y tú tenéis las piernas de dentro atadas con una cinta roja, y solo corréis bien si os movéis como uno: los dos pulsáis Paso en cada golpe de la música y Saltar a la vez en cada valla. Competid contra los equipos de Hops en la Copa del Día del Deporte, de tres carreras, en un teclado (una o dos parejas), en un móvil en horizontal o online con hasta cuatro parejas, cada uno en su dispositivo. Sin descargas.",
      howTo: [
        "Pulsa Paso en cada golpe. Los golpes se turnan: en ATA avanzan las piernas atadas, en FUERA las de fuera. Sigue las casillas de la pista de pasos y pulsa cuando cada una llega a la línea amarilla.",
        "Pulsáis los dos en cada golpe. A tiempo y juntos dais una zancada completa; un poco fuera de tiempo, os tambaleáis y vais más lentos; si falta un golpe (o pulsáis dos veces) tropezáis, y dos tropiezos seguidos os tiran al suelo.",
        "Cuando aparezca «¡Saltad a la vez!», pulsad Saltar los dos en menos de un cuarto de segundo, justo antes de la valla. Si saltáis tarde, chocáis y os caéis.",
        "En un teclado, el jugador 1 da el paso con A y salta con W, el 2 da el paso con L y salta con I; una segunda pareja usa V y F, N y J. En un móvil en horizontal, cada uno tiene un botón grande de Paso y uno de Saltar en su esquina.",
        "Una copa son tres carreras: Calentamiento, Vallas y La final, cada una algo más rápida. Cada carrera da 4, 3, 2 o 1 puntos según el puesto, y gana la copa la pareja con más puntos.",
      ],
      tips: [
        "Pulsa al ritmo, no lo más rápido posible: un toque de más cuenta como tropiezo.",
        "Contad en voz alta, «ata, fuera, ata, fuera». Las parejas que hablan van al paso.",
        "Una racha larga de zancadas a tiempo os hace un poco más rápidos cada vez: una carrera limpia gana a una frenética.",
      ],
      faq: [
        ["¿Cuántos pueden jugar a la Carrera a tres piernas?", "Dos jugadores forman una pareja. Jugad una pareja en un móvil, una o dos en un teclado, o de 2 a 8 personas online, de dos en dos. Hops corre en las calles vacías y hace pareja con quien llega solo."],
        ["¿Cómo se gana una carrera a tres piernas?", "Yendo al paso: los dos movéis juntas las piernas atadas y luego juntas las de fuera, con una cuenta constante. Pasos cortos e iguales ganan a los largos y con prisa, y hablar («ata, fuera») os mantiene unidos."],
        ["¿Es gratis?", "Sí. Es gratis en el navegador del móvil y del ordenador, sin descargas ni registro."],
        ["¿Puedo jugar online con amigos?", "Sí. Elige Online e invita a tus amigos con un enlace o un código, o usa la partida rápida. Cada uno lleva una pierna de una pareja en su propio dispositivo."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush es un juego io gratis para 16 jugadores, en tu navegador, y cada uno juega para sí. Corres por una gran pista de papel y a cada paso dejas una ficha de dominó de pie detrás de ti: tu fila. Los paquetes del suelo te llenan la mano. Tira tu fila y una ola la recorre desde el extremo más cercano a ti; cada ficha que cae es un punto para ti. Una ficha que cae también tira cualquier ficha de pie que tenga cerca, también las de otros, y esos puntos son tuyos, así que cruza la fila de un rival antes de tirar. Pero si una ola que empezó otro sube por toda tu fila mientras estás junto a su extremo, te derriba. Juega ya y entrarás en una pista en marcha, o abre una sala de fiesta e invita a tus amigos. Sin tiempo límite, sin descargas y sin registro.",
      howTo: [
        "Dirige con el ratón, las flechas o WASD. En el móvil, arrastra por la pista y correrás hacia allí.",
        "Pasa por encima de los paquetes para llenar la mano. Cada paquete da cinco fichas y, mientras tengas, dejas una de pie a cada paso.",
        "Tira con Espacio, un clic o el botón grande Tirar en el móvil. Una ola recorre tu fila desde el extremo más cercano y cada ficha que cae suma un punto. Tu siguiente ficha empieza una fila nueva.",
        "Una ficha que cae tira cualquier ficha de pie justo a su lado, sea de quien sea. Cruza la fila de un rival y luego tira: tu ola salta a su fila y cada ficha suya que cae es un punto tuyo.",
        "Vigila tu fila. Cuando tu corredor parpadea en rojo, una ola que no empezaste sube por ella. Tira enseguida: tu propia ola desde tu extremo te protege.",
        "Si una ola de otro llega a la ficha más nueva de tu fila mientras estás a su lado, te derriba y ves tu tarjeta final: puntos, mayor caída, mejor puesto y tiempo.",
      ],
      tips: [
        "Tira a menudo cuando haya otros corredores cerca. Una fila larga vale mucho, pero también es una mecha larga.",
        "Los mejores puntos salen de las filas ajenas. Busca una fila larga cerca, crúzala y tira.",
        "Mantén la mano llena. Sin fichas no dejas fila y no tienes nada que tirar.",
        "Las filas que se cruzan caen juntas. Antes de atravesar una fila larga, piensa qué ola podría llegar primero.",
        "Un anillo rojo alrededor de tu corredor significa peligro. Tirar al momento casi siempre es la respuesta.",
      ],
      faq: [
        ["¿Qué es Domino Rush?", "Domino Rush es un juego io de navegador para 16 jugadores. Dejas una fila de dominó al correr y la tiras para sumar puntos, y una ola puede saltar de tu fila a las de otros."],
        ["¿Se juega por equipos?", "No. Cada uno juega para sí. Hops ocupa los puestos libres con nombres normales, así que la pista siempre está llena."],
        ["¿Cómo me eliminan?", "Solo una ola que empezó otro. Si sube por tu fila hasta tu ficha más nueva mientras estás al lado, te derriba. Tirar tu fila antes te protege."],
        ["¿Pierdo los puntos si me derriban?", "No. Cada ficha que cayó para ti se queda en tu marcador. La partida termina y tu tarjeta final muestra el total."],
        ["¿Cómo juego con amigos?", "Elige Sala de fiesta, invita con el enlace o el código y decide cuántos puestos son para personas. Todos corréis en la misma pista y Hops juega los huecos."],
        ["¿Domino Rush es gratis?", "Sí. Es gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni registro. Inicia sesión para entrar en la clasificación."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag es un juego io de pillar gratis para 16 jugadores, en tu navegador, y cada uno juega para sí mismo. El sol cruza el cielo sobre un patio de colegio y cada jugador proyecta una sombra en sentido contrario: larga por la mañana y al atardecer, corta a mediodía y más larga cuanto más grande eres. Pon tu sombra sobre un rival y su brillo pasa a ti. Si cubres entero a un jugador más pequeño durante un momento, queda pillado y la mitad de su brillo es tuya. La sombra de los árboles es segura y de noche nadie puede pillar. Juega ya y entrarás en un patio en marcha, o abre una sala de fiesta e invita a tus amigos. Sin tiempo límite, sin descargas y sin registro.",
      howTo: [
        "Dirige con el ratón, las flechas o WASD. En el móvil, arrastra por el patio y correrás hacia allí.",
        "Pasa por encima de las chispas de sol del suelo para recogerlas. Cada una suma brillo, y más brillo te hace más grande.",
        "Mira el sol arriba de la pantalla. Las sombras apuntan al lado contrario: al oeste por la mañana, al norte a mediodía y al este al atardecer, y son más largas al principio y al final del día.",
        "Colócate para que tu sombra caiga sobre otro jugador y su brillo pasará al tuyo. Si un jugador más pequeño queda entero dentro de tu sombra un momento, lo pillas y te quedas la mitad de su brillo.",
        "No te metas en la sombra de los más grandes. Cuando una te cubre entero se llena un anillo a tu alrededor: esprinta antes de que se cierre o corre bajo un árbol, donde nada te roba ni te pilla.",
        "Esprinta con Espacio, un clic o el botón redondo de Sprint en el móvil. Dura poco y tarda un momento en volver, así que úsalo para escapar o para alcanzar.",
        "Si te pillan verás tu tarjeta final: tu brillo máximo, a cuántos pillaste, tu mejor puesto y tu tiempo al sol.",
      ],
      tips: [
        "Caza al amanecer y al atardecer. Las sombras largas llegan lejos: es cuando los grandes pillan a los pequeños, y cuando debes esconderte si eres pequeño.",
        "A mediodía es seguro recoger chispas a pleno sol: las sombras son cortas y cuesta pillar a nadie.",
        "Solo uno más grande puede pillarte, pero cualquier sombra puede robarte brillo. No te quedes quieto junto a otros.",
        "La sombra de los árboles se mueve con el sol. Mira dónde cae antes de correr hacia ella.",
        "Un brillo muy grande se va cayendo detrás de ti en chispas. Sigue moviéndote y pillando para seguir arriba.",
      ],
      faq: [
        ["¿Qué es Shadow Tag?", "Shadow Tag es un juego io de navegador para 16 jugadores en el que las sombras pillan. Tu sombra roba brillo a quien pisa, y la sombra de un jugador más grande puede pillar a uno más pequeño."],
        ["¿Se juega por equipos?", "No. Cada jugador va por su cuenta. Hops ocupa los puestos libres con nombres normales, así que el patio siempre está lleno."],
        ["¿Por qué no puedo pillar a alguien más grande que yo?", "Para pillar, el otro jugador tiene que quedar entero dentro de tu sombra, y una sombra es solo un poco más ancha que quien la proyecta. Aun así puedes robarle brillo a uno más grande."],
        ["¿Qué pasa de noche?", "Al final de cada día el sol se pone unos segundos. De noche no hay sombras, así que nadie roba ni pilla, y luego empieza una nueva mañana."],
        ["¿Cómo juego con amigos?", "Elige Sala de fiesta, invita a tus amigos con el enlace o el código y decide cuántos puestos son para personas. Todos corréis en el mismo patio y Hops juega los huecos."],
        ["¿Shadow Tag es gratis?", "Sí. Es gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni registro. Inicia sesión para poner tu brillo máximo en la clasificación."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir es un juego io de ritmo gratis para 16 jugadores, directamente en tu navegador. Guías un coro de luciérnagas por un jardín amurallado a medianoche, y todo el jardín sigue un mismo ritmo. Parpadea en el compás y tu coro canta: se extiende un anillo de luz y todas las luciérnagas salvajes que hay dentro se unen a ti. Sigue parpadeando a tiempo para hacer una racha, porque cuanto más larga es, más fuerte es tu canto, y un canto más fuerte cerca de otro coro le quita luciérnagas. Si parpadeas fuera de ritmo, pierdes un paso de la racha y te silencias un momento: gana el ritmo, no la velocidad. Juega y entrarás en un jardín que ya está en marcha, o abre una sala de fiesta e invita a tus amigos. Sin tiempo límite, sin descargas y sin registro.",
      howTo: [
        "Dirige a tu luciérnaga con el ratón, las flechas o WASD. En el móvil, arrastra en cualquier parte del jardín y tu coro gira hacia allí.",
        "Escucha el ritmo o mira el anillo punteado alrededor de tu coro: se cierra sobre ti en cada compás, y los puntos de abajo cuentan los compases de cada frase.",
        "Parpadea en el compás con Espacio, un clic o el botón redondo Parpadear del móvil. Tu coro canta y todas las luciérnagas salvajes dentro del anillo de luz se unen.",
        "Parpadea compás tras compás para hacer una racha. Cada parpadeo a tiempo suena más agudo, tu anillo llega más lejos y tu canto se hace más fuerte.",
        "Canta cerca de otro coro con un canto más fuerte y algunas de sus luciérnagas se pasan a ti. Un parpadeo fuera de ritmo te quita un paso de la racha y te silencia un momento, y un coro que deja de cantar se dispersa poco a poco.",
        "Si te superan cuando casi no te queda coro, se dispersa y ves tu resumen: tu coro más grande, cuánto jardín iluminaste, tu mejor racha y tu tiempo.",
      ],
      tips: [
        "Cuenta: uno, dos, tres, cuatro. Un parpadeo constante en cada compás vale mucho más que tocar rápido, que solo te silencia.",
        "Ataca a otro coro solo cuando tu racha sea más larga que la suya. Fíjate antes de acercarte.",
        "Los coros muy grandes vuelan más lento y son fáciles de alcanzar. Un coro pequeño con una racha larga puede quitarle luciérnagas a un gigante.",
        "Sigue parpadeando aunque no haya nada cerca. Tu racha queda lista para la próxima pelea y tu coro no se dispersa.",
        "Activa el sonido: el ritmo suena suave y las notas que cantas suben con tu racha, así oyes cuándo vas a tiempo.",
      ],
      faq: [
        ["¿Qué es Firefly Choir?", "Firefly Choir es un juego io de navegador que se juega al ritmo. Cada jugador guía un coro de luciérnagas, y parpadear a tiempo es la forma de reunir más y quitárselas a otros coros."],
        ["¿Sirve tocar rápido?", "No. Un parpadeo fuera de ritmo te quita un paso de la racha y te silencia un momento, así que el ritmo constante siempre gana."],
        ["¿Cuántas personas juegan en un jardín?", "Dieciséis coros. La gente entra cuando quiere y Hops guía cada coro libre, así que el jardín siempre está lleno."],
        ["¿Cómo juego con amigos?", "Elige Sala de fiesta, invita a tus amigos con el enlace o el código y elige cuántos puestos son para personas. Cada uno guía su propio coro."],
        ["¿Firefly Choir es gratis?", "Sí. Es gratis en el navegador del móvil, la tableta y el ordenador, sin descargas ni registro. Inicia sesión para poner tu coro más grande en la clasificación."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight es un juego io de cometas gratis para 16 jugadores en equipos de dos, directamente en tu navegador. Tu cometa vuela sobre un mar dorado de nubes y deja su hilo detrás. Recoge carretes para alargar ese hilo y luego corta las cometas rivales cruzando sus hilos. La parte dorada de cada hilo, junto a su cometa, es el cuello: si la cruzas, esa cometa sale volando para siempre. Si cruzas el hilo más atrás, solo cae su extremo viejo en forma de carretes que cualquiera puede recoger. Juega ahora y entrarás en un cielo que ya está en marcha, o abre una sala de fiesta e invita a tus amigos. Sin tiempo límite, sin descargas y sin registro.",
      howTo: [
        "Dirige con el ratón, las flechas o WASD. En el móvil, arrastra en cualquier parte del cielo y tu cometa girará hacia allí.",
        "Tu cometa nunca se detiene. Por donde vuela deja su hilo, y el hilo mide lo que indica el número de arriba.",
        "Pasa sobre los carretes de las nubes para recogerlos: cada uno añade un metro de hilo. Los carretes dorados salen de hilos cortados y desaparecen al medio minuto.",
        "Cruza el hilo de otra cometa para cortarlo. Si cruzas el cuello dorado y brillante junto a la cometa, sale volando; si cruzas más atrás, cortas el extremo viejo y cae en forma de carretes.",
        "Mantén Tirar (Espacio, el botón izquierdo del ratón o el botón redondo en el móvil) para volar más rápido. Tirar gasta hilo, así que úsalo para escapar y atacar.",
        "El hilo de tu compañero siempre es seguro para ti, y el tuyo para él. Cuando te cortan el cuello ves tu tarjeta final: tu hilo más largo, las cometas cortadas, tu tiempo en el cielo y tu mejor puesto.",
      ],
      tips: [
        "Fíjate hacia dónde van las cometas rivales, no solo dónde están. Si una gira hacia tu cuello dorado, gira con fuerza o tira.",
        "Un hilo largo da muchos puntos, pero también es un blanco largo. Mantenlo enrollado cerca de tu compañero.",
        "Corta los extremos viejos de los rivales cuando estén cerca: los carretes caen justo delante de ti.",
        "Ataca un cuello de lado, no de frente, para que tu propio cuello quede detrás de ti.",
        "Usa Tirar a ráfagas cortas. Dos segundos en el momento justo valen más que diez de hilo malgastado.",
      ],
      faq: [
        ["¿Qué es Kite Fight?", "Kite Fight es un juego io de navegador inspirado en las antiguas peleas de cometas, en las que cada uno intenta cortar el hilo del otro. Aquí el hilo de cada cometa es el camino que ha volado, y cruzarlo con tu cometa lo corta."],
        ["¿Qué es la parte dorada del hilo?", "Es el cuello: los últimos 15 metros de hilo junto a cada cometa. Cruza el cuello de un rival y su cometa sale volando; mantén el tuyo lejos de las demás."],
        ["¿Cuántas personas juegan en un cielo?", "Dieciséis cometas, en ocho equipos de dos. La gente entra cuando quiere y Hops vuela en cada asiento libre, así que el cielo siempre está lleno."],
        ["¿Cómo juego con amigos?", "Elige Sala de fiesta, invita a tus amigos con el enlace o el código y decide cuántos asientos son para personas. Los amigos en asientos contiguos vuelan en el mismo equipo."],
        ["¿Kite Fight es gratis?", "Sí. Es gratis en el navegador del móvil, la tableta y el ordenador, sin descargas ni registro. Inicia sesión para poner tu hilo más largo en la clasificación."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad es un juego io gratis para 16 jugadores en escuadrones de dos, directamente en el navegador. Cada blob es una gota brillante de baba sobre una alfombrilla de corte verde: sal del terreno de tu escuadrón, traza una línea y vuelve para conquistar todo lo que encierra. Aplasta rivales tocando sus líneas, revive a tu compañero cuando lo aplasten y une vuestras vueltas para conquistas enormes. Al jugar entras en una sala que ya está en marcha, o abre una sala de fiesta e invita a tus amigos. Sin tiempo límite, sin descargas y sin registro.",
      howTo: [
        "Dirige con el ratón, las flechas o WASD. En el móvil, arrastra en cualquier parte de la alfombrilla y tu blob irá hacia allí.",
        "Dentro del terreno de tu escuadrón estás a salvo. En cuanto sales, tu blob deja una línea de baba detrás.",
        "Vuelve a tu terreno y la línea, con todo lo que separa del borde de la alfombrilla, pasa a ser baba de tu escuadrón. La zona rayada muestra lo que conquistarías si volvieras ahora.",
        "Toca la línea de otro escuadrón para aplastar a ese blob. Si alguien toca tu línea o cruzas la tuya, el aplastado eres tú.",
        "Cuando la línea de tu compañero toca la tuya, conquistáis los dos a la vez: una costura. Un blob aplastado deja un fantasma 5 segundos; tu compañero lo revive tocándolo y un rival lo revienta. Solo se puede revivir una vez cada 45 segundos.",
        "Cuando tu fantasma desaparece ves tu tarjeta: tu mayor parte de la alfombrilla, tus aplastados y cuánto aguantaste. Jugar otra vez te deja junto a tu compañero.",
      ],
      tips: [
        "Empieza con vueltas cortas que salgan y vuelvan cerca: muchas conquistas pequeñas y seguras suman rápido.",
        "Mira quién está cerca de tu línea, no solo adónde vas. Vuelve a casa en cuanto un rival gire hacia ti.",
        "Planead las vueltas en pareja: uno traza un lado, el otro el otro, y os encontráis en el medio para coser.",
        "Los rivales son más vulnerables lejos de su terreno y con una línea larga detrás. Ese es el momento de cortarla.",
        "Quédate lo bastante cerca de tu compañero para revivirlo; un blob revivido conserva el terreno y un escudo de 3 segundos.",
      ],
      faq: [
        ["¿Qué es un juego io?", "Un juego io es un juego multijugador rápido de navegador en el que muchos jugadores comparten un mapa y puedes entrar en cualquier momento. Goo Squad es un juego io de territorio: ganas terreno trazando vueltas y lo pierdes si alguien corta tu línea."],
        ["¿Cuántas personas juegan en una sala?", "Dieciséis: ocho escuadrones de dos. En una sala de fiesta tus amigos ocupan asientos y Hops llena los vacíos, así que la sala siempre está completa."],
        ["¿Cómo juego con amigos?", "Elige Sala de fiesta, invita a tus amigos con el enlace o el código y decide cuántos asientos son para personas. Los amigos en asientos contiguos van en el mismo escuadrón."],
        ["¿El juego tiene tiempo límite?", "No hay reloj mientras juegas, pero la sala va por rondas. Cuando casi toda la alfombrilla tiene dueño ya no aparecen bases nuevas: si te aplastan quedas fuera salvo que tu compañero te reviva, y gana la ronda el último escuadrón en pie (o el más grande a los tres minutos). Luego todos empiezan otra vez en una alfombrilla limpia."],
        ["¿Goo Squad es gratis?", "Sí. Es gratis en el navegador del móvil, la tableta y el ordenador, sin descargas ni registro. Inicia sesión para poner tu mayor terreno en la clasificación."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up es un juego de fiesta online gratis para 2 a 8 amigos, en el navegador. Cada uno lleva un amiguito redondo de arcilla, y un nivel solo termina cuando todos habéis cruzado la puerta. Las cajas pesadas necesitan a varios empujando a la vez, los salientes altos piden subirse a la cabeza de alguien y las placas solo mantienen abiertas las rejas mientras alguien se queda encima. Jugad hasta cuatro en un teclado, dos en un móvil en horizontal o de 2 a 8 online, cada uno en su dispositivo. Diez niveles hechos a mano en las Colinas del Atardecer, sin descargas.",
      howTo: [
        "Muévete a izquierda y derecha y salta. En un teclado, el jugador 1 usa A, D y W; el 2, las flechas; el 3, J, L e I; y el 4, F, H y T. En un móvil en horizontal, cada amigo tiene sus botones en su lado.",
        "Coge la llave y llévala a la puerta. Cuando se abre, tenéis que entrar todos: el nivel termina cuando cruza el último.",
        "Cada caja indica cuántos tienen que empujarla a la vez (nunca más de los que jugáis). Empujada a un hoyo se convierte en puente; contra un saliente, en escalón.",
        "Si un saliente está demasiado alto, un amigo se queda quieto y otro salta sobre su cabeza y sube.",
        "Las placas mantienen abierta su reja, o su puente, solo mientras haya suficientes amigos o una caja encima. Los pinchos devuelven al inicio a quien los toca.",
      ],
      tips: [
        "Hablad antes de moveros: casi todos los niveles piden que alguien espere en una placa o haga de escalón.",
        "No te subas a un amigo que va a saltar: tu peso le impide saltar.",
        "Tres estrellas: todos dentro, nadie se cae y batís el tiempo del nivel.",
      ],
      faq: [
        ["¿Cuántos pueden jugar a Huddle Up?", "De 2 a 8. Hasta cuatro en un teclado, dos en un móvil o de 2 a 8 online, cada uno en su dispositivo."],
        ["¿Cómo se juega online?", "Elige Online e invita a tus amigos con un enlace o un código, o usa la partida rápida para encontrar grupo. Cada uno lleva su propio amigo."],
        ["¿Huddle Up es gratis?", "Sí. Es gratis en el navegador del móvil y del ordenador, sin descargas ni registro."],
        ["¿Qué pasa si alguien se va a mitad de nivel?", "El nivel sigue con los que quedan, y las cajas y placas piden menos amigos."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove es un juego de fuego y agua gratis para dos, en el navegador. Wick es de fuego y Drip es de agua: Wick camina por la lava, Drip por el mar, y solo pasáis cada isla ayudándoos. Jugad en un teclado (WASD y flechas), en un móvil en horizontal con un mando cada uno, u online en dos dispositivos, con el enlace de un amigo o una partida rápida. Diez niveles hechos a mano en las Islas del Faro, sin descargas.",
      howTo: [
        "Wick se mueve con A y D y salta con W. Drip usa las flechas. En un móvil en horizontal, los botones de Wick están a la izquierda y los de Drip a la derecha.",
        "La lava no hace daño a Wick y el mar no hace daño a Drip. Si uno pisa el charco del otro, los dos volvéis al inicio. El alquitrán morado devuelve a cualquiera.",
        "Wick recoge las chispas naranjas y Drip las perlas azules.",
        "Pisa una placa para abrir su puerta o encender su puente de luz. Muchas veces uno sujeta la placa mientras el otro pasa.",
        "Cuando Wick está sobre un respiradero, el vapor sube y lleva a Drip hacia arriba. Terminad con cada uno en su puerta: la del sol para Wick y la de las olas para Drip.",
      ],
      tips: [
        "Habladlo: casi todos los niveles piden que uno espere en una placa o un respiradero mientras el otro avanza.",
        "El charco del otro nunca es más ancho que un salto: coge carrerilla.",
        "Tres estrellas: llegar a casa, recoger todas las chispas y perlas y batir el tiempo del nivel.",
      ],
      faq: [
        ["¿Cinder Cove es un juego de fuego y agua?", "Sí. Es un juego cooperativo original de fuego y agua hecho para GameLake: uno es fuego, el otro agua, y cada uno solo puede cruzar sus propios charcos."],
        ["¿Podemos jugar en dos dispositivos?", "Sí. Elige Online y manda el enlace a tu amigo, o usa la partida rápida para jugar con alguien nuevo. Cada uno lleva su personaje en su dispositivo."],
        ["¿Se puede jugar entre dos en un móvil?", "Sí. Pon el móvil en horizontal: los botones de Wick están a la izquierda y los de Drip a la derecha."],
        ["¿Cinder Cove se parece a Fireboy and Watergirl?", "Si te gustan los puzles de fuego y agua como Fireboy and Watergirl, Cinder Cove va en la misma línea: dos amigos, uno de fuego y otro de agua, cada uno con sus charcos, gemas y puerta. Es un juego original con personajes y niveles propios, no forma parte de esa saga."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring es un juego de plataformas cooperativo gratis para dos, en el navegador. Rosa y Blu, dos espíritus farolillo, están atados por un hilo de luz, y cada tejado solo se supera cuando los dos llegan a la puerta del farolillo. Jueguen en un teclado (WASD y flechas), en un móvil con botones para cada uno o en línea en dos móviles con un enlace. 48 niveles hechos a mano en cuatro mundos (Tejados de farolillos, Torre del reloj, Paso nevado y Noche de feria), sin descargas.",
      howTo: [
        "Rosa se mueve con A y D, salta con W y tira con S. Blu usa las flechas. En el móvil, cada uno usa un lado de la pantalla.",
        "El hilo es corto: cuando se tensa, los frena, y quien está en suelo firme sostiene al que está en el aire.",
        "Los bloques rosas solo sostienen a Rosa y los azules solo a Blu. La piedra sostiene a los dos. Los muros rosas paran a Rosa y dejan pasar a Blu, y los azules al revés.",
        "Pisa una placa para abrir su puerta o encender un puente de luz. Los pinchos los mandan a los dos al principio del nivel.",
        "Quédate en suelo firme y mantén Tirar para recoger al otro, incluso por una pared demasiado alta para saltar. Entren los dos en la puerta para terminar y recojan las tres estrellas por el camino.",
      ],
      tips: [
        "Hablen: casi todos los niveles piden que uno espere, sostenga una placa o ancle el hilo mientras el otro avanza.",
        "¿No llegas a un saliente? Que suba primero quien pueda y luego tire del otro.",
        "¿Colgando del hilo? Pulsa izquierda o derecha para balancearte hacia una estrella.",
      ],
      faq: [
        ["¿Podemos jugar en dos móviles?", "Sí. Elige En línea, crea una mesa y envía el enlace a tu pareja: cada uno juega en su propio móvil."],
        ["¿Pueden jugar dos en un móvil?", "Sí. En Dos jugadores cada uno tiene sus botones en su lado de la pantalla: mover, saltar y tirar."],
        ["¿Cómo consigo tres estrellas?", "Recojan las tres estrellas del nivel antes de entrar los dos por la puerta. Algunas solo las alcanza Rosa o solo Blu."],
        ["¿Qué hay de nuevo en Noche de feria?", "Globos que te lanzan hacia arriba (mantén Saltar al caer para botar más alto), farolillos de papel que encienden los puentes unos segundos y ganchos: mantén Tirar en el aire para colgarte y tu pareja podrá balancearse por debajo."],
      ],
    },
    thisorthat: {
      intro:
        "Juega a Esto o Aquello gratis online con tu pareja: elige la carta que más te guste y adivina cuál eligió la otra persona. Es una forma suave y divertida de descubrir cuánto se conocen, y un buen juego para parejas. Juega en un solo móvil, juntos en línea con un enlace o prueba Los 5 de hoy, las mismas cinco preguntas para todos cada día. 100 preguntas en cinco packs: Del día a día, Cita, Viajes, Comida y Sueños.",
      howTo: [
        "Elige un pack de preguntas (o Mezcla) y cuántas rondas quieren, y toca Empezar. En un solo móvil se turnan y se lo pasan; en línea cada uno usa su propio móvil.",
        "En cada ronda, toca la carta que más te guste y confírmala. Tu elección queda en secreto hasta la revelación.",
        "Después adivina qué carta eligió tu pareja. Cada acierto suma un punto para ti.",
        "La revelación muestra las dos elecciones. Si coinciden, es un momento bonito; si no, tienen algo nuevo que preguntarse.",
        "Al final Hops cuenta lo en sintonía que estuvieron y sugiere un tema para hablar. Toca Seguir descubriendo para otro grupo de preguntas.",
      ],
      tips: [
        "No hay respuestas incorrectas. Elegir distinto no es un fallo, es una historia que aún no conocías.",
        "Pregunta por qué. Lo mejor del juego es la conversación después de cada revelación.",
        "Prueba un pack que normalmente no elegirías: Sueños saca respuestas muy sinceras y Cita funciona genial en una primera cita.",
        "Jueguen Los 5 de hoy juntos cada noche: cinco preguntas llevan unos tres minutos y cambian cada día.",
        "¿Relación a distancia? Crea una mesa en línea y envía el enlace. Ven las respuestas del otro en el mismo momento.",
      ],
      faq: [
        ["¿Cómo se juega a Esto o Aquello en pareja?", "Cada ronda muestra dos cartas. Los dos eligen en secreto la que más les gusta y luego adivinan qué eligió el otro. Tras la revelación ven las coincidencias, las sorpresas y quién acertó."],
        ["¿Podemos jugar online como pareja?", "Sí. Elige **En línea**, crea una mesa y envía el enlace a tu pareja. Cada uno juega en su móvil y las dos respuestas se revelan a la vez."],
        ["¿Hay una versión diaria?", "Sí. Los 5 de hoy son cinco preguntas nuevas cada día, las mismas para todos, y cuentan para tu racha diaria. Juéguenlo juntos en un solo móvil con Mismo móvil."],
        ["¿Cuántas preguntas hay?", "Hay 100 preguntas en cinco packs: Del día a día, Cita, Viajes, Comida y Sueños. Una partida usa 8 o 12, y el juego evita las que has visto hace poco para que siga siendo nuevo."],
        ["¿Y si elegimos cosas distintas muy a menudo?", "Es buena señal, no mala. Las elecciones distintas son lo más interesante: cada una es algo pequeño que acaban de descubrir el uno del otro."],
      ],
    },
    bingo: {
      intro:
        "Juega al bingo gratis online: elige bingo de 90 bolas (el de España, con cartones de tres filas) o de 75 bolas (el americano, con cartón 5 × 5 y casilla libre). Hops canta los números, tú los marcas y cantas el primero cada premio: línea, doble línea y bingo. Juega contra Hops y sus amigos, online con hasta 8 personas o usa el cantor para una partida en casa con cartones para imprimir. Sin dinero ni registro.",
      howTo: [
        "Elige 90 o 75 bolas, uno o dos cartones y la velocidad, y empieza.",
        "Hops canta una bola cada pocos segundos. Si el número está en tu cartón, tócalo para marcarlo (o activa Marcar solo).",
        "El premio en juego está iluminado: primero línea, luego doble línea y bingo. Complétalo y toca el botón grande antes que nadie.",
        "El modo Cantar es para el bingo en casa: saca las bolas, muestra el tablero en la tele, lee los números en voz alta e imprime seis cartones.",
      ],
      tips: [
        "Juega con dos cartones cuando ya marques rápido.",
        "Enséñame ilumina los números que se te pasaron y lo que te falta.",
        "En 90 bolas, vigila la fila con menos números pendientes: es tu mejor opción para la línea.",
        "Los amigos de Hops cantan un momento después de ganar, así que si eres rápido, el premio es tuyo.",
      ],
      faq: [
        ["¿Cómo se juega al bingo?", "Cada jugador tiene un cartón con números. Se sacan bolas una a una y cada uno marca los números de su cartón. Quien primero completa el premio en juego (línea o cartón completo) canta y gana."],
        ["¿Qué diferencia hay entre bingo de 75 y de 90 bolas?", "El de 75 se juega en EE. UU. con un cartón 5 × 5 bajo las letras B I N G O y casilla libre. El de 90 es el de España y Europa, con cartones de 3 filas y 9 columnas y premios de línea, doble línea y bingo."],
        ["¿Puedo jugar al bingo online con amigos?", "Sí. Elige En línea y Jugar con un amigo, y envía el enlace. Juegan hasta 8 personas; la mesa canta los números y comprueba cada premio."],
        ["¿Sirve como cantor de bingo?", "Sí. El modo Cantar saca las bolas, muestra los números en un tablero, los lee en voz alta e imprime cartones para jugar en casa o en clase."],
        ["¿Es bingo con dinero?", "No. Es solo para divertirse: gratis, sin dinero, sin apuestas y sin registro."],
      ],
    },
    xmasquiz: {
      intro:
        "Juega gratis al Quiz de Navidad: 130 preguntas de Navidad en cinco temas (trivial navideño, películas de Navidad, canciones de Navidad, adivinanzas y un quiz de emojis), con cuatro respuestas y un reloj que da puntos extra. Juega solo, pasa el móvil por la mesa en modo Fiesta, haz las cinco preguntas del Diario cada día o juega online con hasta 8 amigos que responden a la vez. Cada respuesta trae un dato curioso, sin registro ni descargas.",
      howTo: [
        "Elige un tema: trivial navideño, películas, canciones, adivinanzas, emojis o mezcla, y 10, 15 o 20 preguntas.",
        "Lee la pregunta y toca una de las cuatro respuestas antes de que se acabe la barra de tiempo. Acertar da 100 puntos y hasta 100 más por rapidez.",
        "Tras cada pregunta ves la respuesta correcta y un dato curioso. Toca Siguiente pregunta para seguir.",
        "Modo Fiesta: de 2 a 6 personas por turnos en un móvil, cada una con sus preguntas. Online: todos responden la misma pregunta a la vez y los primeros en acertar ganan puntos extra.",
      ],
      tips: [
        "Lee las cuatro respuestas antes de tocar: las falsas suelen parecerse mucho.",
        "En el quiz de emojis, di los emojis en voz alta: suelen formar el título en orden.",
        "Las adivinanzas describen algo que ves en Navidad: imagina el salón la mañana del 25.",
        "¿Atascado? Enséñame muestra la respuesta y su historia (el Diario es solo tuyo).",
      ],
      faq: [
        ["¿Qué preguntas de Navidad son buenas para un quiz?", "Un buen trivial navideño mezcla tradiciones (dónde nació el árbol de Navidad: Alemania), películas (a dónde vuela la familia de Solo en casa: París), canciones y adivinanzas. Aquí hay 130 en cinco temas, cada una con un dato curioso."],
        ["¿Cómo se juega en familia?", "Elige Fiesta, de 2 a 6 jugadores, y pasaos el móvil. Cada uno responde su pregunta y gana quien más puntos tenga. O jugad en línea, cada uno en su móvil."],
        ["¿Se puede jugar online juntos?", "Sí. Elige En línea y Jugar con un amigo, envía el enlace y entran hasta 8 personas. Todos reciben la misma pregunta a la vez, cada uno en su idioma."],
        ["¿Hay un quiz de Navidad nuevo cada día?", "Sí. El Diario trae cinco preguntas nuevas cada día, iguales para todos, para comparar puntuaciones."],
        ["¿Es gratis?", "Sí. Es gratis en el navegador del móvil, la tableta o el ordenador, sin cuenta ni descargas."],
      ],
    },
    hopsketch: {
      intro:
        "Juega gratis a Hopsketch, un juego de adivinar dibujos para 2 a 8 jugadores: en cada turno una persona elige una palabra y la dibuja, y los demás compiten por escribirla. Las letras que aciertas en su sitio rellenan tus huecos, y quien escriba antes la palabra entera gana el turno. Online, tus amigos entran con un enlace desde su móvil u ordenador; en un solo dispositivo, se lo van pasando. Temporizador, pistas de letras y premios al final: un juego de fiesta perfecto, sin registro ni descargas.",
      howTo: [
        "Elige En línea y Jugar con un amigo, decide cuántos jugadores, turnos y segundos, y envía el enlace. El anfitrión empieza cuando estén todos (o jueguen en el Mismo dispositivo y se lo pasen).",
        "En tu turno, elige una de tres palabras: fácil, media o difícil. Las difíciles dan más puntos.",
        "Dibújala antes de que se acabe el tiempo. ¡Sin letras ni números! Tienes lápiz, rotulador, relleno, goma, colores y tres tamaños.",
        "Los demás escriben sus respuestas. Las letras en su sitio rellenan tus huecos y suman unos puntos; quien escriba antes la palabra entera gana el turno. Las respuestas falladas las ve todo el mundo, y Hops te avisa en privado cuando estás cerca.",
        "Los huecos muestran cuántas letras tiene la palabra, y salen letras para todos a mitad de tiempo y cuando queda un cuarto. Cuando todos han dibujado, gana la puntuación más alta.",
      ],
      tips: [
        "Dibuja primero la forma grande y luego un detalle que la delate: orejas y bigotes convierten un círculo en un gato.",
        "Para palabras difíciles, dibuja las partes: «castillo de arena» es un cubo de arena y un castillo.",
        "Quienes adivinan: sigan escribiendo. Cada letra en su sitio rellena tus huecos, y fallar no cuesta nada.",
        "Fíjate en los huecos: el número de letras y espacios reduce mucho las opciones.",
      ],
      faq: [
        ["¿Cómo se juega a adivinar el dibujo?", "Un jugador recibe una palabra secreta y la dibuja sin letras ni números; los demás escriben respuestas. Las letras en su sitio se rellenan, y quien escriba antes la palabra entera gana el turno y más puntos. Todos dibujan por turnos."],
        ["¿Cuántas personas pueden jugar?", "De 2 a 8 jugadores. Online, cada uno juega en su dispositivo con un enlace de invitación. En un solo dispositivo, el artista dibuja y los demás se turnan para escribir sus respuestas en él."],
        ["¿Cómo se puntúa?", "Escribir la palabra gana el turno: hasta 150 puntos, menos según pasa el tiempo. Antes de eso, cada letra que aciertas en su sitio vale 5. Las palabras difíciles multiplican los puntos, y el artista se lleva la mitad de los puntos del ganador."],
        ["¿Hopsketch es gratis?", "Sí. Es gratis en el navegador del móvil, la tableta o el ordenador, sin cuenta, sin descargas y sin anuncios en la partida."],
        ["¿Puedo jugar a dibujar y adivinar online con amigos?", "Sí. Elige Online, luego Jugar con un amigo, y envía el enlace o el código. Hasta 8 personas pueden unirse a una mesa."],
      ],
    },
    hangman: {
      intro:
        "Juega al ahorcado gratis online: adivina la palabra oculta letra a letra antes de que el muñeco de la horca esté completo. Cada palabra trae una categoría como pista, como Frutas o Aves. En Fácil tienes 10 fallos, en Normal 7 y en Difícil 5, con una palabra diaria nueva cada día, 2 jugadores en el mismo dispositivo y mesas online para 2 a 6 amigos.",
      howTo: [
        "Junto a la horca hay una palabra oculta, con una ficha por letra. La categoría de arriba te dice de qué tipo de palabra se trata.",
        "Toca una letra del teclado o escríbela. Si está en la palabra, aparece en todos los huecos donde va.",
        "Si no está, se dibuja una parte más: la cabeza, el cuerpo, los brazos y las piernas del muñeco (en Fácil primero se construye la horca).",
        "Encuentra la palabra entera antes de quedarte sin fallos. Una pista por ronda te descubre una letra, y las siluetas punteadas muestran cuántos intentos te quedan.",
        "Menos fallos dan más estrellas. La palabra diaria es la misma para todos ese día; con 2 jugadores, uno escribe una palabra secreta y el otro la adivina.",
      ],
      tips: [
        "Empieza por las vocales: la A, la E y la O están en casi todas las palabras y muestran enseguida su forma.",
        "Después prueba las consonantes más comunes, como S, R, N, L y D, antes que las raras como K, W o X.",
        "Usa la categoría: cuando ya veas algunas letras, piensa en palabras de ese grupo que encajen en los huecos.",
        "¿Atascado? Toca Enséñame y Hops te sugiere la letra que está en más palabras que aún encajan.",
      ],
      faq: [
        ["¿Cómo se juega al ahorcado?", "Un jugador piensa una palabra y marca un hueco por cada letra; el otro va diciendo letras. Una letra correcta rellena sus huecos y una incorrecta añade un trazo al dibujo. Gana quien adivina la palabra antes de que el dibujo esté completo."],
        ["¿Con qué letra conviene empezar?", "Con las vocales: la E y la A son las letras más frecuentes en español, seguidas de la O. Muestran rápido la forma de la palabra."],
        ["¿Cuántos fallos tengo?", "Aquí tienes 10 fallos en Fácil (también se dibuja la horca), 7 en Normal y en la palabra diaria, y 5 en Difícil, donde brazos y piernas van de dos en dos."],
        ["¿Puedo jugar al ahorcado con un amigo?", "Sí. Elige 2 jugadores para turnarse escribiendo palabras secretas en el mismo dispositivo, o En línea y luego Jugar con un amigo para jugar de 2 a 6 personas: una escribe una palabra secreta, las demás adivinan letras por turnos y la tarea de elegir la palabra pasa a la siguiente persona en cada ronda."],
      ],
    },
    wordladder: {
      intro:
        "Juega gratis a Escalera de palabras: convierte la palabra inicial en la palabra final cambiando una letra cada vez, y cada paso tiene que ser una palabra real, como GATO, PATO, PALO, PELO. Fácil tiene palabras de 3 letras, Medio de 4 y Difícil de 5, con una escalera diaria nueva y carreras contra un amigo.",
      howTo: [
        "Empiezas abajo con la palabra inicial. La palabra meta te espera arriba.",
        "Toca una letra de tu palabra y luego su nueva letra en el teclado. Si la palabra existe, se convierte en el siguiente peldaño. También puedes escribir la palabra entera y pulsar Enviar.",
        "Cambia exactamente una letra en cada paso, sin mover las demás. Una palabra que no está en la lista, o cambiar más de una letra, no vale.",
        "El par es el menor número de pasos posible. Llega a la meta en el par para ganar tres estrellas; Deshacer quita un paso cuando quieras.",
        "Mostrar un paso juega el siguiente peldaño por ti, pero cuesta una estrella. La escalera diaria es de 4 letras y es la misma para todos ese día.",
      ],
      tips: [
        "Mira primero la meta y cuenta las letras que ya coinciden. Cambia una a una las que son distintas.",
        "Las vocales son las letras más difíciles de cambiar. Planea pronto el paso que cambia una vocal.",
        "Si te atascas, cambia durante un paso una letra que ya estaba bien: un pequeño desvío suele abrir el camino.",
        "Escucha a Hops: te dice si un paso te acercó, te dejó igual o te alejó de la meta.",
      ],
      faq: [
        ["¿Cómo funciona una escalera de palabras?", "Cambias una letra cada vez para pasar de la palabra inicial a la final, y todas las palabras intermedias deben existir. De GATO a PELO: GATO, PATO, PALO, PELO."],
        ["¿Quién inventó la escalera de palabras?", "Lewis Carroll, el autor de Alicia en el país de las maravillas, la publicó en 1879 con el nombre de \"Doublets\"."],
        ["¿Escalera de palabras es gratis?", "Sí. Es gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
        ["¿Puedo jugar con un amigo?", "Sí. Elige Carrera y luego Jugar con un amigo para enviarle un enlace. Los dos tienen la misma escalera y gana quien llegue primero a la meta."],
      ],
    },
    groups: {
      intro:
        "Agrupar palabras es un juego gratis de conexiones: dieciséis palabras esconden cuatro grupos de cuatro y tienes que descubrir qué las une. Algunas palabras encajan en dos grupos, así que piensa antes de comprobar. Con cuatro errores se acaba la ronda. Hay niveles de Fácil a Difícil, un reto Diario nuevo cada día y carreras contra un amigo.",
      howTo: [
        "Mira las dieciséis palabras y busca cuatro que tengan algo en común: un tipo de cosa, una palabra que completa una expresión o un patrón escondido.",
        "Toca las cuatro palabras y pulsa Comprobar. Si aciertas, se convierten en una barra de color con el nombre del grupo.",
        "Cada fallo te cuesta uno de tus cuatro chinchetas rojas. Si tres de las cuatro eran correctas, Hops te avisa de que te falta una.",
        "Hay cuatro niveles de grupo, en amarillo (el más fácil), verde, azul y rosa (juegos de palabras). Fácil usa los dos primeros; Medio, uno de cada; Difícil, los más complicados.",
        "Mezclar cambia las palabras de sitio y a menudo deja ver una conexión. Con Enséñame, Hops te dice el grupo más fácil que queda y una de sus palabras.",
      ],
      tips: [
        "Busca primero una palabra que solo pueda ir en un grupo y construye el grupo a partir de ella.",
        "Cuidado con las trampas: si cinco palabras parecen encajar en un grupo, una de ellas va en otro.",
        "Prueba a decir las palabras con un hueco delante o detrás, como PEZ ___ o ___ DE MAR.",
        "Mira dentro de las palabras largas: pueden esconder animales, números u otras palabras. El grupo rosa suele ser un juego de palabras.",
      ],
      faq: [
        ["¿Cómo se juega a agrupar palabras?", "Hay que encontrar cuatro grupos de cuatro palabras con algo en común. Eliges cuatro palabras y compruebas; puedes fallar cuatro veces antes de que acabe la ronda."],
        ["¿Hay un reto diario?", "Sí. El tablero Diario es igual para todos ese día y puedes compartir tu resultado con cuadros de colores sin desvelar las respuestas."],
        ["¿Puedo jugar con un amigo?", "Sí. Elige Carrera y luego Jugar con un amigo para enviarle un enlace. Los dos tienen las mismas palabras y gana quien encuentre antes los cuatro grupos."],
        ["¿Es gratis?", "Sí. Se juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta."],
      ],
    },
    crossword: {
      intro:
        "Un crucigrama diario gratis en una cuadrícula 9×9 completa, y crucigramas nuevos cuando quieras, en Fácil, Normal y Difícil. La cuadrícula siempre está llena; el nivel solo cambia lo difíciles que son las palabras y las pistas. Resuélvelo solo, compite con un amigo en la misma cuadrícula o rellenad una juntos.",
      howTo: [
        "Elige Fácil, Normal o Difícil y pulsa Jugar. Todos los niveles tienen la misma cuadrícula 9×9 completa; los más difíciles usan palabras más raras y pistas más pícaras.",
        "Toca una casilla y escribe con el teclado de la pantalla o el tuyo. Toca la misma casilla otra vez para cambiar entre horizontal y vertical.",
        "La pista de la palabra en la que estás aparece encima de la cuadrícula (al lado en el ordenador). Usa sus flechas, o Tab y Enter, para pasar a la siguiente.",
        "Comprobar marca en rojo las letras mal puestas, Revelar rellena la casilla en la que estás y Lápiz escribe en gris mientras dudas. Toca el reloj para pausar: la cuadrícula se oculta hasta que vuelvas.",
        "Rellena bien todas las casillas para terminar. Jugar con un amigo te da un código: en Desafío cada uno resuelve la misma cuadrícula y gana el más rápido; en Juntos rellenáis una sola codo con codo.",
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
        ["¿Cómo empezar un crucigrama?", "Lee todas las pistas una vez y rellena primero las que tengas claras, empezando por las palabras cortas. Cada respuesta te da letras para las palabras que la cruzan, así que el resto se vuelve más fácil."],
        ["¿Cómo mejorar en los crucigramas?", "Juega un poco cada día: el Diario dura unos minutos. Usa Comprobar antes que Revelar para seguir encontrando la respuesta tú, y sube de Fácil a Difícil cuando Fácil se te quede corto."],
      ],
    },
    bubbleshooter: {
      intro:
        "Juega gratis a Bubble Shooter online: apunta con el lanzador luminoso, rebota en las paredes y junta tres burbujas del mismo color para explotarlas. Niveles sin fin en un tablero nocturno y tranquilo, cada uno con su objetivo y un número limitado de disparos: limpiar el tablero, liberar los farolillos atrapados, tirar burbujas o lograr una puntuación. Burbujas especiales, potenciadores que ganas jugando y hasta tres estrellas por nivel. Sin descargas y pensado para el móvil.",
      howTo: [
        "Arrastra en cualquier parte por encima del lanzador para apuntar y suelta para disparar. En pantallas táctiles también puedes deslizar el dedo de lado a lado por la franja de abajo (donde están los cestos) y soltar ahí, así el pulgar nunca tapa la línea de mira. En el ordenador, las flechas apuntan y la barra espaciadora dispara.",
        "Tu burbuja se pega donde toca otra burbuja o el techo. Junta tres o más del mismo color y explotan. Las burbujas que se quedan sin nada que las sostenga caen en los cinco cestos de puntos de abajo, que valen 100, 250, 500, 250 y 100 puntos.",
        "Cada nivel muestra arriba su objetivo y los disparos restantes: limpiar el tablero, liberar los farolillos atrapados (haciendo caer sus burbujas), tirar cierto número de burbujas o lograr una puntuación. Los disparos que te sobren al ganar dan un bonus.",
        "Toca el lanzador (o pulsa S) para cambiar por la siguiente burbuja. Solo salen colores que siguen en el tablero.",
        "Las burbujas especiales van apareciendo poco a poco: bomba, arcoíris, estrella, hielo y encadenada. Tus potenciadores (Bola de fuego, Bomba, Arcoíris y Mira larga) están debajo del tablero: toca uno, o pulsa del 1 al 4, para cargarlo.",
        "En niveles más avanzados el techo baja una fila cada pocos disparos (en Difícil desde el primer nivel). Si una burbuja cruza la línea de abajo, o te quedas sin disparos antes de cumplir el objetivo, vuelve a intentar el nivel.",
      ],
      tips: [
        "Corta, no solo explotes: si explotas las pocas burbujas de las que cuelga un racimo grande, cae entero, y cada burbuja que cae puntúa más que una que explota.",
        "Haz caer los racimos por el centro: las burbujas caen más o menos debajo de donde colgaban, y el cesto del medio vale 500.",
        "Mantén el combo. Cada disparo seguido que explota algo sube el multiplicador hasta el doble de puntos, así que un disparo que no explota nada cuesta más de lo que parece.",
        "Usa las paredes. Un tiro de rebote lleva tu burbuja detrás de los obstáculos y a huecos a los que no llegas de frente.",
        "Descongela las burbujas de hielo y suelta las encadenadas explotando algo justo a su lado antes de contar con ellas.",
        "Guarda los potenciadores para los niveles que los necesitan: una Bola de fuego en un nivel de jefe vale mucho más que en un tablero fácil.",
        "Cada color tiene su propio símbolo (corazón, estrella, hoja, gota, luna y flor), así que también puedes juntar por forma. ¿Atascado? Toca Enséñame y Hops te muestra el mejor tiro.",
      ],
      faq: [
        ["¿Cómo se gana en Bubble Shooter?", "Cumple el objetivo del nivel antes de quedarte sin disparos y antes de que una burbuja cruce la línea de abajo. Limpiar todo el tablero siempre gana, sea cual sea el objetivo. Apunta a las burbujas que sostienen grupos grandes: todo lo que cuelga de ellas cae a la vez."],
        ["¿Cuántos niveles hay?", "No tiene fin. Fácil, Medio y Difícil son cada uno su propio camino de niveles 1, 2, 3 y así sucesivamente, y tu progreso y tus estrellas se guardan por separado en cada uno. Cada nivel se crea a partir de una forma (filas, corazón, rombo, arco, columnas, zigzag, embudo, anillos o alas) y es igual para todos los jugadores. La dificultad sube poco a poco y cada 10.º nivel es un nivel de jefe más duro."],
        ["¿Cómo libero los farolillos?", "Los farolillos están atrapados en burbujas que no encajan con ningún color. Para liberar uno, haz que su burbuja caiga: explota o corta las burbujas que la unen al techo y se suelta. Fíjate en lo que sostiene al farolillo, no en el farolillo."],
        ["¿Qué hacen las burbujas especiales?", "La bomba hace estallar dos anillos de burbujas a su alrededor cuando tu disparo la toca o explota algo a su lado. El arcoíris se une a cualquier grupo de color. La estrella explota todas las burbujas del color con el que la golpeas. El hielo no encaja hasta que explota una burbuja a su lado y lo descongela. La encadenada sigue colgada aunque todo lo de su alrededor se suelte, hasta que explota una burbuja a su lado."],
        ["¿Cómo consigo potenciadores?", "Empiezas con unos cuantos y ganas más jugando, nunca pagando: al terminar un nivel con 3 estrellas por primera vez, al terminar cada 5.º nivel y al ganar el diario. La Bola de fuego atraviesa todas las burbujas de su camino rebotando en las paredes; la Bomba estalla donde cae; el Arcoíris explota todos los grupos de color que toca; la Mira larga muestra la línea de mira completa y dónde caerá la burbuja durante 4 disparos."],
        ["¿Cómo funcionan las estrellas?", "Ganar un nivel da una estrella. La barra de estrellas de arriba muestra la puntuación para la segunda y la tercera. Las caídas grandes, el cesto del medio, los combos y los disparos que te sobran (cada uno da un bonus) son los que dan tres."],
        ["¿Qué diferencia hay entre Fácil, Medio y Difícil?", "Fácil empieza con menos colores, muestra la línea de mira completa y no baja el techo hasta mucho más tarde. Medio y Difícil empiezan con más colores y filas y muestran una línea de mira más corta, y en Difícil el techo baja cada pocos disparos desde el primer nivel."],
        ["¿Hay un nivel diario de Bubble Shooter?", "Sí. El diario es un nivel especial al día, igual para todos los jugadores, con su propia clasificación. Ganarlo también te da potenciadores."],
        ["¿Bubble Shooter es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas, sin cuenta y sin nada que comprar."],
        ["¿Pueden jugar personas daltónicas?", "Sí. Cada color de burbuja lleva también su propio símbolo, así que puedes juntarlas por forma."],
      ],
    },
    watersort: {
      intro:
        "Juega gratis a ordenar colores online: vierte agua de colores entre frascos de cristal hasta que cada frasco tenga un solo color. Un puzle tranquilo tipo water sort con cientos de niveles, un reto diario, un frasco extra cuando lo necesites y un botón Enséñame que te muestra el siguiente vertido. Sin descargas y pensado para el móvil.",
      howTo: [
        "Toca un frasco para levantarlo y luego toca otro para verter en él.",
        "El agua solo cae sobre el mismo color o en un frasco vacío. Todas las capas del color de arriba se vierten juntas, tantas como quepan.",
        "Cada frasco tiene 4 capas. Un frasco lleno de un solo color recibe un tapón dorado y queda terminado.",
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
    rivercrossing: {
      intro:
        "Juega gratis a Cruzar el río: lleva zorros y gallinas al otro lado del río en una barquita sin que nadie se coma a nadie. Un puzle de lógica tranquilo con siete niveles, desde el granjero y el zorro hasta seis parejas, estrellas según el menor número de travesías, un río Diario y un botón Enséñame que te muestra la siguiente travesía. Sin descargas y pensado para el móvil.",
      howTo: [
        "Todos empiezan en la orilla de salida (a la izquierda en el ordenador, abajo en el móvil). Toca un animal para subirlo a la barca, o tócalo otra vez en la barca para bajarlo.",
        "Pulsa Cruzar el río. La barca navega hasta la otra orilla y los animales bajan.",
        "Nunca dejes una orilla con más zorros que gallinas, o se comen a las gallinas. Hops te avisa y la travesía no cuenta.",
        "La barca solo lleva unos pocos animales (te dice cuántos) y no puede navegar sin nadie a bordo. En el primer nivel rema el granjero, así que la barca puede ir vacía, y el zorro nunca debe quedarse a solas con la gallina, ni la gallina con el maíz.",
        "Lleva a todos a la orilla segura, a la derecha. Con menos travesías ganas más estrellas: iguala el mejor número posible (el par) para conseguir tres. Termina un nivel con una estrella para abrir el siguiente.",
      ],
      tips: [
        "Revisa las dos orillas después de cada travesía, no solo la barca: el peligro está en la orilla que acabas de dejar y en la que acabas de alcanzar.",
        "Mover primero a los zorros suele ser seguro, porque una orilla sin gallinas admite cualquier número de zorros.",
        "Volver con un animal no es un error. Casi todas las soluciones devuelven a alguien al menos una vez para que las dos orillas sigan a salvo.",
        "¿Atascado? Pulsa Deshacer para retroceder una travesía, o Enséñame: Hops sube a la barca a los siguientes animales de una de las soluciones más cortas y te explica por qué.",
        "El nivel 4, Tres y tres, es el puzle clásico. Lo mejor posible son 11 travesías, y nuestra guía te muestra todas.",
      ],
      faq: [
        ["¿Cómo se juega a Cruzar el río?", "Toca los animales para cargar la barca, pulsa Cruzar el río y lleva a todos a la otra orilla. Si en una orilla hay más zorros que gallinas, se comen a las gallinas, así que elige con cuidado quién navega."],
        ["¿Cruzar el río es el puzle de Misioneros y caníbales?", "Sí. El nivel 4 es ese puzle clásico, con gallinas en lugar de misioneros y zorros en lugar de caníbales. Los demás niveles son el puzle del zorro, la gallina y el maíz, y versiones más grandes con barcas mayores."],
        ["¿Todos los niveles tienen solución?", "Sí. Un solucionador comprueba cada nivel antes de que lo juegues, y el par es el número de travesías de su solución más corta. Enséñame siempre te muestra una travesía que todavía lleva a la victoria, o te avisa si desde ahí ya no hay solución."],
        ["¿Cómo funciona el río Diario?", "Cada día hay un río nuevo, igual para todos los jugadores y con su propia clasificación. Cambia a medianoche y no se repite en semanas."],
        ["¿Cruzar el río es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
      ],
    },
    snake: {
      intro:
        "El clásico juego de la serpiente, Snake, sobre un césped de jardín. Guía a la serpiente, come manzanas, bayas y peras doradas, y crece todo lo que puedas sin morderte la cola.",
      howTo: [
        "Para girar, desliza el dedo sobre el tablero, usa las flechas o WASD, o toca la cruceta de la pantalla.",
        "Las manzanas y las bayas valen 10 puntos y te alargan una casilla. Una pera dorada vale 50 y te hace crecer tres.",
        "Come rápido, una pieza tras otra, para subir el multiplicador de combo hasta ×5.",
        "En Fácil y Medio puedes atravesar los bordes y salir por el lado contrario. En Difícil los bordes son paredes y la serpiente va más rápida que nunca.",
        "La partida termina cuando la serpiente se muerde a sí misma (o choca contra una pared en Difícil). Llega a una longitud de 10 para que cuente como victoria.",
      ],
      tips: [
        "Cuando ya seas larga, ve por el exterior del tablero y deja libre el centro.",
        "Planea el giro antes de llegar a la comida, no justo encima: un giro brusco a toda velocidad es como acaban la mayoría de las partidas.",
        "Las peras doradas duran poco. Ve a por ellos cuando el camino esté despejado, no por un hueco estrecho.",
      ],
      faq: [
        ["¿Puedo jugar a Snake en el móvil?", "Sí. Desliza el dedo en cualquier parte del tablero para girar, o usa la cruceta de la pantalla."],
        ["¿Snake es gratis?", "Sí. Juega gratis en el navegador, sin descargas. Tu mejor puntuación se guarda para cada velocidad."],
        ["¿Qué diferencia hay entre las velocidades?", "Fácil es lenta y permite atravesar los bordes, Medio es más rápida, y Difícil es la más rápida, con paredes sólidas y más puntos."],
        ["¿Cómo se gana al Snake?", "Snake no tiene un último nivel: juegas por la mejor puntuación, y una serpiente de 10 cuenta como victoria. Para llegar lejos, ve por los bordes cuando seas larga y gira antes de la comida, no encima."],
        ["¿Cómo funciona el combo?", "Si comes la siguiente pieza poco después de la anterior, el multiplicador sube hasta ×5. Si tardas demasiado, vuelve a ×1."],
      ],
    },
    tictactoe: {
      intro:
        "Tres en raya en un tablero de arcilla suave: juega contra Hops, la tortuga, en tres niveles, o pasa el móvil y juega contra un amigo en la misma pantalla. También puedes jugar al tres en raya online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Tú eres la X de tiza blanca y Hops juega con la O de tiza amarilla. Por turnos, cada uno coloca una ficha en una casilla vacía.",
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
    karuta: {
      intro:
        "Juega gratis a la karuta del Hyakunin Isshu, el juego de cartas japonés basado en una colección de 100 poemas clásicos. El lector lee un poema y compites con Hops por tocar la carta con su segunda mitad. Con el rōmaji activado puedes jugar aunque no leas japonés.",
      howTo: [
        "Cada lado coloca sus cartas (8, 12 o 15 según la dificultad). Cada carta muestra solo la segunda mitad de un poema, en kana.",
        "El lector lee un poema: primero la primera mitad y luego la segunda. Algunos poemas son de cartas que no están en la mesa: son cartas muertas.",
        "Toca la carta correcta antes que Hops. Si está en tu lado, sale de la mesa; si la tomas del lado de Hops, le envías una de las tuyas.",
        "Tocar una carta equivocada, o cualquier carta cuando se lee una muerta, es falta: Hops te envía una de sus cartas y ese poema ya no puedes tomarlo.",
        "Gana quien vacíe antes su lado.",
      ],
      tips: [
        "Cada poema queda decidido tras sus primeros sonidos, las sílabas decisivas (kimariji). Actívalas para aprenderlas.",
        "Siete poemas se deciden con el primer sonido: mu, su, me, fu, sa, ho, se. Aprende esos primero.",
        "En Fácil puedes esperar a la segunda mitad; en Difícil, Hops toca justo después de las sílabas decisivas.",
      ],
      faq: [
        ["¿Qué es el Hyakunin Isshu?", "Una colección de 100 poemas de 100 poetas reunida en el siglo XIII. Su juego de cartas, la karuta, es muy popular en Japón, sobre todo en Año Nuevo."],
        ["¿Necesito saber japonés?", "No. Activa el rōmaji y tanto el lector como las cartas muestran los poemas en letras latinas."],
        ["¿Qué son las cartas muertas?", "Poemas cuyas cartas no están en la mesa. También se leen: no toques nada hasta que salga uno que veas."],
      ],
    },
    daifugo: {
      intro:
        "Juega gratis al Presidente, el juego de cartas que en Japón se llama Daifugō (大富豪). Quédate sin cartas antes que los demás superando cada jugada, limpia la mesa con un 8 y dale la vuelta al orden con una revolución. Juega contra tres rivales en Fácil, Medio o Difícil, a 3 o 5 partidas.",
      howTo: [
        "Se reparten 53 cartas entre cuatro jugadores: la baraja de 52 y un comodín. Empieza la primera partida quien tenga el 3 de diamantes.",
        "Quien empieza puede jugar una carta, un grupo del mismo valor (de 2 a 4) o una escalera de 3 o más del mismo palo. Los siguientes deben jugar la misma forma con más valor, o pasar.",
        "El 3 es la carta más baja y el 2 la más alta; el comodín vale por cualquiera. Cuando todos los demás pasan, la mesa se limpia y vuelve a empezar quien jugó el último.",
        "Cualquier jugada con un 8 limpia la mesa al instante. Cuatro iguales provocan una revolución: hasta la siguiente, las cartas bajas ganan a las altas.",
        "El primero en terminar es el Presidente, luego Vicepresidente, Pobre y Mendigo. En la siguiente partida el Mendigo da sus 2 mejores cartas al Presidente y recibe 2; el Pobre y el Vicepresidente cambian 1.",
      ],
      tips: [
        "Suelta pronto las cartas bajas sueltas, mientras los demás aún juegan bajo.",
        "Guarda un 2 o el comodín para recuperar la mano cuando la necesites.",
        "Cuenta los comodines y doses ya jugados: cuando no quedan, tus ases mandan.",
      ],
      faq: [
        ["¿El Presidente es lo mismo que el Daifugō?", "Sí. Daifugō (大富豪) es el nombre japonés; en muchos países se llama Presidente."],
        ["¿Qué hace un 8?", "Cualquier jugada con un 8 termina la ronda al momento y vuelves a empezar tú."],
        ["¿Qué es una revolución?", "Jugar cuatro iguales invierte el orden: el 3 pasa a ser la más fuerte y el 2 la más débil, hasta otra revolución."],
      ],
    },
    tarot: {
      intro:
        "Juega gratis al tarot francés, el juego de cartas que Francia juega en la mesa del café, no el tarot de adivinación. Con 78 cartas (cuatro palos con caballo, 21 triunfos y la Excusa), un jugador toma un contrato y juega contra los demás para hacer los puntos que piden sus oudlers. Juega a 3, 4 o 5 contra Hops en Fácil, Normal o Difícil, o en línea con amigos.",
      howTo: [
        "Cada jugador recibe las mismas cartas (24 a 3, 18 a 4, 15 a 5) y unas pocas quedan boca abajo en el centro: el perro.",
        "Por turnos se puja Pequeña, Guardia, Guardia sin o Guardia contra, cada vez más alto, o se pasa. Quien puja más alto es el tomador y juega solo contra los demás (a 5 llama a un rey y quien lo tiene juega con él).",
        "Con Pequeña o Guardia el tomador enseña el perro, lo suma a su mano y aparta las mismas cartas: ni reyes ni oudlers.",
        "Hay que seguir el palo. Sin él, debes fallar con triunfo y subir por encima del triunfo jugado si puedes; sin triunfos, juega cualquier carta. La Excusa se juega cuando quieras.",
        "Al final el tomador cuenta sus puntos. Los oudlers (el 1 y el 21 de triunfo y la Excusa) fijan la meta: 56 puntos sin ninguno, 51 con uno, 41 con dos y 36 con los tres.",
      ],
      tips: [
        "Puja con triunfos y oudlers: unos diez triunfos con uno o dos oudlers es una buena Guardia a 4.",
        "En defensa, carga de puntos las bazas que gana tu lado.",
        "Protege el 1 de triunfo: si cae en el otro lado, el tomador pierde un oudler.",
      ],
      faq: [
        ["¿Es el tarot de adivinación?", "No. El tarot francés es un juego de bazas con una baraja de 78 cartas; aquí nadie lee el futuro."],
        ["¿Cómo se cuentan los puntos?", "Oudlers y reyes valen 4,5, reinas 3,5, caballos 2,5, sotas 1,5 y el resto 0,5: 91 en total. La mano vale 25 más la diferencia, por el contrato."],
        ["¿Qué es un puñado?", "Con muchos triunfos puedes enseñarlos al jugar tu primera carta: suma 20, 30 o 40 puntos a quien gane la mano."],
        ["¿Cómo se juega a 5?", "Cada uno tiene 15 cartas y el perro 3. El tomador llama a un rey y quien lo tiene juega con él en secreto."],
      ],
    },
    koikoi: {
      intro:
        "Juega gratis al Koi-Koi, el clásico para dos del hanafuda (las cartas de flores japonesas). Junta cartas del mismo mes, reúne combinaciones llamadas yaku y, cuando hagas una, decide: plantarte y sumar, o cantar koi-koi y seguir a por más. Juega contra Hops en Fácil, Medio o Difícil durante 3, 6 o 12 meses.",
      howTo: [
        "Las 48 cartas muestran flores de 12 meses, cuatro de cada uno. Cada jugador recibe 8 cartas y otras 8 van boca arriba en la mesa.",
        "En tu turno juega una carta. Si en la mesa hay otra de la misma flor (mes), te llevas las dos; si coinciden dos, eliges una; si coinciden tres, te llevas las cuatro. Si no, tu carta se queda en la mesa.",
        "Luego se gira la carta de arriba del mazo y hace lo mismo.",
        "Las cartas ganadas forman combinaciones (yaku): Tres luces, Trébol-ciervo-mariposas, las cintas rojas con poema, las cintas azules, 5 animales, 5 cintas, 10 simples y más.",
        "Al hacer una combinación nueva eliges: Plantarte para sumar ya, o Koi-koi para seguir. Si Hops puntúa antes tras tu koi-koi, no sumas nada. 7 puntos o más valen el doble.",
      ],
      tips: [
        "Las luces y la copa de sake valen más: llévatelas siempre que puedas.",
        "Mira las cartas de Hops: si le falta una para una combinación, llévatela o no la dejes en la mesa.",
        "Canta koi-koi pronto si sumas poco; plántate si Hops está cerca de una combinación o te quedan pocas cartas.",
      ],
      faq: [
        ["¿Cómo se juega al Koi-Koi?", "Juega una carta para llevarte otra del mismo mes de la mesa, luego gira la del mazo y haz lo mismo. Reúne yaku y, al hacer uno, plántate o canta koi-koi."],
        ["¿Qué significa koi-koi?", "Significa «venga, sigue»: continúas para sumar más. Si el rival puntúa antes, ese mes no sumas nada."],
        ["¿Cuáles son los mejores yaku?", "Cinco luces (10 puntos), Cuatro luces (8), Cuatro luces con lluvia (7) y luego Tres luces, Trébol-ciervo-mariposas y las cintas (5 cada uno)."],
        ["¿Se apuesta dinero?", "No. Aquí el Koi-Koi se juega solo por puntos contra Hops. No se apuesta ni se compra nada."],
      ],
    },
    gomoku: {
      intro:
        "Juega al gomoku gratis online, el juego japonés de cinco en línea (五目並べ). Por turnos, poned piedras en un tablero de 15×15 y el primero en alinear cinco gana. Juega contra Hops en Fácil, Medio o Difícil, con un amigo en el mismo dispositivo o con alguien online mediante un enlace.",
      howTo: [
        "El tablero tiene 15 × 15 puntos. Un lado juega con negras y el otro con blancas; las negras empiezan.",
        "Por turnos, pon una piedra en cualquier punto vacío. Las piedras no se mueven ni se capturan.",
        "Gana el primero que haga cinco piedras seguidas: en horizontal, vertical o diagonal. Aquí seis o más seguidas también ganan (reglas libres).",
        "Si el tablero se llena sin cinco en línea, es empate.",
        "En el móvil, el primer toque muestra tu piedra y el segundo la coloca, así un despiste del dedo no te cuesta la partida. Con ratón, un clic la coloca.",
      ],
      tips: [
        "Empieza cerca del centro: una piedra ahí puede crecer hacia cinco en todas las direcciones.",
        "Vigila el tres abierto del rival (tres seguidas con los dos extremos libres). Tapa un extremo enseguida o se convertirá en un cuatro abierto imparable.",
        "Un cuatro abierto gana: hay dos sitios para completarlo y solo se puede tapar uno.",
        "El ataque más fuerte es la doble amenaza, como un cuatro y un tres abierto hechos con una sola piedra. Busca puntos donde se cruzan dos de tus líneas.",
        "¿Atascado? Pulsa Enséñame: Hops marca un buen punto y explica por qué, como tapar un tres o hacer un cuatro.",
      ],
      faq: [
        ["¿Cómo se gana al gomoku?", "Siendo el primero en poner cinco piedras seguidas, en horizontal, vertical o diagonal. Aquí seis o más seguidas también ganan."],
        ["¿Quién empieza en el gomoku?", "Siempre empiezan las negras. Contra Hops los colores se cambian tras cada partida, así os turnáis la primera jugada."],
        ["¿Qué es un tres abierto?", "Tres piedras tuyas seguidas con los dos extremos vacíos. Una piedra más hace un cuatro abierto, que no se puede tapar, así que hay que responder al momento."],
        ["¿El gomoku es lo mismo que cinco en línea?", "Sí. Gomoku significa cinco piezas en fila en japonés. También se llama cinco en raya, gobang o renju (el renju añade reglas para las negras)."],
        ["¿Puedo jugar al gomoku con un amigo?", "Sí. Elige 2 jugadores para jugar en un mismo móvil u ordenador, o En línea para enviar un enlace a un amigo."],
      ],
    },
    connect4: {
      intro:
        "4 en raya gratis online contra Hops, la tortuga, o contra un amigo. Suelta tus fichas, bloquea a tu rival y sé el primero en alinear cuatro en raya. Es el clásico juego que muchos conocen como Conecta 4. También puedes jugar al 4 en raya online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Toca una columna para soltar una ficha. Caerá hasta el hueco libre más bajo.",
        "Tú juegas con las fichas rojas y Hops con las amarillas. Por turnos, una ficha cada uno.",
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
    towerdefense: {
      intro:
        "Juega gratis a Tower Defense online en 3D. Los esqueletos salen de puertas en ruinas y siguen los caminos de una isla de hexágonos hasta tu castillo. Construye arqueros, catapultas, magos y caballeros en las casillas de hierba junto al camino, mejóralos con el oro que ganas y defiende el castillo hasta la última oleada. Doce mapas hechos a mano se abren uno tras otro, cada uno con sus ríos, puentes, colinas y bosques, en Fácil, Normal o Difícil. Conserva vidas para lograr tres estrellas o defiende un mapa con un amigo online.",
      howTo: [
        "Elige un mapa y la dificultad. Fácil da 20 vidas y más oro, Normal es el juego clásico y Difícil da 10 vidas y oleadas más duras.",
        "Toca una casilla de hierba o colina junto al camino y elige una torre: Arqueros (disparos rápidos a un esqueleto), Catapulta (piedras lentas contra el grupo), Mago (magia que atraviesa escudos y frena) o Caballeros (bajan al camino, cortan el paso y luchan).",
        "Pulsa Empezar la primera oleada cuando estés listo. Cada esqueleto caído da oro; cada uno que llega al castillo cuesta una vida, y el Señor de los Huesos cuesta cinco.",
        "Toca una torre para mejorarla dos veces o venderla por el 70 % de lo que costó. La siguiente oleada llega sola tras un descanso, o envíala antes para ganar oro extra.",
        "Resiste todas las oleadas para ganar el mapa. Pierde como mucho una décima parte de tus vidas para tres estrellas; el siguiente mapa se abre al ganar.",
      ],
      tips: [
        "Construye donde el camino gira. Una torre en el interior de una curva ve a los mismos esqueletos el doble de tiempo.",
        "Mezcla las torres. Los escuderos aguantan flechas y piedras, así que uno o dos magos compensan desde la primera oleada con nigromantes.",
        "Coloca a los caballeros justo delante de tus mejores tiradores: cada segundo que un esqueleto se para a luchar es un segundo de golpes de tus torres.",
        "Las colinas dan un 20 % más de alcance, y el anillo dorado de la pista de Hops marca la casilla que cubre más camino.",
        "Mejora antes de repartirte. Un arquero de nivel 3 hace más que dos nuevos y no ocupa sitio junto al camino.",
      ],
      faq: [
        ["¿Este Tower Defense es gratis?", "Sí. Funciona en el navegador del móvil, la tablet o el ordenador, sin descargas, sin registro y sin compras."],
        ["¿Qué hace cada torre?", "Los arqueros disparan rápido a un esqueleto, la catapulta lanza piedras lentas que golpean a todo el grupo, la magia del mago atraviesa escudos y frena, y los caballeros cortan el camino y luchan. La magia hace el doble a los nigromantes."],
        ["¿Qué son los nigromantes?", "Esqueletos magos con sombrero rojo que levantan a los esqueletos caídos cercanos cada pocos segundos. Elimínalos primero, mejor con una torre de mago."],
        ["¿Cómo consigo tres estrellas?", "Gana el mapa perdiendo como mucho una décima parte de tus vidas: dos en Fácil o Normal, una en Difícil. Cada mapa guarda sus mejores estrellas por dificultad."],
        ["¿Puedo jugar a Tower Defense con un amigo?", "Sí. Elige Defended juntos en la tarjeta de inicio y envía el enlace. Construís en la misma isla con el oro compartido y cualquiera puede enviar la siguiente oleada."],
        ["¿Todos los mapas son iguales?", "No. Los doce mapas están en tres mundos de cuatro. En Prados Verdes las torres en colinas llegan un 20 % más lejos; en los caminos helados del Paso Helado los esqueletos van un 8 % más rápido, pero empiezas con más oro; en las Tierras Altas de Otoño las torres en colinas llegan un 40 % más lejos, así que el terreno alto vale mucho."],
      ],
    },
    dirtflip: {
      intro:
        "Juega a Dirt Flip, un juego de motos gratis en 3D. Conduce una moto de cross por una pista de rampas de madera, saltos, cajas, troncos y barriles, desde la salida hasta el arco de meta. Inclínate atrás y adelante para caer sobre las dos ruedas, haz volteretas en el aire para restar tiempo y gana hasta tres estrellas en cada uno de los 20 niveles de dos mundos: Cresta de Pinos bajo el sol de la mañana y Hora Dorada al atardecer. Cada día hay una nueva pista del día y un Desafío para correr contra un amigo en el mismo nivel.",
      howTo: [
        "Mantén el acelerador para avanzar: el botón coral GAS en el móvil, ↑ o W en el teclado. Frena con el otro botón, ↓ o S.",
        "Inclínate atrás con ← o A (los botones ‹ › de la izquierda en el móvil) y adelante con → o D. En el aire gira toda la moto; en el suelo, inclínate atrás con el acelerador pisado para hacer un caballito y saltar troncos y cajas.",
        "Cae con las dos ruedas sobre la tierra o una rampa. Si la cabeza o la espalda del piloto tocan algo, te caes y vuelves a la última bandera amarilla.",
        "Cada vuelta completa en el aire con un buen aterrizaje te quita 1,5 segundos. Cruza el arco de meta para terminar el nivel.",
        "Termina rápido para ganar estrellas: la tarjeta de llegada muestra los tiempos de tres y dos estrellas. Al terminar un nivel se abre el siguiente.",
      ],
      tips: [
        "No sueltes el acelerador en las rampas: si despegas despacio te quedas corto y caes al foso.",
        "Copia el ángulo de la rampa de llegada: baja un poco el morro si la rampa cae hacia delante.",
        "Haz volteretas solo en los saltos grandes. Una voltereta necesita casi un segundo en el aire.",
        "Frena antes de las cajas si llegas muy rápido, sube por la tabla y déjate caer con un poco de inclinación atrás.",
        "¿Atascado? Toca a Hops: su fantasma corre a tu lado y enseña cuándo se inclina (esa vuelta cuenta como práctica).",
      ],
      faq: [
        ["¿Dirt Flip es gratis?", "Sí. Funciona en el navegador del móvil, la tableta y el ordenador, sin descargas, sin registro y sin compras."],
        ["¿Cómo se da una voltereta?", "Mantén la inclinación atrás (o adelante) en el aire. La moto sigue girando mientras la mantienes; suéltala un poco antes de caer para que las ruedas toquen primero."],
        ["¿Qué pasa si me caigo?", "El piloto cae y vuelves a la última bandera tras un segundo. El reloj sigue, así que una caída cuesta tiempo, pero nunca el nivel."],
        ["¿Se puede jugar en el móvil?", "Sí. Pon el móvil en horizontal: acelerador y freno quedan bajo el pulgar derecho y las inclinaciones bajo el izquierdo."],
        ["¿Puedo correr contra un amigo?", "Sí. Elige Desafío en la tarjeta de inicio y envía el enlace. Los dos corréis el mismo nivel a la vez y gana el primero en llegar a la meta."],
        ["¿Qué es la pista del día?", "Un nivel al día, igual para todos, con un solo intento. Tu tiempo va a la clasificación diaria."],
      ],
    },
    goose: {
      intro:
        "Juega gratis al Juego de la Oca online y en 3D. Sesenta y tres casillas suben en espiral por una isla hasta el castillo. Tira dos dados, sube por el camino y corre contra Hops y sus amigos hasta la 63. De oca a oca y tiro porque me toca: las ocas te llevan volando, y el puente, la posada, el pozo, el laberinto, la torre y la tormenta cambian tu camino. Juega contra 1 a 3 rivales, pasa el móvil entre 2 a 4 personas o comparte un enlace y juega online.",
      howTo: [
        "Pulsa Tirar los dados. Los dos dados caen en el camino y tu ficha avanza la suma, casilla a casilla.",
        "Hay ocas en las casillas 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 y 59. Si caes en una, vuelas otra vez el mismo número; si llegas a otra oca, sigues volando.",
        "La 6 es el puente: pasas a la 12. La 19 es la posada: descansas un turno. La 31 es el pozo: no sales hasta que caiga otro o pasen tres turnos.",
        "La 42 es el laberinto y te devuelve a la 30. La 52 es la torre: dos turnos encerrado. La 58 es la tormenta, que te devuelve a la 46.",
        "Si caes donde hay otra ficha, esa ficha vuelve a la casilla de la que saliste.",
        "Para ganar, llega a la 63 o pásala. Una primera tirada de 6 y 3 salta a la 26, y 5 y 4 a la 53.",
      ],
      tips: [
        "No hay decisiones: los dados lo deciden todo y la partida es justa para todos.",
        "Con muchos jugadores, el pozo asusta menos: si otro cae, quedas libre.",
        "Al final cada tirada cuenta: llegar o pasar la 63 gana, pero la 58 esconde una tormenta.",
        "Pulsa el botón de diana para ver todo el tablero y quién está cerca del castillo.",
        "Para jugar online con amigos, elige Online, Jugar con un amigo y comparte el enlace. Pueden jugar hasta cuatro personas.",
      ],
      faq: [
        ["¿Qué es el Juego de la Oca?", "Es uno de los juegos de carreras más antiguos de Europa: 63 casillas en espiral, dos dados, ocas que te hacen volar y casillas peligrosas como el pozo, el laberinto y la muerte (aquí una tormenta)."],
        ["¿Cómo se gana al Juego de la Oca?", "Siendo el primero en llegar a la casilla 63. Aquí también vale pasarla, así la partida siempre termina; en las reglas clásicas hay que caer justo y si te pasas retrocedes."],
        ["¿Qué significa de oca a oca y tiro porque me toca?", "Cuando caes en una oca, vuelas a la siguiente oca tirando de nuevo el mismo número. Aquí la oca te lleva volando esa misma cantidad."],
        ["¿Se puede jugar online con amigos?", "Sí. Elige Online, Jugar con un amigo y envía el enlace. Juegan de 2 a 4 personas y la mesa tira los dados para todos."],
      ],
    },
    isolation: {
      intro:
        "Juega gratis al Aislamiento, el juego de mesa que en Turquía se conoce como Abluka. Cada turno tiene dos pasos: mueve tu ficha una casilla en cualquiera de las ocho direcciones y luego bloquea una casilla vacía para el resto de la partida. El tablero se encoge en cada turno y pierde quien no pueda moverse cuando le toca. Juega contra Hops en Fácil, Normal o Difícil, con un amigo en la misma pantalla u online con un enlace. Una partida puede ser de un set o al mejor de tres o cinco.",
      howTo: [
        "El tablero tiene 7 × 7 baldosas blancas en una bandeja de piedra. Tu ficha amarillo girasol empieza en el centro de la fila de abajo y la ficha verde azulado en el centro de la de arriba.",
        "En tu turno, toca uno de los puntos oscuros para mover tu ficha una casilla: en horizontal, en vertical o en diagonal, a una casilla libre donde no esté la otra ficha.",
        "Después toca cualquier casilla vacía del tablero para bloquearla. La baldosa se hunde en un hoyo oscuro y nadie podrá volver a pisarla.",
        "Si quien tiene el turno no tiene ninguna casilla libre junto a su ficha, queda encerrado y pierde el set. Gana suficientes sets para llevarte la partida.",
      ],
      tips: [
        "Al principio quédate cerca del centro. En campo abierto tienes hasta ocho salidas; junto al borde, cinco, y en una esquina solo tres.",
        "Bloquea donde duele: la mejor casilla suele estar junto a la otra ficha, una que necesitaría para escapar, no una lejana.",
        "Cuenta las salidas de los dos. Antes de mover, mira cuántas te quedarán y cuántas tendrá tu rival después de tu bloqueo.",
        "Ojo con los muros. Cuando los hoyos parten el tablero en dos, suele ganar quien queda en la zona más grande, así que pelea por ella.",
      ],
      faq: [
        ["¿Qué es Abluka?", "Abluka es el nombre turco de este juego, vendido durante años como juego de mesa de madera: dos fichas en un tablero pequeño, un paso y un bloqueo por turno, hasta que alguien queda rodeado. También se conoce como Isolation."],
        ["¿Las fichas se mueven como una reina?", "No. Aquí cada ficha se mueve exactamente una casilla por turno en cualquiera de las ocho direcciones, como en Abluka."],
        ["¿Puede terminar en empate?", "No. Cada turno quita una casilla, así que al final alguien siempre queda encerrado. Si un movimiento encierra a las dos fichas, gana quien lo hizo."],
        ["¿Qué tan fuerte es Hops?", "En Fácil se mueve y bloquea sin mucho plan, en Normal mira un turno adelante y en Difícil calcula varios turnos. Pulsa Enséñame para ver su mejor jugada; la partida cuenta entonces como práctica."],
        ["¿Puedo jugar online con un amigo?", "Sí. Elige Online, luego Jugar con un amigo, y envía el enlace. Partida rápida busca a otra persona que esté esperando. Tu ficha siempre está abajo en tu pantalla."],
      ],
    },
    reversi: {
      intro:
        "Juega Reversi gratis online contra Hops la tortuga o contra un amigo en la misma pantalla. Coloca tus fichas negras para encerrar las blancas de Hops, dales la vuelta y termina con más fichas en el tablero. Fácil, Medio y Difícil, con un botón Enséñame que te muestra una buena jugada y te explica por qué. También puedes jugar al Reversi online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "El tablero es de tapete verde, de 8×8 casillas, y empieza con cuatro fichas en el centro, dos de cada color. Tú juegas con las negras y empiezas; Hops juega con las blancas.",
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
        "Para jugar online con un amigo, abre la pestaña En línea, elige Jugar con un amigo y envíale el enlace. La partida empieza en cuanto lo abra. Antes de enviarlo eliges el reloj: 1, 3 + 2, 5, 10, 10 + 5 o 30 minutos, y tu amigo lo ve antes de la primera jugada. Los colores se alternan en cada partida, y la partida rápida se juega con 10 minutos más 5 segundos por jugada. Puedes ofrecer tablas o rendirte. Con Partida rápida juegas con la próxima persona que esté buscando, y si nadie aparece en 20 segundos, Hops ocupa el asiento.",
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
        "Juega a las damas online gratis contra Hops, la tortuga, en tres niveles, o contra un amigo en la misma pantalla. Jugamos las damas clásicas de 8×8 con reglas inglesas (damas americanas): comer es obligatorio, hay capturas múltiples y coronación. También puedes jugar a las damas online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Tú juegas con las fichas negras de abajo y empiezas; Hops juega con las de color marfil. Las fichas solo se colocan en las casillas rojas oscuras.",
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
        "Juega gratis al Ludo, el primo del parchís que se juega en todo el mundo, online contra la tortuga Hops y sus amigos, o pasa el móvil para jugar de 2 a 4 personas. Tira el dado, lleva tus cuatro fichas por el tablero y métenlas en casa antes que nadie. También puedes jugar al Ludo online con amigos, de 2 a 4 jugadores: envíales un enlace y entran desde cualquier móvil u ordenador.",
      howTo: [
        "Elige Fácil, Medio o Difícil para jugar contra 1 a 3 bots, o Amigos para jugar de 2 a 4 personas en un mismo dispositivo. Elige cuántos juegan y pulsa Empezar.",
        "Toca el dado para tirar. Necesitas un 6 para sacar una ficha de tu base a su casilla de salida.",
        "Toca una ficha que brille para avanzarla lo que marque el dado. Si solo hay un movimiento posible, se mueve sola.",
        "Con un 6 vuelves a tirar, pero tres 6 seguidos te hacen perder el turno. Cae sobre una ficha rival para mandarla a su base. Las estrellas y las salidas son seguras.",
        "Da una vuelta al tablero y sube por tu pasillo de color. Necesitas el número exacto para llegar a casa. Gana quien meta primero sus cuatro fichas.",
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
        ["¿Cuántos pueden jugar?", "De dos a cuatro. Contra 1, 2 o 3 bots (Hops, el pato Pip y el caracol Shelly), o elige Amigos y pásense el dispositivo."],
        ["¿Los bots juegan bien?", "En Fácil mueven casi al azar, en Medio juegan con cabeza aunque se equivocan de vez en cuando, y en Difícil siempre buscan comer fichas, casillas seguras y el camino más rápido a casa."],
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas ni cuenta. Si sales a mitad, la partida se guarda."],
        ["¿Puedo jugar al Ludo online con amigos?", "Sí. Elige En línea y luego Jugar con un amigo, y envía el enlace por mensaje. Tu amigo lo toca y la partida empieza en su móvil o en su ordenador. En una mesa caben hasta cuatro personas. Partida rápida te busca un rival al azar, y tus victorias contra personas suben a la clasificación En línea."],
        ["¿Hace falta una cuenta para jugar online?", "No. Es gratis y no hay que registrarse: GameLake da a cada jugador un nombre de invitado automáticamente. No hay chat abierto, solo unos emojis amistosos. Si quieres, puedes crear una cuenta más tarde para guardar tu progreso en otro dispositivo."],
      ],
    },
    dominoes: {
      intro:
        "Juega al dominó online gratis contra Hops, la tortuga. Dominó clásico de robar con fichas hasta el doble seis: casa las puntas, quédate sin fichas antes que él y llega a 100 puntos, en Fácil, Medio o Difícil. ¿Prefieres sin robar? Cambia al dominó de bloqueo. Hecho para el móvil, sin descargas. También puedes jugar al dominó online con un amigo: envíale un enlace y entra desde cualquier móvil u ordenador.",
      howTo: [
        "Tú y Hops reciben 7 fichas de un juego de 28 (doble seis). El resto queda boca abajo en el pozo.",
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
        "Rocas espaciales es un juego de naves espaciales gratis: pilota una nave espacial de neón por un cielo estrellado del espacio profundo y rompe las rocas antes de que te choquen. Las rocas grandes se parten en medianas, las medianas en pequeñas, y unos platillos aparecen para dispararte. Juega en el móvil o el ordenador, prueba la oleada diaria o compite online con un amigo.",
      howTo: [
        "Gira con las flechas izquierda y derecha (o A y D), vuela con la flecha arriba (o W) y dispara con Espacio. En el móvil elige Apuntar (toca el cielo donde quieras disparar y tu nave gira y dispara sola) o Mando (girar y volar a la izquierda, Disparar a la derecha).",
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
        "Para competir online con alguien, abre la pestaña Carrera. Los dos tienen las mismas rocas durante 3 minutos y gana la mejor puntuación.",
      ],
      faq: [
        ["¿Cómo se juega en el móvil?", "Elige Apuntar o Mando debajo del cielo. Con Apuntar, toca donde quieras disparar y la nave gira y dispara sola; mantén Volar para moverte. Con Mando tienes botones de girar y volar a la izquierda y Disparar a la derecha."],
        ["¿Rocas espaciales es gratis?", "Sí. Es gratis en el navegador del móvil, la tablet o el ordenador, sin descargas y sin cuenta."],
        ["¿Es el juego arcade original?", "No. Rocas espaciales es un juego propio de GameLake al estilo del clásico arcade de 1979 Asteroids, con reglas parecidas: inercia, bordes que dan la vuelta, rocas que se parten, platillos y naves extra."],
        ["¿Cuántos puntos vale cada roca?", "Las grandes 20, las medianas 50 y las pequeñas 100. Los platillos valen 200 (grande) o 1.000 (pequeño)."],
        ["¿Qué cambia entre Fácil, Medio y Difícil?", "Fácil tiene 5 naves, rocas más lentas, platillos tranquilos y una zona de choque más pequeña. Medio juega como el arcade. Difícil empieza con más rocas y más rápidas, y platillos pequeños con buena puntería desde la oleada 2."],
        ["¿Qué es la oleada diaria?", "Cada día todo el mundo juega la misma partida en Medio, con las mismas rocas en cada oleada. Juégala para mantener tu racha diaria y comparar puntuaciones."],
      ],
    },
    minigolf: {
      intro:
        "Juega gratis al Minigolf online en 3D en cuatro recorridos de 9 hoyos: los jardines y laberintos de setos del Parque de los Setos, los laberintos de Ciudad Neón sobre una ciudad de noche, los acertijos de roca roja de Mesetas del Cañón y los campos nevados de Pico Helado. Encuentra el camino por los laberintos, déjate caer por los escalones, calcula el paso de molinos, cortacéspedes, barras láser, bolas de nieve y muñecos de nieve que caminan, y consigue objetos en las cajas ?. El Diario son seis hoyos iguales para todos. Juega online con hasta 8 amigos en el mismo hoyo o una fiesta contra Hops. Sin descargas, pensado para móviles.",
      howTo: [
        "Arrastra hacia atrás desde tu bola, como un tirachinas: cuanto más arrastras, más fuerte es el golpe. Suelta para golpear. En el ordenador, las flechas apuntan y eligen la fuerza, y Espacio golpea.",
        "Arrastra en cualquier otro sitio para girar la cámara y pellizca o usa la rueda para el zoom. 🔭 mira adelante hacia el siguiente hoyo y ⟲ devuelve la cámara a tu bola. Cada hoyo empieza con una vista del hoyo entero para que planees tu línea.",
        "Mete la bola en el menor número de golpes posible. Cada hoyo tiene un par, los golpes que necesita un buen jugador; los 9 hoyos del Parque de los Setos son par 29. Termina en el par o por debajo para conseguir tres estrellas.",
        "Un hueco en el bordillo de un escalón deja caer la bola al nivel de abajo, sin penalización. Los baches cuestan un golpe y devuelven la bola a donde golpeaste. Los parterres, la arena y la nieve acumulada la frenan mucho, el hielo la hace resbalar, los aceleradores la impulsan, los topes la hacen rebotar, y las aspas, los molinos y todo lo que se mueve la sacan de su línea. En Fácil y Medio la bola se recoge tras 8 golpes, en Difícil tras 6.",
        "Pasa por una caja ? para ganar un objeto (tu bolsa guarda tres): la Bola fantasma atraviesa topes, molinos y obstáculos que se mueven, el Hoyo imán atrae la bola desde más lejos, la Bola pegajosa se para antes y el Mulligan repite tu último golpe. Toca un objeto para activarlo en tu próximo golpe.",
      ],
      tips: [
        "Primero la fuerza. Una bola que va despacio entra; una rápida toca el borde del hoyo y pasa de largo. Intenta que acabe un poco más allá del hoyo.",
        "Usa los bordes. La bola sale del borde casi con el mismo ángulo con el que llega, así que puedes rebotarla en las curvas y esquivar obstáculos.",
        "Busca los huecos en los bordillos antes de golpear. Bajar al nivel de abajo suele ser el atajo, pero piensa dónde caerá y rodará la bola.",
        "Mira cómo gira un molino una vez y golpea para que la bola llegue al hueco cuando las aspas estén arriba. Tarda un poco en llegar, así que golpea justo antes de que se abra el hueco.",
        "Guarda la Bola fantasma para Puerta del molino y Calle del cortacésped, y la Bola pegajosa para los hoyos con hielo donde la bola se pasaría. Guarda un Mulligan para el golpe que acaba en un bache.",
        "¿Atascado? Pulsa Enséñame: Hops planea un golpe con la física real, dibuja la línea en el campo y te lo explica. Toca Usar el golpe de Hops para jugarlo. Una ronda en la que Enséñame te ayudó cuenta como práctica.",
      ],
      faq: [
        ["¿Cómo se juega al minigolf?", "Lleva la bola desde la salida hasta el hoyo con los menos golpes posibles, jugándola desde donde se pare. Cada hoyo tiene un par, el resultado que se espera de un buen jugador. Al final de todos los hoyos, gana el total más bajo."],
        ["¿Qué significa el par en el minigolf?", "El par es el número de golpes que debería necesitar un buen jugador en un hoyo, normalmente de 2 a 4 en minigolf. Uno bajo par es un birdie, dos bajo par un eagle y uno sobre par un bogey. En el Parque de los Setos los 9 hoyos son par 29."],
        ["¿Qué pasa si la bola cae al agua?", "Te llevas un golpe de penalización y vuelves a jugar desde donde golpeaste. Así que un chapuzón cuesta dos golpes en total: el golpe y la penalización."],
        ["¿Para qué sirven las cajas ??", "Pasa por una para ganar un objeto. Tu bolsa guarda tres: una Bola fantasma (atraviesa topes, molinos y obstáculos que se mueven durante un golpe), un Hoyo imán (el hoyo atrae la bola desde más lejos), una Bola pegajosa (se para antes) y un Mulligan (repite tu último golpe)."],
        ["¿Puedo jugar al minigolf con amigos?", "Sí. Elige Online y comparte el enlace: hasta 8 jugadores golpean el mismo hoyo a la vez en cualquier recorrido, con tiempo en cada hoyo, y Hops ocupa los asientos libres. Las bolas chocan entre sí y las cajas ? también dan objetos de sabotaje: Congelar, Ráfaga, Niebla, Cambio, Barro y Hoyo mini. Fiesta contra Hops es el mismo juego sin conexión contra tres Hops."],
        ["¿Qué diferencia hay entre Fácil, Medio y Difícil?", "Los tres juegan los 9 hoyos. Fácil muestra puntos por donde rodará tu bola, rebotes incluidos, y los hoyos atraen la bola desde más lejos. Medio solo tiene la flecha de apuntar (verde suave, amarillo medio, rojo fuerte). Difícil tiene una flecha blanca sin colores y molinos y obstáculos móviles más rápidos, y la bola se recoge tras 6 golpes en vez de 8."],
        ["¿Hay otros recorridos de minigolf?", "Sí, cuatro recorridos de 9 hoyos que eliges en el mapa de campos que se abre antes de cada partida (y con el botón Menú): el Parque de los Setos, jardines con laberintos de setos, cortacéspedes, aspersores, molinos y parterres; Ciudad Neón, laberintos flotando sobre una ciudad de noche con aspas que giran, barras láser que se deslizan, aceleradores, caídas y un moco morado que frena; Mesetas del Cañón, hoyos de ingenio que bajan por mesetas de roca roja con caídas, rampas de salto, baches, puentes de tablones, aspas, vagonetas y rocas que ruedan; y Pico Helado, hoyos de invierno que suben y bajan por colinas nevadas, con bolas de nieve que ruedan, muñecos de nieve que caminan, topes, pistas de hielo y nieve acumulada. Cada recorrido guarda su propia ronda y sus mejores marcas, y las mesas online pueden elegir cualquiera. El Diario es en el Parque de los Setos."],
        ["¿Cómo funcionan los saltos y los precipicios de Mesetas del Cañón?", "Una rampa de salto lanza por los aires una bola rápida por encima de un precipicio o un muro; una bola lenta simplemente pasa por encima. Los precipicios no tienen barandilla: si la bola rueda o cae dentro, se pierde, cuesta un golpe y vuelve a donde golpeaste, como el agua. Cruza por los puentes de cuerda o arriesga con el salto."],
        ["¿Puedo mirar todo el hoyo en los campos grandes?", "Sí. Arrastra el recorrido para girar la cámara, pellizca o usa la rueda para alejarte y ver todo el hoyo, y desliza con dos dedos (o arrastra con el botón derecho o con Mayús) para moverte por el recorrido. El botón ⟲ devuelve la cámara a tu bola."],
        ["¿Hay un recorrido diario de minigolf?", "Sí. El Diario son seis hoyos del Parque de los Setos, iguales para todos los jugadores ese día, así que puedes comparar resultados con tus amigos."],
        ["¿Este minigolf es gratis?", "Sí. Juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas y sin cuenta."],
      ],
    },
    brickbreaker: {
      intro:
        "Juega gratis a Brick Breaker online: mueve la bandeja de madera, rebota la bola color crema y rompe todos los ladrillos en una acogedora cafetería. Niveles sin fin en Fácil, Medio y Difícil con un jefe cada 10 niveles, ocho potenciadores, cadenas de TNT, combos de hasta ×5, un nivel diario nuevo cada día y carreras de puntos online con amigos. Sin descargas y pensado para móviles.",
      howTo: [
        "Arrastra en cualquier parte para mover la pala a izquierda y derecha. En el móvil también puedes deslizar el pulgar por la franja que hay bajo el tablero, así nunca tapas la bola. En el ordenador, mueve el ratón o usa las flechas o A y D.",
        "Toca, haz clic o pulsa Espacio para lanzar la bola. El punto de la pala donde golpea decide el ángulo: el centro la manda recta hacia arriba y los extremos hacia los lados.",
        "Cumple el objetivo del nivel: limpiar el tablero, liberar a los gatitos, recoger las monedas, vencer al jefe o llegar a una puntuación. Los ladrillos de color se rompen de un golpe, los de acero de dos y los de cristal de tres. Los muros no se rompen nunca: apunta a su alrededor.",
        "Atrapa las cápsulas que caen de los ladrillos rotos: Pala ancha, Tres bolas, Bola lenta, Pala pegajosa, Láser, Bola de fuego, Escudo e Imán. Esquiva las dos malas: Encoger y Bola rápida.",
        "Si la bola cae por abajo, pierdes una vida: tienes 5 por nivel en Fácil y 3 en Medio y Difícil. Supera un nivel para ganar de 1 a 3 estrellas y abrir el siguiente. Pulsa P o Esc para pausar.",
      ],
      tips: [
        "Apunta con los extremos de la pala. Golpear la bola cerca de un borde la manda muy inclinada, y así llegas a los lados y a los huecos entre muros.",
        "Mete la bola por encima de los ladrillos. Cuando rebota entre la pared de arriba y la parte trasera de los ladrillos, rompe muchos sin esfuerzo y suma un gran combo.",
        "El combo crece mientras la bola rompe ladrillos sin tocar la pala: ×2 desde el 4.º ladrillo, ×3 desde el 7.º, hasta ×5. Los combos largos y las vidas que te quedan dan más estrellas.",
        "Dale a la TNT cuando esté junto a ladrillos duros o a más TNT: una sola explosión puede desatar toda una cadena.",
        "No persigas todas las cápsulas. Vigila primero la bola, coge las buenas cuando la bola esté arriba y deja caer Encoger y Bola rápida.",
        "Cada 10 niveles hay un jefe: un gran bicho de ladrillos que se desliza por arriba y aguanta muchos golpes. Esquiva lo que suelta; con Bola de fuego o Láser el combate dura mucho menos.",
        "¿Aprendiendo? Pulsa Enséñame: Hops te muestra dónde caerá la bola, dónde poner la pala y qué ladrillo va a golpear.",
      ],
      faq: [
        ["¿Cómo se juega a Brick Breaker?", "Mueve la pala bajo la bola para que rebote hacia arriba y rompe los ladrillos hasta cumplir el objetivo del nivel. El punto donde cae la bola en la pala fija su ángulo. Si cae por abajo, pierdes una vida."],
        ["¿Cómo se apunta en Brick Breaker?", "Con la parte de la pala donde cae la bola. El centro la manda casi recta hacia arriba; cuanto más cerca de un extremo, más se inclina hacia ese lado. Con Pala pegajosa puedes sujetar la bola y apuntar antes de lanzarla otra vez."],
        ["¿Qué hacen los potenciadores?", "Pala ancha ensancha la pala, Tres bolas te da tres bolas, Bola lenta la frena, Pala pegajosa la atrapa para que apuntes, Láser dispara a los ladrillos de encima, Bola de fuego atraviesa los ladrillos, Escudo pone una línea bajo la pala que salva una bola e Imán atrae las cápsulas hacia ti. Encoger y Bola rápida son malas: esquívalas."],
        ["¿Cuántos niveles hay?", "No se acaban nunca. Fácil, Medio y Difícil empiezan con 5 niveles hechos a mano y luego llegan niveles nuevos que se ponen cada vez más difíciles. El nivel 25 es igual para todos, cada 10 niveles hay un jefe y en el mapa de niveles puedes repetir cualquiera que hayas alcanzado."],
        ["¿Brick Breaker es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
        ["¿Hay un nivel diario de Brick Breaker?", "Sí. Cada día a medianoche aparece un nivel diario nuevo, igual para todos los jugadores, así que puedes comparar puntos con tus amigos y en la clasificación."],
        ["¿Puedo jugar contra un amigo?", "Sí. Elige Carrera, luego Jugar con un amigo y envía el enlace. Los dos tenéis los mismos niveles y los mismos potenciadores durante dos minutos y medio, y gana la mejor puntuación cuando se acaba el tiempo."],
      ],
    },
    pinball: {
      intro:
        "Un juego de pinball gratis bajo un cielo estrellado, hecho para móvil y ordenador. Lanza la bola por el carril del telescopio y la órbita izquierda, a la Bahía del Cometa y al Remolino Estelar, retén tres bolas para el multibola, completa seis misiones y busca la puntuación más alta. Tres niveles, una mesa del día igual para todos y una carrera online de 3 minutos.",
      howTo: [
        "Lanza la bola con el lanzador: arrastra hacia abajo sobre la mesa y suelta (o mantén Espacio y suelta). Cuanto más tiras, más fuerte sale.",
        "Toca la mitad izquierda o derecha de la mesa para subir ese flipper; mantén el dedo para dejarlo arriba. Con teclado usa ← y → (o Z y M).",
        "Suma puntos con los bumpers, los blancos, las órbitas y la Bahía del Cometa. Pasa por los cuatro carriles S-T-A-R de arriba para subir el multiplicador, hasta ×5.",
        "Tumba las tres dianas abatibles para encender la captura del Remolino Estelar y mete una bola en el Remolino Estelar para retenerla. Con tres retenidas empieza el multibola: entran dos bolas más y el Remolino Estelar paga un jackpot.",
        "Si la bola cae entre los flippers o por un carril exterior de cualquiera de los lados, se pierde. Tienes 3 bolas (5 en Fácil); la partida termina cuando cae la última.",
      ],
      tips: [
        "¿Nuevo en el pinball? Pulsa Enséñame: Hops marca el próximo tiro, pone un punto dorado en el flipper y te avisa cuándo golpear. Las partidas con ayuda son práctica y no cuentan para el récord.",
        "Mantén un flipper arriba para atrapar la bola y pararla. Así puedes apuntar con calma.",
        "El punto del flipper decide el tiro: cerca de la base la bola sube casi recta, cerca de la punta cruza la mesa.",
        "Los carriles laterales son tiros cruzados: el flipper izquierdo para el carril del telescopio y el derecho para la órbita izquierda, golpeando cerca de la punta. Basta con llegar a la placa discontinua del pie: el hoyo lanzador dispara la bola carril arriba.",
        "Sigue la barra de misión encima de la mesa: cada misión te indica los próximos tiros que valen la pena y da un buen bonus al completarla.",
        "No levantes los dos flippers a la vez por costumbre: deja un hueco en el centro.",
        "Lanza con la fuerza justa para pasar por el carril que parpadea: es un tiro de habilidad de 5.000 puntos.",
        "Cada golpe de flipper mueve los carriles encendidos a un lado. Úsalo para poner el carril apagado bajo la bola.",
        "Forma M-O-O-N con los cuatro blancos de la derecha para encender los dos rebotes, que salvan la bola en los carriles exteriores.",
      ],
      faq: [
        ["¿Cómo se juega al pinball?", "Lanza la bola con el lanzador y mantenla en juego con los dos flippers de abajo. Cada bumper, blanco y carril que toca suma puntos. Si la bola pasa los flippers se pierde, y cuando cae la última termina la partida. Gana la puntuación más alta."],
        ["¿Cómo muevo los flippers en el móvil?", "Toca y mantén la mitad izquierda de la mesa para el flipper izquierdo y la derecha para el derecho. Puedes usar los dos pulgares. Para lanzar, arrastra hacia abajo y suelta, o toca el carril de salida de la derecha."],
        ["¿Qué es el multibola?", "Tumba las tres dianas abatibles del centro para encender la captura del Remolino Estelar y mete la bola en el Remolino Estelar para retenerla. Con tres bolas retenidas salen dos bolas más. Mientras tengas más de una, el Remolino Estelar paga un jackpot de 7.500 puntos (por tu multiplicador), y una órbita o un tiro a la Bahía del Cometa lo vuelven a encender."],
        ["¿Qué es un tiro de habilidad?", "Uno de los carriles de arriba parpadea mientras la bola está en el lanzador. Lanza con la fuerza justa para que la bola pase por él y ganarás 5.000 puntos."],
        ["¿Este pinball tiene tilt?", "No. Aquí no se puede empujar ni sacudir la mesa, así que nunca pierdes una bola por eso. Además, en Fácil el rebote está siempre encendido y, tras lanzar, una bola perdida se te devuelve durante más tiempo."],
        ["¿Este pinball es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
        ["¿Puedo jugar al pinball online contra alguien?", "Sí. Elige Carrera para una carrera de puntos de 3 minutos: los dos tienen la misma mesa y la misma suerte, y gana la puntuación más alta. Envía un enlace para jugar con un amigo."],
      ],
    },
    whackamole: {
      intro:
        "Golpea al topo es el clásico juego de whack a mole en una caseta de feria de noche: los topos salen de los agujeros del mostrador y tienes que darles con un mazo de juguete antes de que se escondan. Los topos dorados valen más, el topito dormilón resta puntos y cada ronda dura 60 segundos. Juega gratis en el móvil o el ordenador, prueba la ronda diaria o echa una carrera online con un amigo.",
      howTo: [
        "Toca (o haz clic en) un topo mientras está fuera del agujero. En el ordenador también puedes usar las teclas Q W E, A S D y Z X C, una por agujero, colocadas igual que los agujeros.",
        "Un topo marrón vale 10 puntos y un topo dorado con corona vale 50. Los dorados se esconden antes, así que ve primero a por ellos.",
        "No golpees a el topito dormilón del gorro de dormir: resta 25 puntos y corta tu combo. Deja que vuelva a bajar.",
        "Golpea topos seguidos para hacer combo: 5 seguidos duplican tus puntos, 10 los triplican y 20 los multiplican por cuatro. Si se te escapa un topo, el combo vuelve a empezar. Tocar un agujero vacío no resta nada.",
        "Los topos salen más rápido y se esconden antes según pasan los 60 segundos. Al acabar ganas estrellas según tu puntuación: Fácil tiene 6 agujeros, Medio y Difícil tienen 9.",
      ],
      tips: [
        "Deja el dedo o el mazo cerca del centro: así todos los agujeros te quedan cerca.",
        "Si hay dos topos fuera, golpea primero el que salió antes. Será el primero en esconderse.",
        "Ve siempre primero a por el topo dorado: vale lo mismo que cinco topos marrones, y más con combo.",
        "Cuando salga un gorro de dormir, mira antes de tocar. El topito es más pequeño y más claro que un topo, tiene los ojos cerrados y lleva un gorro azul.",
        "El combo vale más que cualquier topo suelto: con un combo de 20 cada topo vale 40 puntos.",
        "¿Te cuesta? Activa Enséñame: Hops te señala el próximo topo antes de que salga, te avisa del topito y va un poco más despacio. Las rondas con ayuda son práctica y no cuentan como récord.",
      ],
      faq: [
        ["¿Cómo se juega a Golpea al topo (whack a mole)?", "Los topos salen de los agujeros un momento y tienes que golpearlos antes de que se escondan. Cada topo que golpeas suma puntos. En GameLake la ronda dura 60 segundos, los topos dorados valen 50 puntos, los marrones 10 y golpear al topito resta 25."],
        ["¿Es gratis este juego del topo?", "Sí. Es gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
        ["¿Cómo se consigue una puntuación alta?", "Haz combos. Cinco golpes seguidos duplican los puntos y veinte seguidos los multiplican por cuatro, así que no dejar escapar ningún topo vale más que la rapidez sola. Coge todos los topos dorados y no toques nunca al topito."],
        ["¿Qué cambia entre Fácil, Medio y Difícil?", "Fácil tiene 6 agujeros y topos lentos que se quedan fuera casi dos segundos. Medio tiene 9 agujeros y hasta tres topos a la vez. Difícil tiene 9 agujeros, topos que al final se esconden en medio segundo y más topitos."],
        ["¿Puedo jugar con un amigo?", "Sí. Abre la pestaña Carrera y envía el enlace a tu amigo, o espera una partida rápida. Los dos tienen exactamente los mismos topos en el mismo momento durante 60 segundos, ven la puntuación del otro en directo y gana quien haga más puntos."],
        ["¿Qué es la ronda diaria?", "Cada día todo el mundo juega la misma ronda Media, con los mismos topos saliendo por los mismos agujeros. Juégala para mantener tu racha diaria y comparar puntuaciones."],
      ],
    },
    airhockey: {
      intro:
        "Juega gratis al Air Hockey online: desliza tu mazo brillante por una mesa de neón y mete el disco blanco perla en la portería de Hops. Gana quien llegue antes a 7. Curva el disco con efecto, lanza tiros potentes, consigue poderes en el modo Fiesta, juega contra Hops en Fácil, Medio o Difícil, a 2 jugadores en un mismo dispositivo o contra un amigo online en tiempo real. Sin descargas, hecho para el móvil.",
      howTo: [
        "Arrastra tu mazo (el verde lima) por tu mitad de la mesa: la de abajo en el móvil, la izquierda en el ordenador. Con ratón, basta con moverlo; también puedes usar W A S D o las flechas. En el móvil, la pantalla completa hace la mesa más grande.",
        "Mete la perla (el disco) en la portería de Hops, el hueco al otro lado de la mesa. Hops juega con el mazo rosa. No puedes pasar de la línea central, así que espera a que la perla llegue a tu lado.",
        "Golpea a través de la perla en lugar de solo tocarla: la velocidad de tu mazo pasa a la perla. Un golpe muy fuerte es un tiro potente: la perla brilla en ámbar, deja una estela y su velocidad aparece en km/h. El medidor de la banda derecha muestra la fuerza del golpe; el marcador brilla en las placas de los jugadores junto a la mesa.",
        "Golpea con un movimiento lateral para darle efecto a la perla y que haga una curva. El efecto se va perdiendo por el camino, y al chocar con una banda desaparece casi del todo.",
        "Protege tu portería entre tiro y tiro. Colócate en la línea entre la perla y el centro de tu portería, un poco por delante.",
        "Cada gol es un punto, y saca el jugador que ha encajado el gol. Gana el partido quien llegue antes a 7 goles, y el gol de la victoria se repite a cámara lenta (toca para saltarlo).",
      ],
      tips: [
        "Las carambolas superan a un portero que tapa el centro: apunta a una banda y la perla entra con un ángulo difícil de parar.",
        "Rodea al que bloquea con una curva: un golpe lateral dobla la trayectoria, así que un tiro que sale hacia el mazo de Hops puede esquivarlo. Tira desde más cerca, porque la curva se pierde con la distancia.",
        "Guarda los tiros potentes para una esquina libre. Una perla a toda velocidad es difícil de parar, pero vuelve igual de rápido si choca con su mazo.",
        "No persigas la perla hasta el campo de Hops. Golpéala y vuelve enseguida delante de tu portería.",
        "Nunca empujes la perla desde delante hacia tu propia portería. Si está detrás de tu mazo, rodéala primero.",
        "En Fácil, Hops no sabe leer las carambolas. En Difícil sí, así que mezcla tiros rectos, carambolas y curvas para despistarlo.",
        "En el modo Fiesta, haz pasar la perla por las fichas brillantes: Dos perlas te da una segunda perla durante 12 segundos, Portería grande ensancha la de Hops durante 10 segundos y Escudo pone una barrera delante de la tuya que para un tiro.",
        "¿Aprendiendo? Pulsa Enséñame: Hops marca dónde ponerte o qué tiro hacer, con una línea de puntos para la perla y una frase que explica por qué. La perla va un poco más lenta y los partidos con ayuda son práctica, así que no cuentan en tu historial.",
      ],
      faq: [
        ["¿Cómo se juega al Air Hockey?", "Cada jugador tiene un mazo en su mitad de la mesa. Mete el disco (aquí, la perla) en la portería contraria y evita que entre en la tuya. Cada gol vale un punto y gana quien llegue antes a 7."],
        ["¿Cuáles son las reglas básicas del hockey de mesa?", "Quédate en tu mitad, marca metiendo el disco del todo en la otra portería, y saca quien ha recibido el gol. En este juego el partido es a 7 goles, que también es la duración habitual en las mesas reales."],
        ["¿Cómo se gana al air hockey?", "Primero defiende: mantén el mazo entre el disco y el centro de tu portería. Luego ataca con carambolas en las bandas, tiros con curva y tiros rectos y rápidos al lado de la portería que tu rival no cubre."],
        ["¿Cómo se hace una curva con el disco?", "Mueve el mazo hacia un lado mientras golpeas. Ese barrido le da efecto a la perla y se curva por el camino. El efecto se va perdiendo poco a poco, y al rebotar en una banda desaparece casi del todo."],
        ["¿Puedo jugar al air hockey online con un amigo?", "Sí. Elige En línea y luego Partida rápida para jugar con la próxima persona que busque, o invita a un amigo con el enlace o el código de una mesa privada. Es en tiempo real, uno contra uno, y gana quien llegue antes a 7."],
        ["¿Qué hace el modo Fiesta?", "Fiesta es un partido contra Hops con fichas de poderes en la mesa. Golpea una con la perla para conseguir Dos perlas (una segunda perla durante 12 segundos), Portería grande (la portería rival se ensancha durante 10 segundos) o Escudo (una barrera delante de tu portería durante 10 segundos que para un tiro). Los partidos normales no tienen poderes."],
        ["¿Pueden jugar dos personas en el mismo dispositivo?", "Sí. Elige 2 jugadores. En el móvil, un jugador usa la mitad de abajo y el otro la de arriba. En el ordenador, el jugador 1 usa el ratón o W A S D y el jugador 2 las flechas."],
        ["¿El Air Hockey es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
        ["¿Hay una versión para niños?", "Sí. En Fácil, Hops es lento y suele llegar tarde, así que los peques pueden ganar, y Enséñame les muestra dónde ponerse y dónde tirar."],
      ],
    },
    dinorun: {
      intro:
        "Juega gratis al juego del dinosaurio: en Dino Run un dino muy simpático corre por un sendero volcánico sin parar. Salta juncos, rocas y troncos, agáchate bajo las libélulas y llega lo más lejos posible mientras sube la velocidad y el día se hace noche. Funciona en el móvil y en el ordenador.",
      howTo: [
        "Toca el sendero (o pulsa Espacio o ↑) para saltar. Mantén pulsado para un salto más alto y largo: lo necesitarás para los troncos largos y para dos obstáculos seguidos.",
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
        ["¿Puedo echar una carrera con un amigo?", "Sí. Elige Carrera para correr el mismo recorrido que otro jugador a la vez. Verás su dino fantasma a tu lado, y gana quien llegue más lejos. El servidor repite cada salto y cada agachada para comprobar la distancia, así que no se puede hacer trampa."],
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
      ],
    },
    pingpong: {
      intro:
        "Juega al ping pong gratis online: peloteos arcade rápidos en una mesa azul de competición en un polideportivo de club, vista desde arriba. Desliza la pala, abre el ángulo con el borde, curva la bola al golpear y marca cuando la bola pasa la otra pala. Juega contra Hops la tortuga en Fácil, Medio o Difícil, contra un amigo en el mismo dispositivo o contra alguien en línea. ¿Quieres el deporte de verdad, con botes en la mesa y efectos? Prueba Tenis de mesa 3D.",
      howTo: [
        "Desliza la pala por tu lado de la mesa: arrastra en cualquier parte en el móvil, o usa el ratón (o W/S, ↑/↓) en el ordenador. Toca, haz clic o pulsa Espacio para sacar.",
        "Recibe la bola con la pala. El centro la devuelve recta; cuanto más cerca del borde, más abierto sale el ángulo.",
        "Mueve la pala al golpear para curvar la bola. Los peloteos se aceleran cuanto más duran.",
        "Marcas cuando la bola pasa la pala del rival. Gana quien llega a 11 con 2 puntos de ventaja; el saque cambia cada 2 puntos, y en cada punto desde el 10–10.",
      ],
      tips: [
        "Golpea con el borde para mandar la bola a las esquinas y apunta la siguiente al otro lado.",
        "Mover la pala al golpear curva la bola lejos de la pala del rival: ideal para ganar el punto, arriesgado si vas apurado.",
        "Vuelve al centro de tu lado entre golpe y golpe para llegar a los dos lados.",
        "¿Estás aprendiendo? Pulsa Enséñame y Hops te muestra adónde va la bola y dónde poner la pala. Las partidas con ayuda son de práctica y no cuentan para la clasificación.",
      ],
      faq: [
        ["¿Cómo se juega al ping pong online?", "Desliza la pala hacia la bola y devuélvela más allá de tu rival. El borde de la pala abre el ángulo y mover la pala al golpear curva la bola. Marcas cuando la bola pasa la otra pala; gana quien llega a 11 con 2 puntos de ventaja."],
        ["¿Puedo jugar al ping pong con un amigo?", "Sí. Elige 2 jugadores para compartir un dispositivo: en el móvil el jugador 1 arrastra en la mitad de abajo y el jugador 2 en la de arriba; en el ordenador el jugador 1 usa W y S, y el jugador 2 las flechas. O elige En línea, luego Jugar con un amigo, y envía el enlace; Partida rápida te busca un rival al azar."],
        ["¿Qué diferencia hay entre Ping Pong y Tenis de mesa 3D?", "Ping Pong es el juego arcade rápido visto desde arriba: la bola no bota en la mesa y marcas cuando pasa la otra pala. Tenis de mesa 3D es el deporte de verdad en un club de neón, visto desde detrás de tu pala, con botes, red, liftado, cortado y efecto lateral, y una Gira de rivales."],
        ["¿Este juego de ping pong es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
      ],
    },
    stickragdoll: {
      intro:
        "Juega a Ragdoll Ruckus, un juego de peleas de stickman ragdoll gratis online: ocho luchadores de palo blanditos, cada uno con su personalidad, su burla y un Especial loco, se pegan en cuatro escenarios. Encadena puñetazos y patadas, lanza al rival por los aires y sigue pegando, agarra y lanza, y coge las armas que caen, desde un bate hasta un pollo de goma. Gana a un rival en Fácil, Medio o Difícil, o pelea online con un amigo o con quien esté buscando.",
      howTo: [
        "Elige luchador, escenario y si caen armas. Cada pelea es al mejor de 3 rondas: gana una ronda por K.O. o con más vida cuando se acabe el tiempo.",
        "Muévete a los lados, salta y agáchate. Mantén atrás (lejos del rival) para cubrirte; toca atrás justo cuando llega un golpe para desviarlo. Agachado y atrás cubres las patadas bajas. Toca dos veces una dirección para correr.",
        "Puñetazo una y otra vez hace jab, jab, directo y gancho; la Patada cierra la serie con una patada giratoria que lo hace rebotar en la pared; Lanzar lo manda arriba para saltar tras él y seguir pegando en el aire.",
        "Agarrar hace una llave: rodillazo y luego lanzamiento. Los agarres atraviesan la guardia. Si te agarran, pulsa Agarrar rápido para soltarte. ¿En el suelo? Mantén una dirección para rodar.",
        "El medidor de chi se llena peleando. Cuando brille, pulsa Especial. Si las armas están activadas, caen al escenario: ponte encima y pulsa Agarrar para cogerla, Puño o Patada para golpear y Agarrar otra vez para lanzarla.",
      ],
      tips: [
        "Cúbrete y castiga. Casi todas las series acaban en un golpe fuerte que se ve venir: cúbrelo o desvíalo y contesta antes de que se recupere.",
        "Agarra al que no deja de cubrirse. El agarre atraviesa la guardia y el lanzamiento lo manda hacia donde mirabas.",
        "Aprende el Especial de tu luchador. El Pico de Lag de Script se congela, se teletransporta y el corte llega tarde; el Truco del Sombrero de Trickster te encoge y no puedes atacar; Samon come para curarse, pero si le pegas mientras come te devuelve un barrigazo de daño doble; la Paz Interior de Syla te obliga a sentarte mientras ella se cura.",
        "Las armas se gastan tras unos golpes y la silla se rompe al primero. Lanza el arma cuando esté a punto de acabarse y cuidado con las cáscaras de plátano.",
        "¿Aprendiendo? Activa Consejos del entrenador en la pantalla de inicio o en la pausa: un aviso en la pelea te dice cuándo cubrirte, barrer, agarrar o usar el Especial. Las peleas con ayuda son práctica y no cuentan para la clasificación.",
      ],
      faq: [
        ["¿Cómo se juega a un juego de peleas de stickman ragdoll?", "Muévete, salta y agáchate, cúbrete manteniendo la dirección contraria al rival y ataca con Puño, Patada, Lanzar y Agarrar. Los golpes se encadenan en combos y los muñecos de palo salen volando, rebotan en las paredes y ruedan. Gana 2 rondas para ganar la pelea."],
        ["¿Quiénes son los luchadores?", "Ocho: Script, serio y siempre con lag; Trickster, el bromista del sombrero de copa; Syla, a la que nada le altera; Samon, que siempre tiene hambre; Kuro, el mago; y tres recién llegados, Volt, Ronin y Juno. Todos se conocen (menos los nuevos), así que hablan mientras pelean."],
        ["¿Qué armas hay?", "Un bate, una sartén, nunchakus, un pollo de goma, una silla plegable, un plátano, un cono, un paraguas y un rastrillo, según el escenario. Cada una golpea a su manera y se gasta tras unos golpes; también se pueden lanzar."],
        ["¿Puedo jugar a Ragdoll Ruckus online con un amigo?", "Sí. Elige Jugar en línea en la pantalla de inicio y luego Jugar con un amigo y envía el enlace, o Partida rápida para pelear contra el siguiente que esté buscando. Cada uno elige luchador; el escenario y las armas vienen de la mesa."],
        ["¿Se puede jugar en el móvil?", "Sí. En el móvil tienes un panel de control debajo de la pelea: un joystick para moverte, saltar, agacharte y cubrirte, y botones de Puño, Patada, Lanzar, Agarrar, Especial y Burla, así los pulgares nunca tapan a los luchadores. En el ordenador: A y D para moverte, W saltar, S agacharte, J puñetazo, K patada, U lanzar, O agarrar, I especial y E burla."],
        ["¿Ragdoll Ruckus es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble es un juego de parkour gratis para el navegador: una carrera sin fin por los tejados de la ciudad para hasta 8 jugadores. Cambia de carril, salta vallas y huecos, deslízate bajo la ropa tendida, gira en cada esquina y no dejes que te alcance la bandada de palomas que persigue a los últimos. Juega solo contra Hops, en Dúos, donde los compañeros se impulsan entre sí, o crea un grupo y echa una carrera online con tus amigos.",
      howTo: [
        "En el móvil desliza a la izquierda o a la derecha para cambiar de carril, hacia arriba para saltar y hacia abajo para deslizarte. En el ordenador usa ← → (A D) para moverte, ↑ / W / Espacio para saltar y ↓ / S / Mayús para deslizarte.",
        "Cada tejado acaba en una esquina. Desliza (o pulsa) hacia el giro al acercarte: la flecha se pone verde cuando el giro cuenta y sales de la esquina por el mismo carril por el que entraste. Si no giras, te comes la pared.",
        "Q desequilibra al corredor que tienes al lado o justo delante (en Dúos impulsa a tu compañero y también sirve para contraatacar un empujón). E usa tu potenciador y R se lo da a otro.",
        "Potenciadores: Turbo, Escudo burbuja y Doble salto te ayudan; Granada pegajosa y Pista de hielo hacen tropezar a quien viene detrás; Bolsa de pan y Globo de agua se lanzan a alguien que va delante (un anillo rojo marca dónde caen).",
        "La bandada de palomas persigue a los últimos y cada vez va más rápido. Si te quedas muy atrás, te atrapa. Gana el último corredor (o equipo) que siga corriendo. Para jugar con amigos, toca Jugar con amigos, comparte la invitación, cada uno toca un sitio y el anfitrión empieza la carrera; Hops ocupa los sitios libres.",
      ],
      tips: [
        "Desliza para girar un segundo antes de la esquina. Aún puedes cambiar de carril al acercarte: deslizar hacia el giro te mueve un carril y además cuenta como giro.",
        "El pan atrae a las palomas sobre quien lo recibe, y sobre ti si pasas por tus propias migas.",
        "En Dúos ponte justo detrás de tu compañero y pulsa Q para lanzarlo en un gran salto hacia delante.",
        "¿Te empujan? Pulsa Q a tiempo para contraatacar y el que cae es tu rival.",
        "Las cajas del final de la carrera traen más objetos para lanzar, así que ir atrás no es el fin.",
      ],
      faq: [
        ["¿Cuántas personas pueden jugar juntas a Rooftop Scramble?", "Hasta 8 en un grupo, online. Hops corre en los sitios libres, así que podéis empezar solo dos."],
        ["¿Qué es Dúos?", "Equipos de dos: tú y tu compañero os atravesáis, tus empujones nunca le afectan y podéis impulsaros hacia delante. Gana el último equipo que siga corriendo."],
        ["¿Puedo jugar a Rooftop Scramble en el móvil?", "Sí. Está hecho para deslizar: izquierda y derecha para cambiar de carril y girar, arriba para saltar y abajo para deslizarte, con botones para empujar y usar potenciadores. En el ordenador se juega con el teclado."],
        ["¿Rooftop Scramble es gratis?", "Sí. Juega gratis en el navegador, sin descargas ni cuenta. Con las monedas de tus carreras compras sudaderas y zapatillas en Estilos."],
      ],
    },
    drift: {
      intro:
        "Juega a Drift Racing, un juego de drift gratis online: ocho coches, dos vueltas y dos circuitos 3D, vistos desde detrás de tu coche. Corre en Circuito Medianoche, una ciudad de neón por la noche, o en Ciudad Sakura, calles al sol bajo los cerezos. Elige un cupé GT, un compacto o un muscle car en el garaje, derrapa en las curvas para sumar puntos y llenar el nitro, usa el turbo en las rectas y no te acerques a los muros ni a los demás coches, porque cada golpe te cuesta velocidad y el combo. Compite contra Hops y seis rivales en Fácil, Medio o Difícil, o contra hasta siete personas más en línea, desde el móvil o el ordenador.",
      howTo: [
        "En el móvil el acelerador va solo: gira con los botones de flecha. En el ordenador usa ↑ para acelerar, ↓ para frenar y ← → para girar.",
        "Mantén Derrape (Espacio en el ordenador) al entrar en la curva y sigue girando hacia ella: la parte trasera se va y el coche se desliza. Suelta y endereza para recuperar el agarre.",
        "Derrapar da puntos: cuanto más ángulo y velocidad, más puntos, y el multiplicador sube cuanto más aguantas el derrape. Los puntos se suman al terminar el derrape.",
        "Derrapar también llena el nitro. Pulsa Turbo (Mayús) en una recta para ganar velocidad de golpe.",
        "Los muros y los coches tienen consecuencias: un golpe te quita velocidad, uno fuerte te hace trompear y borra el combo que llevabas, y un toque atrás puede hacer girar a un rival. Los charcos de dos curvas agarran menos y la escapatoria junto a la pista es lenta y resbaladiza. Termina las dos vueltas el primero para ganar.",
      ],
      tips: [
        "Entra un poco antes en la curva, pulsa Derrape y gira hacia el deslizamiento. Demasiado ángulo te frena; entre 30 y 40 grados es lo más rápido.",
        "Guarda el nitro para la recta de salida y la salida de la horquilla, donde dura más.",
        "Adelanta por el interior de la curva. Tocar a un rival en la esquina trasera lo hace girar, pero un golpe fuerte también borra tu combo.",
        "¿Estás aprendiendo? Pulsa Enséñame: Hops te avisa de las curvas y te dice cuándo derrapar y cuándo usar el turbo. Las carreras con ayuda son de práctica y no cuentan para la clasificación.",
      ],
      faq: [
        ["¿Cómo se derrapa en Drift Racing?", "Mantén Derrape (Espacio en el ordenador) al entrar en la curva y sigue girando hacia ella. La parte trasera se desliza; mantén el acelerador y gira para aguantar el ángulo, luego suelta Derrape y endereza para recuperar el agarre."],
        ["¿Para qué sirve el nitro?", "El nitro te da un golpe de velocidad. Se llena mientras derrapas, así que cuanto más te deslizas, más turbo tienes. Pulsa Turbo (Mayús) en una recta; se acaba a los pocos segundos."],
        ["¿Qué pasa si choco?", "Chocar con un muro te quita velocidad según la fuerza del golpe, y un golpe fuerte o de lado te hace trompear, te quita nitro y borra el combo de derrape. Los coches también se golpean: un empujón por detrás desplaza al de delante y un toque en la esquina trasera puede hacerlo girar."],
        ["¿Drift Racing es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
        ["¿Qué circuitos y coches hay?", "Dos circuitos: Circuito Medianoche, una ciudad de neón por la noche con charcos en dos curvas, y Ciudad Sakura, calles soleadas al estilo de Tokio. En el garaje eliges un cupé GT, un compacto o un muscle car, cada uno con su velocidad, aceleración y agarre, en ocho colores."],
        ["¿Puedo jugar a este juego de drift con amigos en línea?", "Sí. Elige En línea y luego Jugar con un amigo para enviar el enlace, o Partida rápida para correr con quien esté buscando. Hasta ocho pilotos comparten el circuito, cada uno con el coche que eligió, y los bots de Hops ocupan los asientos libres."],
        ["¿Drift Racing está desbloqueado?", "Funciona en el navegador en gamelake.com, sin descargas, sin instalar nada y sin cuenta. También puedes guardarlo con Descargar para jugar sin conexión en el reproductor, y seguirá funcionando sin internet (las carreras en línea sí necesitan conexión)."],
      ],
    },
    tabletennis: {
      intro:
        "Juega al tenis de mesa gratis online en un club de neón: láseres, un público agitando barras luminosas y una mesa que brilla, vista en 3D desde detrás de tu pala. La bola tiene altura de verdad: bota en la mesa, toca la red y se va fuera, así que cada punto se juega como en el deporte real. Dale liftado, cortado y efecto lateral, llena el medidor de potencia y remata. Sube por la Gira sin fin contra rivales con su propio estilo o juega contra Hops la tortuga en Fácil, Medio o Difícil.",
      howTo: [
        "Mueve la pala a lo ancho y hacia delante o hacia atrás: desliza hacia arriba para avanzar y hacia abajo para retroceder (en el móvil, arrastra en cualquier parte de la pantalla; en el ordenador, con el ratón o las flechas). Golpea la bola allí donde la encuentra tras el bote, así que adelántate para tomarla pronto. Toca, haz clic o pulsa Espacio para sacar.",
        "Golpea la bola para que bote al otro lado de la red. El centro de la pala es una devolución segura; el borde manda la bola abierta y puede sacarla de la mesa.",
        "El efecto sale de tu movimiento: empuja la pala hacia delante contra la bola (desliza hacia arriba o mantén ↑) para liftado, más rápido, bajo y profundo, y tira hacia atrás (↓) para cortado, más lento, alto y corto. Desliza a la derecha o a la izquierda al golpear y la bola va hacia ese lado con efecto lateral, curvándose en el aire; con tirar un poco hacia atrás ya le das cortado.",
        "Pierdes el punto si tu golpe da en la red, se va fuera o no toca la mesa, o si la bola bota dos veces en tu lado. Desliza en diagonal (adelante y a un lado) al golpear para rematar; tus devoluciones en un peloteo también llenan el medidor de potencia: cuando esté lleno, toca REMATE (o pulsa S) y tu siguiente golpe será un remate rápido y profundo.",
        "Los juegos son a 11 puntos y hay que ganar por 2. El saque cambia cada 2 puntos, y en cada punto desde el 10–10. Elige la Gira, o Fácil, Medio o Difícil contra Hops.",
      ],
      tips: [
        "Usa el centro de la pala cuando estés en apuros. El borde es para ganar el punto: manda la bola abierta, pero también es como acaba fuera de la mesa.",
        "Apunta lejos de tu rival. Una bola abierta lo lleva a un lado, y la siguiente puede ir al otro.",
        "Mezcla los efectos. El liftado llega rápido y profundo, el cortado cae corto y lento. Cambiar de uno a otro le rompe el ritmo a tu rival.",
        "Guarda el remate para la bola buena. El medidor se llena con cada devolución del peloteo, así que primero mantén la bola en juego y remata cuando estés bien colocado. Un remate es muy difícil de devolver.",
        "Conoce a los rivales de la Gira: Pinch el cangrejo curva todos sus golpes, Hoot el búho lo devuelve todo (ten paciencia y juega abierto), Zap la rana remata las bolas altas (mantén las tuyas bajas) y Dash el zorro juega dejadas cortas.",
        "¿Estás aprendiendo? Pulsa Enséñame: Hops te muestra dónde botará la bola y un anillo brillante donde poner la pala, y te explica el centro seguro, el borde y los efectos. Las partidas con ayuda son de práctica y no cuentan para la clasificación.",
      ],
      faq: [
        ["¿Cómo se juega al ping pong online?", "Desliza la pala hasta la bola y golpéala para que bote al otro lado. Usa el centro de la pala para una devolución segura y el borde para jugar abierto, y empuja hacia delante o tira hacia atrás al golpear para darle efecto. Ganas el punto cuando tu rival falla, da en la red o la bola se va fuera; gana quien llegue a 11 con dos puntos de ventaja."],
        ["¿El ping pong y el tenis de mesa son lo mismo?", "Sí. Tenis de mesa es el nombre oficial del deporte y ping pong el de todos los días; las reglas son las mismas. Este juego las sigue: la bola tiene que botar al otro lado, dos botes en tu lado pierden el punto, los juegos son a 11 y el saque cambia cada 2 puntos."],
        ["¿Cómo le doy efecto a la bola?", "El efecto sale de tu movimiento. Empuja la pala hacia delante contra la bola al golpear (desliza hacia arriba o mantén ↑) para liftado: la bola va más rápida, baja y profunda. Tira hacia atrás (↓) para cortado: más lenta, con más parábola y corta. Desliza a la derecha o a la izquierda al golpear y la bola va hacia ese lado, curvándose con efecto lateral."],
        ["¿Qué es la Gira?", "Una escalera sin fin de rivales: Pip el pingüino juega un poco de todo, Pinch el cangrejo curva todos sus golpes, Hoot el búho lo devuelve todo, Zap la rana remata las bolas altas y, más adelante, Dash el zorro juega dejadas cortas. Cada 5.º partido es contra el jefe, DJ Octo, al mejor de 3 juegos. Los rivales mejoran a medida que subes, cada victoria da de 1 a 3 estrellas (3 si el rival hace 3 puntos o menos por juego de media, 2 si hace 6 o menos) y el mapa de la Gira te deja repetir cualquier partido al que hayas llegado."],
        ["¿Puedo jugar al tenis de mesa en línea con un amigo?", "Sí. Elige En línea, luego Jugar con un amigo, y envía el enlace, o elige Partida rápida para jugar con la próxima persona que busque. Tú juegas en el lado cercano de tu pantalla y tu amigo en la suya, golpe a golpe en tiempo real, con los mismos efectos y remates. Gana quien llega a 11 con 2 de ventaja."],
        ["¿Este juego de ping pong es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta. El club tiene su propia música, y la pantalla completa hace la mesa más grande."],
      ],
    },
    mancala: {
      intro:
        "Juega al Mancala gratis online en un tablero de madera tallada. Toma las piedras de cristal de uno de tus hoyos y siémbralas alrededor del tablero, una en cada hoyo. Si la última cae en tu almacén repites turno; si cae en un hoyo vacío tuyo, capturas. Juega contra la tortuga Hops en fácil, medio o difícil, con un amigo en la misma pantalla u online, o resuelve el puzle diario.",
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
        "Juega gratis al juego de Corazones (Hearts) contra la tortuga Hops y sus amigos Pip y Shelly. Pasa tres cartas, sigue el palo y esquiva los corazones y la reina de picas: cada corazón vale 1 punto y la reina 13. Si te llevas los 26, disparas a la luna. La partida termina cuando alguien llega a 100 y gana quien tenga menos puntos. Elige Fácil, Medio o Difícil, prueba el reparto del día o juega online con 2 a 4 amigos.",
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
        "Juega a Spades gratis online en pareja con Hops la tortuga contra Pip y Shelly. Apuesta cuántas bazas harás, sigue el palo y fálla con picas, que ganan a cualquier otro palo. Cumple la apuesta de tu equipo para sumar 10 puntos por baza, evita las bazas de más (sobras) o apuesta Nil y no hagas ninguna. Gana el primer equipo que llega a 500, o a 250 en la partida corta. Elige Fácil, Medio o Difícil, prueba el reparto del día o juega a Spades online con amigos.",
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
      ],
      faq: [
        ["¿Cómo se juega a Spades?", "Cuatro jugadores en dos parejas apuestan cuántas bazas harán. Luego se juegan 13 bazas siguiendo el palo cuando se puede; las picas siempre son triunfo. Cumple la apuesta de tu equipo y sumas 10 puntos por baza. Gana el primer equipo que llega a 500 puntos."],
        ["¿Cómo se puntúa en Spades?", "El equipo que cumple su apuesta suma 10 puntos por baza apostada y 1 punto por cada baza de más. El que no llega pierde 10 puntos por baza apostada. El Nil vale +100 o −100 y el Nil a ciegas +200 o −200."],
        ["¿Qué son las sobras en Spades?", "Las sobras son las bazas que un equipo hace por encima de su apuesta. Cada una vale 1 punto, pero cada 10 sobras restan 100 puntos, así que buscarlas casi nunca compensa."],
        ["¿Cuándo se puede salir con picas?", "Solo cuando las picas están rotas, es decir, cuando alguien ha jugado una pica sobre otro palo porque no podía seguirlo. Si solo tienes picas, puedes salir con una igualmente."],
        ["¿Qué es el reparto del día?", "Cada día todo el mundo recibe el mismo reparto de Spades y juega una mano con Hops. El par es la puntuación que consigue el equipo de Hops jugando en tu asiento; iguálalo o supéralo."],
        ["¿Puedo jugar a Spades online con amigos?", "Sí. Elige En línea, luego Jugar con un amigo, y envía el enlace. Si son dos, juegan uno contra otro con los amigos de Hops como pareja; con cuatro, dos contra dos. Hops y sus amigos ocupan los asientos libres. Partida rápida te busca otro jugador."],
      ],
    },
    pyramid: {
      intro:
        "Juega gratis online al Solitario Pirámide: 28 cartas boca arriba forman una pirámide de siete filas y la despejas quitando parejas de cartas descubiertas que sumen 13. Los reyes valen 13 por sí solos. Cada reparto se ha comprobado con un solucionador y se puede ganar. Elige Fácil, Medio o Difícil (cuántas veces puedes recorrer el mazo) o juega el reparto del día.",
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
    toepen: {"intro": "Juega gratis al Toepen online, el juego de cartas de los bares holandeses donde solo cuenta la última baza y el farol es media diversión. Te enfrentas a Pip, Hops y Shelly con cuatro cartas cada uno: gana la cuarta baza y todos los demás se llevan puntos de penalización. Di ¡Toep! para subir la apuesta y fíjate en quién sigue y quién se retira. Quien llega al límite queda fuera; gana el último que quede en pie. De fácil a difícil, o juega al Toepen online con amigos.", "howTo": ["32 cartas, del 7 al As. Cada jugador recibe 4 cartas y juega por su cuenta; el juego sigue hacia la izquierda.", "Orden de las cartas en todos los palos: 10, 9, 8, 7, As, K, Q, J. El 10 es la más alta y la J la más baja. No hay triunfos.", "Sirve palo si puedes; si no, juega la carta que quieras. La carta más alta del palo de salida gana la baza y sale en la siguiente.", "Solo cuenta la cuarta baza: quien la gana se lleva la mano, y todos los demás que sigan en juego reciben tantos puntos de penalización como la apuesta.", "En tu turno puedes decir ¡Toep!: la apuesta sube en 1. Los demás siguen o se retiran; retirarse cuesta la apuesta anterior al Toep. No puedes decir Toep dos veces seguidas.", "Ropa sucia: si tus cuatro cartas son todo ases y figuras, puedes enseñarlas y coger cuatro cartas nuevas antes de empezar a jugar.", "Al llegar a 10 puntos de penalización (o 15) quedas fuera. Gana el último jugador que quede en pie."], "tips": ["Guarda tu carta más fuerte para la última baza y usa las tres primeras para librarte de las débiles.", "Ganar la tercera baza te permite salir en la última: con un 10 en la mano, eso suele ser la mano entera.", "Di Toep cuando tengas el 10 de un palo por el que puedas salir, o para asustar a los rivales con un farol mientras la apuesta aún es baja.", "Retírate pronto si la apuesta es barata y tus cartas son malas; seguir con una mano floja puede costarte varios puntos de golpe.", "Fíjate en quién se retira: cuando los jugadores fuertes abandonan, una carta mediana puede ganar la última baza.", "¿Estás aprendiendo? Pulsa Enséñame: Hops te dice si conviene decir Toep, seguir o retirarse, o resalta la carta que debes jugar, con el motivo en una línea."], "faq": [["¿Cómo se juega al Toepen?", "Cada jugador recibe cuatro cartas y se juegan cuatro bazas, sirviendo palo cuando se puede. Solo cuenta la última baza: quien la gana se lleva la mano y los demás reciben puntos de penalización. Cualquiera puede decir Toep en su turno para subir la apuesta; los demás siguen o se retiran. Se queda fuera quien llega a 10 puntos de penalización, y gana el último que queda."], ["¿Cuál es la carta más alta del Toepen?", "El 10. El orden es 10, 9, 8, 7, As, K, Q, J, así que la J es la carta más baja."], ["¿Qué significa decir Toep (toepen)?", "Decir Toep sube la apuesta en un punto. Los demás deciden entonces si siguen, arriesgando la apuesta más alta, o se retiran y se llevan la apuesta que había antes del Toep."], ["¿Qué es la ropa sucia (vuile was)?", "Una mano formada solo por ases, K, Q y J. Antes de empezar a jugar puedes enseñarla y coger cuatro cartas nuevas."], ["¿Puedo jugar al Toepen online con amigos?", "Sí. Elige Online, luego Jugar con un amigo, y envía el enlace. Pueden jugar de dos a cuatro personas; Hops ocupa cualquier asiento vacío."], ["¿El Toepen es gratis?", "Sí. Juega gratis en el navegador, en móvil, tableta u ordenador, sin descargas y sin registrarte."]]},
    plump: {"intro": "Juega gratis online al Oh Hell, el juego de cartas en el que apuestas cuántas bazas vas a ganar. Contra Pip, Hops y Shelly, en cada ronda se reparte una carta menos, de 10 a 1 y vuelta a subir. Cuenta tus bazas, haz tu apuesta y gana exactamente esas: una baza de más es tan malo como una de menos. Juega al Oh Hell con triunfo volteado o cambia a las reglas del Plump sueco (sin triunfo) o del Boerenbridge holandés, solo o con amigos online.", "howTo": ["Una baraja francesa normal de 52 cartas, con el as como la más alta. Cada uno juega por su cuenta y el turno va hacia la izquierda.", "En la ronda 1 se reparten 10 cartas a cada jugador, en la 2 se reparten 9, y así hasta 1; luego se vuelve a subir hasta 10 (19 rondas, o 10 en una partida corta).", "Se da la vuelta a la siguiente carta del mazo: su palo es el triunfo de la ronda (en el Plump no hay triunfo).", "Empezando por la izquierda del repartidor, cada uno apuesta cuántas bazas va a ganar. El repartidor apuesta el último y no puede hacer que las apuestas sumen el número de bazas.", "Sirve del palo si puedes; si no, juega la carta que quieras. Gana el triunfo más alto o, si no hay, la carta más alta del palo de salida.", "Si ganas exactamente las bazas que has apostado, sumas 10 más las bazas. Si fallas, aunque sea por una, esa ronda no puntúas.", "Tras la última ronda gana quien tenga más puntos."], "tips": ["Cuenta los ases y los triunfos altos como bazas seguras; los reyes, solo si van acompañados en su palo o si tienes pocas cartas.", "Apostar cero suele ser lo mejor con una mano de cartas bajas: después, suelta tus cartas más altas cuando no puedas ganar.", "Cuando ya tengas tus bazas, juega por debajo de la carta ganadora y deshazte de tus cartas altas en las bazas de los demás.", "La restricción del repartidor hace que alguien de la mesa falle: fíjate en quién necesita bazas y quién no quiere ninguna.", "¿Estás aprendiendo? Pulsa Enséñame: Hops te sugiere una apuesta con su motivo o te marca la carta que debes jugar."], "faq": [["¿Cómo se juega al Oh Hell?", "En cada ronda todos reciben el mismo número de cartas y apuestan cuántas bazas van a ganar. Después se juegan las bazas, sirviendo del palo cuando se puede. Solo puntúan los jugadores que ganan exactamente las bazas apostadas: 10 puntos más el número de bazas. El número de cartas cambia en cada ronda y gana quien tenga más puntos al final."], ["¿Por qué el repartidor no puede apostar cualquier número?", "El repartidor apuesta el último y no puede hacer que el total de las apuestas sea igual al número de bazas. Así, en cada ronda al menos un jugador de la mesa falla su apuesta."], ["¿Qué es el Plump?", "La versión sueca: sin triunfo, sale quien más ha apostado, las apuestas exactas suman 10 más las bazas y un cero conseguido suma 5. Quien falla su apuesta se lleva un fallo."], ["¿Qué es el Boerenbridge?", "La versión holandesa: triunfo volteado, 10 puntos más 2 por baza si aciertas la apuesta, y −2 por cada baza de diferencia."], ["¿Puedo jugar online con amigos?", "Sí. Elige Online, luego Jugar con un amigo, y envía el enlace. Pueden jugar de dos a cuatro personas; Hops ocupa los asientos libres. El anfitrión elige las reglas y la duración."], ["¿Es gratis?", "Sí. Juega gratis en tu navegador, desde el móvil, la tablet o el ordenador, sin descargas ni registro."]]},
    klaverjassen: {"intro": "Juega gratis a Klaverjassen online, el juego de cartas de los cafés holandeses, con la tortuga Hops de compañero contra Pip y Shelly. Elige el triunfo, asiste al palo, falla y sobrefalla, y suma roem con secuencias, stuk y cuatro iguales en una baza. El equipo que eligió el triunfo debe sumar más de la mitad de los puntos o queda nat. Juega una partida completa de 16 manos (o de 8) con reglas Rotterdam o Amsterdam, de fácil a difícil, o juega a Klaverjassen online con amigos.", "howTo": ["32 cartas, del 7 al As. Tú y Hops (enfrente) jugáis contra Pip y Shelly. Cada jugador recibe 8 cartas y se juega hacia la izquierda.", "Sale un palo. Por turno, cada jugador lo juega como triunfo o pasa. Si los cuatro pasan, el primer jugador (a la izquierda del que reparte) debe elegir otro palo. Con triunfo obligado, el primer jugador siempre elige.", "Hay que asistir al palo. Si salen triunfos, juega un triunfo más alto si puedes. Si no puedes asistir, tienes que fallar, y sobrefallar si alguien ya ha fallado. Solo puedes fallar por debajo si únicamente te quedan triunfos.", "Reglas Rotterdam: siempre hay que fallar si no puedes asistir. Reglas Amsterdam: si tu compañero va ganando la baza, puedes jugar cualquier carta.", "Triunfos: J 20, 9 14, A 11, 10 10, K 4, Q 3. Otros palos: A 11, 10 10, K 4, Q 3, J 2. La última baza vale 10 más: 162 en total.", "El roem de una baza se lo lleva quien la gana: tres seguidas 20, cuatro seguidas 50, rey y reina de triunfo (stuk) 20, cuatro ases, dieces, reyes o reinas 100, cuatro jotas 200.", "El equipo que eligió el triunfo debe sumar más de la mitad de todos los puntos, roem incluido, o queda nat: los otros se llevan 162 más todo el roem. Ganar las 8 bazas es un pit: 100 de roem más. Tras 16 manos gana quien tenga más puntos."], "tips": ["Juega con la jota de triunfo y al menos dos triunfos más, a ser posible el 9. Sin la jota necesitas una mano muy fuerte.", "Si tu equipo eligió el triunfo, sal pronto con triunfos para sacarlos de las manos rivales y luego cobra tus ases.", "Cuando Hops tenga la baza ganada, añade puntos: un 10 o un as que te sobre, o una carta que haga roem.", "Ojo al roem cuando el otro equipo va ganando la baza: no les regales una secuencia ni un stuk si puedes jugar otra cosa.", "Cuenta los triunfos: son 8. Cuando han caído la jota y el 9, tu as de triunfo es el mayor.", "¿Estás aprendiendo? Pulsa Enséñame: Hops te sugiere si jugar o pasar, o resalta la carta que conviene jugar, y te lo explica en una línea. Las partidas con ayuda son de práctica, así que no cuentan como victorias."], "faq": [["¿Cómo se juega a Klaverjassen?", "Klaverjassen es un juego para cuatro jugadores en dos equipos con 32 cartas. Un equipo elige el triunfo y después todos juegan 8 bazas, asistiendo al palo y fallando cuando no pueden. Los puntos de las cartas suman 162 por mano, más el roem. El equipo que eligió el triunfo debe sumar más de la mitad, y tras 16 manos gana el equipo con más puntos."], ["¿Qué es el roem en Klaverjassen?", "Son puntos extra por combinaciones en una baza, que se lleva el equipo que la gana: tres cartas seguidas de un palo 20, cuatro seguidas 50, rey y reina de triunfo (stuk) 20, cuatro ases, dieces, reyes o reinas 100 y cuatro jotas 200. Las secuencias van 7 8 9 10 J Q K A."], ["¿Qué significa nat?", "Si el equipo que eligió el triunfo no suma más de la mitad de todos los puntos (cartas más roem), queda nat: no puntúa nada en esa mano y el otro equipo se lleva los 162 puntos más todo el roem."], ["¿Qué es un pit?", "Ganar las 8 bazas. Un pit da 100 de roem además de los 162 puntos de las cartas."], ["¿Qué diferencia hay entre las reglas Rotterdam y Amsterdam?", "Con las reglas Rotterdam siempre tienes que fallar si no puedes asistir al palo. Con las reglas Amsterdam no hace falta fallar si tu compañero ya va ganando la baza. En ninguna de las dos se puede fallar por debajo, salvo que solo te queden triunfos."], ["¿Puedo jugar a Klaverjassen online con amigos?", "Sí. Elige Online, luego Jugar con un amigo y envía el enlace. Si sois cuatro, jugáis dos contra dos; si sois dos o tres, Hops y sus amigos ocupan los asientos vacíos. Las partidas online son de 8 manos (16 si el anfitrión lo elige), con reglas Rotterdam o Amsterdam."], ["¿Klaverjassen es gratis?", "Sí. Juega gratis en el navegador, desde el móvil, la tableta o el ordenador, sin descargas ni registro."]]},
    belote: {
      intro:
        "Juega a la belote gratis online, el clásico juego de cartas francés, en pareja con Hops la tortuga contra Pip y Shelly. Toma el palo de la carta vuelta como triunfo o pasa, sigue el palo, falla cuando debas y canta belote y rebelote con el rey y la reina de triunfo. El equipo que toma debe sumar más puntos que los defensores o queda dedans. Gana el primer equipo que llega a 1000 (o a 500 o 1500). Elige Fácil, Medio o Difícil, activa los anuncios si quieres o juega a la belote online con amigos.",
      howTo: [
        "32 cartas, del 7 al as. Tú y Hops (enfrente) contra Pip y Shelly. Cada uno recibe 5 cartas y se vuelve la siguiente.",
        "Toma el palo de la carta vuelta como triunfo, o pasa. Si todos pasan, en la segunda vuelta puedes elegir otro palo.",
        "Quien toma recibe la carta vuelta y 2 más; los demás, 3 más. Se juega hacia la derecha.",
        "Sigue el palo. Si no puedes, falla con triunfo, salvo que Hops vaya ganando. Supera el triunfo rival si puedes; si salen con triunfo, sube.",
        "Triunfo: J 20, 9 14, as 11, 10 10, rey 4, reina 3. Otros palos: as 11, 10 10, rey 4, reina 3, J 2. Última baza +10: 162 en total.",
        "Rey + reina de triunfo: belote, +20. Quien toma debe superar a la defensa o queda dedans (162 para los otros). Las 8 bazas: capot, 252.",
      ],
      tips: [
        "Toma con la J de triunfo y al menos dos triunfos más, sobre todo el 9 o el as. Sin la J necesitas una mano muy fuerte.",
        "Si tu equipo tomó, sal pronto con triunfos para sacar los del rival y luego juega tus ases.",
        "Cuando Hops vaya a ganar la baza seguro, dale puntos: echa un 10 o un as que no necesites.",
        "No salgas con un 10 mientras el as de ese palo siga fuera: regalarías 21 puntos.",
        "Cuenta los triunfos: hay 8. Cuando hayan caído la J y el 9, tu as de triunfo manda.",
        "¿Aprendiendo? Pulsa Enséñame: Hops te dice si tomar o pasar, o ilumina la carta que conviene jugar, y te explica por qué en una línea. Las partidas con ayuda son de práctica y no cuentan como victorias.",
      ],
      faq: [
        ["¿Cómo se juega a la belote?", "La belote se juega entre cuatro, en dos parejas, con 32 cartas. Tras elegir el triunfo, se juegan 8 bazas siguiendo el palo y fallando cuando no se tiene. Las cartas suman 162 puntos por mano y el equipo que tomó debe hacer más que el otro. Gana la primera pareja que llega a 1000 puntos."],
        ["¿Cuánto valen las cartas en la belote?", "En triunfo: J 20, 9 14, as 11, 10 10, rey 4, reina 3, 8 y 7 nada. En los otros palos: as 11, 10 10, rey 4, reina 3, J 2, 9, 8 y 7 nada. La última baza suma 10 puntos."],
        ["¿Qué significa belote y rebelote?", "Si tienes el rey y la reina de triunfo, sumas 20 puntos. Dices belote al jugar la primera de las dos cartas y rebelote al jugar la segunda."],
        ["¿Qué es quedar dedans?", "Si el equipo que eligió el triunfo no suma más que los defensores, queda dedans: la defensa se lleva los 162 puntos (y los anuncios). Si empatan, los defensores anotan los suyos y los puntos de quien tomó van al ganador de la mano siguiente."],
        ["¿Qué es un capot?", "Ganar las 8 bazas. El equipo que hace capot suma 252 puntos en lugar de 162."],
        ["¿Hay anuncios?", "Por defecto se juega sin anuncios, como en la mayoría de salas online. Actívalos antes de la partida para contar escaleras de 3 (20), 4 (50) y 5 cartas (100) y póker de cartas (de 100 a 200 con cuatro J)."],
        ["¿Puedo jugar a la belote online con amigos?", "Sí. Elige En línea, luego Jugar con un amigo, y envía el enlace. Con cuatro, dos contra dos; con dos o tres, Hops y sus amigos ocupan los asientos libres. Las partidas online son a 500 puntos. Partida rápida te busca otros jugadores."],
      ],
    },
    chinesecheckers: {
      intro:
        "Juega a las damas chinas gratis online con 2, 3, 4 o 6 jugadores: pulsa Jugar y el juego te busca rivales, o jugad todos en el mismo dispositivo. Salta con tus diez canicas por la estrella de seis puntas y sé el primero en llenar el triángulo de enfrente. También puedes jugar online con amigos: envía tu código y se unen desde cualquier móvil u ordenador.",
      howTo: [
        "Elige 2, 3, 4 o 6 jugadores y pulsa Jugar en el centro de la estrella: la punta de cada jugador se ilumina cuando se sienta. Mismo dispositivo deja jugar a todos en un solo móvil u ordenador.",
        "En tu turno mueve una canica: tócala (o arrástrala) y luego toca un anillo dorado. Si eliges un salto, cada salto de la cadena aparece numerado en el tablero.",
        "Un paso lleva la canica a un hueco vacío justo al lado. Un salto pasa por encima de una canica de cualquier color hasta el hueco vacío que hay justo detrás.",
        "Después de un salto puedes seguir saltando desde donde caes, todas las veces que puedas y en cualquier dirección. Las canicas saltadas se quedan en el tablero: no se come nada.",
        "Gana el primero que llene el triángulo opuesto a su salida. Si quedan canicas rivales en tu meta, ganas en cuanto todos sus huecos estén ocupados y al menos una canica sea tuya.",
      ],
      tips: [
        "Construye escaleras: canicas en fila con un hueco entre ellas te permiten encadenar saltos largos por toda la estrella.",
        "No dejes una canica rezagada. Una canica atrasada te costará muchos pasos lentos al final.",
        "Las canicas rivales también sirven de trampolín: se puede saltar sobre cualquier color.",
        "Llena primero la punta del triángulo de meta, para que las canicas que vienen detrás tengan sitio.",
        "Saca pronto tus canicas del triángulo de salida: con la regla moderna, las que se quedan en casa pueden ayudar a un rival a terminar.",
        "¿Atascado? Pulsa Enséñame y Hops te muestra una buena jugada y te dice por qué, por ejemplo cuántas filas avanzas con una cadena de saltos.",
        "Para jugar online con amigos, envía el código de la pantalla de inicio: está listo nada más abrir la página. Cada turno tiene reloj, y si alguien se va, otro jugador ocupa su asiento.",
      ],
      faq: [
        ["¿Cómo se juega a las damas chinas?", "Cada jugador tiene 10 canicas en una punta de la estrella. Por turnos se mueve una canica: un paso a un hueco vecino, o saltos sobre canicas sueltas hasta los huecos vacíos de detrás, tantos seguidos como se pueda. Gana el primero que llena la punta de enfrente."],
        ["¿Se puede saltar sobre las propias canicas?", "Sí. Puedes saltar sobre cualquier canica, tuya o rival, siempre que el hueco justo detrás esté vacío. No se come nada."],
        ["¿Se puede dar un paso y luego saltar en el mismo turno?", "No. Un turno es un paso, o uno o más saltos seguidos. Si das un paso, tu turno termina."],
        ["¿Y si un rival deja canicas en mi triángulo de meta?", "GameLake usa la regla moderna más habitual contra los bloqueos: ganas en cuanto todos los huecos de tu triángulo de meta están ocupados y al menos una de esas canicas es tuya. Aparcar canicas en la meta de otro no le impide ganar."],
        ["¿Puede una canica salir otra vez del triángulo de meta?", "No. Una vez que una canica llega a tu triángulo de meta puede moverse dentro de él, pero ya no puede salir."],
        ["¿Cuántas personas pueden jugar?", "Dos, tres, cuatro o seis. Con dos se empieza en puntas opuestas, con tres en puntas alternas, con cuatro en dos parejas opuestas y con seis se llena toda la estrella. La tarjeta de cada jugador está en su punta, con diez puntos para las canicas que ya llevó a casa."],
        ["¿Las damas chinas son de China?", "No. Se inventaron en Alemania en 1892 con el nombre de Stern-Halma, una versión en forma de estrella del juego Halma. El nombre de damas chinas (Chinese Checkers) se lo pusieron vendedores estadounidenses a finales de los años 20."],
        ["¿Contra quién juego?", "Pulsa Jugar y el juego te busca rivales para el número de jugadores que elegiste. Cada partida trae jugadores nuevos, de tu nivel. Elige Mismo dispositivo para jugar con amigos en una pantalla, donde Hops puede enseñarte una buena jugada."],
        ["¿Puedo jugar a las damas chinas online con amigos?", "Sí. Envía el código o el enlace desde la pantalla de inicio; caben hasta seis personas en una mesa. No hace falta cuenta."],
        ["¿Las damas chinas son gratis?", "Sí. Juega gratis en el navegador del móvil, la tablet o el ordenador, sin descargas y sin cuenta. Tu partida se guarda si la dejas a medias."],
      ],
    },
    batak: {
      intro:
        "Juega a Batak gratis online, el juego de bazas favorito de Turquía, contra la tortuga Hops y sus amigos del estanque Shelly y Pip. Gana la subasta, elige el triunfo y haz al menos las bazas que pujaste, o te hundes y pierdes tu puja. Juega Batak con subasta (İhaleli Batak, cada uno para sí) o Batak por parejas (Eşli Batak) con Hops, elige Fácil, Medio o Difícil, prueba el reparto diario o juega online con hasta tres amigos. Si conoces el Spades o el Whist, te sentirás como en casa.",
      howTo: [
        "Cada jugador recibe 13 cartas. Se juega hacia la derecha (en sentido antihorario), como en Turquía, y empieza a pujar quien está a la derecha del que reparte.",
        "La subasta: puja cuántas bazas harás, más que la última puja, o pasa. Las pujas empiezan en 4 (7 por parejas) y llegan a 13. Quien pasa queda fuera; si todos pasan, quien reparte tiene que quedársela con 4.",
        "Quien puja más alto elige el palo de triunfo y sale en la primera baza. No se puede salir con triunfo hasta que se haya jugado uno, salvo que solo te queden triunfos.",
        "Sigue el palo que salió y juega más alto que la carta más alta de ese palo en la mesa si puedes. Sin ese palo tienes que fallar con triunfo, montando si puedes. Sin ninguno, juega cualquier carta.",
        "Gana la baza el triunfo más alto o, si no hay, la carta más alta del palo de salida. Cada baza vale 1 punto. Quien ganó la subasta y cumple suma todas sus bazas; si no cumple, pierde su puja. Los demás suman sus bazas.",
        "Una partida dura 3, 5 o 10 manos (5 al empezar). Gana el total más alto; si hay empate arriba, se juega una mano más.",
      ],
      tips: [
        "Cuenta bazas con tu mejor palo de triunfo: ases, reyes con su as, los triunfos altos y una más por cada triunfo a partir del sexto. Puja solo lo que puedas contar.",
        "Ganar la subasta vale mucho: eliges el triunfo y sales tú. Pero un contrato fallido cuesta toda la puja, así que con una mano regular deja que otro puje y suma tus bazas.",
        "Si tienes la puja, saca triunfos pronto: cuando se rompa el triunfo, sal con tus triunfos altos hasta que los demás no tengan. Así tus ases y tu palo largo quedan a salvo.",
        "Aprovecha la regla de subir: sal con una carta baja y todos los que tengan el palo deberán jugar más alto, así caen pronto sus reyes y damas.",
        "Fíjate en quién no puede subir: quien sigue con una carta baja ha mostrado que no tiene nada más alto en ese palo.",
        "¿Corto en un palo? Cuando se acabe tendrás que fallar, y tus triunfos pequeños harán bazas.",
        "¿Aprendiendo? Pulsa Enséñame: Hops sugiere la puja, el triunfo o la carta y explica por qué en una línea. Las partidas con ayuda son de práctica y no cuentan como victorias.",
      ],
      faq: [
        ["¿Cómo se juega al Batak?", "Cuatro jugadores reciben 13 cartas y pujan cuántas bazas harán. Quien puja más alto elige el triunfo y sale. Hay que seguir el palo y superar la carta de la mesa si se puede, y fallar con triunfo si no tienes el palo. Quien ganó la subasta suma sus bazas si cumple y pierde la puja si no; los demás suman sus bazas."],
        ["¿Qué es el İhaleli Batak?", "Es el Batak con subasta, la forma más popular en Turquía: se puja por el derecho a elegir el triunfo y cada uno juega para sí. En GameLake las pujas empiezan en 4, el mínimo habitual online."],
        ["¿Hay que jugar una carta más alta en el Batak?", "Sí. Si tienes el palo de salida, debes jugar más alto que la carta más alta de ese palo en la mesa cuando puedas. Si no lo tienes, debes fallar con triunfo, y montar si ya hay un triunfo y puedes superarlo."],
        ["¿Cuándo se puede salir con triunfo?", "Solo cuando ya se ha jugado un triunfo en una baza anterior (el triunfo está roto) o cuando solo te quedan triunfos."],
        ["¿Qué es el Batak por parejas?", "Es el Eşli Batak: tú y Hops, sentados frente a frente, contra Shelly y Pip. Las bazas de los dos cuentan juntas, también para el contrato, y las pujas empiezan en 7."],
        ["¿Puedo jugar al Batak online con amigos?", "Sí. Elige En línea, luego Jugar con un amigo, elige 2, 3 o 4 jugadores y envía el enlace. Los amigos del estanque de Hops ocupan los asientos libres y la mesa comprueba cada puja y cada carta."],
        ["¿Qué es el reparto diario?", "Cada día todos reciben las mismas cartas para una mano de Batak con subasta. El par es lo que suma Hops jugando en tu sitio; llega a esa cifra para superarlo."],
      ],
    },
    farkle: {
      intro:
        "Juega gratis a Farkle online, el clásico juego de dados en el que te la juegas, conocido en España y Latinoamérica como Diez mil. Tira seis dados, aparta los que puntúan y decide: vuelve a tirar para sumar más o guarda los puntos antes de que un Farkle te deje sin nada. Compite con Hops la tortuga y sus amigos de la charca hasta 10.000, pasa el móvil entre 2 y 4 jugadores o juega a Farkle online con amigos.",
      howTo: [
        "Elige Fácil, Medio o Difícil para jugar contra 1 a 3 bots, o Amigos para pasarse un mismo dispositivo entre 2 y 4 jugadores. Elige cuántos juegan y pulsa Empezar.",
        "Pulsa Tirar para lanzar seis dados y toca los que puntúan para apartarlos: cada 1 vale 100, cada 5 vale 50 y un trío vale la cara × 100 (tres 1 valen 1.000). Si tocas un dado de un trío, se eligen los tres.",
        "Las combinaciones grandes valen más: cuatro, cinco o seis iguales valen 1.000, 2.000 o 3.000; la escalera 1–6, tres parejas o cuatro iguales con pareja, 1.500; dos tríos, 2.500. Toca ? junto al total del turno para ver la lista completa.",
        "Después pulsa Tirar para lanzar los dados que te quedan, o Guardar para sumar los puntos del turno a tu marcador. Si una tirada no tiene dados que puntúen es Farkle y pierdes todo el turno. Si puntúan los seis dados, tienes dados calientes: tira los seis otra vez.",
        "El primero que llega a 10.000 marca el objetivo y los demás tienen un último turno para superarlo; gana la puntuación más alta. En el Diario todos tienen los mismos dados: suma todo lo que puedas en 5 turnos y gana a Hops.",
      ],
      tips: [
        "Con 6 o 5 dados, sigue tirando: un Farkle solo sale alrededor del 2% o el 8% de las veces. Con 2 dados es el 44% y con 1 dado el 67%, así que guarda salvo que el turno sea todavía pequeño.",
        "No tienes que apartar todos los dados que puntúan. Con un 1 y un 5, apartar solo el 1 te deja cinco dados para tirar en lugar de cuatro: es más seguro y de media suma más.",
        "¿Vas por detrás al final? Arriésgate más. ¿Vas muy por delante? Guarda turnos más pequeños y que te persigan los demás.",
        "En la ronda final tienes que superar al líder, así que sigue tirando hasta pasarle: guardar menos es lo mismo que perder.",
        "Activa Enséñame y Hops te dice qué dados apartar y si tirar o guardar, con la probabilidad de Farkle.",
        "¿Prefieres la regla de la casa en la que lo primero que guardes debe ser al menos 500? Activa 500 para entrar en el marcador antes de pulsar Empezar.",
        "Para jugar online con amigos, abre En línea, elige Jugar con un amigo, elige 2, 3 o 4 jugadores y envía el enlace. Hops puede ocupar los asientos libres. La mesa tira los dados por todos, así que nadie puede hacer trampa, y cada jugada tiene un reloj de 30 segundos.",
      ],
      faq: [
        ["¿Cómo se juega a Farkle?", "Tira seis dados y aparta al menos un dado que puntúe. Luego tira el resto para sumar más en tu turno o guarda los puntos. Si una tirada no tiene nada que puntúe es Farkle y pierdes los puntos del turno. El primero en llegar a 10.000 abre una última ronda y gana la puntuación más alta."],
        ["¿Qué puntúa en Farkle?", "Cada 1 vale 100 y cada 5 vale 50. Un trío vale la cara × 100, salvo tres 1, que valen 1.000. Cuatro, cinco y seis iguales valen 1.000, 2.000 y 3.000. La escalera 1–6, tres parejas o cuatro iguales con pareja valen 1.500, y dos tríos 2.500. Los dados que puntúan deben salir en la misma tirada."],
        ["¿Qué es un Farkle?", "Una tirada en la que no puntúa ningún dado: ni un 1, ni un 5, ni un trío, ni una combinación de seis dados. Tu turno termina enseguida y pierdes todos los puntos que habías apartado en ese turno."],
        ["¿Qué son los dados calientes?", "Cuando en un mismo turno has apartado los seis dados como dados que puntúan, los recoges todos y vuelves a tirar seis, sin perder los puntos que llevas. Puedes seguir mientras no hagas Farkle."],
        ["¿Qué probabilidad hay de hacer Farkle?", "Depende de cuántos dados tires: alrededor del 2,3% con 6 dados, 7,7% con 5, 15,7% con 4, 27,8% con 3, 44,4% con 2 y 66,7% con 1."],
        ["¿Farkle es lo mismo que Diez mil?", "Sí, son nombres de la misma familia de juegos de dados, y la puntuación cambia un poco de una mesa a otra. GameLake usa la puntuación moderna más habitual: gana quien llega antes a 10.000, tras una ronda final."],
        ["¿Qué tan bien juega Hops?", "En Fácil juega a ojo y guarda con límites aproximados. En Medio aparta todos los dados que puntúan y guarda cuando los puntos medios lo aconsejan. En Difícil juega para ganar: a veces aparta menos dados para tirar más, y decide cuándo guardar según los dados que quedan y los marcadores de todos."],
        ["¿Puedo jugar a Farkle online con amigos?", "Sí. Elige En línea, luego Jugar con un amigo, elige de 2 a 4 jugadores y envía el enlace. Tus amigos lo tocan y entran desde cualquier móvil u ordenador, sin app y sin cuenta. Partida rápida te busca un rival."],
        ["¿Farkle es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta. Tu partida se guarda si sales a mitad."],
      ],
    },
    shutthebox: {
      intro:
        "Juega gratis a Cierra la Caja online: tira dos dados y baja las fichas que sumen la tirada hasta que nada encaje. Las fichas que quedan abiertas son tus puntos, así que menos es mejor, y si las bajas todas ganas al instante. Juega una ronda solo, contra Hops y sus amigos, pasando el móvil, online o con los dados del día.",
      howTo: [
        "Tira los dados. Mientras quede abierta alguna ficha del 7 en adelante tiras dos dados; cuando estén todas bajadas puedes elegir uno o dos.",
        "Toca fichas abiertas que sumen justo la tirada, con tantas fichas como quieras (un 9 puede ser 9, 8+1, 5+4 o 6+2+1).",
        "Vuelve a tirar y sigue bajando. Cuando ninguna combinación de fichas abiertas sume tu tirada, tu ronda termina.",
        "Tu puntuación es la suma de las fichas que siguen abiertas. Cada uno juega una ronda y gana la puntuación más baja.",
        "Si bajas todas las fichas cierras la caja: 0 puntos y victoria inmediata. La caja larga tiene fichas del 1 al 12 para una partida más difícil.",
      ],
      tips: [
        "Baja primero las fichas altas. Un 9 o un 8 solo salen con tiradas grandes, mientras que las bajas se combinan de muchas formas.",
        "Cuando puedas elegir, deja abiertos números variados para que encajen más tiradas siguientes.",
        "Con el 7, el 8 y el 9 bajados, tira un solo dado si todas tus fichas abiertas son de 6 o menos: los totales pequeños encajan mucho más.",
        "Cuenta lo que queda: una ronda que acaba en 4 gana a una que acaba en 12, así que cada ficha cuenta aunque no cierres la caja.",
        "¿Atascado? Toca Enséñame: Hops te muestra las mejores fichas para tu tirada y cuántas veces encajará la siguiente.",
      ],
      faq: [
        ["¿Cómo se juega a Cierra la Caja?", "Tira dos dados y baja fichas abiertas que sumen el total, con una ficha o varias. Sigue tirando hasta que nada encaje. Las fichas abiertas son tus puntos y gana la puntuación más baja."],
        ["¿Cuándo se puede tirar un solo dado?", "En GameLake puedes tirar un dado cuando el 7, el 8 y el 9 ya están bajados (y las fichas más altas en la caja larga). Antes siempre se tiran dos."],
        ["¿Qué significa cerrar la caja?", "Significa bajar todas las fichas. Tu puntuación es 0 y ganas la partida al momento, saquen lo que saquen los demás."],
        ["¿Cuál es la mejor estrategia?", "Baja las fichas más altas que puedas, deja abiertos números variados y pasa a un dado cuando solo queden fichas pequeñas. Enséñame te muestra la mejor jugada para cada tirada."],
        ["¿Puedo jugar con amigos?", "Sí. Pasa el móvil para 2 a 4 jugadores en la misma pantalla, o elige En línea y envía un enlace. También puedes jugar contra Hops y sus amigos o una ronda en solitario."],
      ],
    },
    morris: {
      intro:
        "Juega gratis al juego del molino online, uno de los juegos de tablero más antiguos del mundo. Coloca tus nueve fichas, muévelas por las líneas y pon tres en línea para hacer un molino y quitar una ficha al rival. Pulsa Jugar para encontrar rival, juega con un amigo en el mismo dispositivo o envía tu código para jugar online.",
      howTo: [
        "El tablero tiene 24 puntos en tres cuadrados unidos por cuatro líneas. Tú llevas las blancas y empiezas; cada uno tiene 9 fichas.",
        "Primero colocan por turnos una ficha en cualquier punto libre hasta que las 18 estén en el tablero.",
        "Después, por turnos, deslizas una de tus fichas por una línea hasta el punto libre de al lado.",
        "Tres fichas tuyas en línea forman un molino: toca una ficha rival para quitarla. Las fichas que están en un molino no se pueden quitar, salvo que todas lo estén.",
        "Cuando a un jugador le quedan tres fichas puede volar a cualquier punto libre (desactiva Volar en la pantalla de inicio). Ganas cuando al rival le quedan dos fichas o no puede moverse.",
      ],
      tips: [
        "Al colocar, ocupa los puntos donde se cruzan las líneas (el centro de cada lado): tienen cuatro vecinos y las esquinas solo dos.",
        "No te precipites a hacer un molino al colocar. Una ficha que corta las dos en línea de Hops suele valer más.",
        "Forma un molino doble: una ficha que va y viene entre dos molinos te deja quitar una ficha en cada jugada.",
        "Mantén tus fichas con movimiento. Quien no puede mover pierde, aunque le queden muchas fichas.",
        "¿Atascado? Toca Enséñame: Hops te muestra una buena jugada y te explica por qué, como cortar un molino o preparar uno.",
      ],
      faq: [
        ["¿Cómo se gana al molino?", "Deja al rival con solo dos fichas o sin ninguna jugada posible. Cada molino que cierras le quita una ficha."],
        ["¿Qué es un molino?", "Tres fichas del mismo color en línea. Al cerrarlo quitas una ficha rival, pero no una que esté en un molino, salvo que todas lo estén."],
        ["¿Qué significa volar?", "Cuando a un jugador le quedan tres fichas, puede mover una a cualquier punto libre en lugar de por las líneas. Desactiva Volar en la pantalla de inicio para jugar sin esta regla."],
        ["¿Puede haber empate?", "Sí. Una posición que se repite tres veces, o 50 jugadas seguidas sin molino, es tablas."],
        ["¿Puedo jugar con un amigo?", "Sí. Elige Mismo dispositivo para jugar en un móvil u ordenador, o envía tu código desde la pantalla de inicio para jugar online."],
      ],
    },    truco: {
      intro:
        "Juega al truco gratis online, el juego de cartas y faroles de Argentina y Uruguay. En cada mano recibes tres cartas de la baraja española: gana dos de las tres bazas, canta envido por tu mejor pareja de un palo y canta truco para subir lo que vale la mano. Juega contra Hops en Fácil, Medio o Difícil, o con un amigo online.",
      howTo: [
        "El truco se juega con la baraja española de 40 cartas: espadas, bastos, oros y copas, del 1 al 7 y del 10 al 12. Cada jugador recibe tres cartas.",
        "Las cartas tienen un orden especial. De mayor a menor: el ancho de espadas, el ancho de bastos, el 7 de espadas, el 7 de oros, los 3, los 2, los anchos de oros y copas, los 12, los 11, los 10, los otros 7, los 6, los 5 y los 4.",
        "Cada uno juega una carta por baza y gana la más alta. Quien gana dos de las tres bazas se lleva la mano. Cartas iguales empatan (parda) y decide la baza siguiente.",
        "En la primera baza, antes de jugar tu carta, puedes cantar envido: gana el envido más alto. Tu envido es 20 más tus dos mejores cartas de un palo (10, 11 y 12 valen 0), o tu carta más alta si no tienes dos del mismo palo.",
        "En tu turno puedes cantar truco: la mano pasa a valer 2. El rival responde quiero, no quiero (sumas 1 y termina la mano) o sube a retruco (3); tú puedes subir a vale cuatro (4). Gana quien llegue primero a 15 o a 30.",
      ],
      tips: [
        "Cuenta tu envido en cuanto recibas las cartas: con 27 o más vale la pena cantar, con 30 o más es fuerte.",
        "El envido va primero: si te cantan truco en la primera baza, puedes responder con envido y el truco espera.",
        "Sal en la primera baza con una carta media. Guardar la mejor para la segunda baza suele ganar la mano.",
        "Un no quiero solo cuesta lo que valía la mano antes del canto: rechaza una subida grande si tus cartas son flojas.",
        "¿Atascado? Toca Enséñame: Hops elige una carta o un canto y te explica por qué.",
      ],
      faq: [
        ["¿Cuál es la carta más alta del truco?", "El ancho de espadas, luego el ancho de bastos, el 7 de espadas y el 7 de oros. Después vienen todos los 3 y todos los 2."],
        ["¿Cómo se cuenta el envido?", "Dos cartas del mismo palo valen 20 más sus números, y el 10, el 11 y el 12 valen cero, así que lo máximo es 33 (el 7 y el 6 de un palo). Sin dos cartas del mismo palo, tu envido es tu carta más alta."],
        ["¿Qué pasa si una baza es parda?", "Si la primera baza es parda, la segunda decide la mano. Si ganas la primera y empatas la segunda, la mano es tuya. Si todas son pardas, gana el que es mano."],
        ["¿Qué significan quiero y no quiero?", "Quiero acepta el canto y se juega. No quiero lo rechaza: quien cantó suma lo que valía la mano o el envido antes del canto, y un truco rechazado termina la mano."],
        ["¿Puedo jugar al truco con un amigo?", "Sí. Elige Online y envía el enlace a un amigo; el anfitrión elige partida a 15 o a 30 puntos."],
      ],
    },

    yatzy: {
      intro:
        "Juega gratis a Yatzy online, el clásico juego de cinco dados: tira hasta tres veces por turno, guarda los dados que quieras y llena las 13 casillas de tu hoja, de los Unos al Yatzy, cinco iguales que valen 50 puntos. Gana a Hops la tortuga en Fácil, Medio o Difícil, pasen el móvil de 2 a 4 jugadores, juega con amigos online o prueba el Diario, con los mismos dados para todos.",
      howTo: [
        "Elige Fácil, Medio o Difícil para jugar contra 1 a 3 bots, o Amigos para pasarse un mismo dispositivo de 2 a 4 jugadores. Elige el número de jugadores, la hoja (Clásica o Escandinava) y pulsa Empezar.",
        "Pulsa Tirar para lanzar cinco dados. Toca los dados que quieras guardar (se levantan y dicen Guardado) y vuelve a tirar los demás. Puedes tirar hasta tres veces por turno; los puntos del botón Tirar indican cuántas tiradas te quedan.",
        "Tras cada tirada, las casillas libres de tu hoja muestran lo que valdrían esos dados ahí. Toca una casilla para apuntarla. Cada casilla se usa una sola vez, así que a veces toca poner un 0: tócala dos veces para tacharla.",
        "Arriba: de Unos a Seises suman los dados de ese número. Si llegas a 63 o más (tres de cada) ganas un bono de 35. Abajo: Trío y Póker (suma de los cinco dados), Full 25, Escalera corta (cuatro seguidos) 30, Escalera larga (cinco seguidos) 40, Yatzy 50 y Suerte (cualquier tirada, suma de todo).",
        "Cada Yatzy extra después de un 50 vale +100 y hace de comodín. Cuando las 13 casillas están llenas, gana el total más alto. Las pestañas de arriba muestran el total de cada uno; toca una para ver la hoja de ese jugador.",
      ],
      tips: [
        "Busca tres de cada número arriba: suman justo 63 y dan el bono. Un póker de cincos o seises arriba compensa una casilla floja.",
        "No persigas escaleras desde una pareja: guarda 3-4-5 o 2-3-4-5, pero con una pareja y tres dados sueltos, suele ser mejor quedarte la pareja.",
        "Usa Suerte como red para una tirada alta que no encaja en ningún sitio, no al principio para un total pequeño.",
        "Si un turno sale mal, tacha una casilla que te valga poco, como los Unos o, al final de la partida, el Yatzy, en vez de una que suele dar muchos puntos.",
        "La Escalera larga vale 40 y el Full 25 sean cuales sean los números: apúntalos en cuanto los saques.",
        "Activa Enséñame y Hops te dice qué dados guardar o en qué casilla apuntar, con el motivo en una línea. Hops en Difícil juega por valor esperado y es un rival duro.",
        "¿Prefieres las reglas escandinavas? Elige esa hoja antes de empezar: añade Pareja y Doble pareja, solo cuentan los dados iguales, las escaleras son 1-2-3-4-5 (15) y 2-3-4-5-6 (20) y el bono es de 50.",
      ],
      faq: [
        ["¿Cómo se juega al Yatzy?", "En tu turno tiras cinco dados hasta tres veces, guardando los que quieras entre tiradas, y apuntas el resultado en una de las 13 casillas de tu hoja. Cada casilla se usa una vez; tras 13 turnos la hoja está llena y gana el total más alto."],
        ["¿Cómo se puntúa en Yatzy?", "De Unos a Seises suman los dados de ese número, con un bono de 35 si llegas a 63. Trío y Póker suman los cinco dados, Full 25, Escalera corta 30, Escalera larga 40, Yatzy (cinco iguales) 50 y Suerte la suma de los cinco."],
        ["¿Qué es el bono de Yatzy?", "Si tus casillas de Unos a Seises suman 63 o más, ganas 35 puntos extra (50 en el Yatzy escandinavo). 63 son tres de cada número."],
        ["¿Qué pasa si sacas un segundo Yatzy?", "Si tu casilla de Yatzy ya tiene 50, cada Yatzy extra vale +100. Además es comodín: va en su casilla de arriba si está libre; si no, en cualquier casilla de abajo, donde el Full y las escaleras valen su valor completo."],
        ["¿Yatzy es lo mismo que Yahtzee?", "Es el mismo juego de cinco dados con otro nombre. La hoja clásica usa las 13 casillas de siempre y la escandinava juega las reglas nórdicas con parejas y escaleras fijas."],
        ["¿Qué probabilidad hay de sacar un Yatzy?", "Con tres tiradas y guardando el número que más se repite, alrededor del 4,6 % de los turnos acaban en cinco iguales. En una sola tirada es solo 6 entre 7.776, un 0,08 %."],
        ["¿Cuál es la puntuación máxima?", "Sin Yatzys extra, 375 con la hoja clásica y 374 con la escandinava. Con los +100 de cada Yatzy extra, la clásica puede subir mucho más."],
        ["¿Puedo jugar a Yatzy online con amigos?", "Sí. Elige En línea, luego Jugar con un amigo, elige de 2 a 4 jugadores y envía el enlace. La mesa tira los dados por todos, así que nadie puede hacer trampa, y Hops ocupa los asientos vacíos."],
      ],
    },
    okey: {
      intro:
        "Juega gratis al Okey online, el juego de fichas turco que se juega en cada café: 106 fichas y cuatro jugadores. Juegas con Hops la tortuga y sus amigos del estanque, Pip y Shelly. Roba una ficha, tira otra y sé el primero en colocar tus 14 fichas en escaleras y grupos, o en siete parejas. El okey es comodín, y el indicador te dice qué ficha es. Elige Fácil, Medio o Difícil, o juega al Okey en línea con amigos, hasta cuatro personas por mesa.",
      howTo: [
        "Hay 106 fichas: los números del 1 al 13 en rojo, amarillo, azul y negro, dos de cada, y dos falsos comodines. Tras el reparto se pone boca arriba una ficha: el indicador.",
        "El okey es la ficha siguiente al indicador en el mismo color (después del 13 viene el 1). Los dos okeys son comodines y valen por cualquier ficha; los falsos comodines valen por el número y color del propio okey. En el centro de la mesa se ve el okey con un borde dorado.",
        "Quien empieza recibe 15 fichas y tira una; los demás tienen 14. Se juega hacia la derecha. En tu turno toma la ficha de arriba del montón del centro o la que acaba de tirar el jugador de tu izquierda, y luego tira una ficha a tu esquina.",
        "Ordena tu atril. Una escalera son 3 o más fichas del mismo color seguidas (el 1 puede ir después del 13, como en 12-13-1); un grupo son 3 o 4 fichas del mismo número en colores distintos. Arrastra las fichas para moverlas o toca Escaleras, Grupos o Parejas para ordenar.",
        "Cuando 14 fichas formen combinaciones, o siete parejas, toca Cerrar: tu ficha 15 va al centro y la mano es tuya. Todos los demás pierden 2 puntos; 4 si cierras tirando el okey o con siete parejas, y 8 con las dos cosas.",
        "En tu primer turno, si tienes el gemelo del indicador, toca Mostrar y todos los demás pierden 1 punto. Todos empiezan con 20 puntos (10 en una partida corta); cuando alguien llega a 0, gana la puntuación más alta.",
      ],
      tips: [
        "Primero encuentra el okey: mira el indicador, sube uno en su color y guarda los dos okeys. Tirar uno es regalar un comodín al jugador de tu derecha.",
        "Guarda parejas que crecen por los dos lados (un 5-6 rojo espera un 4 o un 7) antes que huecos (un 5-7 rojo necesita justo el 6).",
        "Vigila la ficha de tu izquierda: tomarla enseña a todos lo que buscas, así que tómala cuando complete una combinación o encaje en una buena pareja.",
        "No alimentes al jugador de tu derecha. Si antes tomó un 8 azul, piénsalo dos veces antes de tirar un 7 o un 9 azul, u otro 8.",
        "Cuenta lo que ya salió. Si las dos copias de una ficha están en las esquinas, la combinación que la espera está muerta: deshazla primero.",
        "Con cinco parejas o más al principio, ir a por siete parejas suele ser más rápido, y cuesta 4 puntos a todos.",
        "Guarda el okey para el final: cerrar tirando el okey duplica tu victoria.",
        "¿Aprendiendo? Pulsa Enséñame: Hops señala la ficha que tomar o tirar, o te avisa de que puedes cerrar, y explica por qué en una frase.",
      ],
      faq: [
        ["¿Cómo se juega al Okey?", "Cuatro jugadores reciben 14 fichas cada uno, y quien empieza 15. Por turnos tomas una ficha del centro o la que acaba de tirar tu vecino de la izquierda, y tiras una. El primero que ordena 14 fichas en escaleras y grupos, o siete parejas, deja la ficha 15 en el centro y gana la mano."],
        ["¿Cuál es la ficha okey?", "El okey es la ficha siguiente al indicador boca arriba, en el mismo color; después del 13 viene el 1. Las dos copias son comodines. Los dos falsos comodines (sahte okey) toman el número y color del propio okey."],
        ["¿Pueden ir juntos el 13 y el 1 en una escalera?", "Sí. El 1 puede ir después del 13, así que 11-12-13-1 es una escalera. Pero no se puede dar la vuelta: 13-1-2 no vale."],
        ["¿Cómo se puntúa en el Okey?", "En la partida clásica por puntos todos empiezan con 20. Cuando alguien cierra, cada uno de los demás pierde 2. Cerrar tirando el okey, o con siete parejas, cuesta 4 a todos, y las dos cosas a la vez 8. Mostrar el gemelo del indicador en tu primer turno cuesta 1 a los demás. Cuando un jugador llega a 0, gana la puntuación más alta."],
        ["¿Qué es mostrar el indicador?", "Si tienes la otra copia de la ficha indicadora, puedes mostrarla en tu primer turno y todos los demás pierden 1 punto. Después de tu primer turno ya no se puede."],
        ["¿Qué pasa si se acaban las fichas del centro?", "Si nadie cierra antes de que se robe y se tire la última ficha, la mano termina sin ganador y nadie pierde puntos."],
        ["¿Puedo jugar al Okey en línea con amigos?", "Sí. Elige En línea, luego Jugar con un amigo, elige 2, 3 o 4 jugadores y manda el enlace. Los amigos del estanque de Hops ocupan los huecos, así que siempre hay cuatro atriles. Partida rápida te busca otro jugador."],
        ["¿Es esto el Okey 101?", "No. Este es el Okey normal, en el que cierras con la mano completa. El Okey 101, en el que abres con combinaciones que suman 101 puntos, es otro juego."],
      ],
    },
    okey101: {
      intro:
        "Juega gratis al 101 Okey online, el juego turco de fichas en el que abres tu mano sobre la mesa: 106 fichas, cuatro jugadores y una carrera por bajarlo todo. Juegas con Hops la tortuga y sus amigos Pip y Shelly, en solitario o en parejas (eşli), y gana el total más bajo tras la última mano. Abre con escaleras y grupos de 101 puntos, o cinco parejas, y sigue añadiendo a la mesa hasta vaciar tu atril. Elige Fácil, Medio o Difícil, o juega online con amigos, hasta cuatro personas por mesa.",
      howTo: [
        "Hay 106 fichas: del 1 al 13 en rojo, amarillo, azul y negro, dos de cada, y dos comodines falsos. Se da la vuelta a una ficha como indicador; la siguiente de su color es el okey, y los dos okeys son comodines. Los comodines falsos valen como la ficha del okey.",
        "Quien empieza recibe 22 fichas y juega sin robar; los demás tienen 21. En tu turno roba del centro, o toma la ficha que acaba de descartar el jugador de tu izquierda, pero solo si la usas en la mesa ese mismo turno.",
        "Las combinaciones son escaleras (tres o más fichas seguidas de un color; el 1 solo va abajo, así que 12-13-1 no vale), grupos (tres o cuatro del mismo número en colores distintos) y parejas (dos fichas iguales).",
        "Para abrir, baja en un turno escaleras y grupos que sumen 101 o más (suma los números; un comodín vale lo que sustituye), o cinco parejas. Toca las fichas, pulsa Bajar para llevar cada combinación a tu bandeja y pulsa Abrir cuando marque 101.",
        "Ya abierto, puedes bajar más combinaciones de tu tipo y añadir fichas a cualquier escalera o grupo de la mesa: toca una ficha y luego la combinación que brilla. Nadie añade a las parejas, y un comodín en la mesa se queda donde está.",
        "Termina cada turno descartando una ficha. Descartar un comodín, o una ficha que encaja en la mesa, cuesta 101 puntos. Baja todas tus fichas menos una y descarta la última para ganar la mano: −101 para ti, y los demás suman lo que les queda (202 si no abrieron). Terminar con el okey o tras abrir con parejas lo duplica; bajarlo todo en un turno (elden) vale −202.",
      ],
      tips: [
        "Cuenta antes de abrir: el botón Combis ordena tus mejores escaleras y grupos para que veas cuánto te falta para 101.",
        "Las fichas altas abren antes: un grupo de 13 vale 39 por sí solo. Pero las fichas altas que te quedan son las que más cuestan cuando alguien termina.",
        "Guarda el okey para la apertura: une dos medias escaleras, y un comodín en la mano al final cuesta 101.",
        "Antes de descartar, mira la mesa: una ficha que encaja en cualquier escalera o grupo es un error de 101 puntos. El juego te avisa y vuelve a preguntar.",
        "Vigila la ficha de tu izquierda. Solo puedes tomarla si la usas enseguida, así que lo mejor es cuando completa tu apertura.",
        "Abrir con parejas es una apuesta: si terminas, duplicas los puntos de todos, pero lo que te quede en la mano también cuenta doble.",
        "En parejas, ayuda a tu equipo: no descartes al rival de tu derecha lo que necesitan sus combinaciones.",
        "¿Aprendiendo? Pulsa Enséñame: Hops te señala la ficha que tomar, la combinación que bajar o la ficha que descartar, y llena tu bandeja cuando puedes abrir.",
      ],
      faq: [
        ["¿Cómo se juega al 101 Okey?", "Cada jugador tiene 21 fichas (quien empieza, 22). En tu turno robas, bajas combinaciones si puedes y descartas una ficha. Abres bajando en un turno escaleras y grupos de al menos 101 puntos, o cinco parejas; después puedes añadir a la mesa. Quien baja todo salvo la ficha que descarta gana la mano, y gana la partida el total más bajo."],
        ["¿Cuántos puntos hacen falta para abrir en el 101?", "101 puntos en escaleras y grupos bajados en el mismo turno, contando el número de cada ficha; un comodín vale lo que sustituye. También puedes abrir con cinco parejas."],
        ["¿Cómo se puntúa el 101 Okey?", "Quien gana la mano se anota −101. Los demás suman los números que les quedan, o 202 si no abrieron. Terminar descartando el okey, o tras abrir con parejas, duplica los puntos; las dos cosas a la vez los multiplican por cuatro. Descartar un comodín o una ficha que encaja en la mesa suma 101 de castigo."],
        ["¿Qué pasa cuando se acaba el centro?", "La mano termina sin ganador: cada uno suma las fichas que le quedan (el doble si abrió con parejas), y 202 si no abrió."],
        ["¿El 13 y el 1 pueden ir juntos en una escalera?", "No. En el 101 Okey el 1 solo va abajo: 1-2-3 es escalera, 12-13-1 no."],
        ["¿Qué es el 101 en parejas (eşli)?", "Pip y tú jugáis contra Hops y Shelly, sentados frente a frente. Cada jugador puntúa como siempre, la pareja de quien gana la mano se anota 0 y gana el equipo con menor total."],
        ["¿Puedo jugar al 101 Okey online con amigos?", "Sí. Elige Online y luego Jugar con un amigo, escoge de 2 a 4 jugadores, individual o parejas y 3, 5 u 11 manos, y envía el enlace. Los amigos de Hops ocupan los sitios libres, así que siempre hay cuatro atriles."],
        ["¿Es lo mismo que el Okey?", "No. En el Okey normal terminas ordenando 14 fichas en tu atril. En el 101 bajas tus combinaciones a la mesa, necesitas 101 puntos para abrir y puntúas por lo que te queda: gana el total más bajo."],
      ],
    },
    golf: {
      intro:
        "Juega al Solitario Golf gratis online: 35 cartas boca arriba forman siete columnas, y las despejas pasando cartas al montón una más alta o una más baja, sin importar el palo. Se juega a nueve hoyos como el golf de verdad: cada hoyo puntúa las cartas que dejas, así que menos es mejor. Todos los repartos están comprobados por un solucionador y se pueden despejar. Elige Fácil, Medio o Difícil o juega el hoyo del día.",
      howTo: [
        "La carta de abajo de cada columna está libre. Pásala al montón si es una más alta o una más baja que la carta de arriba: un 7 va sobre un 6 o un 8. El palo no importa.",
        "Toca una carta libre para moverla, o arrástrala al montón. En Fácil se iluminan las cartas que encajan.",
        "Si nada encaja, toca el mazo para poner una carta nueva en el montón. La etiqueta del mazo indica cuántas cartas le quedan.",
        "Los reyes dependen del nivel: en Fácil el rey y el as son vecinos (Q–K–A–2), en Medio una reina puede ir sobre un rey pero no se da la vuelta, y en Difícil sobre un rey no va nada.",
        "El hoyo termina cuando las columnas quedan vacías, o cuando se acaba el mazo y nada encaja. Puntúa las cartas que quedan en las columnas; si las quitas todas, cada carta del mazo que no usaste resta uno.",
        "Una vuelta son nueve hoyos, cada uno con par 3, 4 o 5. Tu tarjeta rodea los birdies con un círculo y los bogeys con un cuadrado. Termina al par o por debajo para ganar la vuelta.",
      ],
      tips: [
        "Si encajan dos cartas, juega la que empieza la racha más larga. Un 6 que te deja jugar 5, 4 y 3 vale más que un 6 que no lleva a nada.",
        "Empieza por las columnas altas. Una columna de cinco esconde cuatro cartas que aún no alcanzas; las cortas se terminan rápido después.",
        "Cuenta lo que ya salió: hay cuatro cartas de cada número. Si ya hay tres 8 en el montón, un 7 o un 9 que espera un 8 puede necesitar otra salida.",
        "Usa el mazo con cuidado: cuando vacíes las columnas, cada carta del mazo que no necesitaste te quita un golpe más.",
        "En Difícil, un rey en el montón corta tu racha: juega los reyes cuando no encaje nada más.",
        "¿Atascado? Pulsa Enséñame: Hops pide al solucionador la jugada que mantiene la mesa despejable, la resalta y te explica por qué en una frase.",
      ],
      faq: [
        ["¿Cómo se juega al Solitario Golf?", "Pasa la carta de abajo de cualquiera de las siete columnas al montón si es una más alta o una más baja que la carta de arriba, sea del palo que sea. Si nada encaja, saca una carta nueva del mazo. Despeja las 35 cartas para lograr la mejor puntuación del hoyo."],
        ["¿Cómo se puntúa el Solitario Golf?", "Como en el golf, menos es mejor. Un hoyo puntúa las cartas que quedan en las columnas; si las quitas todas, cada carta del mazo sin usar resta uno. Una vuelta son nueve hoyos, cada uno con par 3, 4 o 5."],
        ["¿Se puede poner un rey sobre un as en el Solitario Golf?", "En Fácil, sí: el rey y el as son vecinos, así que la K sobre el A y el A sobre la K encajan. En Medio no lo son, pero una reina puede ir sobre un rey. En Difícil sobre un rey no va nada, la regla tradicional más estricta."],
        ["¿Se pueden ganar todas las partidas de Solitario Golf?", "No. Con las reglas estrictas, menos de la mitad de los repartos al azar se pueden despejar. Todos los repartos de GameLake están comprobados por un solucionador con las reglas de su nivel, así que todos tienen solución."],
        ["¿Qué es el hoyo del día?", "Todos juegan el mismo reparto cada día, con las reglas de Medio y su propio par. Despéjalo para mantener tu racha diaria y comparar tu puntuación con tus amigos."],
        ["¿El Solitario Golf es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni registro."],
      ],
    },
    tripeaks: {
      intro:
        "Juega al Solitario TriPeaks gratis online: 28 cartas forman tres picos que se solapan, y los despejas jugando cartas una más alta o una más baja que la del montón, sin importar el palo. Las rachas largas puntúan cada vez más y cada cima da una bonificación. Todos los repartos están comprobados por un solucionador y tienen solución. Elige Fácil, Medio o Difícil o juega el reparto del día.",
      howTo: [
        "La fila de abajo, de diez cartas, empieza boca arriba. Una carta se puede jugar cuando nada la tapa: tócala o arrástrala al montón.",
        "Tiene que ser una más alta o una más baja que la carta de arriba del montón: un 9 va sobre un 8 o un 10. El palo no importa. En Fácil y Medio el rey y el as son vecinos (Q–K–A–2); en Difícil no.",
        "Una carta boca abajo se da la vuelta en cuanto desaparecen las dos cartas que la tapan.",
        "Si nada encaja, toca el mazo para poner una carta nueva en el montón. La etiqueta del mazo indica cuántas cartas le quedan.",
        "Cada carta de una racha vale 10 puntos más que la anterior, así que las rachas largas dan muchos puntos; sacar una carta empieza una racha nueva. Cada cima suma una bonificación y las cartas del mazo sin usar cuentan al ganar.",
        "Despeja los tres picos para ganar. Si se acaba el mazo y nada encaja, deshaz unos movimientos o repite el reparto.",
      ],
      tips: [
        "Juega primero las cartas que destapan cartas boca abajo: cada carta nueva es una oportunidad más de seguir la racha.",
        "Antes de empezar una racha, busca el camino más largo: 7, 8, 9 y 10 puntúa mucho más que parar en el 8.",
        "Si encajan dos cartas, guarda la que mejor sirva de puente después, sobre todo si es la última de su número en la mesa.",
        "Trabaja los tres picos. Un pico que dejas de lado mantiene sus cartas tapadas hasta el final.",
        "Saca solo cuando no encaje nada útil: cada carta del mazo que no necesites vale puntos al ganar.",
        "¿Atascado? Pulsa Enséñame: Hops pide al solucionador una jugada que mantiene la partida ganable, la resalta y te explica por qué en una frase, sin desvelar ninguna carta tapada.",
      ],
      faq: [
        ["¿Cómo se juega al Solitario TriPeaks?", "Juega al montón cualquier carta boca arriba que no esté tapada si es una más alta o una más baja que la de arriba, sea del palo que sea. Las cartas se dan la vuelta al quedar libres. Si nada encaja, saca una carta del mazo. Despeja los tres picos para ganar."],
        ["¿Un rey puede ir sobre un as en TriPeaks?", "En Fácil y Medio, sí: los números dan la vuelta, así que un rey va sobre un as o una reina, y un as sobre un rey o un 2. En Difícil no dan la vuelta."],
        ["¿Cómo se puntúa en TriPeaks?", "Cada carta de una racha suma 10 más que la anterior (10, 20, 30…), así que las rachas largas compensan; sacar del mazo empieza una racha nueva. Cada cima da 150 de bonificación, la última 500, y cada carta del mazo que sobre al ganar suma 25. Acabar rápido da un extra, y Medio y el reparto del día duplican el total; Difícil lo triplica."],
        ["¿Se pueden ganar todas las partidas de TriPeaks?", "No todos los repartos al azar, pero sí la mayoría si sabes dónde está cada carta. Todos los repartos de GameLake están comprobados por un solucionador con las reglas de su nivel, así que todos tienen solución."],
        ["¿Qué es el TriPeaks del día?", "Todos juegan el mismo reparto cada día, con las reglas de Medio. Despéjalo para mantener tu racha diaria y comparar tu puntuación con tus amigos."],
        ["¿El Solitario TriPeaks es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni registro."],
      ],
    },
    backgammon: {
      intro:
        "Juega al backgammon gratis online en un tablero de madera. Tira los dados, lleva tus 15 fichas alrededor del tablero, come las fichas sueltas del rival y saca todas las tuyas primero. Juega partidos a 1, 3 o 5 puntos contra la tortuga Hops en fácil, medio o difícil, con o sin cubo de doblaje, o contra un amigo en la misma pantalla o en línea.",
      howTo: [
        "Juegas con las fichas verdes y las mueves hacia tu casa, abajo a la derecha, de la punta 24 a la punta 1. Hops juega con las fichas de madera en sentido contrario.",
        "Para empezar, cada uno tira un dado. El dado más alto empieza y juega los dos números. Después, tus dados se tiran solos al comienzo de cada turno.",
        "Toca una ficha y luego una punta iluminada, o arrástrala. Cada dado mueve una ficha ese número de puntas, y los dos dados pueden mover la misma ficha. Los dobles se juegan cuatro veces. Debes usar los dos dados si puedes, o el mayor si solo se puede jugar uno.",
        "Puedes caer en una punta vacía, en una con tus fichas o en una con una sola ficha rival (una ficha suelta). Caer en ella la come: va a la barra y debe volver a entrar por la casa del rival antes de que se mueva otra ficha. Dos o más fichas en una punta la bloquean.",
        "Deshacer devuelve un movimiento; pulsa Hecho cuando termines el turno. Cuando todas tus fichas estén en casa, sácalas a la bandeja de la derecha. Quien saca primero las 15 gana el juego.",
        "Ganar vale 1 punto, un gammon (el perdedor no ha sacado ninguna ficha) 2, y un backgammon (además tiene una ficha en la barra o en tu casa) 3. Con el cubo de doblaje activado puedes doblar antes de tirar: el rival acepta y sigue por el doble, o abandona y pierde el juego al valor actual.",
      ],
      tips: [
        "Haz puntas, sobre todo tu punta 5, la 4 y la 7 (junto a la barra). Dos fichas juntas no se pueden comer y bloquean el camino de Hops.",
        "Evita dejar fichas sueltas a seis puntas o menos de las fichas de Hops: más o menos una tirada de cada tres las come. Más lejos corren mucho menos peligro.",
        "Construye un muro. Seis puntas seguidas encierran por completo a una ficha, y cuatro o cinco ya hacen muy difícil escapar.",
        "Saca pronto tus fichas de atrás, o haz un ancla en la punta 5 o 4 de Hops para que siempre tengan un sitio seguro.",
        "Mira los pips en la bandeja. ¿Vas bien por delante en la carrera? Deja de pelear y corre a casa. ¿Vas detrás? Aguanta tu ancla y espera una ficha suelta.",
        "¿Vas perdiendo y te amenaza un gammon? Saca al menos una ficha cuanto antes: con una sola fuera ya no pierdes doble.",
        "Dobla cuando vas claramente por delante pero el juego aún no está ganado. Acepta un doblaje si todavía ganarías más o menos uno de cada cuatro juegos.",
        "¿Atascado? Pulsa Enséñame: Hops ilumina la mejor jugada para tu tirada y la explica en una línea, y también te dice cuándo doblar, aceptar o abandonar. Los partidos con ayuda cuentan como práctica.",
      ],
      faq: [
        ["¿Cómo se juega al backgammon?", "Cada jugador tiene 15 fichas y las mueve por el tablero según dos dados, hacia su propia casa. No puedes caer en una punta con dos o más fichas rivales, y si caes en una sola la mandas a la barra. Cuando todas tus fichas están en casa, las sacas. Gana quien saca primero las 15."],
        ["¿Cómo se gana al backgammon?", "Haz puntas para bloquear al rival, come sus fichas sueltas cuando sea seguro, no dejes las tuyas a tiro y corre a casa cuando vayas por delante en los pips. Un muro de varias puntas seguidas puede encerrar las fichas del rival durante el resto del juego."],
        ["¿Qué son un gammon y un backgammon?", "Si sacas todas tus fichas antes de que el rival haya sacado alguna, ganas un gammon, que vale 2 puntos. Si además tiene una ficha en la barra o en tu casa, es un backgammon y vale 3. El cubo de doblaje multiplica estos valores."],
        ["¿Cómo funciona el cubo de doblaje?", "Antes de tirar, quien puede usar el cubo puede doblar la apuesta. El rival acepta, sigue jugando por el doble y se queda el cubo (solo él puede doblar después), o abandona y pierde el juego al valor actual. En un partido, el juego justo después de que alguien quede a un punto de ganar es el juego Crawford, sin doblajes."],
        ["¿Qué pasa si no puedo mover?", "Si ninguna ficha puede moverse con tu tirada, pierdes el turno. Si solo puedes jugar uno de los dos números, juegas ese, y si podrías jugar cualquiera de los dos pero no ambos, debes jugar el mayor. El juego solo te deja hacer las jugadas permitidas."],
        ["¿Puedo jugar al backgammon online con un amigo?", "Sí. Elige En línea, luego Jugar con un amigo, y envía el enlace. En línea se juega un partido a 3 puntos con cubo de doblaje; la mesa tira los dados y comprueba cada jugada. Tienes 60 segundos por turno. La partida rápida te busca otro jugador, y si nadie aparece en 20 segundos, Hops ocupa el asiento."],
        ["¿Qué tan fuerte es Hops?", "En fácil Hops juega suelto y comete errores, ideal para empezar. En medio valora todas las jugadas posibles de su tirada, y en difícil además mira cómo podrías responder a cada una."],
        ["¿El backgammon es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta."],
      ],
    },
    dotsandboxes: {
      intro:
        "Juega al Timbiriche gratis online contra Hops la tortuga, o pasen el móvil para jugar de 2 a 4. Es el clásico juego de puntos y cajas: por turnos trazan líneas entre puntos, y quien cierra el cuarto lado de una caja se la queda y vuelve a jugar. Elige un tablero pequeño, mediano o grande, o juega al Timbiriche en línea con amigos: envía un enlace y entran desde cualquier móvil u ordenador.",
      howTo: [
        "Elige Fácil, Medio o Difícil para jugar contra Hops (sus amigos se unen con 3 o 4 jugadores), o Amigos para jugar en un solo dispositivo. Elige un tablero de 3×3, 5×5 o 7×7 cajas y pulsa Empezar.",
        "En tu turno, traza una línea entre dos puntos vecinos: toca el hueco entre ellos o arrastra de un punto al siguiente.",
        "Si trazas el cuarto lado de una caja, es tuya: se llena con tu color y vuelves a jugar.",
        "Tu turno termina con una línea que no cierra ninguna caja. Una línea que deja una caja con tres lados se la regala al siguiente jugador.",
        "Cuando todas las cajas tienen dueño, gana quien tenga más.",
      ],
      tips: [
        "Al principio, nunca traces el tercer lado de una caja: el siguiente jugador se la lleva sin más.",
        "Tarde o temprano todas las líneas regalan cajas. Entonces regala primero la cadena más corta.",
        "Entrega una cadena de dos cajas por su línea del medio, así no te la pueden devolver.",
        "La doble jugada: cuando tu rival abre una cadena larga, llévate todas las cajas menos las dos últimas y déjalas con una línea entre ellas. Tu rival se las lleva, pero luego tiene que abrirte la siguiente cadena.",
        "Regla de la cadena larga (dos jugadores): en los tres tableros de aquí (con un número par de puntos), quien empezó quiere un número par de cadenas largas (3 cajas o más) y el otro, un número impar. Lucha por ello mientras queden líneas seguras.",
        "Mantener el control en un ciclo cuesta el doble: cuatro cajas en lugar de dos.",
        "¿Atascado? Pulsa Enséñame y Hops te muestra una buena línea y te dice por qué, como «Esta línea no regala nada».",
        "Para jugar online con amigos, abre la pestaña En línea, elige Jugar con un amigo, elige 2, 3 o 4 jugadores y envía el enlace. En línea se juega en el tablero de 5×5, con 30 segundos por línea.",
      ],
      faq: [
        ["¿Cómo se juega al Timbiriche?", "Se empieza con una cuadrícula de puntos. Por turnos, cada jugador traza una línea entre dos puntos vecinos. Quien traza el cuarto lado de una caja se la queda y vuelve a jugar. Cuando todas las cajas tienen dueño, gana quien tenga más."],
        ["¿Se vuelve a jugar al cerrar una caja?", "Sí. Si cierras una caja (o dos a la vez), tienes que trazar otra línea. Tu turno termina con la primera línea que no cierra ninguna caja."],
        ["¿Cuál es la mejor estrategia en el juego de puntos y cajas?", "No regales terceros lados mientras puedas evitarlo. Cuando todas las líneas regalen cajas, entrega primero las cadenas más cortas y quédate con el control de las largas: de cada cadena que abra tu rival, llévate todas menos dos y devuélvele esas dos, para que tenga que abrir la siguiente."],
        ["¿Qué es la regla de la cadena larga?", "Una regla para dos jugadores que indica quién se llevará las cadenas largas. En una cuadrícula con un número par de puntos, como los tres tableros de aquí, el primer jugador quiere que el número de cadenas largas (3 cajas o más) sea par, y el segundo, que sea impar."],
        ["¿Qué es la doble jugada en el Timbiriche?", "Cuando te llevas todas las cajas de una cadena menos las dos últimas y las dejas con una línea entre ellas, tu rival puede cerrar las dos con una sola línea. Después tiene que volver a jugar y casi siempre te abre otra cadena."],
        ["¿Cómo se llama este juego en otros países?", "En inglés es Dots and Boxes, en portugués Jogo dos Pontinhos, en turco Kutu Kapmaca, en francés Pipopipette y en alemán Käsekästchen. En español también se conoce como puntos y cajas. El matemático francés Édouard Lucas lo describió por primera vez en 1889."],
        ["¿Qué tan listo es Hops?", "En Fácil juega relajado y a veces regala cajas. En Medio se lleva todas las cajas libres y evita los terceros lados. En Difícil cuenta cadenas y ciclos, lucha por el control con la regla de la cadena larga y te hace la doble jugada al final."],
        ["¿Puedo jugar al Timbiriche online con amigos?", "Sí. Elige En línea, luego Jugar con un amigo, elige 2, 3 o 4 jugadores y envía el enlace. Hops y sus amigos ocupan los asientos libres. Con Partida rápida juegas contra otra persona. No hace falta cuenta."],
        ["¿El Timbiriche es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas ni cuenta. Si te vas a mitad de partida, se guarda."],
      ],
    },
    cribbage: {
      intro:
        "Juega al cribbage gratis online contra Hops, con un tablero de clavijas de verdad sobre el lago. Echa dos cartas a la cuna, suma quinces, parejas y escaleras camino de 31 y luego cuenta tu mano con la carta de corte mientras Hops la canta en voz alta: quince dos, quince cuatro. Gana quien llega antes a 121. Elige fácil, medio o difícil, o juega online con un amigo.",
      howTo: [
        "Tú y Hops reciben 6 cartas cada uno. Elige 2 para echarlas a la cuna, una mano extra que es de quien reparte. El reparto cambia en cada mano.",
        "Se da la vuelta a una carta del mazo: la carta de corte. Cuenta como quinta carta para las dos manos y para la cuna. Si es una jota, quien reparte se apunta 2 (His Heels).",
        "Juego de cartas: empezando por quien no reparte, juegan una carta por turno y se va sumando el total. Llegar a 15 o a 31 vale 2, una pareja 2, un trío 6, un póker 12 y una escalera de tres o más cartas 1 por carta.",
        "La cuenta no puede pasar de 31. Si no puedes jugar, es un Go y el otro sigue; quien juega la última carta se apunta 1 (2 si llega justo a 31). Después la cuenta vuelve a 0, y la última carta de todas vale 1.",
        "El recuento: primero cuenta quien no reparte, luego quien reparte y por último la cuna, siempre con la carta de corte. Cada grupo de cartas que suma 15 vale 2, cada pareja 2, cada escalera 1 por carta, 4 cartas del mismo palo en la mano 4 (5 con la de corte; la cuna necesita las 5) y la jota del palo de la carta de corte 1 (His Nobs).",
        "Tu clavija de atrás salta por delante de la otra tantos agujeros como puntos haces. El primero en llegar a 121 gana al momento, aunque sea a mitad de mano. Si ganas antes de que Hops llegue a 91 es un skunk; antes de 61, un doble skunk.",
      ],
      tips: [
        "En tu propia cuna, echa cartas que se lleven bien: un 5, una pareja, dos cartas que sumen 15 o cartas seguidas. En la cuna de Hops, echa cartas lejanas, como un rey y un 9, y nunca un 5 si puedes evitarlo.",
        "Quédate con las cartas que puntúan: cincos con cartas de 10, parejas y escaleras. Las cartas de 10 son el 10, la jota, la reina y el rey, así que un 5 hace 15 con muchas cartas de corte.",
        "Sal con una carta menor que 5 cuando puedas: nada de lo que juegue Hops después puede hacer 15.",
        "Intenta no dejar la cuenta en 5 o en 21: dieciséis cartas del mazo valen 10 y le darían a Hops 15 o 31.",
        "Piénsalo antes de emparejar la carta de Hops: puede responder con un trío por 6.",
        "Guarda una carta baja para el final de la cuenta: te puede dar el 31 o el punto del Go.",
        "¿Aprendiendo? Pulsa Enséñame: Hops elige las dos mejores cartas para la cuna, o la mejor carta para jugar, y te explica por qué. Las partidas con ayuda cuentan como práctica.",
        "Activa Rápido para turnos y recuentos más ágiles.",
      ],
      faq: [
        ["¿Cómo se juega al cribbage?", "Cada jugador recibe 6 cartas y echa 2 a la cuna de quien reparte; luego se descubre una carta de corte. Por turnos se juegan cartas sin pasar de 31, sumando puntos por quinces, parejas, escaleras y la última carta. Después se cuentan las dos manos y la cuna con la carta de corte. Los puntos se marcan en un tablero y gana quien llega antes a 121."],
        ["¿Cómo se cuenta una mano de cribbage?", "Cada grupo de cartas que suma 15 vale 2, cada pareja 2, cada escalera de tres o más 1 por carta, 4 cartas del mismo palo en la mano 4 (5 si la de corte también lo es) y la jota del palo de la carta de corte 1. Se canta sobre la marcha: quince dos, quince cuatro, una pareja seis…"],
        ["¿Cuál es la mejor mano del cribbage?", "29 puntos: tres cincos y la jota del cuarto palo en la mano, con el 5 de ese palo como carta de corte. Son ocho quinces, un póker y His Nobs."],
        ["¿Qué es un skunk en el cribbage?", "Ganar antes de que el rival llegue a 91 puntos es un skunk, y antes de 61, un doble skunk. Las dos líneas están marcadas en el tablero y la tarjeta final lo indica."],
        ["¿Qué son His Heels y His Nobs?", "His Heels: si la carta de corte es una jota, quien reparte se apunta 2 en el acto. His Nobs: la jota del mismo palo que la carta de corte, en una mano o en la cuna, vale 1 en el recuento."],
        ["¿Qué significa Go en el cribbage?", "Cuando no puedes jugar sin pasar de 31, dices Go. El otro jugador juega las cartas que pueda y quien juegue la última se apunta 1 (o 2 si llega justo a 31). Luego la cuenta empieza de nuevo. El juego dice Go por ti."],
        ["¿Puedo jugar al cribbage online con un amigo?", "Sí. Elige En línea, luego Jugar con un amigo, y envía el enlace, o usa la partida rápida. Cada partida a 121 es una ronda. La mesa baraja y reparte, oculta tus cartas hasta el recuento y comprueba cada jugada; tienes 30 segundos por turno. Si no llega nadie, Hops ocupa el asiento."],
        ["¿Qué tan fuerte juega Hops?", "En fácil, Hops se queda con lo que puntúa en el momento y juega sin mucho cuidado. En medio tiene en cuenta la carta de corte y evita regalarte puntos. En difícil calcula cada descarte con las 46 cartas de corte posibles, cuna incluida, y planea sus jugadas hasta el final de la mano."],
        ["¿El cribbage es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
      ],
    },
    burraco: {
      intro:
        "Juega al Burraco gratis contra Hops: el juego de cartas italiano de estilo rummy para dos, con dos barajas y cuatro jokers. Baja escaleras y tríos, forma un burraco de siete cartas, coge tu pozzetto y cierra el primero. Elige una partida rápida a 1005 o una completa a 2005, y pulsa Enséñame si quieres que Hops te marque la mejor jugada. Juega uno contra uno, en parejas (dos contra dos, con Hops, Pip y Shelly en los otros asientos) o en línea con amigos y otros jugadores.",
      howTo: [
        "Cada jugador recibe 13 cartas. Otros dos montones de 11 cartas, los pozzetti, esperan en la mesa. Una carta empieza el descarte y el resto es el mazo.",
        "En tu turno roba una carta del mazo, o coge toda la pila de descartes si su carta de arriba encaja en una combinación (hay que usarla enseguida).",
        "Baja combinaciones: 3 o más cartas del mismo número, o del mismo palo en escalera (el As puede ir bajo o alto). Los jokers y los 2 son comodines, pero solo uno por combinación.",
        "Una combinación de 7 o más cartas es un burraco: +200 puntos si no lleva comodín (limpio), +100 si lo lleva (sucio). Puedes añadir cartas a tus combinaciones cuando quieras.",
        "Acaba el turno descartando. Si vacías la mano por primera vez, coges tu pozzetto. Para cerrar de verdad necesitas un burraco en la mesa: ganas +100 y se cuenta la mano. Gana quien llegue antes a la meta.",
      ],
      tips: [
        "Coge la pila cuando sea grande o su carta de arriba alargue una combinación: todas esas cartas son material y puntos extra.",
        "Busca pronto un burraco limpio: vale el doble que uno sucio, así que guarda jokers y 2 para huecos que no puedas llenar de otro modo.",
        "No tires cartas que puedas añadir a una combinación de la mesa, y no tires un comodín salvo que no haya remedio: Hops se llevará la pila.",
        "Fíjate en lo que coge y descarta Hops. Si no deja de coger la pila, entierra las cartas que encajan con sus combinaciones.",
        "Coge tu pozzetto pronto. Si la mano termina sin él, pierdes 100 puntos.",
        "Las cartas que te queden en la mano restan, así que baja las altas (Ases, jokers) antes de que acabe la mano.",
        "¿Aprendiendo? Pulsa Enséñame: Hops te dice si robar o coger la pila, qué cartas bajar y cuál tirar, con el motivo en una línea. Las partidas con ayuda son práctica y no cuentan como victorias.",
      ],
      faq: [
        ["¿Cómo se juega al Burraco?", "Dos jugadores reciben 13 cartas de dos barajas más cuatro jokers. En cada turno robas (o coges la pila de descartes), bajas escaleras y tríos y descartas. Las combinaciones de 7 cartas son burracos y dan grandes bonos. Coge tu pozzetto cuando te quedes sin cartas y cierra con un burraco en la mesa. Se puntúa cada mano y gana quien llegue primero a la meta."],
        ["¿Qué es un burraco?", "Una combinación de siete o más cartas. El burraco limpio no lleva comodín y suma +200; el sucio usa un joker o un 2 como sustituto y suma +100. Las cartas se puntúan aparte."],
        ["¿Qué es el pozzetto?", "Un montón aparte de 11 cartas para cada bando. Cuando vacías la mano (bajando o descartando) coges tu pozzetto y sigues jugando. Si terminas la mano sin haberlo cogido, pierdes 100 puntos."],
        ["¿Puedo coger la pila de descartes cuando quiera?", "En tu robo, si la carta de arriba se puede bajar al instante, ya sea añadida a una combinación que tengas o junto a dos cartas de tu mano. Coges toda la pila y debes usar esa carta antes de acabar el turno."],
        ["¿Cómo se puntúa el Burraco?", "Cada carta bajada suma su valor: As 15, 2 20, joker 30, de 8 a Rey 10, de 3 a 7 cinco. Sumas los bonos de burraco (+200 limpio, +100 sucio), +100 por cerrar, y restas las cartas que te quedan y 100 si nunca cogiste el pozzetto."],
        ["¿Se puede jugar al Burraco en parejas o en línea?", "Sí. Elige Parejas (2 contra 2) para la partida de cuatro: tú y Hops contra Pip y Shelly, 11 cartas cada uno, con combinaciones compartidas y un pozzetto por equipo. Pulsa En línea para jugar con un amigo u otra persona en una mesa de dos o de cuatro; Hops ocupa los asientos vacíos."],
      ],
    },
    scopa: {
      "intro": "Juega gratis a la Scopa online contra Hops: el juego de captura italiano para dos jugadores, o para cuatro por parejas (2 contra 2). Juegas una carta por turno con la baraja italiana de 40 cartas, te llevas cartas de la mesa del mismo valor o que sumen el de tu carta y barres la mesa para hacer una scopa. Consigue más cartas, más oros, el siete de oros y la mejor primiera, y llega a 11 puntos para ganar. Elige Fácil, Medio o Difícil, pulsa Enséñame para recibir una pista o abre una mesa online con un amigo.",
      "howTo": [
        "La baraja italiana tiene 40 cartas en cuatro palos (oros, copas, espadas y bastos): As, del 2 al 7, Sota (8), Caballo (9) y Rey (10). Cada jugador recibe 3 cartas y se ponen 4 boca arriba en la mesa.",
        "En tu turno juegas una carta. Si en la mesa hay una carta del mismo valor, tienes que llevártela (una de ellas, si hay varias).",
        "Si no, te llevas un conjunto de cartas de la mesa cuyos valores sumen el de tu carta (tú eliges cuáles), por ejemplo un 3 y un 4 con un 7. Si no puedes llevarte nada, tu carta se queda en la mesa.",
        "Llevarte todas las cartas de la mesa es una scopa (escoba, barrido) y vale un punto (no con la última carta de una mano). Cuando las dos manos se vacían, se reparten 3 cartas más a cada uno hasta que se acaba el mazo; quien se llevó cartas el último se queda también con las que sobran en la mesa.",
        "Cada mano da un punto por tener más cartas, más oros, el siete de oros (el settebello) y la mejor primiera, y otro más por cada scopa. Gana el primero que llega a 11."
      ],
      "tips": [
        "Llévate el siete de oros siempre que puedas: es un punto por sí solo, y casi todos los sietes cuentan para la primiera.",
        "No dejes en la mesa 10 o menos en total: una sola carta del valor justo puede barrerla y hacer una scopa.",
        "Suelta cartas de poco valor que no sean oros, y guarda los sietes, los seises y los oros para llevarte cartas.",
        "Si puedes capturar de dos maneras, elige el conjunto con más oros y sietes, no el que tenga más cartas.",
        "Cuenta los sietes y los oros que ya han salido: deciden la primiera y el punto de los oros.",
        "¿Estás aprendiendo? Pulsa Enséñame: Hops te muestra la mejor captura y la explica. Las partidas con ayuda son de práctica y no cuentan como victorias."
      ],
      "faq": [
        [
          "¿Cómo se juega a la Scopa?",
          "Cada jugador tiene 3 cartas y hay 4 en la mesa. Juegas una carta y te llevas una carta de la mesa del mismo valor, o cartas de la mesa que sumen ese valor; si no puedes, se queda en la mesa. Dejar la mesa limpia es una scopa. Los puntos son para quien tenga más cartas, más oros, el siete de oros, la primiera y las scope; gana quien llegue primero a 11."
        ],
        [
          "¿Cuántas cartas se reciben en la Scopa?",
          "3 cada uno, de una baraja italiana de 40 cartas, y 4 cartas boca arriba en la mesa. Cuando se acaban las manos se reparten 3 más a cada uno hasta que se acaba el mazo."
        ],
        [
          "¿Qué es una scopa?",
          "Llevarte todas las cartas de la mesa en una sola jugada (una escoba o barrido). Vale un punto, salvo con la última carta de la mano."
        ],
        [
          "¿Qué es la primiera?",
          "Un punto para el mejor conjunto de cuatro cartas, una de cada palo: 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 y figuras = 10. Necesitas una carta de cada palo para competir."
        ],
        [
          "¿Se puede jugar a la Scopa con 4 jugadores?",
          "Sí: 2 contra 2 por parejas, con tu compañero sentado enfrente. Los compañeros juntan sus cartas y sus puntos."
        ]
      ]
    },
    tressette: {
      "intro": "Juega al Tressette gratis online contra Hops: el clásico italiano de bazas sin triunfos, para dos jugadores o cuatro por parejas (2 contra 2). Cada uno tiene 10 cartas de la baraja italiana de 40, gana la baza la carta más alta del palo de salida y el Tres vence incluso al As. Con dos jugadores robas del mazo después de cada baza; cuando se acaba, y siempre con cuatro, tienes que asistir al palo. Gana bazas llenas de Ases, Tres y Dos, guarda una carta ganadora segura para la última baza y llega a 21 puntos (u 11 en la partida corta). Elige Fácil, Medio o Difícil, pulsa Enséñame para una pista o abre una mesa online con un amigo.",
      "howTo": [
        "La baraja italiana tiene 40 cartas en cuatro palos (oros, copas, espadas y bastos): As, del 2 al 7, Sota, Caballo y Rey. Cada jugador recibe 10 cartas; con dos jugadores, las otras 20 forman el mazo.",
        "Juegas una carta por turno y gana la baza la carta más alta del palo de salida. El orden es 3, 2, As, Rey, Caballo, Sota, 7, 6, 5, 4. No hay triunfos: una carta de otro palo nunca gana.",
        "Quien gana la baza se lleva las cartas, roba primero del mazo (con dos jugadores) y sale en la siguiente baza. Mientras quede mazo puedes jugar cualquier carta; cuando se acaba, y siempre con cuatro jugadores, tienes que asistir al palo si puedes.",
        "Los puntos se cuentan en tercios: As = 1 punto; 3, 2, Rey, Caballo y Sota = ⅓ cada uno; la última baza = 1 punto. Cada equipo descarta la fracción al terminar la mano, así que una mano reparte 11 puntos en total.",
        "Se juegan manos hasta que un equipo llega a 21 puntos (11 en la partida corta). Con cuatro jugadores se juega 2 contra 2: las parejas se sientan enfrente y suman sus puntos."
      ],
      "tips": [
        "No salgas con un As mientras el 3 y el 2 de ese palo sigan en juego: te lo ganarán. Sal con él cuando sea la mejor carta que queda.",
        "Guarda una carta ganadora segura para la última baza: vale un punto entero.",
        "¿Tu pareja va ganando la baza? Échale una carta con puntos (un As, un 3, un 2 o una figura) y no gastes una buena carta en una baza que ya es tuya.",
        "Cuando no puedas ganar una baza, suelta tu carta más floja y guarda los Tres, los Dos y los Ases para más tarde.",
        "¿Estás aprendiendo? Pulsa Enséñame: Hops te muestra la mejor carta y te explica por qué. Las partidas con ayuda son práctica y no cuentan como victorias."
      ],
      "faq": [
        [
          "¿Cómo se juega al Tressette?",
          "Cada jugador tiene 10 cartas de la baraja italiana de 40. Juegas una carta por turno y gana la baza la carta más alta del palo de salida (3, 2, As, Rey, Caballo, Sota, 7, 6, 5, 4). Los Ases valen 1 punto, los Tres, los Dos y las figuras ⅓ cada uno, y la última baza 1 punto. Gana quien llegue primero a 21."
        ],
        [
          "¿El Tres es de verdad más alto que el As en el Tressette?",
          "Sí. El orden es 3, 2, As, Rey, Caballo, Sota, 7, 6, 5, 4, así que el Tres es la carta más fuerte y el As solo es la tercera, aunque sea la que vale un punto entero."
        ],
        [
          "¿Hay que asistir al palo en el Tressette?",
          "Sí, cuando se acaba el mazo. Con dos jugadores puedes jugar cualquier carta mientras queden cartas en el mazo; con cuatro jugadores no hay mazo, así que tienes que asistir al palo desde la primera baza."
        ],
        [
          "¿Cuántos puntos vale una mano de Tressette?",
          "11: los cuatro Ases (4), veinte cartas de ⅓ (6⅔) y la última baza (1) suman 11⅔, y cada bando descarta su fracción. La partida llega a 21, o a 11 en la partida corta."
        ],
        [
          "¿Se puede jugar al Tressette entre 4 jugadores?",
          "Sí: 2 contra 2 por parejas, con tu pareja sentada enfrente. Cada jugador tiene 10 cartas y no hay mazo, así que tienes que asistir al palo siempre."
        ]
      ]
    },
    wordquad: {
      "intro": "Juega gratis online a Adivina 4 palabras: cuatro palabras ocultas de 5 letras a la vez, un solo teclado y 9 intentos. Cada palabra que escribes va a los cuatro tableros, y cada tablero la colorea según su propia respuesta, así que un buen intento puede iluminar varias palabras. Cambia a 8 palabras para el gran reto de 13 intentos, vuelve cada día al Diario (las mismas cuatro palabras para todos) y pulsa Enséñame cuando te atasques: Hops elige el tablero más cerca de resolverse y te muestra una palabra que encaja.",
      "howTo": [
        "Escribe cualquier palabra real de 5 letras y pulsa Enter. Va a los cuatro tableros a la vez.",
        "Cada tablero colorea el intento según su propia palabra oculta: verde = letra correcta en su sitio, amarillo (con un punto) = está en esa palabra pero en otro sitio, oscuro = no está en esa palabra.",
        "Un tablero se resuelve cuando escribes su palabra; ahí se detiene y los demás siguen.",
        "Resuelve los cuatro en 9 intentos para ganar. En el modo de 8 palabras tienes 13 intentos para ocho tableros.",
        "El teclado muestra un pequeño parche por tablero, así ves de un vistazo qué hizo cada letra en cada tablero."
      ],
      "tips": [
        "Empieza con dos o tres palabras que usen letras comunes distintas, como PONER, MITAD y CLUBS: juntas prueban quince letras en todos los tableros.",
        "Después de las aperturas, termina el tablero al que le queden menos palabras posibles y usa lo que aprendas ahí en los demás.",
        "No gastes tus últimos intentos en tableros que aún no puedes resolver: apunta cada intento a un tablero donde pueda ser la respuesta.",
        "Mira los parches del teclado: una letra oscura en tres tableros y verde en uno te dice exactamente dónde va.",
        "¿Estás aprendiendo? Pulsa Enséñame: Hops te dice en qué tablero trabajar y una palabra que encaja con todas las pistas. Las partidas con ayuda también cuentan como victorias."
      ],
      "faq": [
        [
          "¿Cómo se juega a Adivina 4 palabras?",
          "Escribe una palabra de 5 letras y pulsa Enter. El intento aparece en los cuatro tableros y cada uno lo colorea según su propia palabra oculta. Encuentra las cuatro palabras en 9 intentos para ganar."
        ],
        [
          "¿Cuántos intentos tienes?",
          "9 intentos para cuatro palabras y 13 intentos para ocho palabras. Un tablero se detiene en cuanto lo resuelves."
        ],
        [
          "¿Hay un reto diario?",
          "Sí. El Diario son cuatro palabras, las mismas para todos en tu idioma cada día, con racha en GameLake."
        ],
        [
          "¿Qué muestra el teclado?",
          "Cada tecla tiene un pequeño parche por tablero: verde, amarillo u oscuro según lo que hizo esa letra en ese tablero, y un parche vacío cuando el tablero ya está resuelto."
        ],
        [
          "¿Es como Quordle y Octordle?",
          "Es la misma idea de resolver varias palabras de 5 letras a la vez con intentos compartidos, con las listas de palabras propias de GameLake en 8 idiomas y un reto diario gratis."
        ]
      ]
    },
    flags: {
      "intro": "Juega gratis online a adivinar la bandera: di de qué país es cada una de las banderas del mundo y ve subiendo de nivel. Fácil usa las banderas más conocidas con 4 opciones, Medio usa los 194 países con opciones parecidas del mismo continente y en Difícil tienes que escribir el nombre. Después prueba el país del día: adivínalo por su silueta en 6 intentos, con la distancia, la dirección y lo cerca que estás después de cada intento.",
      "howTo": [
        "Elige Fácil, Medio o Difícil. Aparece una bandera y tú eliges (o escribes) el país al que pertenece.",
        "Cada nivel tiene 10 banderas: acierta 8 para superarlo y desbloquear el siguiente, con banderas menos conocidas a medida que avanzas. Con tres fallos termina el nivel.",
        "En Medio las opciones incorrectas son del mismo continente, así que las banderas se parecen más.",
        "En el reto diario, escribe cualquier país para adivinar la silueta de hoy. Cada intento muestra a cuántos km está la respuesta, una flecha que apunta hacia ella y un porcentaje de cercanía (100 % = acertaste).",
        "Enséñame: en el quiz, Hops te dice el continente y quita dos respuestas incorrectas; en el reto diario te da el continente, luego la primera letra y después la bandera."
      ],
      "tips": [
        "Aprende las banderas de países por familias: las cruces nórdicas, el rojo, blanco, negro y verde panárabe, el verde, amarillo y rojo panafricano, y el blanco, azul y rojo paneslavo.",
        "Fíjate en los detalles que separan a las gemelas: Chad y Rumanía son casi iguales, pero Andorra y Moldavia añaden un escudo en el centro.",
        "En el reto diario, empieza por un país grande y central para tener una dirección enseguida, y luego sigue la flecha.",
        "Una cercanía de más del 90 % significa un vecino: piensa en los países que tienen frontera con tu intento.",
        "Juega el reto diario todos los días: el país es el mismo para todo el mundo y tu racha va creciendo."
      ],
      "faq": [
        [
          "¿Cómo se juega al Juego de banderas?",
          "Aparece una bandera y eliges entre 4 opciones el país al que pertenece (o lo escribes en Difícil). Cada nivel tiene 10 banderas; acierta 8 para superarlo y desbloquear el siguiente."
        ],
        [
          "¿Cuántas banderas de países hay?",
          "194 países, de los más grandes a los más pequeños. Fácil usa unos 130 de los más grandes y conocidos."
        ],
        [
          "¿Qué es el país del día?",
          "Un país que adivinas por su silueta en 6 intentos. Después de cada intento ves la distancia en km, la dirección y lo cerca que estás. Cada día es el mismo país para todo el mundo."
        ],
        [
          "¿Tengo que escribir los nombres en inglés?",
          "No: escríbelos en español. También valen formas cortas como EE. UU. o UK, y la lista te sugiere nombres mientras escribes."
        ],
        [
          "¿Es como Worldle?",
          "El reto diario funciona igual (una silueta, distancia y dirección), y el quiz de banderas es un modo aparte con tres niveles."
        ]
      ]
    },
    mapquiz: {
      "intro": "Juega gratis a este juego de mapas online: aparece el nombre de un país y tienes que tocarlo en el mapa. Aprende Europa, África, Asia, Oriente Medio, América del Norte, Centroamérica y el Caribe, América del Sur, Oceanía o el mundo entero nivel a nivel, primero con los países grandes y después con los pequeños. En Difícil te toca adivinar el país que se ilumina, y el reto Diario da a todo el mundo los mismos 10 países en el mapa del mundo.",
      "howTo": [
        "Elige un mapa arriba: el Mundo o una región como Europa o África.",
        "Encima del mapa aparece el nombre de un país. Tócalo. Tienes 3 toques por país y, si fallas, verás qué país has tocado.",
        "Cada nivel tiene 10 países: encuentra 8 para superarlo y desbloquear el siguiente. Los primeros niveles usan los países más grandes; los últimos, los pequeños.",
        "Haz zoom con dos dedos, la rueda del ratón o los botones + y −, y arrastra para moverte. Los países muy pequeños llevan un círculo que puedes tocar.",
        "Difícil: se ilumina un país y escribes su nombre, con sugerencias mientras escribes. Enséñame dibuja un círculo alrededor de la zona donde está el país (en Difícil te da la primera letra)."
      ],
      "tips": [
        "Aprende cada región empezando por los países grandes y luego coloca los pequeños entre ellos: Eslovenia está entre Italia, Austria y Croacia; Ruanda y Burundi, entre Uganda, Tanzania y la República Democrática del Congo.",
        "Usa las costas y los mares como referencia: es más fácil recordar qué países dan al Báltico, al mar Rojo o al Caribe que las fronteras de tierra.",
        "Cuando falles, lee el nombre del país que has tocado: te indica hacia dónde mirar.",
        "Haz zoom antes de tocar un país pequeño para acertar al primer intento.",
        "Juega al Diario cada día: 10 países de todo el mundo, los mismos para todos."
      ],
      "faq": [
        [
          "¿Cómo se juega a este juego de mapas?",
          "Aparece el nombre de un país y lo tocas en el mapa. Tienes 3 toques por país; encuentra 8 de los 10 países de un nivel para superarlo."
        ],
        [
          "¿Qué mapas hay?",
          "El Mundo, Europa, África, Asia, Oriente Medio, América del Norte, Centroamérica y el Caribe, América del Sur y Oceanía."
        ],
        [
          "¿Cómo toco un país muy pequeño?",
          "Haz zoom con dos dedos, la rueda del ratón o el botón +. Los países diminutos, como Malta, Mónaco o las islas del Pacífico, también tienen un círculo que puedes tocar."
        ],
        [
          "¿Qué es el modo Difícil?",
          "Es el modo de adivinar el país: uno se ilumina en el mapa y escribes su nombre en tu idioma. Aparecen sugerencias mientras escribes."
        ],
        [
          "¿Hay un reto diario?",
          "Sí: 10 países en el mapa del mundo, los mismos para todos cada día. Comparte tu puntuación y vuelve mañana a por 10 nuevos."
        ]
      ]
    },
    briscola: {
      "intro": "Juega gratis a la Briscola online contra Hops: la Briscola italiana, muy parecida a la brisca española, un juego de bazas para dos jugadores o para cuatro por parejas (2 contra 2). Juegas una carta por turno con la baraja italiana de 40 cartas, ganas bazas con la carta más alta del palo de salida o con un triunfo y te quedas con los Ases y los Tres. Con 61 de los 120 puntos ganas. Elige Fácil, Medio o Difícil, pulsa Enséñame para recibir una pista o abre una mesa online con un amigo.",
      "howTo": [
        "La baraja italiana tiene 40 cartas en cuatro palos (oros, copas, espadas y bastos): As, del 2 al 7, Sota, Caballo y Rey. Cada jugador recibe 3 cartas y se descubre una carta bajo el mazo: su palo es el triunfo.",
        "Sale el jugador a la izquierda de quien reparte (contra Hops sales tú). Cada jugador pone una carta por baza y no hace falta asistir al palo.",
        "Gana la baza la carta más alta del palo de salida, salvo que se haya jugado un triunfo: entonces gana el triunfo más alto. El orden es As, 3, Rey, Caballo, Sota, 7, 6, 5, 4, 2.",
        "Quien gana se lleva las cartas, roba primero y sale en la siguiente baza. Al final, el último en robar se queda con la carta de triunfo descubierta.",
        "Puntos: As 11, Tres 10, Rey 4, Caballo 3, Sota 2 y el resto 0 (120 en total). Con 61 o más ganas; 60-60 es empate."
      ],
      "tips": [
        "Sal con cartas bajas: juega una carta sin puntos y guarda los triunfos, los Ases y los Tres para más tarde.",
        "Llévate una baza con un triunfo pequeño cuando haya un As o un Tres en juego, no por unos pocos puntos.",
        "No malgastes un triunfo en una baza que vale 0: deja pasar una carta barata.",
        "Cuenta los Ases y los Tres: cuando ya han salido todos, tus Reyes son las mejores cartas que quedan.",
        "Por parejas, da una carta con puntos a tu compañero cuando ya va ganando la baza.",
        "Con el mazo vacío todo está a la vista: cuenta lo que queda y juega con cuidado las tres últimas bazas.",
        "¿Estás aprendiendo? Pulsa Enséñame: Hops te muestra qué carta jugar y por qué. Las partidas con ayuda son de práctica y no cuentan como victorias."
      ],
      "faq": [
        [
          "¿Cómo se juega a la Briscola?",
          "Cada jugador recibe 3 cartas y se descubre un palo de triunfo. Por turnos, cada uno juega una carta; gana la más alta del palo de salida, salvo que alguien juegue un triunfo. Quien gana se lleva las cartas, roba y sale. Al final gana quien tenga 61 o más de los 120 puntos."
        ],
        [
          "¿Cuántas cartas se reciben en la Briscola?",
          "3 cada uno, de una baraja italiana de 40 cartas. Después de cada baza robas hasta tener otra vez 3, hasta que se acaba el mazo."
        ],
        [
          "¿Cuántos puntos vale cada carta en la Briscola?",
          "As 11, Tres 10, Rey 4, Caballo 3, Sota 2. Las demás cartas (2, 4, 5, 6, 7) no valen nada. En total hay 120 puntos."
        ],
        [
          "¿Se puede jugar a la Briscola con 4 jugadores?",
          "Sí: 2 contra 2 por parejas, con tu compañero sentado enfrente. Tú y tu compañero sumáis los puntos juntos."
        ],
        [
          "¿Qué es la briscola?",
          "El palo de triunfo: lo indica la carta descubierta bajo el mazo. Cualquier triunfo gana a una carta de otro palo."
        ]
      ]
    },
    machiavelli: {
        "intro": "Juega gratis al Machiavelli en línea contra Hops: el rummy italiano para dos a cuatro jugadores en el que la mesa es compartida y puedes desarmarla y volver a armarla. Juega al menos una carta de tu mano en cada turno, divide escaleras, toma cartas prestadas de los grupos y cambia comodines, siempre que todas las combinaciones sean válidas al terminar. ¿No puedes jugar? Roba una carta. Sé el primero en quedarte sin cartas.",
        "howTo": [
              "Cada jugador recibe 13 cartas de dos barajas más cuatro comodines (108 cartas). El resto forma el mazo y la mesa empieza vacía.",
              "En tu turno puedes reorganizar todas las combinaciones de la mesa: dividir escaleras, unirlas, mover cartas de una combinación a otra y añadir cartas de tu mano.",
              "Al terminar, todas las combinaciones deben ser válidas: un grupo de 3 o 4 cartas del mismo valor y de palos distintos, o una escalera de 3 o más cartas consecutivas del mismo palo. El As es bajo o alto, nunca ambos (Q-K-A vale, K-A-2 no). Un comodín por combinación.",
              "Debes añadir al menos una carta de tu mano y no puedes dejar ninguna carta de la mesa fuera. Si no puedes (o no quieres), roba una carta y termina tu turno.",
              "Gana quien primero se quede sin cartas. Si se acaba el mazo y nadie puede jugar, gana quien tenga menos puntos en la mano."
        ],
        "tips": [
              "Busca la forma de usar una carta a la vez: añadir una sola carta a una combinación es la jugada más segura.",
              "Divide una escalera larga (de 7 o más cartas) en dos para liberar una carta del medio y formar un grupo propio.",
              "Toma prestada una carta de un grupo de cuatro, o del extremo de una escalera de cuatro o más cartas, para formar una combinación nueva con dos cartas de tu mano.",
              "Guarda un comodín para la jugada que te permita cerrar; además, un comodín te deja sacar una carta de la mesa.",
              "Cambia un comodín de una combinación por la carta real y usa el comodín en otro lugar.",
              "Cuando a un rival le quedan pocas cartas, juega ya las cartas que encajan en la mesa: si esperas, terminará primero.",
              "¿Estás aprendiendo? Pulsa Enséñame: Hops te muestra la siguiente carta que jugar y dónde. Las partidas con ayuda son de práctica y no cuentan como victorias."
        ],
        "faq": [
              [
                    "¿Cómo se juega al Machiavelli?",
                    "Cada jugador recibe 13 cartas de dos barajas más cuatro comodines. En tu turno puedes reorganizar toda la mesa, siempre que al final todas las combinaciones sean válidas y añadas al menos una carta de tu mano. Si no puedes, robas una carta. Gana el primer jugador que se quede sin cartas."
              ],
              [
                    "¿Cuántas cartas se reparten en el Machiavelli?",
                    "13 cartas a cada jugador, de una baraja de 108 cartas (dos barajas y cuatro comodines). El resto forma el mazo."
              ],
              [
                    "¿Puedo tomar cartas de otras combinaciones?",
                    "Sí. Puedes mover cualquier carta de una combinación a otra, dividir escaleras y unir combinaciones, siempre que todas sean válidas cuando termine tu turno."
              ],
              [
                    "¿Qué hace un comodín?",
                    "Sustituye a cualquier carta, uno por combinación. Si tienes la carta real, puedes ponerla en lugar del comodín y usar el comodín en otro sitio."
              ],
              [
                    "¿Qué pasa si nadie puede jugar?",
                    "Cuando el mazo se acaba y todos tienen que pasar, gana el jugador con menos puntos en la mano (As 11, 10 y figuras 10, comodín 25, las demás cartas su valor numérico)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Juega a Ocho locos gratis online, el clásico juego de cartas para todos: iguala el palo o el número de la carta de arriba, juega un ocho comodín para cambiar el palo y sé el primero en quedarte sin cartas. Elige reglas clásicas, de acción con roba dos, salto y cambio de sentido, o las versiones alemana y polaca, Mau Mau y Makao. Juega contra Hops y sus amigos en Fácil, Medio o Difícil, o con hasta tres amigos en línea.",
      howTo: [
        "Cada jugador recibe 7 cartas (6 en Mau Mau, 5 en Makao) y una carta empieza la pila de descarte.",
        "En tu turno juega una carta del mismo palo o número que la de arriba. Tócala, o toca el mazo para robar si no puedes (o no quieres) jugar.",
        "Si la carta que robas encaja, puedes jugarla en el acto; si no, termina tu turno.",
        "Los comodines cambian el palo: el 8 en Clásico y Acción, la jota en Mau Mau, el as en Makao. Elige el palo después de jugarlo.",
        "Cartas de acción: en Acción, 2 = roba dos, Q = salta, A = cambia el sentido; en Mau Mau, 7 = roba dos y 8 = salta; en Makao, los 2, los 3 y los reyes de corazones y picas hacen robar, el 4 hace esperar y la jota pide un número. Responde a una carta de robar con otra para pasar el castigo.",
        "¿Te quedas con una carta? Pulsa el botón de última carta (¡Mau! o ¡Makao!) antes de jugar o robarás de castigo. Gana quien juega su última carta primero.",
      ],
      tips: [
        "Guarda el comodín para cuando te atasques o vayas a terminar: es tu salida.",
        "Cambia al palo del que tienes más cartas para seguir teniendo jugadas.",
        "Guarda una carta de robar: cuando te tiren un +2, podrás pasarlo en vez de robar.",
        "Mira cuántas cartas tienen los demás: castiga con un roba o un salto a quien tenga una o dos.",
        "Quítate pronto las cartas altas: son las que cuentan si otro termina.",
        "¿Estás aprendiendo? Pulsa Enséñame: Hops te muestra qué carta jugar y por qué. Las partidas con ayuda son de práctica y no cuentan como victorias.",
      ],
      faq: [
        ["¿Cómo se juega a Ocho locos?", "Iguala la carta de arriba de la pila por palo o por número. Los ochos son comodines: juégalos sobre cualquier carta y elige el siguiente palo. Si no puedes jugar, roba. Gana el primero en quedarse sin cartas."],
        ["¿Ocho locos es lo mismo que Uno?", "Uno es un juego de marca basado en Ocho locos. Aquí se juega con una baraja normal: elige las reglas de Acción para tener roba dos, saltos y cambios de sentido con el mismo espíritu."],
        ["¿Cuáles son las reglas de Mau Mau y Makao?", "Son las versiones alemana y polaca. En Mau Mau la jota es comodín, el 7 hace robar 2 al siguiente y el 8 le salta. En Makao los 2, los 3 y los reyes de corazones y picas hacen robar, el 4 hace esperar, la jota pide un número y el as cambia el palo."],
        ["¿Qué pasa si no aviso de mi última carta?", "Robas de castigo: 2 cartas, o 5 en Makao. Pulsa el botón antes de jugar tu penúltima carta."],
        ["¿Puedo jugar con amigos?", "Sí. Elige En línea y luego Jugar con un amigo y envía el enlace: hasta cuatro personas en una mesa, y los amigos de Hops ocupan los asientos libres. El anfitrión elige las reglas."],
        ["¿Es gratis?", "Sí. Juega gratis en el navegador del móvil, la tableta o el ordenador, sin descargas y sin cuenta."],
      ],
    },
    scala40: {
      intro:
        "Juega gratis a Scala 40 contra Hops: el rummy italiano para dos a cuatro jugadores con dos barajas y cuatro jokers. Abre con 40 puntos, añade a cualquier combinación de la mesa, cambia jokers por la carta real y cierra primero. A los 101 estás fuera, así que cada mano cuenta. Pulsa Enséñame para ver la mejor jugada, o juega en línea con amigos.",
      howTo: [
        "Cada jugador recibe 13 cartas de dos barajas más cuatro jokers. Una carta inicia el descarte.",
        "En tu turno roba del mazo o coge el descarte de arriba si puedes usarlo en el acto (para abrir, o en una combinación si ya abriste).",
        "Tu primera bajada debe valer 40 puntos o más de una vez: tríos o cuartetos de un número en palos distintos, o escaleras de 3+ cartas de un palo. El As es bajo o alto, nunca ambos (Q-K-A vale, K-A-2 no). As 11 (1 en A-2-3), figuras 10, el joker vale lo que sustituye.",
        "Una vez abierto, puedes añadir cartas a cualquier combinación de la mesa, incluso de tus rivales, bajar combinaciones nuevas y cambiar un joker por la carta real que sustituye (te quedas el joker).",
        "Termina el turno descartando. Vacía tu mano para cerrar. Los demás suman sus cartas (As 11, figuras 10, joker 25, 100 si nunca abrieron). A 101 estás fuera; gana el último en pie.",
      ],
      tips: [
        "Cuenta tus puntos antes de abrir: 40 es más fácil con un trío de cartas altas (tres Reyes son 30) más una escalera.",
        "No abras demasiado pronto con 40 justos: con más cartas podrás soltar más de golpe y cerrar antes.",
        "Guarda los jokers para escaleras y tríos que no puedas completar: valen 25 en contra si te los pillan.",
        "Coge el descarte cuando te permita abrir o completar una combinación; cogerlo solo para verlo no se puede.",
        "Cambia un joker de la mesa en cuanto tengas la carta real: te da un comodín.",
        "Tira pronto las cartas altas que no uses: Ases y Reyes en la mano salen caros.",
        "¿Aprendiendo? Pulsa Enséñame: Hops indica si robar o coger el descarte, con qué abrir y qué tirar. Las partidas con ayuda son práctica y no cuentan como victorias.",
      ],
      faq: [
        ["¿Cómo se juega a Scala 40?", "De dos a cuatro jugadores reciben 13 cartas de dos barajas más cuatro jokers. Robas o coges el descarte, bajas combinaciones (tríos de un número en palos distintos, o escaleras de un palo) y descartas. La primera bajada debe sumar 40 puntos. El primero en vaciar la mano gana la mano; los demás puntúan sus cartas y quien llega a 101 queda fuera."],
        ["¿Por qué se llama Scala 40?", "Scala significa escalera, y 40 son los puntos necesarios para abrir. Es un clásico rummy de Italia."],
        ["¿Puedo añadir a las combinaciones de mis rivales?", "Sí, una vez que has abierto puedes añadir cartas a cualquier combinación de la mesa, la haya bajado quien sea."],
        ["¿Qué hace un joker?", "Sustituye a cualquier carta, uno por combinación. Si tienes la carta real, puedes cambiarla por el joker y quedártelo."],
        ["¿Cómo se puntúa una mano?", "Quien cierra suma 0. Los demás suman sus cartas: As 11, 10 y figuras 10, el resto su valor, joker 25. Quien nunca abrió suma 100. A 101 estás fuera."],
      ],
    },
    pinochle: {
      intro:
        "Juega al Pinochle gratis online, el clásico juego de cartas por parejas de Estados Unidos con una baraja de 48 cartas. Tú y tu pareja Shelly contra Hops y Pip. Puja lo que hará tu pareja, elige el triunfo, canta tus combinaciones y gana las bazas con ases, dieces y reyes. Elige Fácil, Medio o Difícil, aprende con «Enséñame» o juega al Pinochle online con hasta tres amigos.",
      howTo: [
        "48 cartas: dos de cada 9, J, Q, K, 10 y A de cada palo, 12 por jugador. Orden: A, 10, K, Q, J, 9. Tu pareja está enfrente.",
        "Puja lo que hará tu pareja con cantos y bazas. Se empieza en 250 y se sube de 10 en 10; quien pasa ya no vuelve a pujar.",
        "Quien gana la subasta elige el triunfo y todos muestran sus cantos, como la escalera (150), cuatro ases (100) o el pinochle, Q♠ J♦ (40).",
        "Sigue el palo y supera la carta que va ganando si puedes. Sin cartas del palo, tienes que fallar con triunfo.",
        "Ases, dieces y reyes de las bazas valen 10, la última baza 10 más. Llega a tu puja con cantos y puntos o la pierdes. Gana la primera pareja a 1500.",
      ],
      tips: [
        "Cuenta antes de pujar: tus cantos con tu mejor palo de triunfo, unos 100 a 150 de las bazas y un poco por los cantos de tu pareja.",
        "Un palo de triunfo largo con ases vale más de lo que parece: saca primero los triunfos rivales y tus ases y dieces quedarán a salvo.",
        "Juega pronto los ases de los otros palos, antes de que los rivales se queden sin ese palo y los fallen.",
        "Cuando tu pareja tenga la baza segura, echa puntos: un rey o un diez son 10 más para ustedes. Si ganan los rivales, juega un 9, una jota o una dama.",
        "Hay que superar la carta ganadora, así que salir con una carta baja obliga a los siguientes a gastar sus cartas altas.",
        "Recuerda los cantos que viste: esas cartas siguen en sus manos. Quien cantó cuatro ases tiene un as de cada palo.",
        "¿Aprendiendo? Pulsa «Enséñame»: Hops te sugiere una puja, el triunfo o la carta y te dice por qué. Las partidas con ayuda cuentan como práctica, no como victorias.",
      ],
      faq: [
        ["¿Cómo se juega al Pinochle?", "Cuatro jugadores en dos parejas reciben 12 cartas de una baraja de 48. Pujan lo que hará su pareja, quien gana elige el triunfo, todos muestran sus cantos y se juegan 12 bazas: sigue el palo, supera la carta ganadora si puedes y falla con triunfo si no tienes el palo. Ases, dieces y reyes valen 10. La pareja que pujó debe llegar a su puja con cantos más puntos, o la pierde."],
        ["¿Cuántas cartas tiene una baraja de Pinochle?", "48: dos de cada 9, jota, dama, rey, 10 y as de los cuatro palos. En el Pinochle el 10 va por encima del rey, justo debajo del as."],
        ["¿Qué es un pinochle en el juego?", "La dama de picas junto con la jota de diamantes, que vale 40 puntos de cantos. Las dos damas de picas con las dos jotas de diamantes forman un pinochle doble, que vale 300."],
        ["¿Cuánto vale cada canto en el Pinochle?", "Escalera (A, 10, K, Q, J de triunfo) 150; cuatro ases (uno de cada palo) 100, ocho ases 1000; cuatro reyes 80; cuatro damas 60; cuatro jotas 40; pinochle 40, doble 300; matrimonio real (K y Q de triunfo) 40; matrimonio (K y Q de otro palo) 20; dix (9 de triunfo) 10."],
        ["¿Qué pasa si no cumples la puja?", "Si los cantos más los puntos de bazas de la pareja que pujó no llegan a la puja, no se anota nada en esa mano y se le resta la puja."],
        ["¿Hay que jugar una carta más alta en el Pinochle?", "Sí. Si puedes seguir el palo, tienes que superar la carta que va ganando cuando puedas, aunque sea la de tu pareja. Si no tienes el palo debes fallar con triunfo, y montar si puedes."],
        ["¿Puedo jugar al Pinochle online con amigos?", "Sí. Elige En línea y luego Jugar con un amigo, elige 2, 3 o 4 jugadores y envía el enlace. Las parejas se sientan enfrente, Hops y sus amigos ocupan los asientos libres y la mesa comprueba cada puja y carta. Online se juega a 1000."],
        ["¿El Pinochle es gratis?", "Sí. Juega gratis en el navegador del móvil, tableta u ordenador, sin descargas ni cuenta. Tu partida se guarda si la dejas a medias."],
      ],
    },
  },
};

export default es;
