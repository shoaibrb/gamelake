import type { Locale } from "@/lib/i18n";
import type { Item } from "./engine";

export type PartyStrings = {
  vsHops: string;
  sab: Record<"freeze" | "gust" | "fog" | "swap", { name: string; info: string }>;
  you: string;
  used: (who: string, item: string) => string;
  usedOn: (who: string, item: string, target: string) => string;
  holed: (who: string) => string;
  knocked: (who: string) => string;
  frozen: string;
  fogged: string;
  watching: string;
  holeDone: string;
  total: string;
  won: string;
  place: (n: number) => string;
  placeTitle: (n: number) => string;
  bots: string;
  help: string;
};

export type LakeStrings = {
  party: PartyStrings;
  course: string;
  holes: string[];
  /** The second course (Neon City): its name and hole names. */
  neon: { course: string; holes: string[] };
  /** The third course (Canyon Mesas): its name and hole names. */
  canyon: { course: string; holes: string[] };
  /** Hops' line when you switch to Canyon Mesas. */
  canyonTip: string;
  /** The fourth course (Frost Peak): its name and hole names, and Hops' line when you switch to it. */
  frost: { course: string; holes: string[] };
  frostTip: string;
  /** The ball fell into a chasm or flew off the course. */
  fell: string;
  /** How to move the camera around the course (touch / mouse). */
  pan: string;
  panDesk: string;
  /** The course switch under the game. */
  pickCourse: string;
  /** The course picker shown over the game before a round. `par` has {p} for the course's total par. */
  club: { head: string; play: string; change: string; hint: string; par: string; tags: { lily: string; neon: string; canyon: string; frost: string } };
  /** Hops' line when you switch to Neon City. */
  neonTip: string;
  help: string;
  helpDesk: string;
  front: string;
  /** What each difficulty changes (Hops says it when you pick one). */
  modeTip: { easy: string; medium: string; hard: string };
  full: string;
  daily: string;
  classic: string;
  backNine: string;
  holeOf: (n: number, of: number) => string;
  items: Record<Item, { name: string; info: string }>;
  got: (item: string) => string;
  armed: (item: string) => string;
  bagFull: string;
  undo: string;
  lookAhead: string;
  back: string;
  turnHint: string;
  picked: (n: number) => string;
  loading: string;
  no3d: string;
  teach: { tube: string; pad: string; mill: string; log: string; ice: string; hill: string; jump: string; bridge: string; moving: string };
};

const en: LakeStrings = {
  party: {
    vsHops: "Party vs Hops",
    sab: {
      freeze: { name: "Freeze", info: "The leader's ball is stuck in ice for a few seconds" },
      gust: { name: "Gust", info: "Blows every other ball off its line" },
      fog: { name: "Fog", info: "Hides everyone else's aim arrow for a while" },
      swap: { name: "Swap", info: "Swap places with the ball nearest the cup" },
    },
    you: "You",
    used: (w, i) => `${w} used ${i}!`,
    usedOn: (w, i, t) => `${w} used ${i} on ${t}!`,
    holed: (w) => `${w} holed it!`,
    knocked: (w) => `${w} knocked your ball!`,
    frozen: "Frozen! Wait a moment…",
    fogged: "Fog! No aim arrow for a bit",
    watching: "In! Watch the others finish",
    holeDone: "Hole done",
    total: "Total",
    won: "You won the party!",
    place: (n) => ["1st", "2nd", "3rd"][n - 1] ?? `${n}th`,
    placeTitle: (n) => `You came ${["1st", "2nd", "3rd"][n - 1] ?? `${n}th`}`,
    bots: "Hops and friends",
    help: "Everyone putts the same hole at once: drag back from your ball whenever it's still. Balls knock each other about. Roll through ? boxes for items, some of them tricks to play on the others. The fewest strokes over the round wins.",
  },
  course: "Lily Lake",
  holes: ["First Putt", "Lily Bend", "Plank Bridge", "Bumper Bend", "Little Hill", "Sand Trap", "The Windmill", "Log Tunnel", "Lily Pond", "Speed Lane", "Zig Zag", "Island Green", "Twin Mills", "Slick Dock", "The Valley", "Rolling Logs", "The Long Way", "Grand Finale"],
  neon: {
    course: "Neon City",
    holes: ["Launch Pad", "Pinball Plaza", "First Spin", "Goo Corner", "Block Party", "Up the Ramp", "Twin Spinners", "Neon Mill", "Moon Bowl", "Laser Gates", "Split Decision", "Bumper Field", "Glide Lane", "Sky Bridge", "Turbine", "Night Market", "Gravity Well", "Grand Neon"],
  },
  pickCourse: "Course",
  club: {
    head: "Choose a course",
    play: "Play",
    change: "Courses",
    hint: "Drag back from the ball to putt",
    par: "18 holes · par {p}",
    tags: {
      lily: "Lanes over a sunny lake · windmills",
      neon: "A city at night · lasers and spinners",
      canyon: "Red-rock mesas · jumps and chasms",
      frost: "Snowy peaks · ice and ski jumps",
    },
  },
  neonTip: "Neon City: big open fields with spinning bars, sliding gates, speed pads and slow purple goo.",
  canyon: {
    course: "Canyon Mesas",
    holes: ["Trailhead", "Twin Mesas", "Rope Bridge", "Tumbleweed Flats", "Dogleg Gulch", "Wagon Wheel", "Mesa Climb", "Dry River", "Stone Arch", "Canyon Fork", "Cactus Garden", "Mine Cart", "The Bowl", "Switchback", "Sandstorm Basin", "Two Bridges", "Boulder Run", "Sunset Mesa"],
  },
  canyonTip: "Canyon Mesas: huge fields on red-rock mesas, with jump ramps, drops with no rail, rope bridges, gravel, tumbleweeds and mine carts.",
  frost: {
    course: "Frost Peak",
    holes: ["First Tracks", "Slalom", "Crevasse", "Frozen Pond", "Moguls", "Snowflake", "Big Air", "Avalanche", "Ice Cave", "Twin Lifts", "Pine Forest", "Sled Crossing", "Ice Bowl", "Switchback", "Snowdrift Basin", "Crevasse Field", "Snowball Alley", "Summit"],
  },
  frostTip: "Frost Peak: huge snowy fields high on a mountain. Ice makes the ball slide, snowdrifts stop it, and ski jumps fly it over crevasses.",
  fell: "Down the drop! Back to your last spot, plus one stroke.",
  pan: "Drag with two fingers to move around the course.",
  panDesk: "Right-drag or Shift-drag to move around the course.",
  help: "Drag back from your ball to aim and set the power, then let go. Drag anywhere else to turn the camera, pinch to zoom. Roll through ? boxes for items.",
  helpDesk: "Drag back from your ball to aim and set the power, then let go. Drag anywhere else to turn the camera, scroll to zoom. Arrow keys aim too, Space putts. Roll through ? boxes for items.",
  modeTip: {
    easy: "Easy: dots show where your ball will roll, and the cups pull it in from further away.",
    medium: "Medium: just the arrow. Read the slopes yourself.",
    hard: "Hard: a plain arrow with no power colours, faster windmills and logs, and you're picked up after 6.",
  },
  front: "Front 9",
  full: "18 holes",
  daily: "Today's 6 holes",
  classic: "Classic",
  backNine: "Keep going: holes 10–18",
  holeOf: (n, o) => `Hole ${n} of ${o}`,
  items: {
    ghost: { name: "Ghost ball", info: "Passes through bumpers, mills and logs for one putt" },
    magnet: { name: "Magnet cup", info: "The cup pulls your ball in from further away" },
    sticky: { name: "Sticky ball", info: "Slopes don't move it, and it stops sooner" },
    mulligan: { name: "Mulligan", info: "Take your last putt again" },
  },
  got: (i) => `You got a ${i}!`,
  armed: (i) => `${i} is on for this putt`,
  bagFull: "Your bag is full (3 items)",
  undo: "Take it again",
  lookAhead: "Look ahead",
  back: "Back to my ball",
  turnHint: "Drag the course to turn the camera",
  picked: (n) => `That's ${n}. Hops picks the ball up: on to the next hole!`,
  loading: "Building the course…",
  no3d: "This browser can't show the 3D course. Turn on hardware acceleration in its settings, or try another browser.",
  teach: {
    tube: "Roll it into the hollow log: it comes out right by the cup.",
    pad: "The speed pad carries it up the slope.",
    mill: "Putt so it reaches the windmill when the gap is open.",
    log: "Time it so it slips past the sliding log.",
    ice: "The wet planks hardly slow it: less power than you think.",
    hill: "The hill eats speed going up and gives it back coming down.",
    jump: "Hit it firmly up the jump ramp: the ball flies over.",
    bridge: "There's no rail round the drop: line it up with the bridge.",
    moving: "Time it so it slips past the tumbleweeds, carts and boulders.",
  },
};

