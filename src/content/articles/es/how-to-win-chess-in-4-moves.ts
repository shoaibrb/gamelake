import type { TranslatedArticle } from "../types";
import { START_POSITION } from "../en/how-to-set-up-a-chess-board";

/** Replace pieces in the start position: moves like ["Pe2", "Pe4"]. */
function after(moves: [string, string][], removed: string[] = []) {
  let pos = START_POSITION.filter((p) => !removed.includes(p));
  for (const [from, to] of moves) pos = pos.map((p) => (p === from ? to : p));
  return pos;
}

const afterQh5 = after([
  ["Pe2", "Pe4"],
  ["pe7", "pe5"],
  ["Bf1", "Bc4"],
  ["nb8", "nc6"],
  ["Qd1", "Qh5"],
]);

const mate = after(
  [
    ["Pe2", "Pe4"],
    ["pe7", "pe5"],
    ["Bf1", "Bc4"],
    ["nb8", "nc6"],
    ["Qd1", "Qf7"],
    ["ng8", "nf6"],
  ],
  ["pf7"],
);

const defended = after([
  ["Pe2", "Pe4"],
  ["pe7", "pe5"],
  ["Bf1", "Bc4"],
  ["nb8", "nc6"],
  ["Qd1", "Qh5"],
  ["pg7", "pg6"],
]);

