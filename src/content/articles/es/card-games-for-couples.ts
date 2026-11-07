import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "card-games-for-couples",
  slug: "juegos-de-cartas-para-parejas",
  game: "cribbage",
  title: "Juegos de cartas para parejas: 6 juegos geniales para dos",
  seoTitle: "Juegos de cartas para parejas: los mejores | GameLake",
  description:
    "Los mejores juegos de cartas para parejas: Cribbage, Truco, Juego de Memoria, Corazones, Spades y Pinochle. Cómo se juega cada uno a dos y en línea.",
  published: "2026-11-07",
  updated: "2026-11-07",
  answer:
    "El mejor juego de cartas para parejas es el **Cribbage**: se creó para dos jugadores, una partida dura unos 15 minutos y el liderato cambia de manos todo el rato. Si buscas algo más ligero, prueba el **Juego de Memoria**; para faroles y piques, el **Truco**. Todos son gratis para [jugar juntos en línea](/es/juegos-para-parejas/), en el mismo sofá o a distancia.",
  sections: [
    {
      heading: "Elecciones rápidas",
      blocks: [
        {
          type: "table",
          head: ["Juego", "Ideal para", "Duración", "Se aprende en"],
          rows: [
            ["[Cribbage](/es/juegos/cribbage/)", "Una velada clásica para dos", "15 min", "10 minutos"],
            ["[Truco](/es/juegos/truco/)", "Faroles y pullas", "10 min", "15 minutos"],
            ["[Juego de Memoria](/es/juegos/juego-de-memoria/)", "Una partida tranquila, sin estrés", "5 min", "1 minuto"],
            ["[Corazones](/es/juegos/juego-corazones/)", "Parejas a las que les gusta una pequeña venganza", "15 min", "5 minutos"],
            ["[Spades](/es/juegos/spades/)", "Apostar y planificar", "20 min", "10 minutos"],
            ["[Pinochle](/es/juegos/pinochle/)", "Fans de las cartas que buscan profundidad", "20 min", "20 minutos"],
          ],
          caption: "Los seis son gratis en GameLake, sin descargas y sin registro.",
        },
      ],
    },
    {
      heading: "1. Cribbage: el clásico juego de cartas para dos",
      blocks: [
        {
          type: "p",
          text: "El cribbage es el juego de cartas que más se recomienda a las parejas, y con razón: la versión estándar es **exactamente para dos jugadores**. Cada uno recibe seis cartas y echa dos a la **cuna**, una mano extra para quien reparte. Después se juegan cartas por turnos, sumando puntos por quinces, parejas y escaleras, y al final se cuentan las manos. Gana el primero en llegar a **121**.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["5♣"] }, { up: ["J♦"] }, { up: ["Q♠"] }, { up: ["5♠"] }], ring: ["c4"], note: "Mano de cuatro + carta de corte (marcada)" },
          alt: "Una mano de cribbage: 5 de corazones, 5 de tréboles, J de diamantes y Q de picas, con el 5 de picas descubierto como carta de corte, marcado.",
          caption: "Tres 5 y dos figuras con el 5♠ de corte dan muchos quinces: esta mano vale 20.",
        },
        {
          type: "p",
          text: "Por qué funciona en pareja: el marcador va y viene, así que nadie queda descartado hasta el final, y el recuento («quince dos, quince cuatro…») se convierte en un pequeño ritual compartido. En línea, el recuento se hace solo. ¿Es tu primera vez? Empieza por [cómo jugar al cribbage](/es/guias/como-jugar-cribbage/).",
        },
      ],
    },
    {
      heading: "2. Truco: para parejas a las que les encanta el farol",
      blocks: [
        {
          type: "p",
          text: "El truco es el juego de cartas de Argentina, Uruguay y el sur de Brasil, y gira en torno a **pillarle el farol al otro**. Cada mano son solo tres cartas, pero puedes subir la apuesta en cualquier momento cantando «truco», y el otro jugador tiene que aceptar, volver a subir o retirarse. Es rápido, ruidoso y perfecto para picarse con cariño.",
        },
        {
          type: "tip",
          text: "Juega primero unas cuantas partidas a 15 puntos. Cuando los dos sepan cuándo cantar truco, pasen a la partida completa a 30.",
        },
      ],
    },
    {
      heading: "3. Juego de Memoria: el más tranquilo",
      blocks: [
        {
          type: "p",
          text: "Si quieres un juego que vaya más de estar juntos que de ganar, pongan las cartas boca abajo y **busquen parejas por turnos**. Si encuentras una pareja, vuelves a jugar. Una ronda dura unos cinco minutos, cualquiera puede jugar y es fácil charlar mientras tanto.",
        },
      ],
    },
    {
      heading: "4. Corazones y Spades a dos jugadores",
      blocks: [
        {
          type: "p",
          text: "Corazones y Spades son juegos de bazas para cuatro, pero funcionan en pareja en línea: **siéntense en la misma mesa y el ordenador ocupa los asientos libres**. En [Corazones](/es/juegos/juego-corazones/) intentas no llevarte corazones ni la reina de picas, salvo que vayas a por todos y «tires la luna». En [Spades](/es/juegos/spades/) apuestas cuántas bazas vas a ganar, y las picas siempre ganan a los demás palos.",
        },
        {
          type: "ul",
          items: [
            "**Corazones** va genial a las parejas a las que les gusta una pequeña venganza: pasarse tres cartas malas es la mitad de la diversión.",
            "**Spades** va genial a las parejas a las que les gusta planificar: una buena apuesta importa más que unas buenas cartas.",
          ],
        },
      ],
    },
    {
      heading: "5. Pinochle: para cuando buscas profundidad",
      blocks: [
        {
          type: "p",
          text: "El pinochle usa una baraja especial de 48 cartas con dos de cada carta del 9 al as. Se puntúa con los **cantos** (enseñar combinaciones como una escalera de triunfo o cuatro reyes) y luego ganando bazas. Cuesta más de aprender que los demás, y precisamente por eso a algunas parejas les encanta: siempre hay algo en lo que mejorar. La [guía del pinochle](/es/guias/como-jugar-pinochle/) explica las reglas paso a paso.",
        },
      ],
    },
    {
      heading: "Cómo jugar juntos a las cartas en línea",
      blocks: [
        {
          type: "ol",
          items: [
            "Abre el juego y elige **En línea**.",
            "Crea una mesa y mándale a tu pareja el enlace o el código de la mesa (6 letras y números).",
            "Lo abre en su móvil o en su ordenador y entra al momento. Ninguno de los dos necesita cuenta.",
          ],
        },
        {
          type: "p",
          text: "Funciona igual tanto si están en el mismo sofá como en países distintos. Para más ideas para dos, además de las cartas, mira nuestra lista completa de [juegos para parejas](/es/juegos-para-parejas/).",
        },
      ],
    },
  ],
  faq: [
    ["¿Cuál es el mejor juego de cartas para 2 personas?", "El cribbage es el clásico juego de cartas para dos: se diseñó para dos jugadores, las partidas son cortas y el liderato cambia a menudo. Para faroles y piques, el truco es una gran segunda opción."],
    ["¿A qué juegos de cartas pueden jugar las parejas en línea gratis?", "En GameLake pueden jugar juntos en línea y gratis al Cribbage, Truco, Juego de Memoria, Corazones, Spades y Pinochle, sin descargas y sin registro. Uno crea una mesa y le manda el enlace al otro."],
    ["¿Se puede jugar a Corazones con 2 jugadores?", "La versión estándar es para cuatro. En línea, dos personas pueden sentarse en una mesa y el ordenador juega en los otros dos asientos, así que la partida funciona igual."],
    ["¿Qué juego de cartas es fácil para parejas?", "El Juego de Memoria es el más fácil: levanta dos cartas y, si son iguales, te las quedas. Si quieres un juego de cartas de verdad que se aprenda rápido, prueba Corazones."],
    ["¿Hay juegos de cartas para parejas a distancia?", "Sí. Todos estos juegos se pueden jugar en línea: crea una mesa, mándale el enlace a tu pareja y jueguen desde ciudades o países distintos."],
  ],
  related: ["how-to-play-cribbage", "how-to-play-truco", "how-to-play-hearts", "how-to-play-pinochle"],
};

export default article;
