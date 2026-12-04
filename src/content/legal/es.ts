import type { LegalSet } from "./types";

const es: LegalSet = {
  updatedLabel: "Última actualización",
  about: {
    title: "Sobre GameLake",
    description: "GameLake es un sitio de juegos gratis en el navegador: {games} juegos para jugar solo, con amigos en línea o en un mismo dispositivo, en 12 idiomas.",
    sections: [
      {
        heading: "Qué es GameLake",
        body: [
          "GameLake es un sitio de juegos gratis que funciona en el navegador del móvil, la tableta o el ordenador. Hay {games} juegos, todos hechos por nosotros, cada uno con su propio estilo y sonido.",
          "Categorías: juegos de cartas, de mesa, de puzles, de palabras, arcade, io e idle, además de juegos para parejas y fiestas.",
        ],
      },
      {
        heading: "Juega con otros",
        body: [
          "{online} juegos se pueden jugar en línea. Envía a un amigo un enlace o un código de seis letras, publica un reto abierto o jugad en un mismo dispositivo. Si nadie se une, Hops ocupa el asiento libre.",
          "Con una cuenta puedes añadir amigos, ver quién está conectado y chatear en mesas privadas (13+).",
        ],
      },
      {
        heading: "Algo nuevo cada día",
        body: [
          "{daily} juegos tienen un reto diario, el mismo para todos ese día. Mantén tu racha, sube de nivel, gana recompensas y escala en las clasificaciones.",
        ],
      },
      {
        heading: "Doce idiomas",
        body: [
          "Inglés, español, portugués, turco, francés, alemán, polaco, italiano, neerlandés, sueco, japonés y coreano. Los juegos de palabras usan listas reales de cada idioma: un crucigrama en español es un crucigrama en español.",
        ],
      },
      {
        heading: "Justo por diseño",
        body: [
          "Decide la habilidad. Los puzles, repartos y niveles salen solo de las reglas del juego, nunca de cómo has jugado, así que nada está ajustado para que pierdas. ¿Atascado? Toca a Hops para Enséñame: te muestra la siguiente jugada y por qué.",
          "Los anuncios nunca aparecen dentro de un juego ni en la página de inicio. Las guías y las páginas de juego pueden mostrar anuncios de Google alrededor del contenido.",
        ],
      },
      {
        heading: "Juega a tu manera",
        body: [
          "Juega como invitado sin rellenar nada. Una cuenta solo necesita usuario y contraseña, sin correo, y guarda tu progreso en todos tus dispositivos. Cualquier juego se puede guardar para jugar sin conexión.",
        ],
      },
      {
        heading: "Quién está detrás",
        id: "contact",
        body: [
          "GameLake es independiente y crea sus propios juegos. Ideas, errores o preguntas: [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Avisos de código abierto",
        body: [
          "Las listas de palabras usan datos de wordfreq de Robyn Speer y colaboradores (CC BY-SA 4.0). El análisis de partidas de Ajedrez usa [Stockfish](https://stockfishchess.org) (GNU GPL v3; [licencia y código](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Política de privacidad",
    description: "Qué guarda GameLake en tu dispositivo y en nuestros servidores, por qué, cuánto tiempo, tus opciones y derechos, y cómo eliminarlo.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "En resumen",
        body: [
          "GameLake recopila lo mínimo posible. No necesitas darnos tu nombre ni tu correo electrónico para jugar. No vendemos tus datos y puedes eliminar tu cuenta y tus puntuaciones en cualquier momento. Los anuncios nunca aparecen dentro de un juego; las guías y las páginas de juego pueden mostrar anuncios de Google alrededor del contenido, que solo usan cookies con tu consentimiento cuando la ley lo exige.",
        ],
      },
      {
        heading: "Quién gestiona GameLake",
        body: ["GameLake (gamelake.com) es responsable de los datos descritos aquí. Contacto: hello@gamelake.com."],
      },
      {
        heading: "Qué se guarda en tu dispositivo",
        body: [
          "Para que los juegos funcionen, guardamos algunas cosas en el almacenamiento local de tu navegador: tu progreso y tus partidas guardadas, ajustes como el sonido, tu nivel, tu XP y los premios que usas y, cuando terminas una partida, una clave de sesión aleatoria que vincula este dispositivo con tu jugador invitado o tu cuenta.",
          "Mientras una pestaña está abierta, también guarda un breve marcador de los datos más recientes que ha recibido de nuestra base de datos, para que las páginas que abras después muestren tus últimas puntuaciones y ajustes. No contiene nada sobre ti y se borra al cerrar la pestaña.",
          "Esto se queda en tu dispositivo. Puedes eliminarlo en cualquier momento borrando los datos de este sitio en tu navegador.",
        ],
      },
      {
        heading: "Qué se guarda en nuestros servidores",
        body: [
          "Perfil de jugador: un ID de jugador aleatorio, tu apodo (uno aleatorio como \"Ripple902\" hasta que lo cambies), tu nivel, los premios que usas y tu progreso en los juegos, para poder restaurarlo en otro dispositivo. También guardamos un país aproximado (un código de dos letras de Cloudflare, nunca tu IP ni tu ciudad), que ve nuestro equipo junto a tu perfil.",
          "Cuenta (solo si creas una): tu nombre de usuario y una contraseña cifrada de forma segura mediante hash. Nunca guardamos tu contraseña en sí y una dirección de correo solo si la añades o entras con Google o Discord (ver abajo). Si no puedes entrar en tu cuenta, nuestro equipo puede crear un enlace de un solo uso (sirve una vez, durante 24 horas) para que elijas una contraseña nueva; nunca la vemos. Guardamos una nota de los cambios que nuestro equipo hace en una cuenta, como una puntuación corregida o una recompensa regalada, hasta que la cuenta se borra. Algunos juegos también guardan una copia de tu partida en tu cuenta para que puedas seguir desde otro dispositivo (por ahora: Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). Se sustituye cada vez que juegas y se borra con tu cuenta.",
          "Puntuaciones: el juego, el modo, la puntuación, si ganaste y cuándo jugaste, para que funcionen las clasificaciones y tu historial. Tu apodo, tu nivel, tu marco y tu título se muestran públicamente en las clasificaciones.",
          "Ligas (con cuenta): cada partida terminada suma puntos de liga en nuestro servidor a partir del juego, el modo, si ganaste y el día; las partidas online las suma el servidor de mesas. Guardamos tus puntos, tu liga y tu grupo de cada semana, los días que jugaste, cómo acabó cada semana (puesto y si subiste o bajaste), los premios de liga, los juegos en los que has ganado puntos y los toques entre amigos (uno al día). Tu apodo, bandera, nivel, marco, puntos y días jugados se muestran a los demás jugadores de tu grupo y en las clasificaciones. Los recuentos diarios se borran a los 3 días y los toques a los 2; el historial semanal se guarda mientras tengas cuenta y se borra con ella. Este dispositivo recuerda los puestos de tu grupo que viste por última vez (gl-lb-seen) y las partidas pendientes de enviar (gl-league-q).",
          "Recuentos de uso anónimos: cada día contamos cuántas veces se abren las páginas y cuántas partidas se empiezan y se terminan, por idioma y tipo de dispositivo (teléfono, tableta o computadora). Estos recuentos no están vinculados a ti, a tu dispositivo ni a tu dirección IP. Para distinguir visitantes de páginas vistas, cada visita recibe además un código diario: un código de un solo sentido creado a partir de tu dirección IP y tu tipo de navegador, mezclados con una clave aleatoria que cambia cada día y luego se borra. Nunca guardamos la dirección IP; el código no permite identificarte, cambia de un día a otro y se borra a los 35 días.",
          "Actividad de visitas y partidas: durante una visita registramos qué juegos abres, empiezas, terminas o dejas, cuánto tiempo juegas de forma activa (solo mientras la página está abierta y la estás usando) y si compartes un juego, invitas a alguien o pides la revancha, junto con el código de país, el tipo de dispositivo, el idioma y de dónde llegaste (por ejemplo, un buscador, la app que abrió el enlace o las etiquetas de campaña del enlace) y la página por la que entraste. Si tienes una cuenta o un perfil de invitado, esto se vincula a él para que nuestro equipo pueda ver la actividad de un jugador. Para contar a quienes vuelven usamos una cookie, gl_v, con un código aleatorio. Solo se envía a nuestra dirección de recuento, dura 13 meses y se renueva cuando vuelves. Donde la ley exige consentimiento (UE/EEE, Reino Unido, Suiza, Turquía y Brasil), solo se crea si aceptas en el aviso de cookies, y nunca si tu navegador envía la señal Global Privacy Control; si después la rechazas, se borra en tu siguiente visita. Para dejar fuera a los bots también comprobamos si una visita llega desde la red de un centro de datos. Estos registros se borran a los 13 meses. También contamos cuándo se muestra o se toca el logotipo o el botón de un patrocinador, y cuándo se consigue o se usa una recompensa patrocinada, para dar totales a los patrocinadores; ellos nunca saben quién eres. En cada partida también contamos cuántas veces tocas la pantalla o pulsas una tecla en el juego, y anotamos si te fuiste con su pantalla de inicio todavía abierta, para ver dónde un juego pierde jugadores. Cuando publicamos una notificación (en la campana de Perfil o como una tarjeta en la esquina de la página), contamos cuándo se muestra, se cierra o se toca su botón. Tu navegador recuerda qué notificaciones has visto y cerrado (gl-notice-seen, gl-notice-closed, gl-notice-shown) y, si tienes una cuenta, las que cerraste se guardan con tu progreso para que sigan cerradas en tus otros dispositivos. Cuando compartes o abres un enlace de invitación, creas o te unes a una mesa en línea o juegas una partida rápida, también guardamos el código corto de esa mesa y si conseguiste sitio (y si no, por qué: por ejemplo, la mesa estaba llena o nuestro servidor no respondió), para que nuestro equipo vea qué invitaciones funcionan y quién jugó con quién. También anotamos la zona horaria de tu dispositivo (por ejemplo, UTC+3), para que nuestro equipo vea las horas de juego en tu propio horario. En algunos juegos también anotamos hasta dónde llegó una partida (por ejemplo, qué pregunta, carta o cerradura alcanzaste), para ver dónde se detiene la gente. También registramos qué páginas abres durante una visita (por ejemplo una guía, un juego o una página de categoría), en qué orden y cuánto tiempo pasas activamente en cada una, para ver qué páginas lee la gente y si después se pone a jugar. Estos registros de páginas se borran a los 100 días.",
          "Informes de errores: si algo falla en una página, nos envía el mensaje de error, la página y el juego, la versión del sitio y una breve descripción del dispositivo (como \"iOS, Safari, móvil\"), para que podamos arreglarlo. No incluye nada que te identifique y los informes se borran a los 30 días.",
          "Registros de seguridad: para evitar que alguien intente adivinar contraseñas o saturar el sitio, registramos brevemente la dirección IP usada en los intentos de inicio de sesión, de registro y de creación de invitados. Estos registros se eliminan pasadas 24 horas.",
        ],
      },
      {
        heading: "Entrar con Google, Discord o un correo",
        body: [
          "Puedes registrarte o entrar con Google o Discord en lugar de con una contraseña. Entonces recibimos de ellos el número de tu cuenta allí, el nombre que usas allí y tu dirección de correo (de Discord solo si Discord la ha verificado). Los usamos solo para que entres, para mostrar el nombre la primera vez y para que \"¿Olvidaste la contraseña?\" pueda llegarte. Nunca publicamos nada por ti ni recibimos tus contactos ni tu contraseña. Puedes quitar Google o Discord en Yo › Ajustes › Formas de entrar (siempre que quede una forma de entrar); al borrar tu cuenta se borra todo.",
          "Si añades un correo tú mismo, te enviamos un mensaje con un enlace para confirmarlo; el enlace sirve durante 24 horas. Cuando usas \"¿Olvidaste la contraseña?\", enviamos un enlace al correo de tu cuenta para que elijas tú una contraseña nueva; sirve una vez, durante 30 minutos. No enviamos ningún otro correo ni te añadimos a listas de correo. Los correos salen a través del servicio de correo de Cloudflare.",
        ],
      },
      {
        heading: "Chat en mesas privadas",
        body: [
          "En las mesas que abres con el enlace de un amigo, los jugadores con cuenta que han terminado 3 partidas online pueden escribir mensajes; las mesas de partida rápida solo tienen emotes predefinidos. El chat es para mayores de 13 años.",
          "Guardamos cada mensaje escrito con tu ID de jugador, tu nombre de usuario, el código de la mesa, el juego y la hora, incluidos los mensajes que nuestro filtro automático bloqueó (nunca se muestran a nadie). Los guardamos 30 días para poder revisar reportes y proteger a los jugadores, y luego los borramos. Si un jugador es reportado, advertido, silenciado o bloqueado, sus mensajes se guardan con ese caso hasta 1 año.",
          "Si alguien reporta a un jugador, el reporte guarda una copia de los mensajes recientes de la mesa. Los reportes, silencios y bloqueos, y cualquier apelación que envíes, se guardan 1 año como registro de cómo los gestionamos, y pueden compartirse con las autoridades si la ley lo exige. Ocultar los mensajes de alguien solo cambia tu pantalla y no se guarda.",
          "Para que los jugadores bloqueados no puedan simplemente crear otra cuenta, también guardamos una huella codificada de la red desde la que escribes: un hash cifrado con clave y de un solo sentido de tu dirección IP (la dirección nunca se guarda). Se borra a los 30 días. Si se bloquea una cuenta, las huellas de sus redes se guardan mientras dure el bloqueo, como máximo 30 días, y una cuenta nueva creada después del bloqueo que escriba desde una de ellas queda retenida hasta que la revisemos. Las cuentas creadas antes del bloqueo nunca se ven afectadas.",
          "El filtro y los silencios automáticos funcionan en nuestros servidores; una persona de nuestro equipo revisa los reportes y las apelaciones. Puedes apelar un silencio o un bloqueo una vez desde el chat.",
        ],
      },
      {
        heading: "Amigos, retos y notificaciones",
        body: [
          "Antes de chatear o añadir amigos, te pedimos el año en que naciste. Solo guardamos si tienes 13 años o más, nunca el año: en tu cuenta y en este dispositivo (gl-age). Con menos de 13 no hay chat ni amigos; todos los juegos, también los online, siguen funcionando. Para proteger a los menores de 13 años, revisamos automáticamente los mensajes del chat por si alguien dice que tiene menos de 13, y los jugadores pueden denunciar a quien parezca menor de 13. Nuestro equipo puede entonces revisar el chat, las partidas y las personas con las que juega esa cuenta, y puede marcarla como menor de 13 o volver a preguntar la edad.",
          "Con una cuenta puedes añadir amigos. Guardamos tus amigos, las solicitudes de amistad (se borran a los 60 días si nadie responde), los jugadores que bloqueas y con qué cuenta jugaste online y cuándo (se borra a los 90 días; sirve para \"habéis jugado juntos\" y para saber quién puede enviarte solicitudes). Tus opciones de privacidad (quién puede enviarte solicitudes, quién puede retarte, quién te ve conectado) se guardan con tu cuenta. Todo empieza en privado y todo se borra con tu cuenta.",
          "Los retos abiertos que publicas se quedan en nuestro servidor de mesas hasta 10 minutos con tu nombre, tu nivel y el juego; no se guarda nada más. Tus amigos ven que estás conectado solo mientras GameLake está abierto en una de tus pestañas, y solo si lo permites. En una mesa online, los demás jugadores ven una pequeña bandera del país desde el que te conectas; la mesa la olvida al cerrarse.",
          "Cuando tus amigos pueden verte en línea, también ven en qué página de juego estás («Jugando a Ajedrez»); no se guarda nada al cerrarla. En una partida entre dos cuentas guardamos cuántas veces ganó cada uno contra el otro en ese juego (se borra al año), para que Amigos muestre «vas 2–1 contra ella».",
          "Si activas las notificaciones, guardamos la dirección push de tu navegador, el idioma y la zona horaria y, si has iniciado sesión, tu cuenta, para que te llegue el reto de un amigo o el aviso de que alguien aceptó el tuyo. Cada push va vacío; tu dispositivo nos pide el texto, que guardamos 30 días en tu bandeja de Perfil. No las enviamos entre las 23:00 y las 8:00 de tu hora. Desactívalas cuando quieras en Perfil › Ajustes.",
          "En Perfil › Ajustes eliges qué avisos te llegan: desafíos diarios, racha a punto de acabar (a las 20:00, según tu progreso guardado: último día de diario, racha y escudos), retos y revanchas, y recompensas nuevas (como la corona de la semana pasada). Guardamos esa elección con tu dirección push y en este dispositivo (gl-push-off). Con una cuenta, los retos, la racha a punto de acabar y las coronas también llegan a la bandeja de Perfil aunque los avisos estén apagados; este dispositivo recuerda qué has leído o descartado allí y qué recompensas ha visto desbloquearse (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). Tu progreso guarda también unos pocos datos de cada mes (partidas jugadas, tu juego favorito, tu mejor racha de diarios, tu mejor puesto semanal y las insignias nuevas) para el resumen del mes en Perfil; la imagen del resumen se crea en tu dispositivo y no va a ninguna parte salvo que la compartas o la guardes. Este dispositivo recuerda cuándo abriste Perfil por última vez y tu puesto semanal (gl-me-seen, gl-me-rank0), para la tarjeta «Mientras no estabas» y los puestos que has subido esta semana. Cuando el jugador justo por encima de ti en la tabla de esta semana supera uno de tus récords, Perfil y el buzón te lo dicen, a partir de las puntuaciones que ya están en las clasificaciones; este dispositivo recuerda cuándo te lo mostró por primera vez (gl-rival-seen).",
        ],
      },
      {
        heading: "Si nos envías un juego",
        body: [
          "Cuando envías un juego desde la página Para desarrolladores, guardamos tu nombre o el de tu estudio, tu email, el título, la descripción, la categoría y los idiomas del juego, los enlaces que nos das, el idioma de la página y cuándo lo enviaste. Solo lo usamos para revisar el juego y responderte sobre él, con tu consentimiento. No te añadimos a ninguna lista de correo.",
          "Conservamos los envíos hasta 12 meses después de terminar de revisarlos, o más tiempo si publicamos el juego (para poder darte el crédito). Escríbenos a hello@gamelake.com y borraremos el tuyo antes. Para frenar el spam, la dirección IP desde la que se envía el formulario se guarda en nuestros registros de seguridad hasta 24 horas.",
          "Juegos insertados: cuando un juego de GameLake está insertado en otra web, contamos cuántas veces se carga al día y en qué web (solo el nombre de dominio), y cuántas personas distintas lo vieron ese día, con el mismo código diario. Los juegos insertados no crean perfil de jugador ni envían puntuaciones; el progreso se queda en el navegador.",
        ],
      },
      {
        heading: "Si nos escribes un email",
        body: [
          "Cuando escribes a hello@gamelake.com, guardamos tu mensaje, tu dirección de email y tu nombre tal como los envía tu programa de correo, los archivos adjuntos y nuestras respuestas en nuestro propio buzón, alojado en Cloudflare (que también entrega los emails que enviamos). Los usamos solo para responderte y nunca te añadimos a una lista de correo. Guardamos cada conversación hasta 2 años después del último mensaje; los mensajes que borramos o marcamos como spam se eliminan a los 30 días. Pídenoslo y borraremos los tuyos antes.",
        ],
      },
      {
        heading: "Si apoyas GameLake en Patreon",
        onlyWhen: "support",
        body: [
          "Si decides apoyar GameLake en Patreon, los pagos los gestiona Patreon según su propia política de privacidad; nunca vemos tu tarjeta ni tus datos bancarios. Cuando conectas Patreon a tu cuenta de GameLake, Patreon solo nos dice tu número de cuenta de Patreon, si apoyas GameLake y cuánto al mes. Lo guardamos con tu cuenta para activar o quitar tus ventajas y tu insignia, y Patreon nos avisa cuando cambia. Tu nombre de GameLake puede aparecer en el muro de apoyos (nunca la cantidad); puedes ocultarlo o desconectar Patreon en Yo › Ajustes, y se borra con tu cuenta.",
        ],
      },
      {
        heading: "Para qué lo usamos",
        body: [
          "Usamos estos datos solo para hacer funcionar los juegos, guardar tu progreso, mostrar las clasificaciones, mantener el sitio seguro y entender qué juegos disfruta la gente. Nuestra base legal es prestar el servicio que nos pides y nuestro interés legítimo en mantenerlo seguro y mejorarlo.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "GameLake no usa cookies para jugar. Establecemos una cookie de seguridad para los administradores del sitio. También usamos Google Analytics (Google Ireland Limited y Google LLC), que establece las cookies _ga y _ga_ seguida de un código. Duran hasta 2 años y nos ayudan a ver qué páginas y juegos se usan, con tu dirección IP anonimizada. Donde la ley exige tu consentimiento (UE/EEE, Reino Unido, Suiza, Turquía y Brasil) te preguntamos una sola vez, con un aviso pequeño, y no se carga nada de Google si no aceptas; \"Rechazar\" funciona igual que \"Aceptar\". En el resto de lugares, incluido Estados Unidos, Google Analytics funciona salvo que lo rechaces. En todas partes puedes cambiar tu elección cuando quieras en \"Ajustes de cookies\", al pie de la página (al rechazar se borran las cookies), y respetamos la señal Global Privacy Control de tu navegador. En la UE/EEE, el Reino Unido y Suiza, este aviso puede ser el mensaje de consentimiento de Google, que también pregunta por los anuncios de nuestras guías (ver \"Anuncios en las guías\"). Nuestro propio contador de visitas también usa una cookie, gl_v (un código aleatorio para contar a quienes vuelven, 13 meses), con las mismas reglas de consentimiento. Nuestro aviso también tiene \"Más opciones\", donde puedes permitir la analítica y los anuncios personalizados por separado; con los anuncios personalizados desactivados, los anuncios de GameLake no usan cookies para perfilarte.",
        ],
      },
      {
        heading: "Anuncios en las guías",
        body: [
          "Nuestras guías de estrategia pueden mostrar anuncios de Google AdSense (Google Ireland Limited y Google LLC). Los juegos en sí y la página de inicio nunca muestran anuncios. Las páginas de juego pueden mostrarlos alrededor del juego (al lado, bajo la fila de juegos y junto a su guía), nunca dentro de él; todo lo que esta sección dice de las guías se aplica también a ellas. En las guías, Google y sus socios publicitarios pueden usar cookies y tecnologías similares para mostrar anuncios, limitar cuántas veces los ves, medirlos y evitar el fraude y, si lo permites, elegir anuncios según tus intereses. Google actúa como responsable independiente de este tratamiento; puedes ver cómo usa los datos en [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).",
          "En la UE/EEE, el Reino Unido y Suiza te pedimos el consentimiento con el mensaje de Google, que enumera las finalidades y los socios publicitarios; puedes aceptar, rechazar o elegir, y cambiar de opinión cuando quieras en \"Ajustes de cookies\", al pie de la página. Si rechazas, las guías pueden seguir mostrando anuncios básicos que no usan cookies para crear un perfil tuyo. En Estados Unidos puedes desactivar los anuncios personalizados con el enlace de privacidad que Google muestra en las guías o en cualquier momento en [myadcenter.google.com](https://myadcenter.google.com).",
          "Terceros proveedores, entre ellos Google, usan cookies para mostrar anuncios basados en tus visitas anteriores a GameLake o a otros sitios web. El uso de cookies publicitarias permite a Google y a sus socios mostrarte anuncios basados en tus visitas a GameLake y/o a otros sitios de internet. Puedes desactivar la publicidad personalizada en la [Configuración de anuncios](https://adssettings.google.com) de Google, y desactivar las cookies de algunos terceros proveedores para publicidad personalizada en [aboutads.info](https://www.aboutads.info/choices/) (en Europa, [youronlinechoices.eu](https://www.youronlinechoices.eu)).",
        ],
      },
      {
        heading: "Quién más trata los datos",
        body: [
          "El sitio está alojado en Cloudflare, que entrega las páginas y almacena la base de datos. Como cualquier proveedor de alojamiento web, Cloudflare trata tu dirección IP para entregar el sitio y protegerlo de ataques. Si aceptas las cookies de analítica, Google (Google Analytics) también recibe tus visitas a páginas y una dirección IP anonimizada, y actúa como nuestro encargado del tratamiento; los datos pueden transferirse fuera de tu país con las garantías estándar de Google. Con la misma elección, Ahrefs (Ahrefs Pte. Ltd., Singapur) cuenta para nosotros las visitas a páginas con Ahrefs Web Analytics: no usa cookies ni guarda nada en tu dispositivo, recibe la dirección de la página, de dónde llegaste y tu dirección IP (solo para saber tu país, sin guardarla), y actúa como nuestro encargado del tratamiento. Aparte de eso, no compartimos tus datos con nadie más.",
          "En las guías, Google (AdSense) y los socios publicitarios que aparecen en el mensaje de consentimiento de Google reciben datos como tu dirección IP y datos del dispositivo para mostrar y medir anuncios, como se explica en \"Anuncios en las guías\".",
        ],
      },
      {
        heading: "Cuánto tiempo los conservamos",
        body: [
          "Conservamos tu perfil, tu cuenta y tus puntuaciones hasta que los elimines. Los jugadores invitados que lleven mucho tiempo sin jugar pueden ser eliminados. Los registros de seguridad se eliminan pasadas 24 horas.",
        ],
      },
      {
        heading: "Tus opciones y derechos",
        body: [
          "Puedes cambiar tu apodo, cerrar sesión o eliminar tu cuenta y todas tus puntuaciones en cualquier momento en la página Mis juegos. Según dónde vivas, también puedes tener derecho a acceder a tus datos, corregirlos, exportarlos o eliminarlos, o a oponerte a cómo se usan; escribe a hello@gamelake.com y te ayudaremos. También puedes presentar una reclamación ante tu autoridad local de protección de datos.",
        ],
      },
      {
        heading: "Menores",
        body: [
          "GameLake es un sitio para todos los públicos y cualquiera puede jugar como invitado. No recopilamos a sabiendas información personal de menores de 13 años más allá de lo necesario para hacer funcionar los juegos. Si crees que un menor ha creado una cuenta, contáctanos y la eliminaremos.",
        ],
      },
      {
        heading: "Cambios",
        body: ["Si cambiamos la forma en que tratamos los datos, actualizaremos esta página y la fecha que aparece arriba."],
      },
    ],
  },
  terms: {
    title: "Condiciones de uso",
    description: "Las reglas sencillas para usar GameLake: cuentas y apodos, juego limpio, nuestro contenido, incrustar nuestros juegos, envíos de juegos y cambios.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "Uso de GameLake",
        body: [
          "GameLake es gratis para tu entretenimiento personal. Al jugar, aceptas estas condiciones. Si no estás de acuerdo, por favor no uses el sitio.",
        ],
      },
      {
        heading: "Cuentas y apodos",
        body: [
          "No compartas tu contraseña; eres responsable de lo que ocurra en tu cuenta. Los apodos aparecen públicamente en las clasificaciones, así que no uses nombres ofensivos, que suplanten a otra persona o que incluyan información personal. Podemos cambiar cualquier apodo o eliminar cualquier cuenta que incumpla estas reglas.",
        ],
      },
      {
        heading: "Juega limpio",
        body: [
          "No hagas trampas, no uses bots ni scripts, no envíes puntuaciones falsas ni intentes romper o saturar el sitio u obtener acceso no autorizado a él. Podemos eliminar puntuaciones y suspender a los jugadores que lo hagan.",
        ],
      },
      {
        heading: "Chat",
        body: [
          "Sé amable. Nada de insultos, odio, contenido sexual, amenazas, spam ni anuncios, y nunca pidas ni compartas datos personales (nombres reales, direcciones, teléfonos, redes sociales u otras apps). No intentes saltarte el filtro.",
          "Los mensajes que rompen estas reglas se bloquean automáticamente, y repetirlos te silencia: 2 en 10 minutos, una hora; un tercero en un día, 24 horas. Los reportes de 2 personas te silencian hasta que lo revisemos. Podemos advertir, silenciar o bloquear a cualquiera en el chat, o cerrar su cuenta; 3 advertencias o silencios confirmados en un año suponen un bloqueo de chat de 7 días. Puedes apelar una vez desde el chat. No está permitido crear una cuenta nueva para saltarse un bloqueo: las cuentas nuevas que chatean desde la red de un jugador bloqueado quedan retenidas hasta que lo revisemos.",
        ],
      },
      {
        heading: "Nuestro contenido",
        body: [
          "Los juegos, las ilustraciones, los personajes (incluido Hops), los textos y el código de GameLake pertenecen a GameLake. Puedes compartir enlaces y capturas de pantalla, pero por favor no copies ni vuelvas a publicar los juegos ni las ilustraciones.",
        ],
      },
      {
        heading: "Insertar nuestros juegos",
        body: [
          "Puedes insertar gratis los juegos propios de GameLake en tu web con el código del botón Insertar o de la página Para desarrolladores. Deja el marco, la barra de GameLake y el enlace de crédito tal cual: no los recortes, tapes, superpongas ni ocultes, no presentes los juegos como tuyos y no los insertes en webs con contenido ilegal, para adultos, de odio o de apuestas. Insertar los juegos no te da ningún otro derecho sobre ellos. Podemos desactivar la inserción en las webs que incumplan estas normas (en lugar del juego se mostrará un enlace para jugar en GameLake) y cambiar o retirar juegos en cualquier momento.",
        ],
      },
      {
        heading: "Envío de juegos",
        body: [
          "Si nos envías un juego, conservas los derechos de autor. Concedes a GameLake una licencia gratuita, no exclusiva y mundial para alojar, adaptar, traducir y mostrar el juego con la marca GameLake, también insertado en otras webs, y confirmas que tienes los derechos de todo lo que contiene. A cambio, te damos crédito con tu nombre y un enlace en la página del juego y en nuestros créditos. No pagamos por los envíos ni estamos obligados a publicar ningún juego. Revisamos y reconstruimos nosotros los juegos aceptados; el código enviado nunca se ejecuta en GameLake sin revisar.",
        ],
      },
      {
        heading: "Sin garantías",
        body: [
          "Nos esforzamos para que GameLake funcione bien, pero el sitio se ofrece tal cual, sin garantías. El progreso guardado solo en tu dispositivo puede perderse si se borran los datos de tu navegador. En la medida en que la ley lo permita, GameLake no se hace responsable de ninguna pérdida derivada del uso del sitio.",
        ],
      },
      {
        heading: "Cambios",
        body: [
          "Podemos actualizar los juegos y estas condiciones de vez en cuando. La fecha que aparece arriba indica la versión más reciente. ¿Preguntas? Escribe a hello@gamelake.com.",
        ],
      },
    ],
  },
};

export default es;