const es: LakeStrings = {
  party: {
    vsHops: "Fiesta con Hops",
    sab: {
      freeze: { name: "Congelar", info: "La bola del líder se queda atrapada en hielo unos segundos" },
      gust: { name: "Ráfaga", info: "Desvía todas las demás bolas" },
      fog: { name: "Niebla", info: "Oculta un rato la flecha de los demás" },
      swap: { name: "Cambio", info: "Cambia tu sitio con la bola más cercana al hoyo" },
    },
    you: "Tú",
    used: (w, i) => `¡${w} usó ${i}!`,
    usedOn: (w, i, t) => `¡${w} usó ${i} contra ${t}!`,
    holed: (w) => `¡${w} la metió!`,
    knocked: (w) => `¡${w} golpeó tu bola!`,
    frozen: "¡Congelada! Espera un momento…",
    fogged: "¡Niebla! Sin flecha durante un rato",
    watching: "¡Dentro! Mira cómo terminan los demás",
    holeDone: "Hoyo terminado",
    total: "Total",
    won: "¡Has ganado la fiesta!",
    place: (n) => `${n}.º`,
    placeTitle: (n) => `Has quedado ${n}.º`,
    bots: "Hops y sus amigos",
    help: "Todos juegan el mismo hoyo a la vez: arrastra hacia atrás desde tu bola cuando esté quieta. Las bolas chocan entre sí. Pasa por las cajas ? para conseguir objetos, algunos para fastidiar a los demás. Gana quien haga menos golpes en la ronda.",
  },
  course: "Lago de los Nenúfares",
  holes: ["Primer golpe", "Curva del nenúfar", "Puente de tablas", "Curva de rebotes", "Colinita", "Trampa de arena", "El molino", "Túnel del tronco", "Estanque", "Carril rápido", "Zigzag", "Green isla", "Molinos gemelos", "Muelle resbaladizo", "El valle", "Troncos rodantes", "El camino largo", "Gran final"],
  neon: {
    course: "Ciudad Neón",
    holes: ["Plataforma de lanzamiento", "Plaza pinball", "Primer giro", "Esquina pegajosa", "Fiesta de bloques", "Rampa arriba", "Aspas gemelas", "Molino de neón", "Cuenco lunar", "Puertas láser", "Decisión dividida", "Campo de topes", "Carril planeador", "Puente del cielo", "Turbina", "Mercado nocturno", "Pozo de gravedad", "Gran neón"],
  },
  pickCourse: "Recorrido",
  club: {
    head: "Elige un recorrido",
    play: "Jugar",
    change: "Recorridos",
    hint: "Arrastra hacia atrás desde la bola para golpear",
    par: "18 hoyos · par {p}",
    tags: {
      lily: "Calles sobre un lago soleado · molinos",
      neon: "Una ciudad de noche · láseres y aspas",
      canyon: "Mesetas de roca roja · saltos y precipicios",
      frost: "Cumbres nevadas · hielo y trampolines",
    },
  },
  neonTip: "Ciudad Neón: campos grandes y abiertos con aspas que giran, puertas que se deslizan, aceleradores y un moco morado que frena.",
  canyon: {
    course: "Mesetas del Cañón",
    holes: ["Inicio del sendero", "Mesetas gemelas", "Puente de cuerda", "Llanura de rodadoras", "Barranco en codo", "Rueda de carreta", "Subida a la meseta", "Río seco", "Arco de piedra", "Bifurcación del cañón", "Jardín de cactus", "Vagoneta minera", "El cuenco", "Curvas cerradas", "Cuenca de arena", "Dos puentes", "Rocas rodantes", "Meseta del atardecer"],
  },
  canyonTip: "Mesetas del Cañón: campos enormes sobre mesetas de roca roja, con rampas de salto, precipicios sin barandilla, puentes de cuerda, grava, rodadoras y vagonetas.",
  frost: {
    course: "Pico Helado",
    holes: ["Primeras huellas", "Eslalon", "Grieta", "Estanque helado", "Baches", "Copo de nieve", "Gran salto", "Avalancha", "Cueva de hielo", "Telesillas gemelos", "Bosque de pinos", "Cruce de trineos", "Cuenco de hielo", "Curvas cerradas", "Cuenca de ventisqueros", "Campo de grietas", "Calle de bolas de nieve", "Cumbre"],
  },
  frostTip: "Pico Helado: campos nevados enormes en lo alto de la montaña. El hielo hace resbalar la bola, la nieve acumulada la frena y los trampolines la hacen volar sobre las grietas.",
  fell: "¡Al precipicio! Vuelves al último sitio, con un golpe más.",
  pan: "Arrastra con dos dedos para moverte por el recorrido.",
  panDesk: "Arrastra con el botón derecho o con Mayús para moverte por el recorrido.",
  help: "Arrastra hacia atrás desde tu bola para apuntar y elegir la fuerza, y suelta. Arrastra en otro sitio para girar la cámara y pellizca para hacer zoom. Pasa por las cajas ? para conseguir objetos.",
  helpDesk: "Arrastra hacia atrás desde tu bola para apuntar y elegir la fuerza, y suelta. Arrastra en otro sitio para girar la cámara y usa la rueda para el zoom. También apuntas con las flechas y golpeas con Espacio. Pasa por las cajas ? para conseguir objetos.",
  modeTip: {
    easy: "Fácil: unos puntos muestran por dónde rodará tu bola, y los hoyos la atraen desde más lejos.",
    medium: "Medio: solo la flecha. Las cuestas las lees tú.",
    hard: "Difícil: una flecha sin colores de fuerza, molinos y troncos más rápidos, y te recogen la bola tras 6 golpes.",
  },
  front: "9 hoyos",
  full: "18 hoyos",
  daily: "Los 6 hoyos de hoy",
  classic: "Clásico",
  backNine: "Seguir: hoyos 10–18",
  holeOf: (n, o) => `Hoyo ${n} de ${o}`,
  items: {
    ghost: { name: "Bola fantasma", info: "Atraviesa topes, molinos y troncos durante un golpe" },
    magnet: { name: "Hoyo imán", info: "El hoyo atrae tu bola desde más lejos" },
    sticky: { name: "Bola pegajosa", info: "Las cuestas no la mueven y se para antes" },
    mulligan: { name: "Mulligan", info: "Repite tu último golpe" },
  },
  got: (i) => `¡Tienes: ${i}!`,
  armed: (i) => `${i} activado en este golpe`,
  bagFull: "Tu bolsa está llena (3 objetos)",
  undo: "Repetir",
  lookAhead: "Mirar adelante",
  back: "Volver a mi bola",
  turnHint: "Arrastra el campo para girar la cámara",
  picked: (n) => `Ya van ${n}. Hops recoge la bola: ¡al siguiente hoyo!`,
  loading: "Construyendo el recorrido…",
  no3d: "Este navegador no puede mostrar el recorrido en 3D. Activa la aceleración por hardware en sus ajustes o prueba otro navegador.",
  teach: {
    tube: "Métela en el tronco hueco: sale justo al lado del hoyo.",
    pad: "El acelerador la sube por la cuesta.",
    mill: "Golpea para que llegue al molino cuando el hueco esté abierto.",
    log: "Calcula el momento para que pase junto al tronco que se desliza.",
    ice: "Las tablas mojadas casi no la frenan: menos fuerza de la que crees.",
    hill: "La colina le quita velocidad al subir y se la devuelve al bajar.",
    jump: "Golpea fuerte hacia la rampa: la bola sale volando por encima.",
    bridge: "El precipicio no tiene barandilla: apunta bien al puente.",
    moving: "Calcula el momento para que pase entre las rodadoras, las vagonetas y las rocas.",
  },
};