const article: TranslatedArticle = {
  source: "how-to-win-chess-in-4-moves",
  slug: "mate-del-pastor",
  game: "chess",
  title: "Mate del pastor: cómo ganar al ajedrez en 4 movimientos (y cómo evitarlo)",
  seoTitle: "Mate del pastor: jaque mate en 4 movimientos | GameLake",
  description:
    "El mate del pastor paso a paso: los cuatro movimientos, por qué f7 es el punto débil, cómo defenderlo con una jugada y qué gana de verdad las partidas.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "El jaque mate en 4 movimientos se llama **mate del pastor**: 1. e4 e5 2. Ac4 Cc6 3. Dh5 Cf6?? 4. Dxf7#. La dama y el alfil blancos apuntan los dos a f7, la casilla que solo protege el rey negro. Solo funciona si tu rival no ve la amenaza; para defenderse basta una jugada, como 3...g6 o 3...De7.",
  sections: [
    {
      heading: "Los cuatro movimientos, paso a paso",
      blocks: [
        {
          type: "p",
          text: "Las jugadas de ajedrez se escriben con la letra de la pieza (R rey, D dama, T torre, A alfil, C caballo, y nada para el peón) y la casilla a la que va. La \"x\" indica una captura y \"#\" significa jaque mate. Si es nuevo para ti, los nombres de las casillas están explicados en [cómo colocar las piezas de ajedrez](/es/guias/como-colocar-piezas-ajedrez/).",
        },
        {
          type: "ol",
          items: [
            "**1. e4 e5.** Los dos bandos avanzan dos casillas el peón del rey. Así se abre una diagonal para el alfil blanco y un camino para la dama.",
            "**2. Ac4 Cc6.** El alfil blanco va a c4, desde donde apunta directamente a f7. Las negras desarrollan un caballo.",
            "**3. Dh5 Cf6??** La dama blanca sale a h5. Ahora la dama y el alfil atacan los dos f7, y la dama además vigila el peón de e5. Las negras atacan a la dama con el caballo, pero eso no hace nada por f7. Este es el error que pierde.",
            "**4. Dxf7#.** La dama captura el peón de f7 dando jaque. El alfil de c4 la protege, así que el rey no puede comérsela, y no tiene ninguna casilla segura. Jaque mate.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: afterQh5,
            arrows: [
              ["h5", "f7"],
              ["c4", "f7"],
            ],
            captures: ["f7"],
          },
          alt: "Posición después de 1. e4 e5 2. Ac4 Cc6 3. Dh5. Unas flechas muestran que la dama blanca de h5 y el alfil blanco de c4 apuntan los dos al peón negro de f7.",
          caption:
            "Tras 3. Dh5: la dama y el alfil apuntan los dos a f7 (marcado). Las negras tienen que defenderlo ya.",
        },
        {
          type: "diagram",
          diagram: { kind: "chess", position: mate, highlight: ["f7", "e8"] },
          alt: "Posición final del mate del pastor. La dama blanca en f7, protegida por el alfil de c4, da jaque al rey negro de e8. El rey no puede capturar la dama ni ir a una casilla segura: jaque mate.",
          caption:
            "4. Dxf7#. El rey no puede comerse la dama (la protege el alfil de c4) y d7, d8 y f8 están ocupadas por sus propias piezas.",
        },
      ],
    },
    {
      heading: "Por qué el objetivo es f7",
      blocks: [
        {
          type: "p",
          text: "Al principio de la partida, el peón de f7 (f2 para las blancas) es el punto más débil de la posición. Todos los demás peones de la segunda fila están defendidos por al menos una pieza además del rey, pero f7 lo protege **solo el rey**. Dos atacantes contra un defensor significa que el peón cae, y cuando cae con jaque justo al lado del rey, a menudo no hay escapatoria porque el rey está encerrado por sus propias piezas.",
        },
        {
          type: "p",
          text: "La misma idea aparece con la dama en f3 en lugar de h5 (1. e4 e5 2. Ac4 Ac5 3. Df3, amenazando Dxf7#). La respuesta es la misma: cubre f7 o corta la línea, por ejemplo con 3...Cf6.",
        },
      ],
    },
    {
      heading: "Cómo evitar el jaque mate en 4 movimientos",
      blocks: [
        {
          type: "p",
          text: "Defenderse es fácil en cuanto lo buscas. Después de 1. e4 e5 2. Ac4 Cc6 3. Dh5, cualquiera de estas jugadas deja a las negras a salvo:",
        },
        {
          type: "ul",
          items: [
            "**3...g6.** El peón corta la diagonal de la dama hacia f7 y la ataca, así que tiene que moverse otra vez. Si va a f3 para renovar la amenaza, 4...Cf6 también tapa esa línea.",
            "**3...De7.** La dama defiende a la vez f7 y el peón de e5. Es una jugada sólida, aunque bloquea un rato al alfil de f8.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: defended,
            highlight: ["g6"],
            captures: ["h5"],
          },
          alt: "Posición después de 3...g6. El peón negro de g6 corta el camino de la dama hacia f7 y ataca a la dama blanca de h5.",
          caption:
            "3...g6 cierra la diagonal de h5 a f7 y ataca a la dama (marcada). Las blancas tienen que gastar otro movimiento en ella.",
        },
        {
          type: "tip",
          text: "Cuidado con 3...g6 si tu peón de e5 no está defendido (por ejemplo, después de 2...Ac5 en lugar de 2...Cc6). Entonces Dxe5+ gana un peón dando jaque y además ataca la torre de h8. Con el caballo en c6 defendiendo e5, g6 está bien.",
        },
        {
          type: "p",
          text: "La costumbre que evita esta y muchas otras trampas: **después de cada jugada de tu rival, pregúntate qué ataca.** Cuando una dama y un alfil apuntan a la misma casilla cerca de tu rey, cuenta atacantes y defensores antes de hacer nada más.",
        },
      ],
    },
    {
      heading: "¿El mate del pastor es una buena forma de ganar?",
      blocks: [
        {
          type: "p",
          text: "Contra principiantes totales funciona sorprendentemente a menudo, y por eso vale la pena conocerlo. Contra alguien que se defiende bien sale caro: la dama que salió tan pronto acaba perseguida mientras las negras desarrollan piezas ganando tiempos, y las blancas se quedan atrasadas en el desarrollo. Úsalo como lección de qué hay que defender, no como tu plan principal.",
        },
        {
          type: "p",
          text: "Como dato curioso, el jaque mate más rápido posible es el **mate del loco**, en dos movimientos: 1. f3 e5 2. g4 Dh4#. Solo ocurre si las blancas debilitan la diagonal de su rey con dos malas jugadas de peón.",
        },
      ],
    },
    {
      heading: "Lo que de verdad gana las partidas de ajedrez",
      blocks: [
        {
          type: "p",
          text: "Los mates rápidos son divertidos, pero la mayoría de partidas entre principiantes se deciden por cosas más sencillas:",
        },
        {
          type: "ol",
          items: [
            "**No regales piezas.** Antes de cada movimiento, comprueba si la pieza que mueves, o alguna pieza que estaba protegiendo, se puede capturar gratis.",
            "**Busca jaques, capturas y amenazas** de los dos bandos, en cada jugada.",
            "**Controla el centro** con peones en e4/d4 (e5/d5 con negras) y saca pronto los caballos y los alfiles.",
            "**Enroca pronto** para sacar al rey del centro (mira [el enroque, explicado](/es/guias/enroque-captura-al-paso-ahogado/)).",
            "**Cambia piezas cuando vayas por delante.** Si tienes más material, cambiar piezas hace valer tu ventaja y el final se vuelve más fácil de ganar.",
          ],
        },
        {
          type: "p",
          text: "Puedes probar el mate del pastor contra Hops en Fácil y luego ver cómo lo castigan los bots de Medio y Difícil. En Fácil y Medio tienes Deshacer, así que también puedes volver atrás y practicar la defensa.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo se llama el jaque mate en 4 movimientos?",
      "Mate del pastor. Las jugadas son 1. e4 e5 2. Ac4 Cc6 3. Dh5 Cf6 4. Dxf7#, con la dama y el alfil atacando f7.",
    ],
    [
      "¿Cómo se evita el mate del pastor?",
      "Defiende f7 o corta el ataque antes de que la dama capture. Después de 3. Dh5, las jugadas 3...g6 o 3...De7 lo evitan.",
    ],
    [
      "¿Cuál es el jaque mate más rápido del ajedrez?",
      "El mate del loco, en dos movimientos: 1. f3 e5 2. g4 Dh4#. Hace falta que las blancas hagan dos jugadas de peón que debiliten a su rey.",
    ],
    [
      "¿El mate del pastor funciona contra buenos jugadores?",
      "No. Un jugador que ve la amenaza la defiende en una jugada, y entonces la salida temprana de la dama les cuesta tiempo a las blancas.",
    ],
    [
      "¿Las negras también pueden dar el mate del pastor?",
      "Sí, la misma idea funciona contra f2 si las blancas no la ven, aunque las negras van un movimiento por detrás, así que es todavía más fácil de evitar.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "castling-en-passant-stalemate",
    "how-to-set-up-a-chess-board",
  ],
};

export default article;
