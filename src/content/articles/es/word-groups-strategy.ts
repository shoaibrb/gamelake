import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-groups-strategy",
  slug: "estrategia-agrupar-palabras",
  game: "groups",
  title: "Estrategia de Agrupar palabras: cómo resolver cualquier tablero",
  seoTitle: "Estrategia de Agrupar palabras: trucos | GameLake",
  description:
    "Trucos para juegos de conexiones de palabras: la palabra con un solo grupo, contar las trampas, probar huecos y mirar dentro de las palabras.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "La mejor estrategia para un juego de agrupar palabras es **encontrar una palabra que solo pueda pertenecer a un grupo** y construir ese grupo a su alrededor, en vez de lanzarte con las cuatro primeras palabras que se parecen. Si **cinco o más palabras** parecen encajar en un grupo, una de ellas es una trampa que va en otro. Para los grupos más difíciles, **prueba cada palabra con un hueco** delante o detrás (PEZ ___, MEDIA ___) y **mira dentro de las palabras largas** por si esconden otras más cortas.",
  sections: [
    {
      heading: "1. No envíes las cuatro primeras que veas",
      blocks: [
        {
          type: "p",
          text: "El grupo evidente suele ser una trampa. Los autores ponen cinco o seis palabras que encajan en la categoría más fácil para que una de ellas le robe el sitio a un grupo más difícil. Antes de enviar, **haz la lista de todas las palabras que podrían encajar** en el grupo que has visto. Si son exactamente cuatro, adelante. Si son cinco, sigue pensando.",
        },
      ],
    },
    {
      heading: "2. Empieza por la palabra con un solo hogar",
      blocks: [
        {
          type: "p",
          text: "Busca la palabra rara: la que al principio no parece encajar en **nada**, o solo en una cosa. Suele pertenecer al grupo naranja o al violeta. Pregúntate qué podría tener en común con otras tres palabras del tablero, y a menudo el grupo aparece.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["NOCHE", "KIWI", "SIERRA", "TECLADO", "VUELTA", "CREMALLERA", "NARANJA", "ENGRANAJE", "ORDENADOR", "MANGO", "HORA", "PEINE", "PORTÁTIL", "LUNA", "CEREZA", "ACORDEÓN"],
            picked: ["CREMALLERA"],
            mistakes: 0,
          },
          alt: "Un tablero de 4 por 4: NOCHE, KIWI, SIERRA, TECLADO, VUELTA, CREMALLERA, NARANJA, ENGRANAJE, ORDENADOR, MANGO, HORA, PEINE, PORTÁTIL, LUNA, CEREZA, ACORDEÓN. CREMALLERA está seleccionada en lima.",
          caption: "CREMALLERA casi no encaja en nada… salvo en «tienen dientes». Busca tres más: SIERRA, ENGRANAJE, PEINE.",
        },
      ],
    },
    {
      heading: "3. Cuenta las candidatas",
      blocks: [
        {
          type: "p",
          text: "Cuando un grupo tiene más de cuatro candidatas, las que sobran pertenecen a otro grupo. En el tablero de arriba, MEDIA va delante de NOCHE, VUELTA, HORA, LUNA **y** NARANJA: cinco candidatas para un grupo de cuatro. Así que una de ellas es una trampa.",
        },
        {
          type: "p",
          text: "¿Cuál? Mira lo que queda después de las teclas (TECLADO, ORDENADOR, PORTÁTIL, ACORDEÓN) y los dientes (CREMALLERA, SIERRA, ENGRANAJE, PEINE): KIWI, MANGO y CEREZA, que son **frutas**, necesitan una cuarta. La NARANJA también es una fruta, así que va ahí, y el grupo de MEDIA es NOCHE, VUELTA, HORA y LUNA. Averiguar qué palabras sobran en cada grupo es la clave de los tableros difíciles.",
        },
        {
          type: "tip",
          text: "Apunta las candidatas cuando un tablero se complique. Ver cinco palabras bajo un mismo título hace que la trampa salte a la vista.",
        },
      ],
    },
    {
      heading: "4. Prueba un hueco delante y detrás",
      blocks: [
        {
          type: "p",
          text: "Los grupos de completar el hueco (naranja en GameLake) son los que más se escapan. Di cada palabra con una palabra corriente delante o detrás: PEZ ___, ___ DE MAR, MEDIA ___, GUARDA___, PORTA___. Si de repente tres o cuatro palabras forman expresiones, lo has encontrado.",
        },
        {
          type: "table",
          head: ["Prueba…", "Palabras que podrían encajar"],
          rows: [
            ["PEZ ___", "ESPADA, GLOBO, PAYASO, MARTILLO, LUNA"],
            ["___ DE MAR", "ESTRELLA, ERIZO, CABALLITO, LOBO"],
            ["MEDIA ___", "NOCHE, LUNA, NARANJA, VUELTA, HORA"],
            ["PORTA___", "AVIONES, VOZ, FOLIO, MONEDAS"],
          ],
          caption: "Huecos habituales en los tableros en español.",
        },
      ],
    },
    {
      heading: "5. Mira dentro de las palabras largas",
      blocks: [
        {
          type: "p",
          text: "El grupo violeta suele ser un juego de palabras: una palabra escondida, un número, una letra muda. Las palabras largas que no encajan en nada son la mejor pista. Léelas despacio y busca palabras más cortas dentro: za**PATO**, g**RANA**da, g**LOBO**, pi**RATA** esconden animales. Otros grupos de juego de palabras usan palabras que se leen igual al revés (RADAR, SOMOS) o que empiezan por hache muda.",
        },
      ],
    },
    {
      heading: "6. Resuelve el grupo fácil al final, no al principio",
      blocks: [
        {
          type: "p",
          text: "Parece al revés, pero la categoría más fácil es la que más probablemente lleva una trampa. Si encuentras primero el grupo más difícil, el fácil se resuelve solo al final, porque solo quedarán cuatro palabras. Cuando dudes, resuelve el grupo que tenga **exactamente cuatro** candidatas claras, sea del color que sea.",
        },
      ],
    },
    {
      heading: "7. Aprovecha «¡Te falta una!»",
      blocks: [
        {
          type: "p",
          text: "«¡Te falta una!» te dice que tres de tus cuatro son correctas. No cambies palabras al azar: piensa cuál de tus cuatro podría pertenecer también a otro grupo y qué palabra libre podría sustituirla. Un cambio pensado vale más que tres a ciegas.",
        },
      ],
    },
    {
      heading: "8. Mezcla y vuelve a mirar",
      blocks: [
        {
          type: "p",
          text: "Los ojos agrupan las palabras que están juntas. **Mezclar** las cambia de sitio y rompe los falsos patrones. Si sigues atascado, **Enséñame** hace que Hops te diga el grupo más fácil que queda y te dé una de sus palabras, sin resolvértelo.",
        },
        {
          type: "p",
          text: "¿Eres nuevo en el juego? Empieza por [cómo jugar a Agrupar palabras](/es/guias/como-jugar-agrupar-palabras/) o [juega un tablero ahora](/es/juegos/agrupar-palabras/). Hay uno diario nuevo cada día.",
        },
      ],
    },
  ],
  faq: [
    [
      "¿Cuál es la mejor estrategia para los juegos de conexiones de palabras?",
      "Encontrar una palabra que solo encaje en un grupo y partir de ahí, contar cuántas palabras encajan en cada grupo y buscar los grupos de completar huecos y de palabras escondidas antes de enviar el evidente.",
    ],
    [
      "¿Cómo se detecta una trampa?",
      "Si cinco o más palabras encajan en un grupo, una pertenece a otro. Encuentra el grupo que la necesita y la palabra que sobra se aclara sola.",
    ],
    [
      "¿Qué grupo es el más difícil?",
      "Normalmente el de juego de palabras (violeta en GameLake): palabras escondidas, palíndromos y otros trucos. Después vienen los de completar el hueco (naranja).",
    ],
    [
      "¿Conviene arriesgar cuando no estás seguro?",
      "Solo cuando ya lo has acotado. Tienes cuatro fallos, así que un intento que te enseñe algo (como «¡Te falta una!») puede valer la pena, pero los intentos al azar se acaban rápido.",
    ],
  ],
  related: ["how-to-play-word-groups", "how-to-unscramble-words", "5-letter-word-game-strategy", "best-starting-words"],
};

export default article;