const pt: LakeStrings = {
  party: {
    vsHops: "Festa com o Hops",
    sab: {
      freeze: { name: "Congelar", info: "A bola de quem lidera fica presa no gelo por alguns segundos" },
      gust: { name: "Rajada", info: "Tira todas as outras bolas da linha" },
      fog: { name: "Neblina", info: "Esconde por um tempo a seta dos outros" },
      swap: { name: "Troca", info: "Troque de lugar com a bola mais perto do buraco" },
    },
    you: "Você",
    used: (w, i) => `${w} usou ${i}!`,
    usedOn: (w, i, t) => `${w} usou ${i} em ${t}!`,
    holed: (w) => `${w} acertou o buraco!`,
    knocked: (w) => `${w} bateu na sua bola!`,
    frozen: "Congelada! Espere um pouco…",
    fogged: "Neblina! Sem seta por um tempo",
    watching: "Dentro! Veja os outros terminarem",
    holeDone: "Buraco concluído",
    total: "Total",
    won: "Você venceu a festa!",
    place: (n) => `${n}º`,
    placeTitle: (n) => `Você ficou em ${n}º`,
    bots: "Hops e amigos",
    help: "Todos jogam o mesmo buraco ao mesmo tempo: arraste para trás a partir da sua bola quando ela estiver parada. As bolas batem umas nas outras. Passe pelas caixas ? para ganhar itens, alguns para pregar peças nos outros. Vence quem fizer menos tacadas na rodada.",
  },
  course: "Lago das Vitórias-régias",
  holes: ["Primeira tacada", "Curva da vitória-régia", "Ponte de tábuas", "Curva dos batentes", "Morrinho", "Armadilha de areia", "O moinho", "Túnel do tronco", "Lagoa", "Pista veloz", "Zigue-zague", "Green ilha", "Moinhos gêmeos", "Cais escorregadio", "O vale", "Troncos rolantes", "O caminho longo", "Grande final"],
  neon: {
    course: "Cidade Neon",
    holes: ["Plataforma de lançamento", "Praça pinball", "Primeiro giro", "Esquina grudenta", "Festa dos blocos", "Rampa acima", "Pás gêmeas", "Moinho neon", "Tigela lunar", "Portões laser", "Decisão dividida", "Campo de batentes", "Pista deslizante", "Ponte do céu", "Turbina", "Mercado noturno", "Poço de gravidade", "Grande neon"],
  },
  pickCourse: "Percurso",
  club: {
    head: "Escolha um percurso",
    play: "Jogar",
    change: "Percursos",
    hint: "Arraste para trás a partir da bola para tacar",
    par: "18 buracos · par {p}",
    tags: {
      lily: "Pistas sobre um lago ensolarado · moinhos",
      neon: "Uma cidade à noite · lasers e pás",
      canyon: "Mesas de rocha vermelha · saltos e precipícios",
      frost: "Picos nevados · gelo e rampas de esqui",
    },
  },
  neonTip: "Cidade Neon: campos grandes e abertos com pás girando, portões deslizantes, aceleradores e uma gosma roxa que freia.",
  canyon: {
    course: "Mesas do Cânion",
    holes: ["Início da trilha", "Mesas gêmeas", "Ponte de corda", "Planície das bolas de feno", "Ravina em cotovelo", "Roda de carroça", "Subida da mesa", "Rio seco", "Arco de pedra", "Bifurcação do cânion", "Jardim de cactos", "Vagonete da mina", "A tigela", "Zigue-zague", "Bacia de areia", "Duas pontes", "Pedras rolando", "Mesa do pôr do sol"],
  },
  canyonTip: "Mesas do Cânion: campos enormes em mesas de rocha vermelha, com rampas de salto, precipícios sem grade, pontes de corda, cascalho, bolas de feno e vagonetes.",
  frost: {
    course: "Pico Gelado",
    holes: ["Primeiras trilhas", "Slalom", "Fenda", "Lago congelado", "Calombos", "Floco de neve", "Grande salto", "Avalanche", "Caverna de gelo", "Teleféricos gêmeos", "Floresta de pinheiros", "Travessia de trenós", "Tigela de gelo", "Zigue-zague", "Bacia de neve", "Campo de fendas", "Rua das bolas de neve", "Cume"],
  },
  frostTip: "Pico Gelado: campos de neve enormes no alto da montanha. O gelo faz a bola deslizar, os montes de neve a seguram e as rampas de esqui a fazem voar sobre as fendas.",
  fell: "Caiu no precipício! De volta ao último lugar, mais uma tacada.",
  pan: "Arraste com dois dedos para andar pelo percurso.",
  panDesk: "Arraste com o botão direito ou com Shift para andar pelo percurso.",
  help: "Arraste para trás a partir da sua bola para mirar e escolher a força, e solte. Arraste em outro lugar para girar a câmera e faça pinça para o zoom. Passe pelas caixas ? para ganhar itens.",
  helpDesk: "Arraste para trás a partir da sua bola para mirar e escolher a força, e solte. Arraste em outro lugar para girar a câmera e use a rodinha para o zoom. As setas também miram e Espaço dá a tacada. Passe pelas caixas ? para ganhar itens.",
  modeTip: {
    easy: "Fácil: pontinhos mostram por onde a bola vai rolar, e os buracos a puxam de mais longe.",
    medium: "Médio: só a seta. As rampas você lê sozinho.",
    hard: "Difícil: uma seta sem cores de força, moinhos e troncos mais rápidos, e a bola é recolhida depois de 6 tacadas.",
  },
  front: "9 buracos",
  full: "18 buracos",
  daily: "Os 6 buracos de hoje",
  classic: "Clássico",
  backNine: "Continuar: buracos 10–18",
  holeOf: (n, o) => `Buraco ${n} de ${o}`,
  items: {
    ghost: { name: "Bola fantasma", info: "Atravessa batentes, moinhos e troncos por uma tacada" },
    magnet: { name: "Buraco ímã", info: "O buraco puxa sua bola de mais longe" },
    sticky: { name: "Bola grudenta", info: "As rampas não a movem e ela para mais cedo" },
    mulligan: { name: "Mulligan", info: "Repita sua última tacada" },
  },
  got: (i) => `Você ganhou: ${i}!`,
  armed: (i) => `${i} ativado nesta tacada`,
  bagFull: "Sua bolsa está cheia (3 itens)",
  undo: "Repetir",
  lookAhead: "Olhar à frente",
  back: "Voltar à minha bola",
  turnHint: "Arraste o campo para girar a câmera",
  picked: (n) => `Já são ${n}. O Hops pega a bola: próximo buraco!`,
  loading: "Montando o campo…",
  no3d: "Este navegador não consegue mostrar o campo em 3D. Ative a aceleração de hardware nas configurações ou tente outro navegador.",
  teach: {
    tube: "Jogue no tronco oco: ela sai bem perto do buraco.",
    pad: "O acelerador leva a bola rampa acima.",
    mill: "Bata para ela chegar ao moinho quando a passagem estiver aberta.",
    log: "Acerte o tempo para passar pelo tronco que desliza.",
    ice: "As tábuas molhadas quase não a freiam: menos força do que parece.",
    hill: "O morro tira velocidade na subida e devolve na descida.",
    jump: "Bata firme rampa acima: a bola voa por cima.",
    bridge: "O precipício não tem grade: mire bem na ponte.",
    moving: "Acerte o momento para passar entre as bolas de feno, os vagonetes e as pedras.",
  },
};

