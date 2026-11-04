import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "trucos-pinball",
  game: "pinball",
  title: "Trucos de pinball: cómo jugar mejor al pinball",
  seoTitle: "Trucos de pinball: cómo jugar mejor | GameLake",
  description:
    "Trucos de pinball que suman rápido: mueve un flipper cada vez, atrapa la bola, apunta con el flipper, sube el multiplicador y aprovecha el multibola.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "Para jugar mejor al pinball, **deja de mover los dos flippers a la vez**, **atrapa la bola** en un flipper levantado para poder apuntar y aprende **en qué punto del flipper** golpear la bola para mandarla adonde quieres. Después juega con las reglas: **sube el multiplicador pronto** con cada bola, aprovecha la bola salvada para arriesgar y guarda tus mejores tiros para el **multibola**, que es donde están los jackpots.",
  sections: [
    {
      heading: "1. Mueve un flipper, no los dos",
      blocks: [
        {
          type: "p",
          text: "La costumbre más habitual de los principiantes es pulsar los dos botones cada vez que baja la bola. Mover los dos levanta sin motivo el flipper del otro lado y deja un hueco por el que la bola se puede colar. Fíjate por qué lado baja la bola y mueve solo ese flipper.",
        },
        {
          type: "p",
          text: "Y otra cosa: no golpees la bola en cuanto aparezca cerca de abajo. Una bola que baja por un carril interior o rebota en una goma muchas veces llega despacio. Espérala.",
        },
      ],
    },
    {
      heading: "2. Atrapa la bola y luego apunta",
      blocks: [
        {
          type: "p",
          text: "Un flipper levantado es una repisa. Si mantienes un flipper arriba cuando la bola baja hacia él, la bola rueda por el flipper y se para en la esquina donde el flipper se junta con el carril interior. Los jugadores lo llaman **cradle** (atrapar la bola), y es la habilidad más útil del pinball: con la bola quieta puedes respirar, mirar qué está encendido y elegir tu tiro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: ["up", "down"],
            balls: [{ x: 116, y: 609 }],
            shots: [
              {
                pts: [
                  [58, 505],
                  [62, 560],
                  [98, 592],
                  [112, 603],
                ],
              },
            ],
            labels: ["inlanes"],
          },
          alt: "La parte de abajo de la mesa de pinball. Una línea de puntos verde lima sigue la bola por el carril interior izquierdo hasta el flipper izquierdo levantado, donde la bola descansa en la esquina entre el flipper y el carril interior.",
          caption:
            "Mantén el flipper arriba cuando llegue la bola: rueda hasta la esquina y se para.",
        },
        {
          type: "tip",
          text: "Pulsa **Enséñame** debajo de la mesa y Hops apunta contigo: rodea el próximo tiro que merece la pena, pone un punto verde lima en el flipper donde debería estar la bola y muestra **¡YA!** en el momento justo. Además, la mesa va un poco más lenta. Las partidas con ayuda son de práctica, así que no cuentan para el récord.",
        },
        {
          type: "p",
          text: "Para tirar desde la bola atrapada, suelta el botón: el flipper baja, la bola empieza a rodar por él y vuelves a golpear cuando llega al punto que quieres (mira el siguiente truco). Cuesta unos cuantos intentos pillar el momento, así que practica en Fácil.",
        },
      ],
    },
    {
      heading: "3. El punto del flipper decide adónde va la bola",
      blocks: [
        {
          type: "p",
          text: "Un flipper no manda todas las bolas al mismo sitio. En la mesa de GameLake, una bola golpeada con el flipper izquierdo va:",
        },
        {
          type: "ul",
          items: [
            "**Cerca de la base** (junto al eje): casi recta hacia arriba, a los nenúfares y los bumpers de loto.",
            "**En el centro:** hacia arriba y a la derecha, hacia el tronco de Hops.",
            "**Cerca de la punta:** más plana y cruzando la mesa, hacia el lado derecho.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 130, y: 619 },
              { x: 146, y: 627 },
              { x: 161, y: 634 },
            ],
            shots: [
              {
                pts: [
                  [138, 600],
                  [164, 514],
                  [186, 410],
                ],
              },
              {
                pts: [
                  [156, 610],
                  [220, 485],
                  [278, 352],
                ],
              },
              {
                pts: [
                  [172, 618],
                  [273, 494],
                  [318, 440],
                ],
              },
            ],
            labels: ["drops", "saucer"],
          },
          alt: "La mesa de pinball completa con tres bolas sobre el flipper izquierdo en reposo: junto al eje, en el centro y cerca de la punta. Desde la bola del eje, una flecha verde lima apunta casi recta hacia arriba, a los blancos de nenúfar; desde la del centro, una flecha apunta arriba y a la derecha, al tronco de Hops; desde la de la punta, una flecha más plana cruza hacia el lado derecho.",
          caption:
            "Tres tiros desde el flipper izquierdo, trazados con la física del propio juego. El flipper derecho los hace en espejo.",
        },
        {
          type: "p",
          text: "El flipper derecho funciona igual, en espejo. Como una bola atrapada rueda de la base hacia la punta cuando bajas el flipper, golpear **antes** te da el tiro recto hacia arriba y golpear **más tarde**, el tiro que cruza la mesa. Aprende el momento que da en el tronco de Hops y empezarás el multibola muchas más veces.",
        },
      ],
    },
    {
      heading: "4. Sube primero el multiplicador",
      blocks: [
        {
          type: "p",
          text: "Cada punto de la mesa se multiplica por el multiplicador, de ×1 a ×5, y vuelve a ×1 cuando se pierde la bola. Por eso los tres **carriles de nenúfar** de arriba son el mejor objetivo al principio de cada bola: enciende los tres para subir un escalón.",
        },
        {
          type: "tip",
          text: "Cada golpe de flipper mueve los carriles encendidos un paso hacia un lado. Cuando la bola vuelva hacia arriba, da un toque a un flipper para poner el carril apagado debajo de ella.",
        },
        {
          type: "p",
          text: "Un jackpot vale 5.000 con ×1, pero 25.000 con ×5, así que dedicar unos minutos a los carriles antes de ir a por el multibola se paga con creces.",
        },
      ],
    },
    {
      heading: "5. Haz el tiro de habilidad y aprovecha la bola salvada",
      blocks: [
        {
          type: "p",
          text: "Mientras la bola espera sobre el lanzador, uno de los carriles de arriba parpadea en naranja. Si le das con el lanzamiento, ganas **3.000** y a la vez enciendes un carril para el multiplicador. Cuando lo consigas, fíjate en cuánto tiraste y repítelo: la misma fuerza manda la bola al mismo carril.",
        },
        {
          type: "p",
          text: "Justo después del lanzamiento está activa la **bola salvada** (el nenúfar entre los flippers parpadea): 15 segundos en Fácil, 8 en Medio y 4 en Difícil. Es el momento de los tiros arriesgados, como las órbitas, porque perder la bola todavía no cuesta nada.",
        },
      ],
    },
    {
      heading: "6. Conoce por dónde se pierden las bolas",
      blocks: [
        {
          type: "p",
          text: "Las bolas se pierden en dos sitios: recto por el centro entre los flippers y por los **carriles exteriores** junto a las paredes laterales. El centro lo puedes defender con los flippers. Los carriles exteriores no, salvo con un **rebote**: la flecha encendida al pie de un carril exterior devuelve la bola arriba una vez.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [34, 470],
                  [28, 560],
                  [28, 650],
                ],
                bad: true,
              },
              {
                pts: [
                  [184, 560],
                  [184, 640],
                  [184, 700],
                ],
                bad: true,
              },
            ],
            labels: ["outlanes", "kickbacks", "drain"],
          },
          alt: "La parte de abajo de la mesa de pinball con dos flechas naranjas: una baja por el carril exterior izquierdo junto a la pared y otra recta entre los flippers hasta el desagüe. Las etiquetas marcan el carril exterior, la flecha del rebote y el desagüe.",
          caption:
            "Las dos formas de perder una bola. Un rebote encendido salva una bola del carril exterior.",
        },
        {
          type: "p",
          text: "Tumbar los **cuatro nenúfares** del centro enciende los dos rebotes, así que en Medio y Difícil merece la pena limpiar ese grupo pronto con cada bola. En Fácil los rebotes están siempre encendidos y se vuelven a encender solos.",
        },
      ],
    },
    {
      heading: "7. Saca partido al multibola",
      blocks: [
        {
          type: "p",
          text: "Enciende H-O-P con los tres blancos de la izquierda y luego tira al tronco de Hops. Durante el multibola el tronco paga un **jackpot**; después de cada jackpot, haz una **órbita** (los bucles que suben por cualquiera de las paredes laterales) para volver a encenderlo y luego vuelve al tronco.",
        },
        {
          type: "p",
          text: "Con tres bolas rebotando es fácil ponerse nervioso. Prueba esto: **atrapa una bola** en un flipper y déjala ahí mientras juegas las demás con el otro flipper. Cuando la cosa se calme, tira la bola atrapada al tronco. Los 12 segundos de bola salvada al empezar el multibola hacen que perder bolas al principio no cueste nada.",
        },
      ],
    },
    {
      heading: "8. Encadena tus tiros grandes en combos",
      blocks: [
        {
          type: "p",
          text: "Las órbitas, el tronco de Hops, completar H-O-P y tumbar todos los nenúfares cuentan como **tiros grandes**. Haz dos en menos de 4 segundos y sumas un combo que vale 500 × el número del combo, y ese número sigue subiendo mientras mantengas la cadena. Una órbita que vuelve a bajar a un flipper es un buen comienzo: atrápala, apunta y otra vez.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo puedo mejorar rápido en el pinball?",
      "Mueve solo el flipper al que va la bola, aprende a atrapar la bola en un flipper levantado y luego practica un tiro hasta que puedas hacerlo a propósito. Esas tres costumbres suben tu puntuación más que cualquier otra cosa.",
    ],
    [
      "¿Hay que mover los dos flippers a la vez?",
      "Normalmente no. Mover los dos levanta el flipper que no necesitas y abre un hueco por el que la bola se puede colar. Mueve solo el del lado donde está la bola.",
    ],
    [
      "¿Cómo se apunta en el pinball?",
      "Eligiendo en qué punto del flipper está la bola cuando golpeas. En la mesa de GameLake, cerca de la base la manda casi recta hacia arriba y cerca de la punta la cruza por la mesa. Primero atrapa la bola, luego baja el flipper y golpea otra vez en el momento justo.",
    ],
    [
      "¿Qué es atrapar la bola (cradle) en el pinball?",
      "Mantener un flipper levantado para que la bola se pare en la esquina entre el flipper y el carril interior. Detiene la acción para que puedas apuntar tu siguiente tiro.",
    ],
    [
      "¿Se puede mover la mesa en GameLake?",
      "No, en este juego no se puede sacudir la mesa ni hay tilt, así que no puedes salvar ni perder una bola agitándola. De eso se encargan los rebotes y la bola salvada.",
    ],
    [
      "¿Qué es una buena puntuación de pinball en GameLake?",
      "Depende del nivel. En Medio, 10.000 da una estrella, 50.000 dos estrellas y 150.000 tres estrellas. La mesa del día usa las metas de Medio.",
    ],
  ],
  related: [
    "how-to-play-pinball",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
