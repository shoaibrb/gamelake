import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "trucos-pinball",
  game: "pinball",
  title: "Trucos de pinball: cómo jugar mejor al pinball",
  seoTitle: "Trucos de pinball: cómo jugar mejor | GameLake",
  description: "Trucos de pinball que suman rápido: mueve un flipper cada vez, atrapa la bola, apunta con el flipper, sube el multiplicador y aprovecha el multibola.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer: "Para jugar mejor al pinball, **deja de mover los dos flippers a la vez**, **atrapa la bola** con un flipper levantado para poder apuntar y aprende **en qué punto del flipper** darle a la bola para mandarla donde quieres. Después juega con las reglas: **sube el multiplicador pronto** con cada bola, aprovecha la bola salvada para arriesgar y guarda tu mejor puntería para el **multibola**, donde están los jackpots.",
  sections: [
    {
      heading: "1. Mueve un flipper, no los dos",
      blocks: [
        {
          type: "p",
          text: "El hábito más típico del principiante es pulsar los dos botones cada vez que baja la bola. Al mover los dos subes sin motivo el flipper del otro lado y dejas un hueco por el que la bola se puede colar. Fíjate por qué lado baja la bola y mueve solo ese flipper.",
        },
        {
          type: "p",
          text: "Además: no golpees la bola en cuanto aparece cerca de abajo. Una bola que baja por un carril interior o rebota en una goma suele llegar despacio. Espérala.",
        },
      ],
    },
    {
      heading: "2. Atrapa la bola y luego apunta",
      blocks: [
        {
          type: "p",
          text: "Un flipper levantado es una repisa. Si mantienes un flipper arriba cuando la bola cae sobre él, la bola rueda por el flipper y se para en la esquina donde se junta con el carril interior. Los jugadores lo llaman **cradle** (acunar la bola), y es la habilidad más útil del pinball: con la bola quieta puedes respirar, mirar qué está encendido y elegir tu tiro.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            flippers: [
              "up",
              "down",
            ],
            balls: [
              { x: 155, y: 898 },
            ],
            shots: [
              {
                pts: [
                  [89, 700],
                  [89, 845],
                  [120, 863],
                  [146, 882],
                ],
              },
            ],
            labels: [
              "inlanes",
            ],
          },
          alt: "La parte de abajo de la mesa de pinball. Una línea de puntos dorada sigue la bola por el carril interior izquierdo hasta el flipper izquierdo levantado, donde la bola descansa en la esquina entre el flipper y el carril interior.",
          caption: "Mantén el flipper arriba cuando llega la bola: rueda hasta la esquina y se para.",
        },
        {
          type: "tip",
          text: "Pulsa **Enséñame** debajo de la mesa y Hops apunta contigo: rodea el próximo tiro que merece la pena, pone un punto dorado en el flipper donde debe estar la bola y muestra **¡YA!** en el momento justo. Además, la mesa va un poco más lenta. Las partidas con ayuda son práctica, así que no cuentan para el récord.",
        },
        {
          type: "p",
          text: "Para tirar desde la bola atrapada, suelta el botón: el flipper baja, la bola empieza a rodar por él y vuelves a golpear cuando llega al punto que quieres (mira el siguiente truco). Se tarda unos cuantos intentos en pillar el momento, así que practica en Fácil.",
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
            "**De la base al medio:** casi recta hacia arriba, contra las tres dianas abatibles. Cuando están tumbadas, el mismo tiro sigue hasta el Remolino Estelar.",
            "**Justo pasado el medio:** arriba y a la derecha, contra las dianas M-O-O-N.",
            "**Cerca de la punta:** más plana y cruzando la mesa, hasta el hoyo lanzador al pie del carril del telescopio, que la dispara carril arriba y le hace dar la vuelta por arriba.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 192, y: 916 },
              { x: 214, y: 930 },
              { x: 229, y: 940 },
            ],
            shots: [
              {
                pts: [
                  [200, 892],
                  [244, 712],
                  [279, 562],
                ],
              },
              {
                pts: [
                  [224, 906],
                  [309, 705],
                  [404, 464],
                ],
              },
              {
                pts: [
                  [244, 916],
                  [343, 773],
                  [428, 655],
                  [477, 622],
                  [477, 330],
                ],
              },
            ],
            labels: ["drops", "whirlpool", "light"],
          },
          alt: "La mesa de pinball completa con tres bolas sobre el flipper izquierdo en reposo: junto al eje, en el medio y cerca de la punta. Desde la bola del eje, una flecha dorada apunta casi recta hacia las dianas abatibles, con el Remolino Estelar detrás; desde la del medio, una flecha va arriba y a la derecha hasta las dianas M-O-O-N; desde la de la punta, una flecha más plana cruza la mesa, cae en el hoyo lanzador al pie del carril del telescopio, a la derecha, y sube recta por el carril.",
          caption: "Tres tiros desde el flipper izquierdo, trazados con la propia física del juego.",
        },
        {
          type: "p",
          text: "El flipper derecho es el reflejo: de la base al medio manda la bola arriba y a la izquierda, a la **Bahía del Cometa**, cuya boca mira hacia él (el medio del flipper da el tiro más limpio), y cerca de la punta cruza la mesa hasta el hoyo lanzador al pie de la **órbita izquierda**. Como una bola atrapada rueda de la base a la punta cuando bajas el flipper, golpear **antes** te da el tiro recto y golpear **más tarde**, el tiro cruzado. Aprende el momento de las dos órbitas y las misiones llegarán mucho antes.",
        },
      ],
    },
    {
      heading: "4. Los tiros difíciles: los carriles laterales",
      blocks: [
        {
          type: "p",
          text: "La órbita izquierda y el carril del telescopio son los tiros más difíciles de la mesa, y de los que más pagan (1.000 y 2.000; 3.000 y 4.000 en el multibola). Son **tiros cruzados**: el carril del telescopio, a la derecha, se hace con el flipper **izquierdo**, y la órbita izquierda con el flipper **derecho**. Los dos piden un tiro plano, así que salen de la parte exterior del flipper, hacia la punta. Los golpes cerca de la base salen empinados: con el flipper derecho, a la Bahía del Cometa; con el izquierdo, a las dianas abatibles, el Remolino Estelar y M-O-O-N.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 216, y: 932 },
              { x: 308, y: 932 },
            ],
            shots: [
              {
                pts: [
                  [224, 914],
                  [323, 763],
                  [440, 580],
                  [477, 612],
                  [477, 300],
                ],
              },
              {
                pts: [
                  [300, 914],
                  [201, 763],
                  [84, 580],
                  [47, 612],
                  [47, 300],
                ],
              },
            ],
            labels: ["scoops", "light", "orbits"],
          },
          alt: "La mesa de pinball completa con dos tiros cruzados. Desde una bola en la parte exterior del flipper izquierdo, una flecha dorada cruza la mesa hasta la placa discontinua al pie del carril del telescopio, a la derecha, y sube recta por el carril. Desde una bola en la parte exterior del flipper derecho, una flecha simétrica cruza hasta la placa al pie de la órbita izquierda y sube por ese carril. Las etiquetas marcan los dos hoyos lanzadores, el carril del telescopio y la órbita.",
          caption: "Los dos tiros cruzados, trazados con la propia física del juego: cada uno acaba en un hoyo lanzador que dispara la bola carril arriba.",
        },
        {
          type: "p",
          text: "No hace falta acertar en el carril. Cada carril tiene al pie un **hoyo lanzador** con una placa discontinua delante: si la bola llega a la placa, cae en el hoyo, espera un momento y sale disparada recta carril arriba, hasta dar la vuelta por arriba. Puntúa igual que una órbita completa. (Una bola que baja por un carril pasa por encima de su hoyo.)",
        },
        {
          type: "ol",
          items: [
            "**Atrapa la bola** con el flipper que hace el tiro: el izquierdo para el carril del telescopio, el derecho para la órbita izquierda. Mantenlo arriba hasta que la bola descanse en la esquina junto al carril interior.",
            "**Suelta.** El flipper baja y la bola empieza a rodar hacia la punta.",
            "**Golpea cuando la bola lleve unos dos tercios del flipper**, justo antes de la punta. Un instante antes y darás en M-O-O-N (flipper izquierdo) o en la Bahía del Cometa (flipper derecho); demasiado tarde y fallarás.",
            "**Apunta a la placa discontinua**, no a lo alto del carril: el hoyo lanzador hace el resto.",
          ],
        },
        {
          type: "tip",
          text: "El momento justo dura muy poco, e incluso un buen golpe a una bola en movimiento solo entra en un carril lateral más o menos una vez de cada cuatro, así que atrapa la bola primero siempre que puedas y practica en Fácil. Pulsa **Enséñame** y Hops pone un punto dorado en el flipper, en el sitio desde el que golpear.",
        },
      ],
    },
    {
      heading: "5. Sube primero el multiplicador",
      blocks: [
        {
          type: "p",
          text: "Cada punto de la mesa se multiplica por el multiplicador, de ×1 a ×5, y vuelve a ×1 cuando pierdes la bola. Por eso los cuatro **carriles S-T-A-R** de arriba son el mejor objetivo al empezar cada bola: enciende los cuatro para subir un punto.",
        },
        {
          type: "tip",
          text: "Cada golpe de flipper mueve los carriles encendidos un puesto hacia un lado. Cuando la bola vuelve hacia arriba, toca un flipper para poner un carril apagado debajo.",
        },
        {
          type: "p",
          text: "Un jackpot vale 7.500 a ×1 pero 37.500 a ×5, así que un minuto en los carriles antes de ir a por el multibola se recupera con creces.",
        },
      ],
    },
    {
      heading: "6. Clava el tiro de habilidad y aprovecha la bola salvada",
      blocks: [
        {
          type: "p",
          text: "Mientras la bola espera en el lanzador, uno de los carriles de arriba parpadea. Acertarlo al lanzar da **5.000** y a la vez enciende un carril para el multiplicador. Fíjate en cuánto tiraste cuando lo consigues y repítelo: la misma fuerza manda la bola al mismo carril.",
        },
        {
          type: "p",
          text: "Justo después de lanzar está activa la **bola salvada** (la luz entre los flippers parpadea): 15 segundos en Fácil, 8 en Medio, 4 en Difícil. Es el momento de los tiros arriesgados, como las órbitas, porque perder la bola todavía no cuesta nada.",
        },
      ],
    },
    {
      heading: "7. Conoce por dónde se pierden las bolas",
      blocks: [
        {
          type: "p",
          text: "Las bolas se pierden por el centro, entre los flippers, y por los **carriles exteriores**, los canales de fuera de cada lado (el derecho va junto al carril de salida). El centro lo puedes defender con los flippers. Los carriles exteriores no, salvo con los **rebotes**: una luz encendida al pie de un carril exterior dispara la bola hacia arriba una vez. Las órbitas son seguras a la vuelta: una bola que baja por una órbita rueda por una guía hasta el carril interior, no hasta el exterior.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [42, 700],
                  [42, 800],
                  [42, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [482, 700],
                  [482, 800],
                  [482, 880],
                ],
                bad: true,
              },
              {
                pts: [
                  [262, 800],
                  [262, 890],
                  [262, 975],
                ],
                bad: true,
              },
            ],
            labels: [
              "outlanes",
              "kickbacks",
              "drain",
            ],
          },
          alt: "La parte de abajo de la mesa de pinball con tres flechas naranjas: una baja por el carril exterior izquierdo junto a la pared del mueble, otra por el carril exterior derecho junto al carril de salida y otra cae recta entre los flippers hacia el desagüe. Las etiquetas marcan el carril exterior derecho, la luz de su rebote y el desagüe.",
          caption: "Por dónde se pierden las bolas. Un rebote encendido salva una bola de su carril exterior.",
        },
        {
          type: "p",
          text: "Completar **M-O-O-N** con las cuatro dianas de la derecha enciende los dos rebotes, así que en Medio y Difícil conviene hacerlo pronto con cada bola. En Fácil los rebotes empiezan encendidos y se vuelven a encender solos.",
        },
      ],
    },
    {
      heading: "8. Saca partido al multibola",
      blocks: [
        {
          type: "p",
          text: "Tumba las tres dianas abatibles para encender la captura del Remolino Estelar y mete una bola en el Remolino Estelar para retenerla. Hazlo tres veces y el multibola empieza con el jackpot encendido. Mete la bola en el Remolino Estelar para ganar el **jackpot**; tras cada uno, haz una **órbita** o un tiro a la **Bahía del Cometa** para volver a encenderlo y vuelve al Remolino Estelar.",
        },
        {
          type: "p",
          text: "Con tres bolas rebotando es fácil agobiarse. Prueba esto: **atrapa una bola** en un flipper y déjala ahí mientras juegas las demás con el otro. Cuando se calmen las cosas, tira la bola atrapada adonde la necesites. Los 12 segundos de bola salvada del principio del multibola hacen que perder bolas al empezar no cueste nada.",
        },
      ],
    },
    {
      heading: "9. Sigue las misiones y encadena combos",
      blocks: [
        {
          type: "p",
          text: "La barra de encima de la mesa muestra tu misión actual, y cada una paga un bonus de 5.000 a 50.000. Las misiones te llevan a los tiros que importan en un orden lógico: primero los carriles, luego la Bahía del Cometa, el Remolino Estelar, el carril del telescopio, M-O-O-N y por último el **Cielo de medianoche**, donde cada órbita o tiro a la Bahía del Cometa o al Remolino Estelar vale 10.000 durante 40 segundos. El progreso no se pierde al caer una bola, así que sigue sumando.",
        },
        {
          type: "p",
          text: "Las órbitas, la Bahía del Cometa, el Remolino Estelar, M-O-O-N y la fila de dianas abatibles cuentan como **tiros grandes**. Haz dos en menos de 4 segundos y ganas un combo de 500 × el número del combo, que sigue subiendo mientras no rompas la cadena. El Remolino Estelar es un buen comienzo: retiene la bola un momento y luego la manda al flipper izquierdo, lista para el siguiente tiro.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo puedo mejorar rápido en el pinball?",
      "Mueve solo el flipper hacia el que va la bola, aprende a atraparla con un flipper levantado y practica un tiro hasta que lo aciertes a propósito. Esos tres hábitos suman más a tu puntuación que cualquier otra cosa.",
    ],
    [
      "¿Hay que mover los dos flippers a la vez?",
      "Normalmente no. Al mover los dos subes el flipper que no necesitas y abres un hueco por el que se cuela la bola. Mueve solo el lado por el que va la bola.",
    ],
    [
      "¿Cómo se apunta en el pinball?",
      "Eligiendo en qué punto del flipper está la bola cuando golpeas. En la mesa de GameLake, cerca de la base la manda casi recta hacia arriba y cerca de la punta la cruza por la mesa. Primero atrapa la bola, luego baja el flipper y vuelve a golpear en el momento justo.",
    ],
    [
      "¿Cómo subo la bola por los carriles laterales?",
      "Con el tiro cruzado: el flipper izquierdo para el carril del telescopio, a la derecha, y el derecho para la órbita izquierda. Atrapa la bola, deja que ruede por el flipper y golpea cuando lleve unos dos tercios del camino hacia la punta. La bola solo tiene que llegar a la placa discontinua al pie del carril: el hoyo lanzador la atrapa y la dispara carril arriba hasta dar la vuelta por arriba.",
    ],
    [
      "¿Qué es atrapar la bola (cradle) en el pinball?",
      "Mantener un flipper arriba para que la bola se pare en la esquina entre el flipper y el carril interior. Detiene la acción para que puedas apuntar el siguiente tiro.",
    ],
    [
      "¿Se puede empujar la mesa en GameLake?",
      "No, en este juego no hay empujones ni tilt, así que no puedes salvar ni perder una bola sacudiendo la mesa. El rebote y la bola salvada hacen ese trabajo.",
    ],
    [
      "¿Qué es una buena puntuación de pinball en GameLake?",
      "Depende del nivel. En Medio, 10.000 da una estrella, 50.000 dos estrellas y 150.000 tres estrellas. La mesa del día usa los objetivos de Medio.",
    ],
  ],
  related: [
    "how-to-play-pinball",
    "how-to-beat-the-snake-game",
    "bubble-shooter-tips",
  ],
};

export default article;