const tr: LakeStrings = {
  party: {
    vsHops: "Hops ile parti",
    sab: {
      freeze: { name: "Dondur", info: "Öndeki oyuncunun topu birkaç saniye buzda kalır" },
      gust: { name: "Rüzgâr", info: "Diğer bütün topları yolundan saptırır" },
      fog: { name: "Sis", info: "Bir süre diğerlerinin nişan okunu gizler" },
      swap: { name: "Takas", info: "Deliğe en yakın topla yer değiştir" },
    },
    you: "Sen",
    used: (w, i) => `${w} ${i} kullandı!`,
    usedOn: (w, i, t) => `${w}, ${t} üzerinde ${i} kullandı!`,
    holed: (w) => `${w} deliğe soktu!`,
    knocked: (w) => `${w} topuna çarptı!`,
    frozen: "Dondun! Biraz bekle…",
    fogged: "Sis! Bir süre nişan oku yok",
    watching: "Delikte! Diğerlerinin bitirmesini izle",
    holeDone: "Delik bitti",
    total: "Toplam",
    won: "Partiyi kazandın!",
    place: (n) => `${n}.`,
    placeTitle: (n) => `${n}. oldun`,
    bots: "Hops ve arkadaşları",
    help: "Herkes aynı deliği aynı anda oynar: topun dururken geriye sürükle. Toplar birbirine çarpar. Eşya için ? kutularından geç; bazıları diğerlerine oyun oynamak için. Turu en az vuruşla bitiren kazanır.",
  },
  course: "Nilüfer Gölü",
  holes: ["İlk Vuruş", "Nilüfer Virajı", "Tahta Köprü", "Tampon Virajı", "Küçük Tepe", "Kum Tuzağı", "Yel Değirmeni", "Kütük Tüneli", "Nilüfer Havuzu", "Hız Şeridi", "Zikzak", "Ada Yeşili", "İkiz Değirmen", "Kaygan İskele", "Vadi", "Yuvarlanan Kütükler", "Uzun Yol", "Büyük Final"],
  neon: {
    course: "Neon Şehir",
    holes: ["Fırlatma Rampası", "Langırt Meydanı", "İlk Dönüş", "Yapışkan Köşe", "Blok Partisi", "Rampa Yukarı", "İkiz Pervaneler", "Neon Değirmen", "Ay Çanağı", "Lazer Kapılar", "Yol Ayrımı", "Tampon Tarlası", "Kayma Şeridi", "Gökyüzü Köprüsü", "Türbin", "Gece Pazarı", "Çekim Kuyusu", "Büyük Neon"],
  },
  pickCourse: "Parkur",
  club: {
    head: "Bir parkur seç",
    play: "Oyna",
    change: "Parkurlar",
    hint: "Vurmak için toptan geriye doğru sürükle",
    par: "18 delik · par {p}",
    tags: {
      lily: "Güneşli gölün üstünde yollar · yel değirmenleri",
      neon: "Gece bir şehir · lazerler ve dönen kollar",
      canyon: "Kızıl kaya tepeler · atlamalar ve uçurumlar",
      frost: "Karlı zirveler · buz ve kayak atlamaları",
    },
  },
  neonTip: "Neon Şehir: dönen çubuklar, kayan kapılar, hız pedleri ve topu yavaşlatan mor yapışkanla dolu geniş açık alanlar.",
  canyon: {
    course: "Kanyon Tepeleri",
    holes: ["Patika Başı", "İkiz Tepeler", "Halat Köprü", "Çalı Topu Düzlüğü", "Dirsek Vadisi", "Araba Tekerleği", "Tepeye Tırmanış", "Kuru Dere", "Taş Kemer", "Kanyon Ayrımı", "Kaktüs Bahçesi", "Maden Vagonu", "Çanak", "Zikzak Yol", "Kum Havzası", "İki Köprü", "Yuvarlanan Kayalar", "Gün Batımı Tepesi"],
  },
  canyonTip: "Kanyon Tepeleri: kızıl kaya tepelerin üstünde dev alanlar; atlama rampaları, korkuluksuz uçurumlar, halat köprüler, çakıl, çalı topları ve maden vagonları.",
  frost: {
    course: "Buzlu Zirve",
    holes: ["İlk İzler", "Slalom", "Buz Yarığı", "Donmuş Gölet", "Tümsekler", "Kar Tanesi", "Büyük Atlayış", "Çığ", "Buz Mağarası", "İkiz Teleferik", "Çam Ormanı", "Kızak Geçidi", "Buz Çanağı", "Zikzak Yol", "Kar Yığını Havzası", "Yarık Tarlası", "Kartopu Sokağı", "Zirve"],
  },
  frostTip: "Buzlu Zirve: dağın tepesinde dev karlı alanlar. Buz topu kaydırır, kar yığınları durdurur, kayak atlamaları da onu yarıkların üstünden uçurur.",
  fell: "Uçuruma düştü! Son yerine dönüyorsun, artı bir vuruş.",
  pan: "Parkurda gezinmek için iki parmakla sürükle.",
  panDesk: "Parkurda gezinmek için sağ tuşla ya da Shift ile sürükle.",
  help: "Topundan geriye sürükleyerek nişan al ve gücü ayarla, sonra bırak. Kamerayı çevirmek için başka bir yeri sürükle, yakınlaştırmak için iki parmakla sıkıştır. Eşya almak için ? kutularından geç.",
  helpDesk: "Topundan geriye sürükleyerek nişan al ve gücü ayarla, sonra bırak. Kamerayı çevirmek için başka bir yeri sürükle, yakınlaştırmak için tekerleği kullan. Ok tuşlarıyla da nişan alırsın, Boşluk vurur. Eşya almak için ? kutularından geç.",
  modeTip: {
    easy: "Kolay: noktalar topun nereden yuvarlanacağını gösterir, delikler de topu daha uzaktan çeker.",
    medium: "Orta: sadece ok. Eğimleri sen okursun.",
    hard: "Zor: güç renkleri olmayan düz bir ok, daha hızlı yel değirmenleri ve kütükler; 6 vuruştan sonra top alınır.",
  },
  front: "9 delik",
  full: "18 delik",
  daily: "Bugünün 6 deliği",
  classic: "Klasik",
  backNine: "Devam et: 10–18. delikler",
  holeOf: (n, o) => `Delik ${n}/${o}`,
  items: {
    ghost: { name: "Hayalet top", info: "Bir vuruş boyunca tamponların, değirmenlerin ve kütüklerin içinden geçer" },
    magnet: { name: "Mıknatıs delik", info: "Delik topunu daha uzaktan çeker" },
    sticky: { name: "Yapışkan top", info: "Eğimler onu kaydırmaz ve daha erken durur" },
    mulligan: { name: "Mulligan", info: "Son vuruşunu yeniden yap" },
  },
  got: (i) => `${i} kazandın!`,
  armed: (i) => `${i} bu vuruş için açık`,
  bagFull: "Çantan dolu (3 eşya)",
  undo: "Yeniden vur",
  lookAhead: "İleriye bak",
  back: "Topuma dön",
  turnHint: "Kamerayı çevirmek için sahayı sürükle",
  picked: (n) => `${n} oldu. Hops topu alıyor: sıradaki deliğe!`,
  loading: "Saha kuruluyor…",
  no3d: "Bu tarayıcı 3D sahayı gösteremiyor. Ayarlarından donanım hızlandırmayı aç ya da başka bir tarayıcı dene.",
  teach: {
    tube: "Topu içi boş kütüğe sok: deliğin hemen yanından çıkar.",
    pad: "Hız pedi topu yokuş yukarı taşır.",
    mill: "Top değirmene vardığında geçit açık olacak şekilde vur.",
    log: "Kayan kütüğün yanından geçecek şekilde zamanla.",
    ice: "Islak tahtalar topu neredeyse hiç yavaşlatmaz: düşündüğünden az güç.",
    hill: "Tepe çıkarken hızı alır, inerken geri verir.",
    jump: "Rampaya sert vur: top üstünden uçar.",
    bridge: "Uçurumun korkuluğu yok: köprüye iyi nişan al.",
    moving: "Zamanlamayı ayarla ki top çalı toplarının, vagonların ve kayaların arasından geçsin.",
  },
};

