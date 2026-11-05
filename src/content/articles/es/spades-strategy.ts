import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "spades-strategy",
  slug: "estrategia-spades",
  game: "spades",
  title: "Estrategia de Spades: cómo apostar y ganar más manos",
  seoTitle: "Estrategia de Spades: cómo apostar y ganar | GameLake",
  description:
    "Estrategia de Spades que funciona: contar bazas y apostar, cuándo apostar Nil, proteger el Nil de tu pareja, evitar sobras y hundir al otro equipo.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Para apostar bien en Spades, **cuenta tus bazas seguras**: ases, reyes con al menos otra carta del palo y picas altas, y suma más o menos una baza por tener muchas picas o un palo que puedas fallar. **Apuesta un poco de menos antes que de más**: no cumplir cuesta 10 puntos por baza y una baza de sobra solo cuesta una sobra. Al jugar, **haz primero tu contrato y luego deja de ganar bazas**, y trabaja con tu pareja para hundir al otro equipo cuando apueste alto.",
  sections: [
    {
      heading: "Contar las bazas antes de apostar",
      blocks: [
        {
          type: "p",
          text: "Un buen Spades empieza con una cuenta honesta. Repasa tu mano palo por palo y date una baza por cada carta que casi seguro ganará:",
        },
        {
          type: "table",
          head: ["Cartas", "Bazas", "Por qué"],
          rows: [
            ["As (que no sea pica)", "1", "Gana la primera vuelta del palo, salvo que alguien falle"],
            ["Rey con 1+ cartas más", "½ – 1", "Gana si el as ya salió o se juega antes"],
            ["Rey solo", "0 – ½", "El as lo caza fácilmente"],
            ["Reina con 2+ cartas más", "½", "Solo cuando ya han salido el as y el rey"],
            ["As / rey de picas", "1 cada uno", "Las picas no se pueden fallar"],
            ["Cada pica a partir de la 4.ª", "una más o menos", "Las picas largas ganan al final, cuando los demás se quedan sin"],
            ["Fallo (ninguna carta) en un palo", "una más o menos", "Si tienes una pica de sobra cuando sale ese palo"],
          ],
          caption: "Una cuenta aproximada. Suma las mitades y redondea hacia abajo.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["Ks", "Js", "9s", "7s", "5s", "3s", "Ad", "Kd", "4d", "Qh", "8h", "6h", "2h"],
            ring: ["Ks", "Ad", "Kd"],
            warn: ["Qh"],
          },
          alt: "Tu mano: rey, J, 9, 7, 5 y 3 de picas; as, rey y 4 de diamantes; reina, 8, 6 y 2 de corazones; ningún trébol. El rey de picas y el as y el rey de diamantes tienen un aro lima; la reina de corazones, uno naranja.",
          caption: "As y rey de diamantes (2), rey de picas (1), seis picas sin tréboles que seguir (1 o 2 más). Apostar 4 es seguro; la reina de corazones probablemente no gane.",
        },
        {
          type: "tip",
          text: "No cuentes las mismas picas dos veces. Si cuentas un fallo a tréboles como baza, esa pica tiene que salir de algún sitio: seis picas pueden cubrir el fallo y aún ganar bazas por largo; dos picas, no.",
        },
      ],
    },
    {
      heading: "Apostar con tu pareja",
      blocks: [
        {
          type: "p",
          text: "Tu apuesta y la de tu pareja se suman, así que escucha antes de hablar. Si tu pareja ya ha apostado 5 y tu mano está en el límite, lo seguro es el número más bajo: tu equipo solo necesita las bazas suficientes entre los dos. Si el otro equipo ha apostado alto, quedan menos bazas para repartir y tus bazas dudosas (reinas, reyes sin protección) tienen menos opciones de ganar.",
        },
        {
          type: "ul",
          items: [
            "Las cuatro apuestas suelen sumar entre 10 y 12. Si suman 13 o más, alguien va a fallar: juega ajustado.",
            "Si suman 9 o menos, sobran muchas bazas y **vienen sobras**. Prepárate para escaquearte.",
            "Apostar el último es una ventaja: conoces la cuenta de todos y puedes ajustar tu apuesta.",
          ],
        },
      ],
    },
    {
      heading: "Cuándo apostar Nil",
      blocks: [
        {
          type: "p",
          text: "Un Nil (+100 o −100) vale tanto como un contrato de 10 bazas, así que es una gran apuesta con las cartas adecuadas. Busca:",
        },
        {
          type: "ul",
          items: [
            "**Ningún as ni rey**, y ninguna reina de picas sin picas pequeñas que la protejan.",
            "**Pocas picas**, y todas bajas (2, 3, 4). Las picas altas acabarán ganando.",
            "**Cartas bajas en los palos largos.** Un palo como 2-4-7-9 te deja jugar por debajo de casi cualquiera.",
            "**Una pareja que pueda cubrirte**: si tu pareja apuesta alto, puede ganar las bazas que te dan miedo.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["3s", "2s", "9d", "6d", "4d", "2d", "Jc", "8c", "5c", "3c", "7h", "5h", "2h"],
            ring: ["3s", "2s", "2d", "3c", "2h"],
            warn: ["Jc"],
          },
          alt: "Una mano de Nil: 3 y 2 de picas; 9, 6, 4 y 2 de diamantes; J, 8, 5 y 3 de tréboles; 7, 5 y 2 de corazones. Las cartas bajas tienen un aro lima; la J de tréboles, uno naranja.",
          caption: "Un buen Nil: dos picas mínimas y cartas bajas por todas partes. Lo único que preocupa es la J de tréboles: descártala la primera vez que no puedas seguir el palo.",
        },
        {
          type: "p",
          text: "Cómo jugar un Nil: **deshazte pronto de tus cartas más altas**, la primera vez que no puedas seguir el palo. Al final de la mano, cuando todos se quedan sin cartas, una J colgada es muy difícil de perder.",
        },
      ],
    },
    {
      heading: "Proteger el Nil de tu pareja",
      blocks: [
        {
          type: "p",
          text: "Cuando tu pareja apuesta Nil, tu trabajo cambia: ahora la proteges además de hacer tu apuesta. **Juega alto en las bazas que tu pareja podría verse obligada a ganar.** Si sale un palo y tu pareja juega después de ti, pon tu rey o tu as para que su carta pueda pasar por debajo.",
        },
        {
          type: "p",
          text: "Sal a los palos cortos de tu pareja para que pueda descartar sus cartas altas peligrosas, y si tienes un fallo, falla pronto para quedarte las bazas. El otro equipo intentará **reventar el Nil** saliendo con cartas bajas por las que tu pareja no pueda pasar por debajo.",
        },
      ],
    },
    {
      heading: "Evitar las sobras",
      blocks: [
        {
          type: "p",
          text: "Cada 10 sobras cuestan 100 puntos, el trabajo de una mano entera. Cuando el contrato está asegurado, **deja de ganar**: juega tu carta más baja de cada palo y descarta las altas cuando no puedas seguir el palo. Cuenta las bazas sobre la marcha: si tu equipo ya tiene sus 7 y quedan tres bazas, cada una de más es una sobra.",
        },
        {
          type: "tip",
          text: "En una partida igualada, las sobras pueden ser un arma. Si el otro equipo va por 7 u 8 sobras, dejarle ganar bazas inofensivas puede llevarlo a 10 y costarle 100 puntos.",
        },
      ],
    },
    {
      heading: "Hundir al otro equipo",
      blocks: [
        {
          type: "p",
          text: "Cuando el otro equipo apuesta fuerte, hacerle fallar (−10 por baza apostada) puede valer más que tu propio contrato. Señales de que es posible: sus apuestas suman 7 o más y tú tienes cartas que paran sus palos largos.",
        },
        {
          type: "ul",
          items: [
            "**Guarda tus picas altas** para fallar sus cartas ganadoras en vez de sacarlas.",
            "**Sal al palo en el que andan cortos** solo cuando quieras que gasten triunfos.",
            "**Gana la baza con la carta más barata** que baste, para que tu pareja conserve sus cartas altas para después.",
            "Si tú también vas a fallar, al menos asegúrate de que ellos fallen.",
          ],
        },
      ],
    },
    {
      heading: "Hábitos de juego que ganan bazas",
      blocks: [
        {
          type: "ul",
          items: [
            "**Segundo bajo, tercero alto.** Si juegas segundo, guarda tu carta alta; si juegas tercero, juega alto para ganar al que salió o forzar una carta más alta.",
            "**No pises la carta ganadora de tu pareja.** Si el as de Hops ya está ganando, juega bajo y guarda tu rey.",
            "**Sal de tu fuerza**, cobrando los ases pronto, antes de que alguien se quede sin el palo y los falle.",
            "**Cuenta las picas.** Hay 13. Cuando hayas contado las que han salido, sabrás cuándo tu última pica es la más alta.",
          ],
        },
        {
          type: "p",
          text: "Practica todo esto contra Hops en [Spades en GameLake](/es/juegos/spades/): pulsa **Enséñame** y te sugerirá una apuesta o una carta y te explicará por qué. Para las reglas o la puntuación, consulta [cómo jugar a Spades](/es/guias/como-jugar-spades/) y [la puntuación de Spades](/es/guias/puntuacion-spades/).",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cómo sé cuánto apostar en Spades?",
      "Cuenta las cartas que casi seguro ganarán: ases, reyes protegidos, picas altas, y suma más o menos una baza por tener muchas picas o un palo que puedas fallar. Luego redondea hacia abajo.",
    ],
    [
      "¿Es mejor apostar de más o de menos en Spades?",
      "Un poco de menos. No cumplir cuesta 10 puntos por baza apostada; una baza de sobra solo cuesta una sobra.",
    ],
    [
      "¿Cuándo hay que apostar Nil en Spades?",
      "Sin ases ni reyes, con dos o tres picas bajas como mucho y cartas bajas en tus palos largos. Una pareja con una mano fuerte que pueda cubrirte lo hace más seguro.",
    ],
    [
      "¿Cómo se evitan las sobras en Spades?",
      "Apostando con precisión y, cuando el contrato ya está hecho, jugando tus cartas más bajas y descartando las altas para que el otro equipo gane el resto.",
    ],
    [
      "¿Conviene salir a picas en Spades?",
      "Cuando ya están rotas, salir a picas es bueno si tu equipo tiene la mayoría: le quita los triunfos al otro equipo y tus palos ganan.",
    ],
  ],
  related: ["how-to-play-spades", "spades-scoring", "hearts-strategy", "shooting-the-moon-hearts"],
};

export default article;
