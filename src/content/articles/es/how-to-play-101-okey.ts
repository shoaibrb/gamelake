import type { TranslatedArticle } from "../types";

// Every game's how-to-play guide in every language (Shoaib, 23 Nov 2026).
const article: TranslatedArticle = {
  source: "how-to-play-101-okey",
  slug: "como-jugar-101-okey",
  game: "okey101",
  title: "Cómo jugar al 101 Okey: reglas, apertura y puntos",
  seoTitle: "Cómo jugar al 101 Okey: reglas y puntos | GameLake",
  description: "Reglas del 101 Okey: las 106 fichas y el okey, robar y descartar, escaleras, grupos y parejas, abrir con 101 puntos, añadir a la mesa, castigos y puntos.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "El 101 Okey es un juego turco de fichas para **cuatro jugadores** con **106 fichas**. Cada uno recibe **21 fichas** (quien empieza, 22). En tu turno **robas**, bajas combinaciones a la mesa si puedes y **descartas una**. **Abres** bajando en un turno escaleras y grupos de **101 puntos o más**, o **cinco parejas**; después puedes añadir a cualquier combinación de la mesa. Quien baja todo primero gana la mano, y gana la partida el **total más bajo**.",
  sections: [
    {
      heading: "Las fichas y el okey",
      blocks: [
        {
          type: "p",
          text: "Se juega con un juego de Okey normal: **106 fichas**, del **1 al 13** en rojo, amarillo, azul y negro, **dos de cada**, y **dos comodines falsos**. Una ficha se pone boca arriba como **indicador**; la siguiente de su color es el **okey**, y sus dos copias son comodines. Los comodines falsos valen como la ficha del okey.",
        },
        {
          type: "ul",
          items: [
            "Quien empieza recibe **22 fichas**, los demás **21**; quedan unas veinte en el centro.",
            "El juego va hacia la derecha. Quien empieza baja combinaciones (si puede) y descarta sin robar.",
            "[Juega al 101 Okey](/es/juegos/101-okey/) gratis online, solo o en parejas.",
          ],
        },
      ],
    },
    {
      heading: "Un turno",
      blocks: [
        {
          type: "p",
          text: "Cada turno tiene tres pasos: robar una ficha, bajar combinaciones si quieres y puedes, y descartar una ficha al jugador de tu derecha.",
        },
        {
          type: "ul",
          items: [
            "**Roba** del centro, o toma la ficha que acaba de descartar el jugador de tu izquierda. Solo puedes tomarla si **la usas en la mesa ese turno**.",
            "**Baja** combinaciones o añade fichas a la mesa (si ya abriste).",
            "**Descarta** una ficha. Todo turno termina con un descarte.",
          ],
        },
      ],
    },
    {
      heading: "Escaleras, grupos y parejas",
      blocks: [
        {
          type: "ul",
          items: [
            "Una **escalera** son tres o más fichas seguidas del mismo color, como rojo 4-5-6-7. El **1 solo va abajo**: 12-13-1 no vale.",
            "Un **grupo** son tres o cuatro fichas del mismo número en colores distintos.",
            "Una **pareja** son dos fichas iguales. Solo cuentan si abres con parejas.",
            "Un comodín puede ocupar cualquier lugar de una escalera o un grupo.",
          ],
        },
      ],
    },
    {
      heading: "Abrir con 101",
      blocks: [
        {
          type: "p",
          text: "Antes de tocar la mesa tienes que **abrir**: en un turno, baja escaleras y grupos cuyos números sumen **101 o más** (el comodín vale la ficha que sustituye), o **cinco parejas**, y entonces juegas con parejas toda la mano.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Escalera · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Grupo · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Escalera · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "Una apertura de tres combinaciones: rojo 10-11-12-13 (46 puntos), un grupo de 12 negro, azul y amarillo (36) y azul 7, el okey y azul 9, donde el okey hace de azul 8 (24). En total, 106 puntos.",
          caption: "Tres combinaciones que suman 106: basta para abrir. El okey (aquí el amarillo 13) sustituye al azul 8.",
        },
        {
          type: "ul",
          items: [
            "Los puntos son los números de las fichas: un grupo de 13 vale 39; la escalera 1-2-3, solo 6.",
            "Si puedes bajar **todas tus fichas menos una** en un solo turno, puedes abrir con menos de 101. Terminar así (elden) puntúa doble.",
            "En el juego, toca las fichas y Bajar para llevarlas a la bandeja; toca Abrir cuando marque 101.",
          ],
        },
      ],
    },
    {
      heading: "Después de abrir",
      blocks: [
        {
          type: "ul",
          items: [
            "Baja más combinaciones de tu tipo en los turnos siguientes.",
            "**Añade** fichas a cualquier escalera o grupo de la mesa, tuyo o ajeno.",
            "Nadie añade a las parejas, y un comodín en la mesa no se mueve.",
            "Guarda una ficha para descartar: terminas bajando todo menos una y descartando la última.",
          ],
        },
      ],
    },
    {
      heading: "Castigos y puntos",
      blocks: [
        {
          type: "p",
          text: "Se puntúa como en el golf: **menos es mejor**. Cada mano se suma a tu total y gana el total más bajo.",
        },
        {
          type: "ul",
          items: [
            "Quien gana la mano se anota **−101**.",
            "Los demás suman **los números que les quedan**; un comodín sobrante vale **101**. Quien **no abrió** se anota **202**.",
            "Terminar descartando el **okey**, o tras abrir con **parejas**, lo duplica todo (las dos cosas: cuatro veces).",
            "**Elden** (todo en un turno): −202 para el ganador, 404 para los demás.",
            "**Castigo de 101**: descartar un comodín o una ficha que encaja en la mesa.",
            "Si se acaba el centro, nadie gana la mano: cada uno suma lo que tiene, 202 si no abrió.",
          ],
        },
      ],
    },
    {
      heading: "En parejas (eşli)",
      blocks: [
        {
          type: "p",
          text: "En parejas, los que se sientan frente a frente forman equipo: Pip y tú contra Hops y Shelly. Cada uno puntúa como siempre, la pareja del ganador se anota **0** esa mano y gana el equipo con menor total.",
        },
      ],
    },
    {
      heading: "Consejos",
      blocks: [
        {
          type: "ul",
          items: [
            "**Cuenta antes de abrir**: ordena tu atril en combinaciones y súmalas.",
            "**Las fichas altas abren antes**, pero son las que más cuestan si te quedan.",
            "**Guarda el okey** para la apertura y nunca lo descartes: son 101 puntos.",
            "**Mira la mesa antes de descartar**: una ficha que encaja es un regalo de 101.",
            "**Las parejas son una apuesta**: abren rápido, pero lo que te quede cuenta doble.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["¿Cuántas fichas se reparten en el 101 Okey?", "21 a cada uno y 22 a quien empieza, que baja combinaciones si puede y descarta sin robar."],
    ["¿Se puede abrir con menos de 101 puntos?", "Solo si bajas todas tus fichas menos una en el mismo turno y terminas (elden). Si no, necesitas 101 puntos o cinco parejas."],
    ["¿Puedo tomar la ficha que descartó mi vecino?", "Sí, la que acaba de descartar el jugador de tu izquierda, pero solo si la usas en la mesa ese mismo turno."],
    ["¿El 101 es lo mismo que el Okey?", "No. En el Okey normal terminas con 14 fichas ordenadas en el atril y no bajas nada. En el 101 abres en la mesa, añades a las combinaciones y puntúas lo que te queda."],
  ],
};

export default article;