const fr: LakeStrings = {
  party: {
    vsHops: "Fête avec Hops",
    sab: {
      freeze: { name: "Gel", info: "La balle du meneur reste prise dans la glace quelques secondes" },
      gust: { name: "Rafale", info: "Dévie toutes les autres balles" },
      fog: { name: "Brouillard", info: "Cache un moment la flèche des autres" },
      swap: { name: "Échange", info: "Échangez votre place avec la balle la plus proche du trou" },
    },
    you: "Vous",
    used: (w, i) => `${w} a utilisé ${i} !`,
    usedOn: (w, i, t) => `${w} a utilisé ${i} sur ${t} !`,
    holed: (w) => `${w} l'a rentrée !`,
    knocked: (w) => `${w} a cogné votre balle !`,
    frozen: "Gelée ! Attendez un instant…",
    fogged: "Brouillard ! Plus de flèche un moment",
    watching: "Dans le trou ! Regardez les autres finir",
    holeDone: "Trou terminé",
    total: "Total",
    won: "Vous avez gagné la fête !",
    place: (n) => (n === 1 ? "1er" : `${n}e`),
    placeTitle: (n) => `Vous finissez ${n === 1 ? "1er" : `${n}e`}`,
    bots: "Hops et ses amis",
    help: "Tout le monde joue le même trou en même temps : tirez en arrière depuis votre balle dès qu'elle est immobile. Les balles se cognent. Passez dans les caisses ? pour gagner des objets, dont certains pour jouer des tours aux autres. Le moins de coups sur la partie gagne.",
  },
  course: "Lac aux Nénuphars",
  holes: ["Premier putt", "Virage du nénuphar", "Pont de planches", "Virage à rebonds", "Petite colline", "Piège de sable", "Le moulin", "Tunnel du tronc", "Mare aux nénuphars", "Voie rapide", "Zigzag", "Green île", "Moulins jumeaux", "Ponton glissant", "La vallée", "Troncs roulants", "Le long chemin", "Grand final"],
  neon: {
    course: "Ville Néon",
    holes: ["Rampe de lancement", "Place flipper", "Premier tour", "Coin gluant", "Fête des blocs", "Montée de la rampe", "Hélices jumelles", "Moulin néon", "Bol lunaire", "Portes laser", "Choix décisif", "Champ de butoirs", "Piste glissée", "Pont céleste", "Turbine", "Marché de nuit", "Puits de gravité", "Grand final néon"],
  },
  pickCourse: "Parcours",
  club: {
    head: "Choisis un parcours",
    play: "Jouer",
    change: "Parcours",
    hint: "Tire en arrière depuis la balle pour jouer",
    par: "18 trous · par {p}",
    tags: {
      lily: "Pistes sur un lac ensoleillé · moulins",
      neon: "Une ville la nuit · lasers et tourniquets",
      canyon: "Mesas de roche rouge · tremplins et ravins",
      frost: "Sommets enneigés · glace et tremplins de ski",
    },
  },
  neonTip: "Ville Néon : de grands terrains ouverts avec des barres qui tournent, des portes qui coulissent, des accélérateurs et une gelée violette qui freine.",
  canyon: {
    course: "Mesas du Canyon",
    holes: ["Départ du sentier", "Mesas jumelles", "Pont de corde", "Plaine des virevoltants", "Ravin coudé", "Roue de chariot", "Ascension de la mesa", "Rivière à sec", "Arche de pierre", "Fourche du canyon", "Jardin de cactus", "Wagonnet de mine", "Le bol", "Lacets", "Bassin de sable", "Deux ponts", "Rochers dévalants", "Mesa du couchant"],
  },
  canyonTip: "Mesas du Canyon : d'immenses terrains sur des mesas de roche rouge, avec des tremplins, des ravins sans bordure, des ponts de corde, du gravier, des virevoltants et des wagonnets.",
  frost: {
    course: "Pic Gelé",
    holes: ["Premières traces", "Slalom", "Crevasse", "Mare gelée", "Bosses", "Flocon", "Grand saut", "Avalanche", "Grotte de glace", "Télésièges jumeaux", "Forêt de pins", "Passage des luges", "Bol de glace", "Lacets", "Bassin de congères", "Champ de crevasses", "Allée des boules de neige", "Sommet"],
  },
  frostTip: "Pic Gelé : d'immenses terrains enneigés en haut de la montagne. La glace fait glisser la balle, les congères l'arrêtent et les tremplins la font voler au-dessus des crevasses.",
  fell: "Dans le ravin ! Retour au dernier endroit, plus un coup.",
  pan: "Glisse avec deux doigts pour te déplacer sur le parcours.",
  panDesk: "Glisse avec le clic droit ou avec Maj pour te déplacer sur le parcours.",
  help: "Tirez en arrière depuis votre balle pour viser et choisir la force, puis lâchez. Glissez ailleurs pour tourner la caméra, pincez pour zoomer. Passez dans les caisses ? pour gagner des objets.",
  helpDesk: "Tirez en arrière depuis votre balle pour viser et choisir la force, puis lâchez. Glissez ailleurs pour tourner la caméra, molette pour zoomer. Les flèches visent aussi, Espace tire. Passez dans les caisses ? pour gagner des objets.",
  modeTip: {
    easy: "Facile : des points montrent où la balle va rouler, et les trous l'attirent de plus loin.",
    medium: "Moyen : juste la flèche. Les pentes, c'est à vous de les lire.",
    hard: "Difficile : une flèche sans couleurs de puissance, des moulins et des rondins plus rapides, et la balle est ramassée après 6 coups.",
  },
  front: "9 trous",
  full: "18 trous",
  daily: "Les 6 trous du jour",
  classic: "Classique",
  backNine: "Continuer : trous 10 à 18",
  holeOf: (n, o) => `Trou ${n} sur ${o}`,
  items: {
    ghost: { name: "Balle fantôme", info: "Traverse butoirs, moulins et troncs pendant un putt" },
    magnet: { name: "Trou aimant", info: "Le trou attire votre balle de plus loin" },
    sticky: { name: "Balle collante", info: "Les pentes ne la font pas bouger et elle s'arrête plus vite" },
    mulligan: { name: "Mulligan", info: "Rejouez votre dernier putt" },
  },
  got: (i) => `Vous gagnez : ${i} !`,
  armed: (i) => `${i} activé pour ce putt`,
  bagFull: "Votre sac est plein (3 objets)",
  undo: "Rejouer",
  lookAhead: "Voir plus loin",
  back: "Revenir à ma balle",
  turnHint: "Glissez le parcours pour tourner la caméra",
  picked: (n) => `Ça fait ${n}. Hops ramasse la balle : trou suivant !`,
  loading: "Construction du parcours…",
  no3d: "Ce navigateur ne peut pas afficher le parcours en 3D. Activez l'accélération matérielle dans ses réglages ou essayez un autre navigateur.",
  teach: {
    tube: "Envoyez-la dans le tronc creux : elle ressort juste à côté du trou.",
    pad: "L'accélérateur la fait monter la pente.",
    mill: "Tirez pour qu'elle arrive au moulin quand le passage est ouvert.",
    log: "Choisissez le moment pour passer à côté du tronc qui glisse.",
    ice: "Les planches mouillées la freinent à peine : moins fort que vous ne pensez.",
    hill: "La colline lui prend de la vitesse à la montée et la lui rend à la descente.",
    jump: "Frappe franchement vers le tremplin : la balle passe par-dessus.",
    bridge: "Le ravin n'a pas de bordure : vise bien le pont.",
    moving: "Choisis le bon moment pour passer entre les virevoltants, les wagonnets et les rochers.",
  },
};

