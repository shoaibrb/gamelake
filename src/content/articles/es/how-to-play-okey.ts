import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-okey",
  slug: "como-jugar-okey",
  game: "okey",
  title: "Cómo jugar al Okey: reglas del juego de fichas turco",
  seoTitle: "Cómo jugar al Okey: reglas, okey y puntos | GameLake",
  description:
    "Reglas del Okey para principiantes: las 106 fichas, el indicador y el okey comodín, el reparto, tomar y tirar, escaleras, grupos, parejas y puntuación.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "El Okey es un juego de fichas turco para **cuatro jugadores** con **106 fichas**: los números del 1 al 13 en cuatro colores, dos de cada, más dos falsos comodines. Cada jugador recibe 14 fichas (quien empieza, 15). En tu turno **tomas una ficha** del centro o la que acaba de tirar el jugador de tu izquierda, y luego **tiras una**. El primero que coloca sus **14 fichas en escaleras y grupos**, o en **siete parejas**, gana la mano. El **okey**, la ficha siguiente al indicador boca arriba, es comodín.",
  sections: [
    {
      heading: "Las fichas",
      blocks: [
        {
          type: "p",
          text: "Un juego de Okey tiene **106 fichas**: los números del **1 al 13** en **cuatro colores** (rojo, amarillo, azul y negro), **dos de cada**, que suman 104, más **dos falsos comodines** (en turco, sahte okey). Los jugadores se sientan alrededor de una mesa, cada uno con su atril (ıstaka).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Rojo", tiles: ["r1", "r2", "r3", "r4", "r5", "r6", "r7"] },
              { label: "Amarillo", tiles: ["y1", "y2", "y3", "y4", "y5", "y6", "y7"] },
              { label: "Azul", tiles: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"] },
              { label: "Negro", tiles: ["k1", "k2", "k3", "k4", "k5", "k6", "k7"] },
              { label: "Sahte okey", tiles: ["J", "J"] },
            ],
          },
          alt: "Fichas de Okey del 1 al 7 en los cuatro colores: rojo con un punto, amarillo con un triángulo, azul con un cuadrado y negro con un rombo, y debajo dos falsos comodines con una estrella verde.",
          caption: "Cuatro colores del 1 al 13 (aquí del 1 al 7), dos de cada ficha y dos falsos comodines.",
        },
      ],
    },
    {
      heading: "El indicador y el okey",
      blocks: [
        {
          type: "p",
          text: "Después del reparto se pone una ficha boca arriba: el **indicador** (gösterge). La ficha **siguiente del mismo color** es el **okey** de esa mano, y sus dos copias son **comodines**: valen por cualquier ficha que necesites. Después del 13 viene el 1, así que si el indicador es un 13 negro, el okey es el 1 negro.",
        },
        {
          type: "diagram",
          diagram: { kind: "okey", indicator: "y7", okey: "y8", rows: [{ tiles: ["b4", "b5", "y8", "b7"], sets: [[0, 3]] }], wild: ["0,2"] },
          alt: "El indicador, un 7 amarillo, con una flecha hacia el okey, un 8 amarillo con borde dorado. Debajo, una escalera de 4 azul, 5 azul, el 8 amarillo haciendo de 6 azul y 7 azul, subrayada en verde lima.",
          caption: "Indicador 7 amarillo, así que el okey es el 8 amarillo. Aquí hace de 6 azul, la ficha que falta.",
        },
        {
          type: "p",
          text: "Los dos **falsos comodines** no son comodines: cada uno vale por el **número y el color del propio okey**. Si el okey es el 8 amarillo, un falso comodín es simplemente un 8 amarillo.",
        },
      ],
    },
    {
      heading: "El reparto",
      blocks: [
        {
          type: "p",
          text: "Todas las fichas se mezclan boca abajo y se apilan en montones. Quien empieza recibe **15 fichas** y los demás **14**. Las fichas que sobran forman el montón del centro. Quien empieza abre el juego **tirando** una ficha, así que también se queda con 14.",
        },
      ],
    },
    {
      heading: "Un turno: toma una, tira una",
      blocks: [
        {
          type: "ol",
          items: [
            "**Toma una ficha**: la de arriba del montón del centro o la que acaba de tirar el jugador de tu **izquierda**.",
            "**Ordena tu atril.** Ve agrupando tus fichas en combinaciones.",
            "**Tira una ficha** boca arriba a tu derecha. El siguiente jugador puede tomarla.",
          ],
        },
        {
          type: "p",
          text: "Se juega hacia la **derecha** (en sentido antihorario), como es costumbre en Turquía. Siempre terminas tu turno con 14 fichas.",
        },
      ],
    },
    {
      heading: "Escaleras, grupos y parejas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Escalera (seri):** 3 o más fichas **del mismo color y seguidas**, como 4-5-6 rojo. El 1 puede ir después del 13 (12-13-1), pero una escalera no puede dar la vuelta (13-1-2 no vale).",
            "**Grupo (per):** 3 o 4 fichas del **mismo número en colores distintos**, como 9 rojo, 9 azul y 9 negro. Dos fichas del mismo color no pueden estar en un grupo.",
            "**Siete parejas (çift):** en lugar de escaleras y grupos, puedes cerrar con **siete parejas** de fichas idénticas.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Escalera", tiles: ["r4", "r5", "r6", "r7"], sets: [[0, 3]] },
              { label: "Escalera 13-1", tiles: ["b12", "b13", "b1"], sets: [[0, 2]] },
              { label: "Grupo", tiles: ["r9", "b9", "k9"], sets: [[0, 2]] },
              { label: "No es grupo", tiles: ["y3", "y3", "k3"] },
            ],
            warn: ["3,0", "3,1"],
          },
          alt: "Cuatro filas. Una escalera de 4, 5, 6 y 7 rojos. Una escalera de 12, 13 y 1 azules. Un grupo de 9 rojo, azul y negro. Y 3 amarillo, 3 amarillo y 3 negro, con los dos 3 amarillos rodeados en naranja.",
          caption: "Las escaleras son de un color y seguidas; los grupos, de un número en colores distintos. Dos 3 amarillos no pueden ir en el mismo grupo.",
        },
      ],
    },
    {
      heading: "Cerrar la mano",
      blocks: [
        {
          type: "p",
          text: "Cuando, después de tomar una ficha, tus **14 fichas encajan todas en combinaciones** (o en siete parejas), deja tu ficha 15 boca abajo sobre el montón del centro y enseña tu atril: has **cerrado** (bitirmek) y ganas la mano.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            indicator: "k10",
            okey: "k11",
            rows: [
              { tiles: ["r3", "r4", "r5", "", "y7", "b7", "k7", "r7"], sets: [[0, 2], [4, 7]] },
              { tiles: ["b10", "k11", "b12", "b13", "", "k1", "k2", "k3"], sets: [[0, 3], [5, 7]], note: "✓" },
            ],
            wild: ["1,1"],
          },
          alt: "Un atril completo con el indicador 10 negro y el okey 11 negro. Fila de arriba: 3-4-5 rojos y cuatro 7 de cuatro colores. Fila de abajo: 10 azul, el okey 11 negro haciendo de 11 azul, 12 azul, 13 azul, y luego 1-2-3 negros. Todas las combinaciones están subrayadas.",
          caption: "Catorce fichas en cuatro combinaciones, con el okey tapando el hueco de la escalera azul. Hora de cerrar.",
        },
        {
          type: "p",
          text: "Si el montón del centro se acaba antes de que alguien cierre, la mano queda en empate y nadie pierde puntos.",
        },
      ],
    },
    {
      heading: "La puntuación",
      blocks: [
        {
          type: "p",
          text: "El Okey se puntúa de muchas formas según el café. La partida por puntos más habitual, la que usa GameLake, funciona así:",
        },
        {
          type: "table",
          head: ["Qué pasó", "Cada uno de los demás pierde"],
          rows: [
            ["Un cierre normal", "2 puntos"],
            ["Cerrar tirando el okey", "4 puntos"],
            ["Cerrar con siete parejas", "4 puntos"],
            ["Siete parejas y tirar el okey", "8 puntos"],
            ["Mostrar el gemelo del indicador en tu primer turno", "1 punto"],
          ],
          caption: "Todos empiezan con 20 puntos (10 en una partida corta).",
        },
        {
          type: "p",
          text: "La partida termina cuando alguien llega a **0**, y gana el jugador con la **puntuación más alta**.",
        },
      ],
    },
    {
      heading: "Mostrar el indicador",
      blocks: [
        {
          type: "p",
          text: "Si tienes la **otra copia de la ficha indicadora**, puedes mostrarla en tu **primer turno** y cada uno de los demás pierde 1 punto. Después de tu primer turno ya es tarde.",
        },
      ],
    },
    {
      heading: "Juega al Okey online",
      blocks: [
        {
          type: "p",
          text: "[El Okey de GameLake](/es/juegos/okey/) te sienta a la mesa con Hops la tortuga y sus amigos del estanque, Pip y Shelly, en tres niveles. Toca **Escaleras**, **Grupos** o **Parejas** para ordenar tu atril, arrastra las fichas para colocarlas y pulsa **Enséñame** para que Hops te señale qué ficha tomar o tirar. También puedes invitar hasta a tres amigos online. Nuestra [guía de estrategia de Okey](/es/guias/estrategia-okey/) explica cómo ganar más manos.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántas fichas tiene el Okey?",
      "106: los números del 1 al 13 en cuatro colores, dos de cada (104), más dos falsos comodines.",
    ],
    [
      "¿Cómo se sabe cuál es el okey?",
      "Mira el indicador boca arriba. El okey es la ficha siguiente del mismo color; después del 13 viene el 1. Las dos copias del okey son comodines.",
    ],
    [
      "¿Qué es el falso comodín en el Okey?",
      "Una ficha con una estrella o un trébol que vale por el número y el color del propio okey. No es comodín.",
    ],
    [
      "¿Pueden ir el 13 y el 1 en la misma escalera?",
      "Sí, 12-13-1 es una escalera. Pero no puede dar la vuelta: 13-1-2 no vale.",
    ],
    [
      "¿Cuántas fichas hacen falta para cerrar en el Okey?",
      "Catorce fichas en escaleras y grupos (o siete parejas), más una ficha 15 que dejas en el centro para cerrar.",
    ],
    [
      "¿El Okey es lo mismo que el Okey 101?",
      "No. En el Okey 101 bajas combinaciones a la mesa cuando suman 101 puntos. El Okey normal se gana completando todo el atril.",
    ],
  ],
  related: ["okey-strategy", "how-to-play-dominoes", "how-to-play-mahjong-solitaire"],
};

export default article;
