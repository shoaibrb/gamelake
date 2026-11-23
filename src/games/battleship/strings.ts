import type { Locale } from "@/lib/i18n";
import type { LessonKind } from "./engine";

export type BsStrings = {
  help: string;
  place: string;
  shuffle: string;
  start: string;
  yourLake: string;
  hopLake: string;
  hit: string;
  miss: string;
  sunk: string;
  boatsLeft: string;
  accuracy: string;
  shots: string;
  /** Online: the other player's lake. */
  theirLake: (name: string) => string;
  /** Online: lock in the fleet you arranged. */
  lockIn: string;
  /** Online: your fleet is locked in. */
  ready: string;
  placeOnline: (name: string) => string;
  waitPlace: (name: string) => string;
  youFirst: string;
  theyHit: (name: string) => string;
  theySunk: (name: string) => string;
  /** "Teach me": why Hops lights up that square. `n` is the size of the biggest boat still afloat. Hops is "I". */
  teach: Record<LessonKind, (n: number) => string>;
};

export const bsStrings: Record<Locale, BsStrings> = {
  en: {
    help: "Hide your five boats, then take turns firing at Hops' waters. Tap a square to fire. A hit lets you fire again. Sink all of Hops' boats first to win.",
    place: "Here's your fleet. Shuffle until you like it, then start!",
    shuffle: "Shuffle boats",
    start: "Start battle",
    yourLake: "Your waters",
    hopLake: "Hops' waters",
    hit: "Hit! Fire again!",
    miss: "Splash, a miss.",
    sunk: "Sunk one! Fire again!",
    boatsLeft: "Boats left",
    accuracy: "Accuracy",
    shots: "Shots",
    theirLake: (n) => `${n}'s waters`,
    lockIn: "Ready!",
    ready: "Ready",
    placeOnline: (n) => `Hide your fleet from ${n}! Shuffle until you like it, then tap Ready.`,
    waitPlace: (n) => `Fleet hidden. Waiting for ${n} to hide theirs…`,
    youFirst: "Both fleets are hidden. You fire first!",
    theyHit: (n) => `${n} hit one of your boats! They fire again.`,
    theySunk: (n) => `Oh no, ${n} sank one of your boats!`,
    teach: {
      finish: () =>
        "You hit a boat but it's still floating! Boats lie straight, so the rest of it is right next to the hit: up, down, left or right. Try the glowing square; the dashed ones are the other choices.",
      line: () =>
        "Two hits in a line show which way the boat lies. Keep firing along that line, at either end. The glowing end has more room for a boat.",
      lineEnd: () =>
        "This end of the line is blocked, so the rest of the boat must be at the other end. Fire at the glowing square!",
      gap: () =>
        "Sunk! Boats never touch, not even at the corners, so the dashed squares around it are empty water. Don't waste shots there. Try the glowing square.",
      checker: () =>
        "Hunt on a checkerboard! Every boat covers at least 2 squares, so it always sits on one of the dashed squares. Firing only at those finds every boat with half the shots.",
      biggest: (n) =>
        `Aim where my biggest boat still fits. It's ${n} squares long and can't squeeze into small gaps between your misses. The glowing square has the most room around it (dashed).`,
    },
  },
  es: {
    help: "Esconde tus cinco barcos y dispara por turnos a las aguas de Hops. Toca una casilla para disparar. Si aciertas, vuelves a disparar. Hunde todos los barcos de Hops primero para ganar.",
    place: "Esta es tu flota. Mezcla hasta que te guste y ¡a jugar!",
    shuffle: "Mezclar barcos",
    start: "Empezar batalla",
    yourLake: "Tus aguas",
    hopLake: "Aguas de Hops",
    hit: "¡Tocado! ¡Dispara otra vez!",
    miss: "Splash, agua.",
    sunk: "¡Hundido! ¡Dispara otra vez!",
    boatsLeft: "Barcos",
    accuracy: "Precisión",
    shots: "Disparos",
    theirLake: (n) => `Aguas de ${n}`,
    lockIn: "¡Listo!",
    ready: "Listo",
    placeOnline: (n) => `¡Esconde tu flota de ${n}! Mezcla hasta que te guste y toca Listo.`,
    waitPlace: (n) => `Flota escondida. Esperando a que ${n} esconda la suya…`,
    youFirst: "Las dos flotas están escondidas. ¡Disparas tú primero!",
    theyHit: (n) => `¡${n} ha tocado uno de tus barcos! Vuelve a disparar.`,
    theySunk: (n) => `¡Ay, ${n} te ha hundido un barco!`,
    teach: {
      finish: () =>
        "¡Has tocado un barco pero sigue a flote! Los barcos van rectos, así que el resto está justo al lado: arriba, abajo, a la izquierda o a la derecha. Prueba la casilla que brilla; las punteadas son las otras opciones.",
      line: () =>
        "Dos tocados en línea dicen hacia dónde va el barco. Sigue disparando por esa línea, por cualquier extremo. El extremo que brilla tiene más sitio para un barco.",
      lineEnd: () =>
        "Este extremo de la línea está cerrado, así que el resto del barco tiene que estar en el otro. ¡Dispara a la casilla que brilla!",
      gap: () =>
        "¡Hundido! Los barcos nunca se tocan, ni por las esquinas, así que las casillas punteadas de alrededor son agua. No gastes disparos ahí. Prueba la casilla que brilla.",
      checker: () =>
        "¡Busca como en un tablero de ajedrez! Todos los barcos ocupan al menos 2 casillas, así que siempre pisan una de las punteadas. Disparando solo a esas encuentras todos los barcos con la mitad de disparos.",
      biggest: (n) =>
        `Apunta donde aún cabe mi barco más grande. Mide ${n} casillas y no entra en los huecos pequeños entre tus fallos. La casilla que brilla tiene más sitio alrededor (punteado).`,
    },
  },
  pt: {
    help: "Esconda seus cinco barcos e atire em turnos nas águas do Hops. Toque num quadrado para atirar. Acertou? Atire de novo. Afunde todos os barcos do Hops primeiro para vencer.",
    place: "Esta é a sua frota. Embaralhe até gostar e comece!",
    shuffle: "Embaralhar barcos",
    start: "Começar batalha",
    yourLake: "Suas águas",
    hopLake: "Águas do Hops",
    hit: "Acertou! Atire de novo!",
    miss: "Splash, água.",
    sunk: "Afundou um! Atire de novo!",
    boatsLeft: "Barcos",
    accuracy: "Precisão",
    shots: "Tiros",
    theirLake: (n) => `Águas de ${n}`,
    lockIn: "Pronto!",
    ready: "Pronto",
    placeOnline: (n) => `Esconda sua frota de ${n}! Embaralhe até gostar e toque em Pronto.`,
    waitPlace: (n) => `Frota escondida. Esperando ${n} esconder a dele…`,
    youFirst: "As duas frotas estão escondidas. Você atira primeiro!",
    theyHit: (n) => `${n} acertou um barco seu! Atira de novo.`,
    theySunk: (n) => `Ah não, ${n} afundou um barco seu!`,
    teach: {
      finish: () =>
        "Você acertou um barco, mas ele ainda flutua! Os barcos ficam retos, então o resto está bem ao lado do acerto: em cima, embaixo, à esquerda ou à direita. Tente o quadrado brilhando; os tracejados são as outras opções.",
      line: () =>
        "Dois acertos em linha mostram para onde o barco aponta. Continue atirando nessa linha, em qualquer ponta. A ponta brilhando tem mais espaço para um barco.",
      lineEnd: () =>
        "Esta ponta da linha está fechada, então o resto do barco tem que estar na outra. Atire no quadrado brilhando!",
      gap: () =>
        "Afundou! Os barcos nunca se tocam, nem pelos cantos, então os quadrados tracejados em volta são só água. Não gaste tiros ali. Tente o quadrado brilhando.",
      checker: () =>
        "Procure em xadrez! Todo barco ocupa pelo menos 2 quadrados, então sempre fica sobre um dos tracejados. Atirando só neles você acha todos os barcos com metade dos tiros.",
      biggest: (n) =>
        `Mire onde meu maior barco ainda cabe. Ele tem ${n} quadrados e não entra nos vãos pequenos entre seus erros. O quadrado brilhando tem mais espaço em volta (tracejado).`,
    },
  },
  tr: {
    help: "Beş gemini sakla, sonra sırayla Hops'un denizine ateş et. Ateş etmek için bir kareye dokun. İsabet ettirirsen tekrar ateş edersin. Hops'un bütün gemilerini önce batıran kazanır.",
    place: "İşte filon. Beğenene kadar karıştır, sonra başla!",
    shuffle: "Gemileri karıştır",
    start: "Savaşı başlat",
    yourLake: "Senin denizin",
    hopLake: "Hops'un denizi",
    hit: "İsabet! Tekrar ateş et!",
    miss: "Şlap, ıska.",
    sunk: "Bir gemi battı! Tekrar ateş et!",
    boatsLeft: "Kalan gemi",
    accuracy: "İsabet oranı",
    shots: "Atış",
    theirLake: (n) => `${n} denizi`,
    lockIn: "Hazırım!",
    ready: "Hazır",
    placeOnline: (n) => `Filonu ${n} görmeden sakla! Beğenene kadar karıştır, sonra Hazırım'a dokun.`,
    waitPlace: (n) => `Filon saklandı. ${n} kendi filosunu saklıyor…`,
    youFirst: "İki filo da saklandı. İlk atış senin!",
    theyHit: (n) => `${n} gemilerinden birini vurdu! Tekrar ateş ediyor.`,
    theySunk: (n) => `Eyvah, ${n} gemilerinden birini batırdı!`,
    teach: {
      finish: () =>
        "Bir gemiyi vurdun ama hâlâ batmadı! Gemiler düz durur, yani kalanı vurduğun karenin hemen yanında: yukarıda, aşağıda, solda ya da sağda. Parlayan kareyi dene; kesikli olanlar diğer seçenekler.",
      line: () =>
        "Bir çizgideki iki isabet geminin hangi yöne uzandığını gösterir. O çizgi boyunca, iki uçtan birine ateş etmeye devam et. Parlayan uçta gemiye daha çok yer var.",
      lineEnd: () =>
        "Çizginin bu ucu kapalı, yani geminin kalanı öbür uçta olmalı. Parlayan kareye ateş et!",
      gap: () =>
        "Battı! Gemiler köşeden bile birbirine değmez, yani etrafındaki kesikli kareler boş su. Oraya atış harcama. Parlayan kareyi dene.",
      checker: () =>
        "Dama tahtası gibi ara! Her gemi en az 2 kare kaplar, yani her zaman kesikli karelerden birinin üstündedir. Sadece onlara ateş ederek bütün gemileri yarı atışla bulursun.",
      biggest: (n) =>
        `En büyük gemimin hâlâ sığdığı yere nişan al. ${n} kare uzunluğunda ve ıskaların arasındaki küçük boşluklara sığmaz. Parlayan karenin etrafında en çok yer var (kesikli).`,
    },
  },
  fr: {
    help: "Cachez vos cinq bateaux, puis tirez chacun votre tour sur les eaux de Hops. Touchez une case pour tirer. Touché ? Vous rejouez. Coulez tous les bateaux de Hops en premier pour gagner.",
    place: "Voici votre flotte. Mélangez jusqu'à ce qu'elle vous plaise, puis lancez !",
    shuffle: "Mélanger les bateaux",
    start: "Lancer la bataille",
    yourLake: "Vos eaux",
    hopLake: "Eaux de Hops",
    hit: "Touché ! Rejouez !",
    miss: "Plouf, raté.",
    sunk: "Coulé ! Rejouez !",
    boatsLeft: "Bateaux",
    accuracy: "Précision",
    shots: "Tirs",
    theirLake: (n) => `Eaux de ${n}`,
    lockIn: "Prêt !",
    ready: "Prêt",
    placeOnline: (n) => `Cachez votre flotte à ${n} ! Mélangez jusqu'à ce qu'elle vous plaise, puis touchez Prêt.`,
    waitPlace: (n) => `Flotte cachée. On attend que ${n} cache la sienne…`,
    youFirst: "Les deux flottes sont cachées. À vous de tirer en premier !",
    theyHit: (n) => `${n} a touché un de vos bateaux ! Il rejoue.`,
    theySunk: (n) => `Aïe, ${n} a coulé un de vos bateaux !`,
    teach: {
      finish: () =>
        "Touché, mais le bateau flotte encore ! Les bateaux sont droits, donc le reste est juste à côté : en haut, en bas, à gauche ou à droite. Essayez la case qui brille ; les cases pointillées sont les autres choix.",
      line: () =>
        "Deux touches alignées montrent dans quel sens est le bateau. Continuez sur cette ligne, à l'un des deux bouts. Le bout qui brille a plus de place pour un bateau.",
      lineEnd: () =>
        "Ce bout de la ligne est fermé, donc le reste du bateau est forcément de l'autre côté. Tirez sur la case qui brille !",
      gap: () =>
        "Coulé ! Les bateaux ne se touchent jamais, même pas par les coins, donc les cases pointillées autour ne sont que de l'eau. Ne gaspillez pas de tirs là. Essayez la case qui brille.",
      checker: () =>
        "Chassez en damier ! Chaque bateau couvre au moins 2 cases, il est donc toujours sur une des cases pointillées. En ne tirant que sur celles-là, vous trouvez tous les bateaux avec deux fois moins de tirs.",
      biggest: (n) =>
        `Visez là où mon plus grand bateau tient encore. Il fait ${n} cases et ne rentre pas dans les petits trous entre vos ratés. La case qui brille a le plus de place autour (pointillés).`,
    },
  },
  de: {
    help: "Versteck deine fünf Boote und schieß abwechselnd auf Hops' Meer. Tippe ein Feld an, um zu schießen. Bei einem Treffer darfst du noch mal. Versenke zuerst alle Boote von Hops, um zu gewinnen.",
    place: "Das ist deine Flotte. Misch, bis sie dir gefällt, dann los!",
    shuffle: "Boote mischen",
    start: "Schlacht starten",
    yourLake: "Dein Meer",
    hopLake: "Hops' Meer",
    hit: "Treffer! Noch mal!",
    miss: "Platsch, daneben.",
    sunk: "Versenkt! Noch mal!",
    boatsLeft: "Boote übrig",
    accuracy: "Trefferquote",
    shots: "Schüsse",
    theirLake: (n) => `${n}s Meer`,
    lockIn: "Fertig!",
    ready: "Fertig",
    placeOnline: (n) => `Versteck deine Flotte vor ${n}! Misch, bis sie dir gefällt, dann tippe auf Fertig.`,
    waitPlace: (n) => `Flotte versteckt. Warte, bis ${n} auch so weit ist…`,
    youFirst: "Beide Flotten sind versteckt. Du schießt zuerst!",
    theyHit: (n) => `${n} hat eins deiner Boote getroffen und darf noch mal!`,
    theySunk: (n) => `Oh nein, ${n} hat eins deiner Boote versenkt!`,
    teach: {
      finish: () =>
        "Treffer, aber das Boot schwimmt noch! Boote liegen gerade, also ist der Rest direkt neben dem Treffer: oben, unten, links oder rechts. Versuch das leuchtende Feld; die gestrichelten sind die anderen Möglichkeiten.",
      line: () =>
        "Zwei Treffer in einer Linie zeigen, wie das Boot liegt. Schieß weiter entlang dieser Linie, an einem der beiden Enden. Am leuchtenden Ende ist mehr Platz für ein Boot.",
      lineEnd: () =>
        "Dieses Ende der Linie ist zu, also muss der Rest des Boots am anderen Ende sein. Schieß auf das leuchtende Feld!",
      gap: () =>
        "Versenkt! Boote berühren sich nie, nicht mal an den Ecken, also sind die gestrichelten Felder drumherum nur Wasser. Verschwende dort keine Schüsse. Versuch das leuchtende Feld.",
      checker: () =>
        "Such im Schachbrettmuster! Jedes Boot ist mindestens 2 Felder lang und liegt deshalb immer auf einem der gestrichelten Felder. Wenn du nur auf die schießt, findest du alle Boote mit halb so vielen Schüssen.",
      biggest: (n) =>
        `Ziel dorthin, wo mein größtes Boot noch Platz hat. Es ist ${n} Felder lang und passt nicht in die kleinen Lücken zwischen deinen Fehlschüssen. Ums leuchtende Feld ist am meisten Platz (gestrichelt).`,
    },
  },
  it: {
    help: "Nascondi le tue cinque barche, poi a turno spara sul mare di Hops. Tocca una casella per sparare. Se colpisci, spari ancora. Affonda per primo tutte le barche di Hops per vincere.",
    place: "Ecco la tua flotta. Mescola finché non ti piace, poi inizia!",
    shuffle: "Mescola le barche",
    start: "Inizia la battaglia",
    yourLake: "Il tuo mare",
    hopLake: "Il mare di Hops",
    hit: "Colpito! Spara ancora!",
    miss: "Splash, acqua.",
    sunk: "Affondata! Spara ancora!",
    boatsLeft: "Barche rimaste",
    accuracy: "Precisione",
    shots: "Colpi",
    theirLake: (n) => `Il mare di ${n}`,
    lockIn: "Pronto!",
    ready: "Pronto",
    placeOnline: (n) => `Nascondi la tua flotta a ${n}! Mescola finché non ti piace, poi tocca Pronto.`,
    waitPlace: (n) => `Flotta nascosta. Aspetta che ${n} nasconda la sua…`,
    youFirst: "Entrambe le flotte sono nascoste. Spari tu per primo!",
    theyHit: (n) => `${n} ha colpito una delle tue barche! Spara ancora.`,
    theySunk: (n) => `Oh no, ${n} ha affondato una delle tue barche!`,
    teach: {
      finish: () =>
        "Hai colpito una barca, ma è ancora a galla! Le barche stanno in linea retta, quindi il resto è subito accanto al colpo: sopra, sotto, a sinistra o a destra. Prova la casella luminosa; quelle tratteggiate sono le altre possibilità.",
      line: () =>
        "Due colpi in fila ti dicono come è messa la barca. Continua a sparare lungo quella linea, da una parte o dall’altra. L’estremità luminosa ha più spazio per una barca.",
      lineEnd: () =>
        "Questa estremità della linea è bloccata, quindi il resto della barca deve stare dall’altra parte. Spara sulla casella luminosa!",
      gap: () =>
        "Affondata! Le barche non si toccano mai, nemmeno negli angoli, quindi le caselle tratteggiate attorno sono acqua libera. Non sprecare colpi lì. Prova la casella luminosa.",
      checker: () =>
        "Cerca a scacchiera! Ogni barca occupa almeno 2 caselle, quindi si trova sempre su una delle caselle tratteggiate. Se spari solo lì, trovi tutte le barche con la metà dei colpi.",
      biggest: (n) =>
        `Mira dove sta ancora la mia barca più grande. È lunga ${n} caselle e non entra negli spazi stretti tra i tuoi colpi a vuoto. La casella luminosa ha più spazio intorno (tratteggiato).`,
    },
  },
  pl: {
    help: "Ukryj pięć łodzi, a potem strzelajcie na zmianę w morze Hopsa. Dotknij pola, żeby strzelić. Trafienie daje kolejny strzał. Wygrywa ten, kto pierwszy zatopi wszystkie łodzie Hopsa.",
    place: "Oto twoja flota. Tasuj, aż ci się spodoba, i zaczynaj!",
    shuffle: "Przetasuj łodzie",
    start: "Zacznij bitwę",
    yourLake: "Twoje morze",
    hopLake: "Morze Hopsa",
    hit: "Trafiony! Strzelaj dalej!",
    miss: "Plusk, pudło.",
    sunk: "Zatopiony! Strzelaj dalej!",
    boatsLeft: "Łodzie",
    accuracy: "Celność",
    shots: "Strzały",
    theirLake: (n) => `Morze: ${n}`,
    lockIn: "Gotowe!",
    ready: "Gotowe",
    placeOnline: (n) => `Ukryj flotę przed graczem ${n}! Tasuj, aż ci się spodoba, i dotknij Gotowe.`,
    waitPlace: (n) => `Flota ukryta. Czekamy, aż ${n} ukryje swoją…`,
    youFirst: "Obie floty są ukryte. Zaczynasz strzelanie!",
    theyHit: (n) => `${n} trafia twoją łódź! Strzela jeszcze raz.`,
    theySunk: (n) => `Ojej, ${n} zatapia jedną z twoich łodzi!`,
    teach: {
      finish: () =>
        "Trafienie, ale łódź jeszcze pływa! Łodzie leżą prosto, więc reszta jest tuż obok trafienia: wyżej, niżej, z lewej lub z prawej. Spróbuj podświetlonego pola. Pola z przerywaną ramką to inne możliwości.",
      line: () =>
        "Dwa trafienia w jednej linii pokazują, jak leży łódź. Strzelaj dalej wzdłuż tej linii, z któregokolwiek końca. Podświetlony koniec ma więcej miejsca na łódź.",
      lineEnd: () =>
        "Ten koniec linii jest zablokowany, więc reszta łodzi musi być z drugiej strony. Strzel w podświetlone pole!",
      gap: () =>
        "Zatopiona! Łodzie nigdy się nie stykają, nawet rogami, więc pola z przerywaną ramką wokół niej to pusta woda. Nie marnuj tam strzałów. Spróbuj podświetlonego pola.",
      checker: () =>
        "Poluj jak na szachownicy! Każda łódź zajmuje co najmniej 2 pola, więc zawsze stoi na jednym z pól z przerywaną ramką. Strzelając tylko w nie, znajdziesz każdą łódź w o połowę mniejszej liczbie strzałów.",
      biggest: (n) =>
        `Celuj tam, gdzie jeszcze zmieści się moja największa łódź. Jej długość to ${n}, więc nie wciśnie się w małe luki między twoimi pudłami. Podświetlone pole ma wokół siebie najwięcej miejsca (przerywana ramka).`,
    },
  },
  nl: {
    help: "Verstop je vijf boten en schiet om de beurt op de zee van Hops. Tik op een vakje om te schieten. Na een treffer mag je nog een keer. Zink als eerste alle boten van Hops om te winnen.",
    place: "Dit is je vloot. Husselen tot je tevreden bent, en dan maar beginnen!",
    shuffle: "Boten husselen",
    start: "Start de strijd",
    yourLake: "Jouw zee",
    hopLake: "Zee van Hops",
    hit: "Raak! Schiet nog een keer!",
    miss: "Plons, mis.",
    sunk: "Eén boot gezonken! Schiet nog een keer!",
    boatsLeft: "Boten over",
    accuracy: "Nauwkeurigheid",
    shots: "Schoten",
    theirLake: (n) => `Zee van ${n}`,
    lockIn: "Klaar!",
    ready: "Klaar",
    placeOnline: (n) => `Verstop je vloot voor ${n}! Husselen tot je tevreden bent en tik dan op Klaar.`,
    waitPlace: (n) => `Vloot verstopt. Wachten tot ${n} de eigen vloot heeft verstopt…`,
    youFirst: "Beide vloten liggen verstopt. Jij schiet eerst!",
    theyHit: (n) => `${n} heeft een van je boten geraakt! ${n} mag nog een keer schieten.`,
    theySunk: (n) => `Oei, ${n} heeft een van je boten gezonken!`,
    teach: {
      finish: () =>
        "Je hebt een boot geraakt, maar hij drijft nog! Boten liggen recht, dus de rest ligt vlak naast de treffer: boven, onder, links of rechts. Probeer het oplichtende vakje; de gestippelde vakjes zijn de andere opties.",
      line: () =>
        "Twee treffers op een rij laten zien hoe de boot ligt. Blijf langs die lijn schieten, aan beide kanten. Aan het oplichtende uiteinde is meer ruimte voor een boot.",
      lineEnd: () =>
        "Dit uiteinde van de lijn is geblokkeerd, dus de rest van de boot moet aan de andere kant liggen. Schiet op het oplichtende vakje!",
      gap: () =>
        "Gezonken! Boten raken elkaar nooit, ook niet met de hoeken, dus de gestippelde vakjes eromheen zijn leeg water. Verspil daar geen schoten aan. Probeer het oplichtende vakje.",
      checker: () =>
        "Zoek in een dambordpatroon! Elke boot beslaat minstens 2 vakjes, dus hij ligt altijd op een van de gestippelde vakjes. Als je alleen daarop schiet, vind je elke boot met de helft van de schoten.",
      biggest: (n) =>
        `Richt daar waar mijn grootste boot nog past. Hij is ${n} vakjes lang en past niet in kleine gaten tussen je missers. Rond het oplichtende vakje is de meeste ruimte (gestippeld).`,
    },
  },
  sv: {
    help: "Göm dina fem båtar och skjut sedan på Hops hav i tur och ordning. Tryck på en ruta för att skjuta. Vid träff får du skjuta igen. Sänk alla Hops båtar först för att vinna.",
    place: "Här är din flotta. Blanda tills du är nöjd och kör igång!",
    shuffle: "Blanda båtar",
    start: "Starta striden",
    yourLake: "Ditt hav",
    hopLake: "Hops hav",
    hit: "Träff! Skjut igen!",
    miss: "Plums, bom.",
    sunk: "Sänkt! Skjut igen!",
    boatsLeft: "Båtar kvar",
    accuracy: "Träffsäkerhet",
    shots: "Skott",
    theirLake: (n) => `Havet för ${n}`,
    lockIn: "Klar!",
    ready: "Redo",
    placeOnline: (n) => `Göm din flotta för ${n}! Blanda tills du är nöjd och tryck sedan på Redo.`,
    waitPlace: (n) => `Flottan är gömd. Väntar på att ${n} ska gömma sin…`,
    youFirst: "Båda flottorna är gömda. Du skjuter först!",
    theyHit: (n) => `${n} träffade en av dina båtar! Nu skjuter ${n} igen.`,
    theySunk: (n) => `Åh nej, ${n} sänkte en av dina båtar!`,
    teach: {
      finish: () =>
        "Du träffade en båt, men den flyter fortfarande! Båtar ligger rakt, så resten av den finns alldeles intill träffen: uppåt, nedåt, åt vänster eller åt höger. Testa den lysande rutan. De streckade är de andra alternativen.",
      line: () =>
        "Två träffar på rad visar åt vilket håll båten ligger. Fortsätt skjuta längs linjen, i någon av ändarna. Den lysande änden har mer plats för en båt.",
      lineEnd: () =>
        "Den här änden av linjen är blockerad, så resten av båten måste finnas i andra änden. Skjut på den lysande rutan!",
      gap: () =>
        "Sänkt! Båtar rör aldrig vid varandra, inte ens i hörnen, så de streckade rutorna runt omkring är tomt vatten. Slösa inga skott där. Testa den lysande rutan.",
      checker: () =>
        "Jaga i schackrutemönster! Varje båt täcker minst 2 rutor, så den ligger alltid på någon av de streckade rutorna. Skjuter du bara på dem hittar du alla båtar med hälften så många skott.",
      biggest: (n) =>
        `Sikta där min största båt fortfarande får plats. Den är ${n} rutor lång och ryms inte i små luckor mellan dina missar. Den lysande rutan har mest utrymme runt sig (streckat).`,
    },
  },
  ja: {
    help: "5隻の船を隠して、交互にHopsの海を攻撃します。マスをタップして発射。命中したらもう一度撃てます。先にHopsの船をすべて沈めたら勝ちです。",
    place: "あなたの艦隊です。気に入るまでシャッフルして、スタートしましょう！",
    shuffle: "船をシャッフル",
    start: "バトル開始",
    yourLake: "あなたの海",
    hopLake: "Hopsの海",
    hit: "命中！もう一度撃とう！",
    miss: "ポチャン、はずれ。",
    sunk: "撃沈！もう一度撃とう！",
    boatsLeft: "残りの船",
    accuracy: "命中率",
    shots: "発射数",
    theirLake: (n) => `${n}の海`,
    lockIn: "準備OK！",
    ready: "準備OK",
    placeOnline: (n) => `${n}に見つからないように船を隠そう！気に入るまでシャッフルして、「準備OK」をタップしてください。`,
    waitPlace: (n) => `船を隠しました。${n}が隠すのを待っています…`,
    youFirst: "両方の艦隊が隠れました。あなたが先攻です！",
    theyHit: (n) => `${n}があなたの船に命中させました！もう一度撃ってきます。`,
    theySunk: (n) => `たいへん、${n}があなたの船を撃沈しました！`,
    teach: {
      finish: () =>
        "船に命中しましたが、まだ沈んでいません！船はまっすぐ並んでいるので、残りは命中したマスのすぐ隣（上下左右）にあります。光っているマスを撃ってみましょう。点線のマスはほかの候補です。",
      line: () =>
        "2つ連続で当たったので、船の向きがわかります。その線に沿って、どちらかの端を撃ち続けましょう。光っている端のほうが船が入る余裕があります。",
      lineEnd: () =>
        "線のこちら側は行き止まりなので、船の残りは反対側にあるはずです。光っているマスを撃ちましょう！",
      gap: () =>
        "撃沈！船どうしは角でも接しないので、まわりの点線のマスは空っぽの水面です。そこに撃つのはもったいないですよ。光っているマスを撃ってみましょう。",
      checker: () =>
        "市松模様で探そう！どの船も2マス以上あるので、必ず点線のマスのどれかに重なります。そこだけ撃てば、半分の弾数ですべての船が見つかります。",
      biggest: (n) =>
        `わたしのいちばん大きい船が入る場所をねらいましょう。長さは${n}マスで、はずれのマスにはさまれた狭いすき間には入れません。光っているマスは、まわり（点線）にいちばん余裕があります。`,
    },
  },
  ko: {
    help: "배 다섯 척을 숨기고 번갈아 홉스의 바다에 쏘세요. 칸을 누르면 쏴요. 맞히면 한 번 더 쏴요. 홉스의 배를 먼저 모두 가라앉히면 이겨요.",
    place: "이게 내 함대예요. 마음에 들 때까지 섞고 시작하세요!",
    shuffle: "배 섞기",
    start: "전투 시작",
    yourLake: "내 바다",
    hopLake: "홉스의 바다",
    hit: "명중! 한 번 더!",
    miss: "첨벙, 빗나갔어요.",
    sunk: "한 척 격침! 한 번 더!",
    boatsLeft: "남은 배",
    accuracy: "명중률",
    shots: "발사 수",
    theirLake: (n) => `${n}님의 바다`,
    lockIn: "준비 완료!",
    ready: "준비",
    placeOnline: (n) => `${n}님에게 함대를 숨기세요! 마음에 들 때까지 섞고 준비를 누르세요.`,
    waitPlace: (n) => `함대를 숨겼어요. ${n}님이 숨기길 기다리는 중…`,
    youFirst: "양쪽 함대가 숨었어요. 먼저 쏘세요!",
    theyHit: (n) => `${n}님이 내 배를 맞혔어요! 한 번 더 쏴요.`,
    theySunk: (n) => `이런, ${n}님이 내 배를 가라앉혔어요!`,
    teach: {
      finish: () =>
        "배를 맞혔지만 아직 떠 있어요! 배는 일직선이라 나머지는 맞힌 칸 바로 옆에 있어요: 위, 아래, 왼쪽, 오른쪽. 빛나는 칸을 쏴 보세요. 점선 칸이 다른 후보예요.",
      line: () =>
        "한 줄로 두 번 맞히면 배의 방향이 보여요. 그 줄을 따라 양 끝 중 하나에 계속 쏘세요. 빛나는 쪽 끝에 배가 들어갈 자리가 더 많아요.",
      lineEnd: () =>
        "줄의 이쪽 끝은 막혔으니 나머지는 반대쪽 끝에 있어요. 빛나는 칸을 쏘세요!",
      gap: () =>
        "격침! 배는 모서리로도 닿지 않으니 주변 점선 칸은 빈 물이에요. 거기에 낭비하지 말고 빛나는 칸을 쏴 보세요.",
      checker: () =>
        "체스판처럼 찾아보세요! 배는 적어도 2칸이라 늘 점선 칸 중 하나에 걸쳐 있어요. 거기만 쏘면 절반의 발사로 모든 배를 찾아요.",
      biggest: (n) =>
        `내 가장 큰 배가 아직 들어갈 수 있는 곳을 노리세요. ${n}칸짜리라 빗나간 칸 사이 좁은 틈에는 못 들어가요. 빛나는 칸 주변(점선)이 가장 넓어요.`,
    },
  },
};