const de: LakeStrings = {
  party: {
    vsHops: "Party mit Hops",
    sab: {
      freeze: { name: "Frost", info: "Der Ball der Führenden steckt ein paar Sekunden im Eis fest" },
      gust: { name: "Windstoß", info: "Bläst alle anderen Bälle von ihrer Linie" },
      fog: { name: "Nebel", info: "Versteckt eine Weile den Zielpfeil der anderen" },
      swap: { name: "Tausch", info: "Tausche den Platz mit dem Ball, der dem Loch am nächsten ist" },
    },
    you: "Du",
    used: (w, i) => `${w} hat ${i} benutzt!`,
    usedOn: (w, i, t) => `${w} hat ${i} gegen ${t} benutzt!`,
    holed: (w) => `${w} hat eingelocht!`,
    knocked: (w) => `${w} hat deinen Ball angestoßen!`,
    frozen: "Eingefroren! Warte kurz…",
    fogged: "Nebel! Eine Weile kein Zielpfeil",
    watching: "Drin! Sieh zu, wie die anderen fertig werden",
    holeDone: "Loch geschafft",
    total: "Gesamt",
    won: "Du hast die Party gewonnen!",
    place: (n) => `${n}.`,
    placeTitle: (n) => `Du bist ${n}.`,
    bots: "Hops und Freunde",
    help: "Alle spielen dasselbe Loch gleichzeitig: Zieh von deinem Ball zurück, sobald er still liegt. Die Bälle stoßen sich gegenseitig an. Roll durch ?-Kisten für Extras, manche davon, um den anderen einen Streich zu spielen. Wer die wenigsten Schläge braucht, gewinnt.",
  },
  course: "Seerosensee",
  holes: ["Erster Putt", "Seerosenkurve", "Plankenbrücke", "Prallkurve", "Kleiner Hügel", "Sandfalle", "Die Windmühle", "Baumstammtunnel", "Seerosenteich", "Turbospur", "Zickzack", "Inselgrün", "Zwillingsmühlen", "Rutschiger Steg", "Das Tal", "Rollende Stämme", "Der lange Weg", "Großes Finale"],
  neon: {
    course: "Neonstadt",
    holes: ["Startrampe", "Flipperplatz", "Erste Drehung", "Klebrige Ecke", "Blockparty", "Die Rampe hoch", "Doppelrotor", "Neonmühle", "Mondschüssel", "Lasertore", "Weggabelung", "Prallfeld", "Gleitbahn", "Himmelsbrücke", "Turbine", "Nachtmarkt", "Schwerkraftmulde", "Großes Neonfinale"],
  },
  pickCourse: "Platz",
  club: {
    head: "Wähl einen Platz",
    play: "Spielen",
    change: "Plätze",
    hint: "Zieh vom Ball nach hinten, um zu putten",
    par: "18 Bahnen · Par {p}",
    tags: {
      lily: "Bahnen über einem sonnigen See · Windmühlen",
      neon: "Eine Stadt bei Nacht · Laser und Drehkreuze",
      canyon: "Rote Tafelberge · Schanzen und Abgründe",
      frost: "Verschneite Gipfel · Eis und Sprungschanzen",
    },
  },
  neonTip: "Neonstadt: große offene Felder mit drehenden Balken, Schiebetoren, Turbofeldern und lila Glibber, der bremst.",
  canyon: {
    course: "Canyon-Tafelberge",
    holes: ["Pfadanfang", "Zwillings-Tafelberge", "Seilbrücke", "Steppenläufer-Ebene", "Knickschlucht", "Wagenrad", "Tafelberg-Aufstieg", "Trockenes Flussbett", "Steinbogen", "Canyon-Gabelung", "Kaktusgarten", "Grubenlore", "Die Schüssel", "Serpentinen", "Sandbecken", "Zwei Brücken", "Rollende Felsen", "Abendrot-Tafelberg"],
  },
  canyonTip: "Canyon-Tafelberge: riesige Felder auf roten Tafelbergen, mit Sprungschanzen, Abgründen ohne Bande, Seilbrücken, Kies, Steppenläufern und Grubenloren.",
  frost: {
    course: "Frostgipfel",
    holes: ["Erste Spuren", "Slalom", "Gletscherspalte", "Gefrorener Teich", "Buckelpiste", "Schneeflocke", "Großer Sprung", "Lawine", "Eishöhle", "Doppellift", "Kiefernwald", "Schlittenkreuzung", "Eisschüssel", "Serpentinen", "Schneeverwehungen", "Spaltenfeld", "Schneeball-Gasse", "Gipfel"],
  },
  frostTip: "Frostgipfel: riesige verschneite Felder hoch oben am Berg. Auf Eis rutscht der Ball, Schneeverwehungen bremsen ihn, und Schanzen lassen ihn über Gletscherspalten fliegen.",
  fell: "Abgestürzt! Zurück zur letzten Stelle, plus ein Schlag.",
  pan: "Zieh mit zwei Fingern, um dich über den Platz zu bewegen.",
  panDesk: "Zieh mit der rechten Maustaste oder mit Umschalt, um dich über den Platz zu bewegen.",
  help: "Zieh von deinem Ball nach hinten, um zu zielen und die Stärke zu wählen, dann lass los. Zieh woanders, um die Kamera zu drehen, und zoome mit zwei Fingern. Roll durch ?-Kisten, um Extras zu bekommen.",
  helpDesk: "Zieh von deinem Ball nach hinten, um zu zielen und die Stärke zu wählen, dann lass los. Zieh woanders, um die Kamera zu drehen, und zoome mit dem Mausrad. Mit den Pfeiltasten zielst du auch, Leertaste puttet. Roll durch ?-Kisten, um Extras zu bekommen.",
  modeTip: {
    easy: "Leicht: Punkte zeigen, wohin dein Ball rollt, und die Löcher ziehen ihn von weiter weg herein.",
    medium: "Mittel: nur der Pfeil. Die Hänge liest du selbst.",
    hard: "Schwer: ein schlichter Pfeil ohne Kraftfarben, schnellere Windmühlen und Baumstämme, und nach 6 Schlägen wird der Ball aufgehoben.",
  },
  front: "9 Löcher",
  full: "18 Löcher",
  daily: "Die 6 Löcher von heute",
  classic: "Klassisch",
  backNine: "Weiter: Löcher 10–18",
  holeOf: (n, o) => `Loch ${n} von ${o}`,
  items: {
    ghost: { name: "Geisterball", info: "Rollt einen Putt lang durch Prallpfosten, Mühlen und Stämme" },
    magnet: { name: "Magnetloch", info: "Das Loch zieht deinen Ball von weiter weg an" },
    sticky: { name: "Klebeball", info: "Hänge bewegen ihn nicht, und er bleibt früher liegen" },
    mulligan: { name: "Mulligan", info: "Spiel deinen letzten Putt noch einmal" },
  },
  got: (i) => `Du hast: ${i}!`,
  armed: (i) => `${i} ist für diesen Putt an`,
  bagFull: "Deine Tasche ist voll (3 Extras)",
  undo: "Nochmal",
  lookAhead: "Vorausschauen",
  back: "Zurück zu meinem Ball",
  turnHint: "Zieh die Bahn, um die Kamera zu drehen",
  picked: (n) => `Das sind ${n}. Hops hebt den Ball auf: weiter zum nächsten Loch!`,
  loading: "Die Bahn wird gebaut…",
  no3d: "Dieser Browser kann die 3D-Bahn nicht zeigen. Schalte in den Einstellungen die Hardwarebeschleunigung ein oder probier einen anderen Browser.",
  teach: {
    tube: "Roll ihn in den hohlen Stamm: Er kommt direkt am Loch wieder heraus.",
    pad: "Das Turbofeld trägt ihn den Hang hinauf.",
    mill: "Putte so, dass er die Mühle erreicht, wenn die Lücke offen ist.",
    log: "Pass den Moment ab, damit er am rutschenden Stamm vorbeikommt.",
    ice: "Die nassen Planken bremsen kaum: weniger Kraft, als du denkst.",
    hill: "Der Hügel kostet bergauf Tempo und gibt es bergab zurück.",
    jump: "Schlag kräftig auf die Schanze: Der Ball fliegt drüber.",
    bridge: "Der Abgrund hat keine Bande: Ziel genau auf die Brücke.",
    moving: "Pass den Moment ab, damit er zwischen Steppenläufern, Loren und Felsen durchrollt.",
  },
};

