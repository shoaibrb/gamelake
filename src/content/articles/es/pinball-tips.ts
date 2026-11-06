import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinball-tips",
  slug: "trucos-pinball",
  game: "pinball",
  title: "Trucos de pinball: cómo jugar mejor al pinball",
  seoTitle: "Trucos de pinball: cómo jugar mejor | GameLake",
  description: "Trucos de pinball que suman rápido: mueve un flipper cada vez, atrapa la bola, apunta con el flipper, sube el multiplicador y aprovecha el multibola.",
  published: "2026-11-01",
  updated: "2026-11-06",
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
              { x: 163, y: 878 },
            ],
            shots: [
              {
                pts: [
                  [74, 690],
                  [74, 790],
                  [118, 845],
                  [150, 868],
                ],
              },
            ],
            labels: [
              "inlanes",
            ],
          },
          alt: "La parte de abajo de la mesa de pinball. Una línea de puntos lima sigue la bola por el carril interior izquierdo hasta el flipper izquierdo levantado, donde la bola descansa en la esquina entre el flipper y el carril interior.",
          caption: "Mantén el flipper arriba cuando llega la bola: rueda hasta la esquina y se para.",
        },
        {
          type: "tip",
          text: "Pulsa **Enséñame** debajo de la mesa y Hops apunta contigo: rodea el próximo tiro que merece la pena, pone un punto lima en el flipper donde debe estar la bola y muestra **¡YA!** en el momento justo. Además, la mesa va un poco más lenta. Las partidas con ayuda son práctica, así que no cuentan para el récord.",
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
            "**Cerca de la base** (junto al eje): casi recta hacia arriba, contra las tres dianas abatibles.",
            "**En el medio:** arriba y a la derecha, a la rampa del faro.",
            "**Cerca de la punta:** más plana y cruzando la mesa, sube por el lado derecho y da la vuelta al lazo por arriba.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "full",
            balls: [
              { x: 191, y: 896 },
              { x: 214, y: 912 },
              { x: 226, y: 920 },
            ],
            shots: [
              {
                pts: [
                  [196, 878],
                  [227, 775],
                  [258, 650],
                ],
              },
              {
                pts: [
                  [222, 892],
                  [306, 700],
                  [376, 506],
                ],
              },
              {
                pts: [
                  [240, 902],
                  [350, 741],
                  [474, 578],
                  [480, 420],
                ],
              },
            ],
            labels: [
              "drops",
              "ramps",
              "orbits",
            ],
          },
          alt: "La mesa de pinball completa con tres bolas sobre el flipper izquierdo en reposo: junto al eje, en el medio y cerca de la punta. Desde la bola del eje, una flecha lima apunta casi recta hacia las dianas abatibles; desde la del medio, una flecha va arriba y a la derecha hasta la rampa del faro; desde la de la punta, una flecha más plana cruza la mesa y sube por el lado derecho hacia el lazo.",
          caption: "Tres tiros desde el flipper izquierdo, trazados con la propia física del juego.",
        },
        {
          type: "p",
          text: "El flipper derecho funciona igual: cerca de la base manda la bola hacia el Remolino y los bumpers, y desde el medio alimenta la **rampa de la Bahía de Juncos**. Como una bola atrapada rueda de la base a la punta cuando bajas el flipper, golpear **antes** te da el tiro recto y golpear **más tarde**, el tiro cruzado. Aprende el momento de las dos rampas y las misiones llegarán mucho antes.",
        },
      ],
    },
    {
      heading: "4. Sube primero el multiplicador",
      blocks: [
        {
          type: "p",
          text: "Cada punto de la mesa se multiplica por el multiplicador, de ×1 a ×5, y vuelve a ×1 cuando pierdes la bola. Por eso los cuatro **carriles L-A-K-E** de arriba son el mejor objetivo al empezar cada bola: enciende los cuatro para subir un punto.",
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
      heading: "5. Clava el tiro de habilidad y aprovecha la bola salvada",
      blocks: [
        {
          type: "p",
          text: "Mientras la bola espera en el lanzador, uno de los carriles de arriba parpadea. Acertarlo al lanzar da **5.000** y a la vez enciende un carril para el multiplicador. Fíjate en cuánto tiraste cuando lo consigues y repítelo: la misma fuerza manda la bola al mismo carril.",
        },
        {
          type: "p",
          text: "Justo después de lanzar está activa la **bola salvada** (la luz entre los flippers parpadea): 15 segundos en Fácil, 8 en Medio, 4 en Difícil. Es el momento de los tiros arriesgados, como el lazo y las rampas, porque perder la bola todavía no cuesta nada.",
        },
      ],
    },
    {
      heading: "6. Conoce por dónde se pierden las bolas",
      blocks: [
        {
          type: "p",
          text: "Las bolas se pierden por dos sitios: por el centro, entre los flippers, y por el **carril exterior** derecho, entre la goma derecha y el carril de salida. El centro lo puedes defender con los flippers. El carril exterior no, salvo con el **rebote**: la flecha encendida al pie del carril dispara la bola hacia arriba una vez. El lado izquierdo es seguro: la Bahía de Juncos siempre desemboca en el carril interior izquierdo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pinball",
            view: "flippers",
            shots: [
              {
                pts: [
                  [478, 690],
                  [478, 800],
                  [478, 890],
                ],
                bad: true,
              },
              {
                pts: [
                  [259, 800],
                  [259, 890],
                  [259, 975],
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
          alt: "La parte de abajo de la mesa de pinball con dos flechas naranjas: una baja por el carril exterior derecho junto al carril de salida y otra cae recta entre los flippers hacia el desagüe. Las etiquetas marcan el carril exterior, la flecha del rebote y el desagüe.",
          caption: "Las dos formas de perder una bola. Un rebote encendido salva una bola del carril exterior.",
        },
        {
          type: "p",
          text: "Completar **M-O-O-N** con las cuatro dianas de la derecha enciende el rebote, así que en Medio y Difícil conviene hacerlo pronto con cada bola. En Fácil el rebote empieza encendido y se vuelve a encender solo.",
        },
      ],
    },
    {
      heading: "7. Saca partido al multibola",
      blocks: [
        {
          type: "p",
          text: "Tumba las tres dianas abatibles para abrir el Remolino y retén una bola dentro. Hazlo tres veces y el multibola empieza con el jackpot encendido. Mete la bola en el Remolino para ganar el **jackpot**; tras cada uno, sube una **rampa** o haz el **lazo** para volver a encenderlo y vuelve al Remolino.",
        },
        {
          type: "p",
          text: "Con tres bolas rebotando es fácil agobiarse. Prueba esto: **atrapa una bola** en un flipper y déjala ahí mientras juegas las demás con el otro. Cuando se calmen las cosas, tira la bola atrapada adonde la necesites. Los 12 segundos de bola salvada del principio del multibola hacen que perder bolas al empezar no cueste nada.",
        },
      ],
    },
    {
      heading: "8. Sigue las misiones y encadena combos",
      blocks: [
        {
          type: "p",
          text: "La barra de encima de la mesa muestra tu misión actual, y cada una paga un bonus de 5.000 a 50.000. Las misiones te llevan a los tiros que importan en un orden lógico: primero los carriles, luego la Bahía de Juncos, el Remolino, el faro, M-O-O-N y por último el **Lago de medianoche**, donde cada rampa, lazo o tiro al Remolino vale 10.000 durante 40 segundos. El progreso no se pierde al caer una bola, así que sigue sumando.",
        },
        {
          type: "p",
          text: "Las rampas, el lazo, el Remolino, M-O-O-N y la fila de dianas abatibles cuentan como **tiros grandes**. Haz dos en menos de 4 segundos y ganas un combo de 500 × el número del combo, que sigue subiendo mientras no rompas la cadena. La rampa del faro es un buen comienzo: devuelve la bola al flipper derecho, lista para el siguiente tiro.",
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
