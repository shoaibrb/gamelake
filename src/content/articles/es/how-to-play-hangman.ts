import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-hangman",
  slug: "como-jugar-al-ahorcado",
  game: "hangman",
  title: "Cómo jugar al ahorcado (y ganar más a menudo)",
  seoTitle: "Cómo jugar al ahorcado: reglas y trucos | GameLake",
  description: "Reglas del ahorcado explicadas fácil: cómo se prepara la palabra, cómo funcionan los aciertos y los fallos, y el orden de letras y los trucos para ganar.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Para jugar al ahorcado, un jugador piensa una **palabra secreta** y dibuja **un guion por cada letra**. El otro dice **una letra cada vez**: si está en la palabra, se escribe en todos los huecos donde va; si no, se añade **un trazo al dibujo del ahorcado**. Gana quien adivina la palabra antes de que el dibujo esté completo. En español, empieza por **la A y la E**, luego **la O y la I**, y después consonantes frecuentes como **S, R, N y L**.",
  sections: [
    {
      heading: "Las reglas",
      blocks: [
        {
          type: "ol",
          items: [
            "Quien elige piensa una palabra y dibuja un guion (_) por cada letra. Decir la **categoría** (un animal, una comida) hace el juego más justo.",
            "Quien adivina dice una letra.",
            "Si la letra está en la palabra, se escribe en **todos** los huecos donde aparece.",
            "Si no está, se dibuja la siguiente parte de la figura y la letra se apunta a un lado para que nadie la repita.",
            "Quien adivina puede decir la palabra entera cuando quiera. Si falla, normalmente cuenta como un fallo.",
            "Quien adivina gana si completa la palabra; quien la eligió gana si el dibujo se termina antes.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "AEOS", used: [2, 3], slots: "_E_A", theme: "Comida" },
          alt: "Fichas de letras A, E, O y S, con la O y la S apagadas como fallos, sobre el patrón _E_A de una comida.",
          caption: "Comida, 4 letras, dos fallos: _E_A puede ser PERA o FETA (SETA ya no, porque la S falló). Buena siguiente letra: R o T.",
        },
      ],
    },
    {
      heading: "¿Cuántos fallos tienes?",
      blocks: [{ type: "p", text: "Depende de lo detallado que sea el dibujo. La figura clásica admite **6 fallos** (cabeza, cuerpo, dos brazos y dos piernas); si se dibuja también la horca (base, poste, travesaño y cuerda), son 10. En el [Ahorcado de GameLake](/es/juegos/ahorcado/) tienes **10 fallos en Fácil, 7 en Normal y 5 en Difícil**." }],
    },
    {
      heading: "Las mejores letras para empezar",
      blocks: [
        {
          type: "table",
          head: ["Orden", "Letras", "Por qué"],
          rows: [
            ["1.ª", "A, E", "Las letras más frecuentes del español."],
            ["2.ª", "O, I", "Con las vocales se ve rápido la forma de la palabra."],
            ["3.ª", "S, R, N, L", "Las consonantes más frecuentes."],
            ["Después", "C, D, T, U, M, P, B, G", "Término medio: deja que el patrón decida."],
            ["Al final", "Ñ, J, Z, X, K, W, Q, F, H, V, Y", "Letras raras: solo cuando el patrón las pida."],
          ],
        },
        { type: "p", text: "**Ojo con las parejas.** La Q siempre va seguida de U (QUESO, PARQUE), y la H muda se esconde al principio o en medio (HUEVO, BÚHO, ALMOHADA). En el juego las tildes no cuentan: la Á de PLÁTANO se adivina con la A. La Ñ, en cambio, es una letra aparte." },
      ],
    },
    {
      heading: "Trucos para ganar al ahorcado",
      blocks: [
        {
          type: "ul",
          items: [
            "**Piensa en patrones, no en letras.** Cuando veas _E_A, haz la lista de palabras que encajan (PERA, FETA, TELA, CENA) y elige la letra que mejor las separa.",
            "**Mira las terminaciones.** -CIÓN, -ADO, -ITO, -ERO y -MENTE aparecen por todas partes; un acierto con la C o la D puede mostrar un final entero.",
            "**Recuerda las parejas.** QU, GU, LL, RR y CH son muy comunes.",
            "**Usa la categoría.** En «Aves», _AR_A es casi seguro GARZA, y _ORO, LORO.",
            "**Di la palabra cuando estés seguro.** Decirla pronto te ahorra fallos para la siguiente ronda.",
          ],
        },
        { type: "tip", text: "¿Atascado en el [Ahorcado de GameLake](/es/juegos/ahorcado/)? Pulsa Enséñame y Hops te sugiere la letra que aparece en más palabras de las que aún encajan con el patrón: el mismo truco que usan los mejores jugadores." },
      ],
    },
    {
      heading: "Variantes para probar",
      blocks: [
        {
          type: "ul",
          items: [
            "**Frases:** adivina un refrán en vez de una palabra, mostrando los espacios. Mira las [palabras y frases para el ahorcado](/es/guias/palabras-para-el-ahorcado/).",
            "**Modo difícil:** palabras cortas con letras raras. Prueba las [palabras difíciles para el ahorcado](/es/guias/palabras-dificiles-ahorcado/).",
            "**Equipos:** dos equipos adivinan por turnos, cada uno con sus propios fallos.",
            "**Palabra del día:** GameLake tiene una palabra compartida cada día, la misma para todos.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["¿Cómo se juega al ahorcado?", "Un jugador elige una palabra secreta y dibuja un guion por cada letra. El otro dice letras: las correctas rellenan sus huecos y las incorrectas añaden una parte al dibujo. Hay que encontrar la palabra antes de que el dibujo esté terminado."],
    ["¿Cuántos intentos hay en el ahorcado?", "Normalmente 6 fallos: cabeza, cuerpo, dos brazos y dos piernas, o más si también se dibuja la horca. En GameLake tienes 10 en Fácil, 7 en Normal y 5 en Difícil. Los aciertos nunca cuentan en tu contra."],
    ["¿Cuál es la mejor primera letra en el ahorcado?", "En español, la A o la E: son las letras más frecuentes. Después prueba la O y la I, y las consonantes S, R, N y L."],
    ["¿Cuál es la palabra más difícil en el ahorcado?", "Las palabras cortas con letras raras y sin A ni E, como JUEZ, LUZ, KIWI o BÚHO. Mira nuestra lista de palabras difíciles para el ahorcado."],
    ["¿Se puede decir la palabra entera en el ahorcado?", "Sí, en cualquier momento. Casi siempre una palabra equivocada cuenta como un fallo."],
    ["¿Puedo jugar al ahorcado online con amigos?", "Sí. En el Ahorcado de GameLake elige 2 jugadores para compartir un dispositivo, o En línea y Jugar con un amigo para enviar un enlace a entre 2 y 6 jugadores."],
  ],
  related: ["hard-hangman-words", "good-hangman-words", "how-to-play-word-ladder"],
};

export default article;