const pl: LakeStrings = {
  party: {
    vsHops: "Impreza z Hopsem",
    sab: {
      freeze: { name: "Mróz", info: "Piłka lidera zamarza na kilka sekund" },
      gust: { name: "Podmuch", info: "Zdmuchuje wszystkie inne piłki z toru" },
      fog: { name: "Mgła", info: "Na chwilę ukrywa strzałkę celowania innym" },
      swap: { name: "Zamiana", info: "Zamień się miejscem z piłką najbliżej dołka" },
    },
    you: "Ty",
    used: (w, i) => `${w}: ${i}!`,
    usedOn: (w, i, t) => `${w}: ${i} na ${t}!`,
    holed: (w) => `${w} trafia do dołka!`,
    knocked: (w) => `${w} uderza w twoją piłkę!`,
    frozen: "Zamarzłeś! Poczekaj chwilę…",
    fogged: "Mgła! Przez chwilę bez strzałki",
    watching: "W dołku! Patrz, jak kończą inni",
    holeDone: "Dołek skończony",
    total: "Razem",
    won: "Wygrywasz imprezę!",
    place: (n) => `${n}.`,
    placeTitle: (n) => `Zajmujesz ${n}. miejsce`,
    bots: "Hops i przyjaciele",
    help: "Wszyscy grają ten sam dołek jednocześnie: pociągnij od swojej piłki, gdy stoi. Piłki się zderzają. Przetocz się przez skrzynki ?, żeby zdobyć przedmioty, niektóre do robienia psikusów innym. Wygrywa najmniej uderzeń w rundzie.",
  },
  course: "Jezioro Lilii",
  holes: ["Pierwszy putt", "Zakręt lilii", "Mostek z desek", "Zakręt odbojników", "Mały pagórek", "Pułapka z piasku", "Wiatrak", "Tunel z pnia", "Staw z liliami", "Szybki pas", "Zygzak", "Zielona wyspa", "Bliźniacze wiatraki", "Śliski pomost", "Dolina", "Toczące się pnie", "Długa droga", "Wielki finał"],
  neon: {
    course: "Neonowe Miasto",
    holes: ["Wyrzutnia", "Plac flippera", "Pierwszy obrót", "Lepki zakręt", "Impreza bloków", "Pod rampę", "Bliźniacze śmigła", "Neonowy wiatrak", "Księżycowa misa", "Bramki laserowe", "Rozwidlenie", "Pole odbojników", "Pas ślizgowy", "Podniebny most", "Turbina", "Nocny targ", "Studnia grawitacji", "Wielki neon"],
  },
  pickCourse: "Pole",
  club: {
    head: "Wybierz pole",
    play: "Graj",
    change: "Pola",
    hint: "Przeciągnij od piłki do tyłu, żeby uderzyć",
    par: "18 dołków · par {p}",
    tags: {
      lily: "Tory nad słonecznym jeziorem · wiatraki",
      neon: "Miasto nocą · lasery i drągi",
      canyon: "Czerwone płaskowyże · skocznie i przepaście",
      frost: "Ośnieżone szczyty · lód i skocznie",
    },
  },
  neonTip: "Neonowe Miasto: duże otwarte pola z obracającymi się drągami, przesuwanymi bramkami, przyspieszaczami i fioletową mazią, która hamuje.",
  canyon: {
    course: "Kanionowe Płaskowyże",
    holes: ["Początek szlaku", "Bliźniacze płaskowyże", "Most linowy", "Równina biegaczy stepowych", "Wąwóz z zakrętem", "Koło wozu", "Wspinaczka na płaskowyż", "Wyschnięta rzeka", "Kamienny łuk", "Rozwidlenie kanionu", "Ogród kaktusów", "Wagonik kopalniany", "Misa", "Serpentyny", "Piaskowa kotlina", "Dwa mosty", "Toczące się głazy", "Płaskowyż o zachodzie"],
  },
  canyonTip: "Kanionowe Płaskowyże: ogromne pola na płaskowyżach z czerwonej skały, ze skoczniami, przepaściami bez bandy, mostami linowymi, żwirem, biegaczami stepowymi i wagonikami.",
  frost: {
    course: "Mroźny Szczyt",
    holes: ["Pierwsze ślady", "Slalom", "Szczelina", "Zamarznięty staw", "Muldy", "Płatek śniegu", "Wielki skok", "Lawina", "Lodowa jaskinia", "Bliźniacze wyciągi", "Sosnowy las", "Przejazd sanek", "Lodowa misa", "Serpentyny", "Kotlina zasp", "Pole szczelin", "Aleja śnieżek", "Szczyt"],
  },
  frostTip: "Mroźny Szczyt: ogromne ośnieżone pola wysoko w górach. Na lodzie piłka się ślizga, zaspy ją zatrzymują, a skocznie przerzucają ją nad szczelinami.",
  fell: "Spadła w przepaść! Wracasz na poprzednie miejsce, plus jedno uderzenie.",
  pan: "Przeciągnij dwoma palcami, żeby poruszać się po polu.",
  panDesk: "Przeciągnij prawym przyciskiem albo z Shiftem, żeby poruszać się po polu.",
  help: "Pociągnij do tyłu od swojej piłki, żeby wycelować i wybrać siłę, potem puść. Przeciągnij gdzie indziej, żeby obrócić kamerę, a dwoma palcami przybliż. Przetocz się przez skrzynki ?, żeby zdobyć przedmioty.",
  helpDesk: "Pociągnij do tyłu od swojej piłki, żeby wycelować i wybrać siłę, potem puść. Przeciągnij gdzie indziej, żeby obrócić kamerę, a kółkiem myszy przybliż. Strzałki też celują, Spacja uderza. Przetocz się przez skrzynki ?, żeby zdobyć przedmioty.",
  modeTip: {
    easy: "Łatwy: kropki pokazują, którędy potoczy się piłka, a dołki wciągają ją z większej odległości.",
    medium: "Średni: tylko strzałka. Spadki czytasz sam.",
    hard: "Trudny: zwykła strzałka bez kolorów siły, szybsze wiatraki i kłody, a po 6 uderzeniach piłka jest zabierana.",
  },
  front: "9 dołków",
  full: "18 dołków",
  daily: "Dzisiejsze 6 dołków",
  classic: "Klasyczny",
  backNine: "Graj dalej: dołki 10–18",
  holeOf: (n, o) => `Dołek ${n} z ${o}`,
  items: {
    ghost: { name: "Piłka duch", info: "Przez jedno uderzenie przelatuje przez odbojniki, wiatraki i pnie" },
    magnet: { name: "Dołek magnes", info: "Dołek przyciąga piłkę z większej odległości" },
    sticky: { name: "Lepka piłka", info: "Spadki jej nie ruszają i szybciej się zatrzymuje" },
    mulligan: { name: "Mulligan", info: "Powtórz ostatnie uderzenie" },
  },
  got: (i) => `Masz: ${i}!`,
  armed: (i) => `${i} włączony na to uderzenie`,
  bagFull: "Twoja torba jest pełna (3 przedmioty)",
  undo: "Powtórz",
  lookAhead: "Spójrz dalej",
  back: "Wróć do piłki",
  turnHint: "Przeciągnij pole, żeby obrócić kamerę",
  picked: (n) => `To już ${n}. Hops podnosi piłkę: następny dołek!`,
  loading: "Budujemy pole…",
  no3d: "Ta przeglądarka nie pokaże pola w 3D. Włącz w ustawieniach akcelerację sprzętową albo spróbuj innej przeglądarki.",
  teach: {
    tube: "Wtocz ją do pustego pnia: wyjdzie tuż przy dołku.",
    pad: "Przyspieszacz wniesie ją pod górę.",
    mill: "Uderz tak, żeby dotarła do wiatraka, gdy przejście jest otwarte.",
    log: "Wybierz moment, żeby minęła przesuwający się pień.",
    ice: "Mokre deski prawie jej nie hamują: mniej siły, niż myślisz.",
    hill: "Pagórek zabiera prędkość pod górę i oddaje ją w dół.",
    jump: "Uderz mocno w stronę skoczni: piłka przeleci górą.",
    bridge: "Przepaść nie ma bandy: celuj dokładnie w most.",
    moving: "Wyczekaj chwilę, żeby piłka przemknęła między biegaczami, wagonikami i głazami.",
  },
};

