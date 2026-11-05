import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-batak",
  slug: "como-jugar-batak",
  game: "batak",
  title: "Cómo jugar al Batak: reglas del Batak con subasta",
  seoTitle: "Cómo jugar al Batak: subasta y parejas | GameLake",
  description:
    "Reglas del Batak: reparto, subasta (ihale), elegir el triunfo, seguir el palo y subir, romper el triunfo, puntuación, hundirse y el Batak por parejas.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "El Batak es un juego de bazas turco para **cuatro jugadores** con una baraja de 52 cartas. Tras el reparto (13 cartas cada uno) llega la **subasta**: los jugadores pujan cuántas bazas harán, como mínimo 4. Quien puja más alto **elige el triunfo** y sale. Tienes que **seguir el palo y jugar más alto** si puedes; si no tienes el palo, tienes que **fallar con triunfo**. Cada baza vale 1 punto. Quien ganó la subasta y cumple suma sus bazas; si se queda corto, **pierde la puja** (en turco, batar: se hunde).",
  sections: [
    {
      heading: "Jugadores y cartas",
      blocks: [
        {
          type: "p",
          text: "El Batak se juega con una **baraja francesa de 52 cartas** (el as es la más alta) y **cuatro jugadores**. En el **Batak con subasta** (ihaleli batak) cada uno juega para sí; en el **Batak por parejas** (eşli batak) los jugadores sentados frente a frente forman equipo. Se juega hacia la **derecha** (en sentido antihorario), como es habitual en Turquía.",
        },
        {
          type: "p",
          text: "Puedes probar todas las reglas de abajo en [el Batak de GameLake](/es/juegos/batak/), contra Hops la tortuga y sus amigos del estanque, Shelly y Pip.",
        },
      ],
    },
    {
      heading: "El reparto",
      blocks: [
        {
          type: "p",
          text: "Baraja y reparte las 52 cartas para que cada jugador tenga **13**. Después de cada mano, el reparto pasa a la derecha.",
        },
      ],
    },
    {
      heading: "La subasta (ihale)",
      blocks: [
        {
          type: "p",
          text: "Empezando por el jugador a la derecha de quien reparte, cada uno **puja** un número de bazas o **pasa**. Cada puja debe ser **más alta que la anterior**. La puja mínima es **4** (7 en el Batak por parejas) y la máxima, 13. Quien pasa queda fuera de la subasta en esa mano.",
        },
        {
          type: "ul",
          items: [
            "La subasta termina cuando todos los demás han pasado (o alguien puja 13).",
            "Si los tres primeros jugadores pasan, **quien reparte tiene que quedársela** con la puja mínima o más.",
            "Quien gana la subasta es el **ganador de la puja** (ihaleyi alan).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            tags: ["5", "paso", "6", "paso"],
            hand: ["As", "Ks", "Qs", "9s", "6s", "4s", "Ah", "Jh", "5h", "Kd", "8d", "3c", "2c"],
            ring: ["As", "Ks", "Qs", "Ah", "Kd"],
          },
          alt: "La mesa con las pujas: tú 5, Pip paso, Hops 6, Shelly paso. Tu mano: as, rey, reina, 9, 6 y 4 de picas; as, jota y 5 de corazones; rey y 8 de diamantes; 3 y 2 de tréboles. Las picas altas, el as de corazones y el rey de diamantes están rodeados en verde lima.",
          caption: "Seis picas con las tres más altas: una mano fuerte con picas de triunfo. Hops ha pujado 6; puedes subir a 7 o pasar.",
        },
      ],
    },
    {
      heading: "Elegir el triunfo (koz)",
      blocks: [
        {
          type: "p",
          text: "Quien gana la subasta elige el **palo de triunfo** (koz) y **sale en la primera baza**. Elige el palo en el que tengas más cartas y las más altas: el triunfo gana cualquier baza en la que se juegue.",
        },
      ],
    },
    {
      heading: "Jugar las bazas",
      blocks: [
        {
          type: "p",
          text: "El Batak tiene reglas más estrictas que la mayoría de los juegos de bazas:",
        },
        {
          type: "ol",
          items: [
            "**Sigue el palo.** Si tienes una carta del palo de salida, tienes que jugarla.",
            "**Sube si puedes.** Si puedes superar la carta más alta de ese palo que ya está en la baza, debes hacerlo (yükseltme zorunluluğu, la obligación de subir).",
            "**¿No tienes el palo? Falla.** Tienes que jugar un triunfo, y uno más alto que cualquier triunfo que ya esté en la baza si puedes.",
            "**¿Ni palo ni triunfos?** Entonces puedes jugar cualquier carta.",
          ],
        },
        {
          type: "p",
          text: "Gana la baza el **triunfo más alto** o, si no hay triunfo, la **carta más alta del palo de salida**. Quien gana sale en la siguiente baza.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            trick: ["Kh", "2s", "Qh", "9h"],
            lead: 3,
            winner: 1,
            ring: ["2s"],
          },
          alt: "Una baza con picas de triunfo. Shelly, a la derecha, salió con el 9 de corazones, tú jugaste el rey de corazones, Hops, arriba, la reina de corazones, y Pip, a la izquierda, sin corazones, falló con el 2 de picas, rodeado en verde lima. Una flecha señala a Pip.",
          caption: "El triunfo es picas. Pip no tiene corazones, así que debe fallar: hasta el 2 de picas gana a tu rey.",
        },
      ],
    },
    {
      heading: "Romper el triunfo",
      blocks: [
        {
          type: "p",
          text: "**No se puede salir con triunfo** hasta que alguien haya fallado con un triunfo sobre otro palo (en turco, koz kırılmadan koz açılmaz). Una vez roto el triunfo, cualquiera puede salir con él. Quien solo tiene triunfos puede salir con uno en cualquier momento.",
        },
      ],
    },
    {
      heading: "Puntuación y hundirse (batmak)",
      blocks: [
        {
          type: "table",
          head: ["Jugador", "Hizo", "Puntos"],
          rows: [
            ["Ganador de la puja (pujó 6)", "7 bazas", "+7"],
            ["Ganador de la puja (pujó 6)", "5 bazas", "−6 (se hunde)"],
            ["Los demás jugadores", "cualquiera", "+1 por baza"],
          ],
          caption: "Cada baza vale 1 punto. Quien ganó la puja debe cumplirla o la pierde.",
        },
        {
          type: "p",
          text: "Una partida tiene un número fijo de manos (en GameLake 3, 5 o 10). Gana el jugador con el **total más alto**; si hay empate en cabeza, se juega una mano más.",
        },
      ],
    },
    {
      heading: "Batak por parejas (eşli batak)",
      blocks: [
        {
          type: "p",
          text: "En el Batak por parejas, los jugadores sentados frente a frente forman equipo y sus bazas **cuentan juntas**, también para la puja. La puja mínima es **7**. Todo lo demás es igual. En GameLake juegas el Batak por parejas con Hops enfrente, contra Shelly y Pip.",
        },
        {
          type: "p",
          text: "¿Quieres pujar mejor? Lee nuestra [guía de estrategia de Batak](/es/guias/estrategia-batak/), o [juega al Batak](/es/juegos/batak/) y pulsa **Enséñame** para que Hops te aconseje en cada puja y cada carta.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuántas cartas recibe cada jugador en el Batak?",
      "Trece. Se reparte toda la baraja de 52 cartas entre cuatro jugadores.",
    ],
    [
      "¿Cuál es la puja mínima en el Batak?",
      "Cuatro en el Batak con subasta y siete en el Batak por parejas. Si todos pasan, quien reparte tiene que quedársela con la mínima.",
    ],
    [
      "¿Hay que jugar una carta más alta en el Batak?",
      "Sí. Si puedes superar la carta más alta del palo de salida que ya está en la baza, debes hacerlo. Lo mismo vale para los triunfos.",
    ],
    [
      "¿Se puede salir con triunfo en el Batak?",
      "No hasta que el triunfo esté roto, es decir, hasta que alguien haya fallado sobre otro palo. Si solo tienes triunfos, puedes salir con uno.",
    ],
    [
      "¿Qué pasa si quien gana la subasta no cumple su puja?",
      "Se hunde (batar) y pierde tantos puntos como pujó. Los demás jugadores siguen sumando las bazas que hicieron.",
    ],
    [
      "¿En qué se diferencian el Batak con subasta y el Batak por parejas?",
      "En el Batak con subasta cada uno juega solo y la puja mínima es 4. En el Batak por parejas, los jugadores sentados frente a frente forman equipo, sus bazas cuentan juntas y la puja mínima es 7.",
    ],
  ],
  related: ["batak-strategy", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
