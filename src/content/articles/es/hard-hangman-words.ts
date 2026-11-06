import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "hard-hangman-words",
  slug: "palabras-dificiles-ahorcado",
  game: "hangman",
  title: "Palabras difíciles para el ahorcado (y por qué funcionan)",
  seoTitle: "Palabras difíciles para el ahorcado | GameLake",
  description: "Las palabras más difíciles de adivinar en el ahorcado: cortas, con letras raras como J, Z, Ñ o K y sin A ni E, más los finales trampa y por qué despistan.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Las palabras más difíciles para el ahorcado son **cortas, con letras raras y sin las vocales habituales**, como **LUZ, JUEZ, KIWI, BÚHO o ZIGZAG**. Las palabras largas son más fáciles, porque cada acierto rellena muchos huecos. Elige palabras con **J, Z, Ñ, X, K, W o Q**, que **no tengan A ni E** (las dos primeras letras que prueba casi todo el mundo en español) o que **terminen de forma rara** (RELOJ, FÉNIX), y a quien adivina se le acabarán los fallos enseguida.",
  sections: [
    {
      heading: "Por qué algunas palabras son tan difíciles",
      blocks: [
        { type: "p", text: "En español casi todos empiezan por las vocales y las letras comunes: A, E, O, I, y luego S, R, N, L. Una palabra difícil no da nada con esas letras. Tres cosas la hacen dura:" },
        {
          type: "ul",
          items: [
            "**Es corta.** Una palabra de 3 o 4 letras tiene pocos huecos: cada fallo pesa mucho y el patrón da pocas pistas.",
            "**Usa letras raras.** Ñ, J, Z, X, K, W y Q se prueban tarde, cuando ya se han acumulado los fallos.",
            "**No tiene A ni E.** LUZ, KIWI y BÚHO esquivan las dos primeras letras que casi todo el mundo dice.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "AEOSRN", used: [0, 1, 2, 3, 4, 5], slots: "___", theme: "Palabra oculta: LUZ" },
          alt: "Seis fichas de letras apagadas, A E O S R N, todas falladas, sobre tres huecos vacíos.",
          caption: "Adivinando LUZ: las seis letras más populares fallan. En Difícil, la partida ya ha terminado.",
        },
      ],
    },
    {
      heading: "Palabras cortas con letras raras",
      blocks: [
        { type: "p", text: "Son las más duras de todas. Ninguna es rara de verdad: todo el mundo las conoce, pero esquivan las letras que se prueban primero." },
        {
          type: "table",
          head: ["3–4 letras", "5 letras", "6 o más"],
          rows: [
            ["PEZ", "RELOJ", "ZIGZAG"],
            ["LUZ", "ÑANDÚ", "XILÓFONO"],
            ["VOZ", "YOGUR", "PIJAMA"],
            ["JUEZ", "JAQUE", "JAQUECA"],
            ["KIWI", "BOXEO", "KÉTCHUP"],
            ["TAXI", "FUGAZ", "AZABACHE"],
            ["BÚHO", "BUZÓN", "JIRAFA"],
            ["ZINC", "KOALA", "ALHAJA"],
          ],
          caption: "En el juego las tildes no cuentan (la Ú de BÚHO es una U), pero la Ñ es una letra aparte.",
        },
      ],
    },
    {
      heading: "Palabras sin A ni E",
      blocks: [
        {
          type: "table",
          head: ["Cortas", "Más largas"],
          rows: [
            ["LUZ", "BIKINI"],
            ["CRUZ", "OTOÑO"],
            ["KIWI", "ZORRO"],
            ["BÚHO", "CUSCÚS"],
            ["JUDO", "CHURRO"],
            ["ZUMO", "MOSQUITO"],
            ["RUGBY", "CUCURUCHO"],
            ["YOGUR", "FÚTBOL"],
          ],
          caption: "Las dos primeras letras fallan. Solo quien prueba pronto la U, la O o la I tiene opciones.",
        },
      ],
    },
    {
      heading: "Trampas: préstamos y finales raros",
      blocks: [
        { type: "p", text: "Las palabras que vienen de otras lenguas y los finales poco habituales rompen los patrones que todos esperan en español:" },
        {
          type: "ul",
          items: [
            "**Préstamos con letras raras:** KÉTCHUP, KARATE, HOCKEY, JERSEY, WIFI, SÁNDWICH",
            "**Finales en J, X o Z:** RELOJ, CARCAJ, FÉNIX, TÓRAX, LÁPIZ, AVESTRUZ",
            "**Letras raras repetidas:** ZIGZAG, CUSCÚS, BIKINI, KIWI",
          ],
        },
        { type: "tip", text: "¿Juegas con amigos? Elige una palabra que todos conozcan. Una palabra rarísima gana, pero no tiene gracia. LUZ, JUEZ y KIWI son justas y aun así durísimas." },
      ],
    },
    {
      heading: "Cómo adivinar una palabra difícil",
      blocks: [
        {
          type: "ol",
          items: [
            "Si la palabra es **corta y la A y la E han fallado**, prueba **la U y la O** enseguida.",
            "Si aparece una **Z, una J o una X al final**, piensa en terminaciones como -UZ, -OZ, -EZ, -OJ o -AX.",
            "Usa la **categoría** si la hay: en cuanto sabes que es un animal, ÑU, BÚHO y KOALA vienen rápido a la cabeza.",
          ],
        },
        { type: "p", text: "Más trucos en [cómo jugar y ganar al ahorcado](/es/guias/como-jugar-al-ahorcado/). ¿Quieres palabras más fáciles para niños o una fiesta? Mira las [palabras y frases para el ahorcado](/es/guias/palabras-para-el-ahorcado/)." },
        { type: "tip", text: "En el [Ahorcado de GameLake](/es/juegos/ahorcado/), con 2 jugadores uno escribe una palabra secreta para el otro, y en las mesas online caben de 2 a 6 amigos. Prueba alguna de estas con ellos." },
      ],
    },
  ],
  faq: [
    ["¿Cuál es la palabra más difícil en el ahorcado?", "En español suelen ser palabras cortas sin A ni E y con letras raras, como LUZ, JUEZ, KIWI o BÚHO: esquivan las letras que casi todos prueban primero."],
    ["¿Son difíciles las palabras largas en el ahorcado?", "Normalmente no. Tienen muchos huecos, así que casi cada acierto descubre varias letras y la forma de la palabra aparece rápido. Las cortas con letras raras son más difíciles."],
    ["¿Qué palabras difíciles van bien para jugar con amigos?", "Palabras cortas y conocidas con letras raras: LUZ, PEZ, JUEZ, KIWI, BÚHO, RELOJ, YOGUR y ZIGZAG. Todos las conocen, pero esquivan las letras habituales."],
    ["¿Qué letra pruebo si la A y la E no están?", "La O o la U, y después la I. Palabras como LUZ, CRUZ, ZUMO, JUDO o KIWI no tienen ni A ni E."],
    ["¿Qué palabra difícil de 5 letras hay para el ahorcado?", "RELOJ, ÑANDÚ, YOGUR, JAQUE, BOXEO, FUGAZ y BUZÓN son buenas opciones de 5 letras."],
  ],
  related: ["good-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