const it: LakeStrings = {
  party: {
    vsHops: "Festa con Hops",
    sab: {
      freeze: { name: "Gelo", info: "La pallina di chi è in testa resta bloccata nel ghiaccio per qualche secondo" },
      gust: { name: "Raffica", info: "Spinge fuori linea tutte le altre palline" },
      fog: { name: "Nebbia", info: "Nasconde per un po' la freccia degli altri" },
      swap: { name: "Scambio", info: "Scambia il posto con la pallina più vicina alla buca" },
    },
    you: "Tu",
    used: (w, i) => `${w} ha usato ${i}!`,
    usedOn: (w, i, t) => `${w} ha usato ${i} su ${t}!`,
    holed: (w) => `${w} l'ha messa in buca!`,
    knocked: (w) => `${w} ha colpito la tua pallina!`,
    frozen: "Congelata! Aspetta un attimo…",
    fogged: "Nebbia! Niente freccia per un po'",
    watching: "In buca! Guarda gli altri finire",
    holeDone: "Buca finita",
    total: "Totale",
    won: "Hai vinto la festa!",
    place: (n) => `${n}º`,
    placeTitle: (n) => `Sei arrivato ${n}º`,
    bots: "Hops e amici",
    help: "Tutti giocano la stessa buca nello stesso momento: trascina all'indietro dalla tua pallina quando è ferma. Le palline si urtano. Passa nelle casse ? per prendere oggetti, alcuni per fare scherzi agli altri. Vince chi fa meno colpi nel giro.",
  },
  course: "Lago delle Ninfee",
  holes: ["Primo putt", "Curva della ninfea", "Ponte di assi", "Curva dei respingenti", "Collinetta", "Trappola di sabbia", "Il mulino", "Tunnel del tronco", "Stagno delle ninfee", "Corsia veloce", "Zigzag", "Green isola", "Mulini gemelli", "Pontile scivoloso", "La valle", "Tronchi rotolanti", "La strada lunga", "Gran finale"],
  neon: {
    course: "Città Neon",
    holes: ["Rampa di lancio", "Piazza flipper", "Primo giro", "Angolo appiccicoso", "Festa dei blocchi", "Su per la rampa", "Pale gemelle", "Mulino al neon", "Conca lunare", "Cancelli laser", "Bivio", "Campo di respingenti", "Corsia scivolosa", "Ponte nel cielo", "Turbina", "Mercato notturno", "Pozzo gravitazionale", "Gran finale al neon"],
  },
  pickCourse: "Percorso",
  club: {
    head: "Scegli un percorso",
    play: "Gioca",
    change: "Percorsi",
    hint: "Trascina indietro dalla pallina per tirare",
    par: "18 buche · par {p}",
    tags: {
      lily: "Piste su un lago assolato · mulini",
      neon: "Una città di notte · laser e barre rotanti",
      canyon: "Altopiani di roccia rossa · trampolini e burroni",
      frost: "Vette innevate · ghiaccio e trampolini da sci",
    },
  },
  neonTip: "Città Neon: grandi campi aperti con barre che girano, cancelli scorrevoli, acceleratori e una gelatina viola che frena.",
  canyon: {
    course: "Altopiani del Canyon",
    holes: ["Inizio del sentiero", "Altopiani gemelli", "Ponte di corda", "Piana dei cespugli rotolanti", "Gola a gomito", "Ruota di carro", "Salita all'altopiano", "Fiume secco", "Arco di pietra", "Bivio del canyon", "Giardino di cactus", "Carrello della miniera", "La conca", "Tornanti", "Bacino di sabbia", "Due ponti", "Massi rotolanti", "Altopiano al tramonto"],
  },
  canyonTip: "Altopiani del Canyon: campi enormi su altopiani di roccia rossa, con trampolini, burroni senza sponda, ponti di corda, ghiaia, cespugli rotolanti e carrelli.",
  frost: {
    course: "Picco Gelato",
    holes: ["Prime tracce", "Slalom", "Crepaccio", "Stagno ghiacciato", "Gobbe", "Fiocco di neve", "Grande salto", "Valanga", "Grotta di ghiaccio", "Seggiovie gemelle", "Pineta", "Passaggio slitte", "Conca di ghiaccio", "Tornanti", "Conca dei cumuli di neve", "Campo di crepacci", "Viale delle palle di neve", "Vetta"],
  },
  frostTip: "Picco Gelato: campi innevati enormi in cima alla montagna. Il ghiaccio fa scivolare la pallina, i cumuli di neve la fermano e i trampolini la fanno volare sopra i crepacci.",
  fell: "Giù nel burrone! Torni dov'eri, con un colpo in più.",
  pan: "Trascina con due dita per muoverti sul percorso.",
  panDesk: "Trascina col tasto destro o con Maiusc per muoverti sul percorso.",
  help: "Trascina all'indietro dalla tua pallina per mirare e scegliere la forza, poi lascia. Trascina altrove per girare la telecamera, pizzica per lo zoom. Passa nelle casse ? per prendere oggetti.",
  helpDesk: "Trascina all'indietro dalla tua pallina per mirare e scegliere la forza, poi lascia. Trascina altrove per girare la telecamera, rotellina per lo zoom. Anche le frecce mirano, Spazio tira. Passa nelle casse ? per prendere oggetti.",
  modeTip: {
    easy: "Facile: dei puntini mostrano dove rotolerà la pallina, e le buche la attirano da più lontano.",
    medium: "Medio: solo la freccia. Le pendenze le leggi tu.",
    hard: "Difficile: una freccia senza colori di potenza, mulini e tronchi più veloci, e la pallina viene raccolta dopo 6 colpi.",
  },
  front: "9 buche",
  full: "18 buche",
  daily: "Le 6 buche di oggi",
  classic: "Classico",
  backNine: "Continua: buche 10–18",
  holeOf: (n, o) => `Buca ${n} di ${o}`,
  items: {
    ghost: { name: "Pallina fantasma", info: "Per un putt attraversa respingenti, mulini e tronchi" },
    magnet: { name: "Buca calamita", info: "La buca attira la pallina da più lontano" },
    sticky: { name: "Pallina appiccicosa", info: "Le pendenze non la spostano e si ferma prima" },
    mulligan: { name: "Mulligan", info: "Ripeti l'ultimo putt" },
  },
  got: (i) => `Hai preso: ${i}!`,
  armed: (i) => `${i} attivo per questo putt`,
  bagFull: "La tua sacca è piena (3 oggetti)",
  undo: "Ripeti",
  lookAhead: "Guarda avanti",
  back: "Torna alla pallina",
  turnHint: "Trascina il percorso per girare la telecamera",
  picked: (n) => `Siamo a ${n}. Hops raccoglie la pallina: alla prossima buca!`,
  loading: "Costruiamo il percorso…",
  no3d: "Questo browser non riesce a mostrare il percorso in 3D. Attiva l'accelerazione hardware nelle impostazioni o prova un altro browser.",
  teach: {
    tube: "Mandala nel tronco cavo: esce proprio vicino alla buca.",
    pad: "L'acceleratore la porta su per la salita.",
    mill: "Tira in modo che arrivi al mulino quando il passaggio è aperto.",
    log: "Scegli il momento per passare accanto al tronco che scivola.",
    ice: "Le assi bagnate quasi non la frenano: meno forza di quanto pensi.",
    hill: "La collina toglie velocità in salita e la restituisce in discesa.",
    jump: "Colpisci deciso verso il trampolino: la pallina vola oltre.",
    bridge: "Il burrone non ha sponde: mira bene al ponte.",
    moving: "Scegli il momento giusto per passare tra cespugli, carrelli e massi.",
  },
};

export const lakeStrings: Record<Locale, LakeStrings> = { en, es, pt, tr, fr, de, pl, it };
