import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "whack-a-mole-tips",
  slug: "trucos-whack-a-mole",
  game: "whackamole",
  title: "Trucos de whack a mole: cómo hacer una puntuación alta",
  seoTitle: "Trucos de whack a mole: cómo sumar más puntos | GameLake",
  description:
    "Cómo sumar muchos puntos en Golpea al topo: encadena combos, ve antes a por los dorados y el topo más antiguo, pon la mano en el centro y evita al topito.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para hacer una puntuación alta en el juego del topo, **no cortes el combo**: no dejar escapar ni un topo vale más que ser rápido. Ve **primero a por los topos dorados**, golpea **el topo que salió antes** cuando haya dos fuera, deja la mano **en el centro** del campo y **no golpees nunca al topito**, que resta puntos y pone el combo a cero.",
  sections: [
    {
      heading: "1. Aprende cuánto vale cada cosa que sale",
      blocks: [
        {
          type: "p",
          text: "En Golpea al topo de GameLake una ronda dura 60 segundos y de los agujeros salen tres tipos de cosas. Antes de pensar en la velocidad, conviene saber exactamente qué hace cada una con tu puntuación:",
        },
        {
          type: "table",
          head: ["Lo que sale", "Puntos", "Qué más pasa"],
          rows: [
            ["Topo marrón", "10", "Suma 1 a tu combo"],
            [
              "Topo dorado (con corona)",
              "50",
              "Suma 1 a tu combo y se esconde antes que un topo marrón",
            ],
            [
              "Topito dormilón (gorro de dormir azul)",
              "−25",
              "Pone tu combo a cero",
            ],
            ["Agujero vacío", "0", "Nada: fallar no te quita puntos"],
          ],
          caption:
            "Puntos antes del multiplicador de combo. La puntuación nunca baja de cero.",
        },
        {
          type: "p",
          text: "Hay dos cosas que llaman la atención. Un topo dorado vale lo mismo que **cinco** marrones, así que siempre es el primer objetivo. Y tocar un agujero vacío es gratis, así que no pasa nada por golpear antes de tiempo cuando estás seguro de que un agujero va a abrirse. El único golpe que hace daño es el que le das al topito.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "whackamole",
            holes: 9,
            up: [
              { hole: 1, kind: "mole" },
              { hole: 3, kind: "gold", ring: "lime", label: "1" },
              { hole: 8, kind: "turtle", ring: "orange" },
            ],
          },
          alt: "Un campo de nueve agujeros. Un topo dorado en el agujero del centro a la izquierda está rodeado de verde lima y marcado con un 1. Al fondo asoma un topo marrón. El topito con gorro de dormir, abajo a la derecha, está rodeado de naranja.",
          caption:
            "Primero el dorado (círculo lima) y luego el topo marrón. El círculo naranja significa que no se toca: es el topito.",
        },
      ],
    },
    {
      heading: "2. El combo importa más que la velocidad",
      blocks: [
        {
          type: "p",
          text: "Cada topo que golpeas seguido aumenta tu **combo**, y un combo largo multiplica los puntos de todos los topos que vienen después. El multiplicador aparece junto a tu puntuación (×1, ×2, ×3 o ×4):",
        },
        {
          type: "table",
          head: [
            "Topos seguidos",
            "Multiplicador",
            "Un topo marrón vale",
            "Un topo dorado vale",
          ],
          rows: [
            ["1–4", "×1", "10", "50"],
            ["5–9", "×2", "20", "100"],
            ["10–19", "×3", "30", "150"],
            ["20 o más", "×4", "40", "200"],
          ],
        },
        {
          type: "p",
          text: "El combo se acaba cuando **un topo o un topo dorado se esconde sin que lo hayas golpeado**, o cuando golpeas al topito. Fallar en un agujero vacío no lo corta. Eso cambia tu forma de jugar: veinte topos marrones golpeados en una sola racha suman **480 puntos**, mientras que los mismos veinte topos en rachas cortas de cuatro solo suman 200. Dejar escapar un topo en mitad de una racha larga te cuesta mucho más que los 10 puntos que valía.",
        },
        {
          type: "tip",
          text: "Cuando el campo se llena, es mejor golpear todos los topos con calma un poco más tarde que correr, dejar escapar uno y perder un combo de ×3 o ×4.",
        },
      ],
    },
    {
      heading: "3. Si hay dos topos fuera, golpea primero el más antiguo",
      blocks: [
        {
          type: "p",
          text: "A medida que avanza la ronda, los topos salen más a menudo y se quedan fuera menos tiempo, así que muchas veces verás dos o tres a la vez. Casi todo el mundo golpea el que tiene más cerca. Una regla mejor es golpear **el que salió primero**: será el primero en esconderse, y un topo que se escapa rompe tu combo. El más nuevo seguirá ahí un momento después.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "whackamole",
            holes: 9,
            up: [
              { hole: 2, kind: "mole", low: true, label: "1", ring: "lime" },
              { hole: 6, kind: "mole", label: "2" },
            ],
            arrows: [[2, 6]],
          },
          alt: "Hay dos topos fuera. El del fondo a la derecha ya se está hundiendo en su agujero y está marcado con un 1 y un círculo lima. El de delante a la izquierda está fuera del todo y marcado con un 2. Una flecha va del primero al segundo.",
          caption:
            "El topo del fondo a la derecha ya se está hundiendo: golpéalo primero (1) y luego baja al topo de delante a la izquierda (2).",
        },
        {
          type: "p",
          text: "Un topo que empieza a hundirse es la señal más clara: le queda solo una fracción de segundo. Los topos dorados son la excepción a la regla. Se esconden antes que los marrones y valen cinco veces más, así que ve primero a por el oro y luego ocúpate del resto.",
        },
      ],
    },
    {
      heading: "4. Deja la mano en el centro",
      blocks: [
        {
          type: "p",
          text: "La mayoría de la gente reacciona a lo que ve en más o menos un cuarto de segundo, y después el dedo o el ratón todavía tienen que llegar. Con la reacción no puedes hacer mucho, pero sí puedes acortar el recorrido. Entre golpe y golpe, vuelve con el dedo (o el ratón) al **centro** del campo. Desde ahí, todos los agujeros quedan a un paso y ninguno te pilla lejos.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "whackamole",
            holes: 9,
            rest: true,
            up: [{ hole: 0, kind: "mole" }],
          },
          alt: "Nueve agujeros con un círculo discontinuo dibujado en el centro del campo, sobre el agujero central. Un topo asoma en el agujero del fondo a la izquierda.",
          caption:
            "Tu base: después de cada golpe, vuelve al círculo discontinuo del centro.",
        },
        {
          type: "p",
          text: "En el móvil o la tableta, prueba a usar **los dos pulgares**: uno para la columna izquierda y otro para la derecha, y cualquiera de los dos para la del centro. GameLake cuenta varios dedos a la vez, así que dos topos que salen juntos se pueden golpear juntos. En el ordenador, el teclado suele ser más rápido que el ratón: las teclas **Q W E**, **A S D** y **Z X C** corresponden a las tres filas de agujeros (en Fácil, a las dos filas de arriba).",
        },
      ],
    },
    {
      heading: "5. No golpees nunca al topito",
      blocks: [
        {
          type: "p",
          text: "El topito dormilón es lo único del juego que castiga la velocidad. Golpearla resta 25 puntos y borra tu combo, así que un toque despistado durante una racha de ×4 te puede costar cientos de puntos. Además, los topitos se quedan fuera más tiempo que los topos y salen más a menudo al final de la ronda, justo cuando más rápido estás tocando.",
        },
        {
          type: "ul",
          items: [
            "**Aprende a reconocerlo.** El topito es más pequeño y más claro que los demás, con los ojos cerrados y un gorro de dormir azul. Los topos que hay que golpear están bien despiertos y son marrones (o dorados).",
            "**Mira y luego toca.** Si ves un gorro azul por el rabillo del ojo, frena una fracción de segundo.",
            "**Déjala en paz.** Nunca tienes que hacer nada con el topito. Se hunde solo, y dejarlo ir no cuesta nada.",
          ],
        },
      ],
    },
    {
      heading: "6. Elige bien el nivel y practica con cabeza",
      blocks: [
        {
          type: "p",
          text: "Cada nivel cambia el campo y el ritmo. En **Fácil** hay 6 agujeros y al principio los topos se quedan fuera casi dos segundos. **Medio** tiene 9 agujeros y hasta tres topos a la vez. **Difícil** tiene 9 agujeros, topos que al final de la ronda se esconden en medio segundo más o menos, y más topitos. Las estrellas se ganan según tu puntuación en cada nivel, así que una ronda de tres estrellas en Fácil es un gran objetivo antes de subir.",
        },
        {
          type: "p",
          text: "Activa **Enséñame** para practicar con Hops: te señala el próximo agujero por el que saldrá un topo antes de que salga, te avisa cuando aparece el topito y hace la ronda un poco más lenta. Las rondas con ayuda no cuentan para tu récord, así que puedes experimentar tranquilo. Cuando estés listo, el **Diario** da a todo el mundo los mismos topos en los mismos agujeros, así que es la forma más justa de comparar puntuaciones con tus amigos, y la pestaña **Carrera** te deja jugar la misma ronda que otra persona a la vez y ver su puntuación en directo.",
        },
        {
          type: "p",
          text: "¿Acabas de llegar al juego o te pica la curiosidad por saber de dónde viene? Lee [qué es whack a mole y cómo empezó](/es/guias/que-es-whack-a-mole/), y después [juega a Golpea al topo](/es/juegos/whack-a-mole/) y mira cuánto aguantas con el combo.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia para el juego del topo?",
      "Mantén vivo el combo: golpea cada topo antes de que se esconda, primero los dorados, el más antiguo cuando haya dos fuera, y nunca al topito. Un combo largo multiplica tus puntos hasta por cuatro.",
    ],
    [
      "¿Fallar quita puntos?",
      "No. Tocar un agujero vacío no cuesta nada y no corta el combo. Solo te perjudica dejar escapar un topo (que acaba con el combo) o golpear al topito (−25 puntos y se acaba el combo).",
    ],
    [
      "¿Cuántos puntos vale un topo dorado?",
      "50 puntos, cinco veces lo que vale un topo marrón, antes del multiplicador de combo. Con un combo de ×4, un topo dorado vale 200.",
    ],
    [
      "¿Es más rápido jugar con el ratón o con el teclado?",
      "Para mucha gente es más rápido el teclado, porque cada agujero tiene su tecla y la mano no tiene que moverse: Q W E, A S D y Z X C corresponden a las filas de agujeros.",
    ],
    [
      "¿Por qué siempre pierdo el combo al final?",
      "Según pasan los 60 segundos, los topos salen más a menudo y se esconden antes, así que hay dos o tres fuera a la vez. Golpea el que salió primero, porque es el primero en esconderse, y no dejes que el topito te tiente.",
    ],
  ],
  related: [
    "what-is-whack-a-mole",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
