import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "good-hangman-words",
  slug: "palabras-para-el-ahorcado",
  game: "hangman",
  title: "Palabras y frases para el ahorcado, para todos los niveles",
  seoTitle: "Palabras y frases para el ahorcado | GameLake",
  description: "Buenas palabras para el ahorcado para niños, familias y fiestas: palabras fáciles, por categoría, refranes, frases divertidas y algunas difíciles.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Las buenas palabras para el ahorcado son **palabras que todo el mundo conoce pero que aun así cuestan unos cuantos intentos**. Para niños, elige **palabras de 5 a 9 letras con letras comunes**, como ELEFANTE o MARIPOSA. Para adultos, usa **categorías** (animales, comida, países) o **frases** como PAN COMIDO. Para un reto de verdad, elige **palabras cortas con letras raras**, como LUZ, JUEZ o KIWI.",
  sections: [
    {
      heading: "Qué hace buena una palabra para el ahorcado",
      blocks: [
        {
          type: "ul",
          items: [
            "**Todo el mundo la conoce.** La gracia está en encontrarla, no en aprender una palabra nueva.",
            "**Encaja con los jugadores.** Palabras largas y amables para los más pequeños; más cortas y traicioneras para adultos.",
            "**Tiene letras variadas.** Una palabra solo con letras comunes se resuelve en pocos intentos; una o dos letras más raras la hacen interesante.",
            "**La categoría ayuda.** Decir «es un animal» hace justa hasta una palabra difícil. El Ahorcado de GameLake siempre la muestra.",
          ],
        },
      ],
    },
    {
      heading: "Palabras fáciles para niños",
      blocks: [
        { type: "p", text: "Las palabras largas son más fáciles, porque cada letra acertada rellena más hueco. Todas estas usan letras comunes y son fáciles de imaginar:" },
        {
          type: "table",
          head: ["Animales", "Comida", "Cosas"],
          rows: [
            ["ELEFANTE", "PLÁTANO", "ARCOÍRIS"],
            ["DELFÍN", "MANZANA", "GLOBO"],
            ["PINGÜINO", "BOCADILLO", "PELUCHE"],
            ["CANGURO", "PALOMITAS", "MUÑECO DE NIEVE"],
            ["TORTUGA", "MAGDALENA", "BICICLETA"],
            ["CONEJO", "ZANAHORIA", "TESORO"],
            ["MARIPOSA", "TORTILLA", "CASTILLO DE ARENA"],
            ["COCODRILO", "CHOCOLATE", "DINOSAURIO"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "EANO", used: [3], slots: "E_E_AN_E", theme: "Animal" },
          alt: "Fichas de letras E, A, N y O, con la O apagada como fallo, sobre el patrón medio resuelto E_E_AN_E de un animal.",
          caption: "Un animal de 8 letras: tras la E, la A y la N (y un fallo) la forma ya dice ELEFANTE.",
        },
      ],
    },
    {
      heading: "Palabras por categoría",
      blocks: [
        {
          type: "table",
          head: ["Categoría", "Palabras"],
          rows: [
            ["Deportes", "FÚTBOL, TENIS, BALONCESTO, NATACIÓN, CICLISMO, VOLEIBOL"],
            ["Países", "MÉXICO, NORUEGA, JAPÓN, BRASIL, EGIPTO, ISLANDIA"],
            ["Oficios", "PILOTO, PANADERO, MÉDICO, FONTANERO, BOMBERO, ASTRONAUTA"],
            ["El tiempo", "TRUENO, VENTISCA, LLOVIZNA, TORNADO, NIEBLA, GRANIZO"],
            ["Música", "GUITARRA, VIOLÍN, TAMBOR, TROMPETA, PIANO, XILÓFONO"],
            ["El mar", "BALLENA, TIBURÓN, CORAL, MEDUSA, LANGOSTA, PULPO"],
            ["El espacio", "PLANETA, COMETA, GALAXIA, COHETE, ASTEROIDE, ÓRBITA"],
            ["Fiestas", "CALABAZA, COPO DE NIEVE, FUEGOS ARTIFICIALES, REGALO, DISFRAZ, DESFILE"],
          ],
        },
      ],
    },
    {
      heading: "Buenas frases para el ahorcado",
      blocks: [
        { type: "p", text: "Las frases son geniales en grupo: los espacios delatan la longitud de las palabras, pero hay muchas letras que encontrar. Muestra los espacios entre palabras desde el principio." },
        {
          type: "table",
          head: ["Refranes y expresiones", "Frases divertidas"],
          rows: [
            ["PAN COMIDO", "FELIZ CUMPLEAÑOS"],
            ["MÁS VALE TARDE QUE NUNCA", "ÉRASE UNA VEZ"],
            ["ESTAR EN LAS NUBES", "HORA DE DORMIR"],
            ["TIRAR LA TOALLA", "HELADO DE CHOCOLATE"],
            ["IRSE POR LAS RAMAS", "VACACIONES DE VERANO"],
            ["A MAL TIEMPO BUENA CARA", "BOCADILLO DE JAMÓN"],
            ["COSTAR UN OJO DE LA CARA", "RESPIRA HONDO"],
            ["EN BOCA CERRADA NO ENTRAN MOSCAS", "NOCHE DE JUEGOS"],
          ],
        },
      ],
    },
    {
      heading: "Unas cuantas difíciles para terminar",
      blocks: [
        { type: "p", text: "¿Quieres poner a alguien en apuros? Las palabras cortas con letras raras pueden con casi todo el mundo: **LUZ, PEZ, JUEZ, KIWI, BÚHO, ÑANDÚ, RELOJ y ZIGZAG**. Mira la lista completa de [palabras difíciles para el ahorcado](/es/guias/palabras-dificiles-ahorcado/) y por qué funcionan." },
        { type: "tip", text: "Juega con ellas en el [Ahorcado de GameLake](/es/juegos/ahorcado/): elige 2 jugadores para escribir una palabra secreta a un amigo en el mismo dispositivo, o En línea para jugar de 2 a 6 personas. Cada palabra en solitario lleva su categoría." },
      ],
    },
  ],
  faq: [
    ["¿Qué palabras van bien para el ahorcado con niños?", "Palabras largas y conocidas con letras comunes: ELEFANTE, MARIPOSA, DELFÍN, GLOBO, CHOCOLATE, BICICLETA y DINOSAURIO. Di también la categoría, como animal o comida."],
    ["¿Qué es una buena frase para el ahorcado?", "Refranes y expresiones que todos conocen, como PAN COMIDO, ÉRASE UNA VEZ, ESTAR EN LAS NUBES o MÁS VALE TARDE QUE NUNCA. Muestra los espacios entre palabras."],
    ["¿Qué palabra larga va bien para el ahorcado?", "Las palabras largas son en realidad más fáciles. BALONCESTO, ASTRONAUTA y DINOSAURIO son buenas opciones largas para una ronda rápida y divertida."],
    ["¿Qué longitud debe tener una palabra del ahorcado?", "Para niños, de 5 a 10 letras. Para adultos que quieren un reto, de 3 a 5 letras con una o dos letras raras."],
    ["¿Hay que decir la categoría en el ahorcado?", "Sí, mantiene el juego justo y divertido, sobre todo con palabras difíciles. Los ahorcados online como el de GameLake la muestran encima de la palabra."],
  ],
  related: ["hard-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
