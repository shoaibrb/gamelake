import type { HubText } from "../types";

/** solitaire hub, es (1048 words of copy). */
const text: HubText = {
  ...{
  "lead": "Klondike, Spider, FreeCell y unos cuantos rápidos para una pausa corta. Una partida nueva cada día.",
  "chips": [
    "Todos",
    "Clásicos",
    "Partidas largas",
    "Partidas rápidas",
    "Partida del día"
  ],
  "card": {
    "h2": "Las partidas de hoy",
    "sub": "Las mismas cartas para todos hoy. Juégalas todas para alargar tu racha",
    "clock": "Nuevas partidas en"
  },
  "special": [
    {
      "h2": "Elige la dificultad",
      "items": [
        {
          "name": "Solitario, de una en una",
          "line": "Fácil, una carta cada vez"
        },
        {
          "name": "Solitario, de tres en tres",
          "line": "Como se jugaba siempre"
        },
        {
          "name": "Spider, 1 palo",
          "line": "Para empezar con calma"
        },
        {
          "name": "Spider, 2 palos",
          "line": "Donde se queda casi todo el mundo"
        },
        {
          "name": "Spider, 4 palos",
          "line": "La prueba de verdad"
        },
        {
          "name": "FreeCell",
          "line": "Casi todas las partidas se pueden ganar"
        }
      ]
    }
  ],
  "moreH2": "Más para los que juegan a las cartas",
  "guidesH2": "Guías de solitario"
},
  md: `# Juegos de solitario gratis para jugar online

El solitario es el juego de cartas al que juegas tú solo, y hay más de uno. Aquí están todos los nuestros: el Klondike de toda la vida, Spider para cuando tienes tiempo, FreeCell para cuando te apetece pensar y unos cuantos rápidos para una pausa corta. Son gratis, no hay nada que descargar y funcionan en el navegador del móvil o del ordenador.

## Klondike, el clásico

Cuando la mayoría de la gente dice solitario, se refiere al Klondike, y ese es nuestro [[solitaire]]. Tienes siete columnas, la primera carta de cada una boca arriba y el resto boca abajo. Se baja alternando colores, roja sobre negra sobre roja, y puedes mover escaleras enteras de una columna a otra. Cada as sube a las fundaciones, y desde ahí construyes cada palo del as al rey. Si llevas las 52 cartas a casa, has ganado.

En Fácil vas sacando del mazo carta a carta. En Medio y Difícil salen de tres en tres, como se jugaba siempre, y eso hace que cueste más pasar el mazo. Si así es como aprendiste, tienes una página que se abre directamente en el [solitario de tres en tres](#solitaire-turn-3).

## Spider, el largo

[[spider]] usa dos barajas y diez columnas. En lugar de mandar las cartas a las fundaciones de una en una, construyes un palo entero en una columna, del rey al as, y se retira solo de la mesa. Hazlo ocho veces y habrás ganado.

Lo difícil que sea depende de los palos. El [Spider de 1 palo](#spider-1-suit) es una partida tranquila en la que cualquier carta va sobre cualquier otra un punto más alta. Con dos palos, la partida de nivel Medio, es donde se queda casi todo el mundo. Y el [Spider de 4 palos](#spider-4-suits) es la prueba de verdad: puede llevarte una hora y vas a necesitar cada columna vacía que consigas.

## FreeCell, el de pensar

[[freecell]] reparte todas las cartas boca arriba desde el principio, así que en lo que ves no hay suerte. Tienes cuatro celdas libres para aparcar una carta mientras trabajas y cuatro fundaciones que ir subiendo. Casi todas las partidas se pueden ganar, lo que lo convierte en el solitario más justo que hay. Si pierdes, fue por un movimiento tuyo, y la próxima vez lo verás venir.

## Solitarios rápidos para una pausa corta

¿No tienes mucho tiempo? Estos tres se juegan en pocos minutos.

[[pyramid]] coloca las cartas en un triángulo. Quita parejas que sumen 13 (la reina vale 12, la jota 11 y el rey se va solo) y despeja la pirámide hasta abajo.

[[tripeaks]] tiene tres picos de cartas. Coge cualquier carta que sea uno más o uno menos que la del montón y mantén la racha todo lo que puedas. Las rachas largas son las que ganan.

[[golf]] funciona como TriPeaks, pero las cartas están boca arriba en siete columnas de cinco. En Fácil, el rey y el as cuentan como vecinos; en Difícil, un rey corta la racha en seco. Es corto, y más difícil de lo que parece.

## Mahjong, la versión con fichas

[[mahjong]] no es un juego de cartas, pero se juega solo y la idea es la misma: despejar la mesa pareja a pareja. Elige dos fichas libres iguales y desaparecen. Una ficha está libre cuando no tiene nada encima y uno de sus lados está despejado. El nuestro está pintado como porcelana azul y blanca.

## Una partida nueva cada día

Todos los solitarios de aquí tienen partida del día. A medianoche todo el mundo recibe las mismas cartas, así que puedes jugar la de hoy y luego comparar tu tiempo y tus movimientos con un amigo. Juega cada día y tu racha crecerá. Nuestra página de [puzles diarios](@daily) los tiene todos juntos.

## ¿Atascado? Pregúntale a Hops

Cuando no veas ningún movimiento, toca a Hops y te enseñará el mejor y te dirá por qué. Está para ayudarte a aprender, así que empezarás a ver esos movimientos tú solo. Y si te equivocas, Deshacer lo arregla.

## ¿Por qué solitario empezar?

- Solo quieres jugar a las cartas: [[solitaire]] en Fácil.
- Tienes media hora y un café: [[spider]] con dos palos.
- Te gustan los juegos que se pueden ganar pensando lo suficiente: [[freecell]].
- Cinco minutos en el autobús: [[tripeaks]] o [[pyramid]].
- Prefieres fichas a cartas: [[mahjong]].

## Algunos consejos

**Klondike:** da la vuelta primero a las cartas boca abajo. Un movimiento que libera una casi siempre es mejor que uno que solo mueve cartas de sitio.

**Klondike:** no tengas prisa por llenar una columna vacía con cualquier carta. Guárdala para un rey, a ser posible uno con una buena escalera debajo.

**Spider:** construye en el mismo palo siempre que puedas. Las escaleras de palos mezclados parecen avances, pero no puedes moverlas de una vez.

**FreeCell:** cada celda libre que ocupas complica el siguiente movimiento. Piensa unos cuantos movimientos por delante antes de aparcar una carta.

**TriPeaks:** cuando puedas elegir, coge la carta que destapa otra boca abajo. Más cartas a la vista significan rachas más largas.

## Lo que la gente pregunta

**¿Estos solitarios son gratis?**
Sí. Todos se pueden jugar gratis y no necesitas cuenta. Créate una si quieres guardar tus mejores tiempos y rachas en todos tus dispositivos.

**¿Qué diferencia hay entre el solitario, el Spider y el FreeCell?**
El solitario (Klondike) tiene cartas ocultas y una sola baraja. El Spider usa dos barajas y construyes palos enteros en las columnas. El FreeCell enseña todas las cartas desde el principio y te da cuatro celdas para aparcar cartas, así que es casi todo habilidad.

**¿Cuál es el solitario más difícil?**
El Spider de cuatro palos es el que más se tarda en ganar. El Klondike sacando de tres en tres es el más difícil de ganar sin más, porque algunas partidas sencillamente no tienen solución.

**¿Se puede ganar cualquier partida de solitario?**
No todas las de Klondike. El FreeCell es la excepción: casi todas sus partidas se pueden ganar con los movimientos adecuados.

**¿Funciona el solitario en el móvil?**
Sí. Toca una carta para mandarla al mejor sitio, o arrástrala a donde quieras. Todos los juegos funcionan con el dedo igual que con el ratón.`,
};
export default text;
