import type { Locale } from "@/lib/i18n";
import type { Item } from "./engine";

export type LakeStrings = {
  course: string;
  holes: string[];
  help: string;
  helpDesk: string;
  front: string;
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
  teach: { tube: string; pad: string; mill: string; log: string; ice: string; hill: string };
};

const en: LakeStrings = {
  course: "Lily Lake",
  holes: ["First Putt", "Lily Bend", "Plank Bridge", "Bumper Bend", "Little Hill", "Sand Trap", "The Windmill", "Log Tunnel", "Lily Pond", "Speed Lane", "Zig Zag", "Island Green", "Twin Mills", "Slick Dock", "The Valley", "Rolling Logs", "The Long Way", "Grand Finale"],
  help: "Drag back from your ball to aim and set the power, then let go. Drag anywhere else to turn the camera, pinch to zoom. Roll through ? boxes for items.",
  helpDesk: "Drag back from your ball to aim and set the power, then let go. Drag anywhere else to turn the camera, scroll to zoom. Arrow keys aim too, Space putts. Roll through ? boxes for items.",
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
  no3d: "This browser can't show the 3D course. Classic mini golf works everywhere.",
  teach: {
    tube: "Roll it into the hollow log: it comes out right by the cup.",
    pad: "The speed pad carries it up the slope.",
    mill: "Putt so it reaches the windmill when the gap is open.",
    log: "Time it so it slips past the sliding log.",
    ice: "The wet planks hardly slow it: less power than you think.",
    hill: "The hill eats speed going up and gives it back coming down.",
  },
};

const es: LakeStrings = {
  course: "Lago de los Nenúfares",
  holes: ["Primer golpe", "Curva del nenúfar", "Puente de tablas", "Curva de rebotes", "Colinita", "Trampa de arena", "El molino", "Túnel del tronco", "Estanque", "Carril rápido", "Zigzag", "Green isla", "Molinos gemelos", "Muelle resbaladizo", "El valle", "Troncos rodantes", "El camino largo", "Gran final"],
  help: "Arrastra hacia atrás desde tu bola para apuntar y elegir la fuerza, y suelta. Arrastra en otro sitio para girar la cámara y pellizca para hacer zoom. Pasa por las cajas ? para conseguir objetos.",
  helpDesk: "Arrastra hacia atrás desde tu bola para apuntar y elegir la fuerza, y suelta. Arrastra en otro sitio para girar la cámara y usa la rueda para el zoom. También apuntas con las flechas y golpeas con Espacio. Pasa por las cajas ? para conseguir objetos.",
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
  no3d: "Este navegador no puede mostrar el recorrido en 3D. El minigolf clásico funciona en todas partes.",
  teach: {
    tube: "Métela en el tronco hueco: sale justo al lado del hoyo.",
    pad: "El acelerador la sube por la cuesta.",
    mill: "Golpea para que llegue al molino cuando el hueco esté abierto.",
    log: "Calcula el momento para que pase junto al tronco que se desliza.",
    ice: "Las tablas mojadas casi no la frenan: menos fuerza de la que crees.",
    hill: "La colina le quita velocidad al subir y se la devuelve al bajar.",
  },
};

const pt: LakeStrings = {
  course: "Lago das Vitórias-régias",
  holes: ["Primeira tacada", "Curva da vitória-régia", "Ponte de tábuas", "Curva dos batentes", "Morrinho", "Armadilha de areia", "O moinho", "Túnel do tronco", "Lagoa", "Pista veloz", "Zigue-zague", "Green ilha", "Moinhos gêmeos", "Cais escorregadio", "O vale", "Troncos rolantes", "O caminho longo", "Grande final"],
  help: "Arraste para trás a partir da sua bola para mirar e escolher a força, e solte. Arraste em outro lugar para girar a câmera e faça pinça para o zoom. Passe pelas caixas ? para ganhar itens.",
  helpDesk: "Arraste para trás a partir da sua bola para mirar e escolher a força, e solte. Arraste em outro lugar para girar a câmera e use a rodinha para o zoom. As setas também miram e Espaço dá a tacada. Passe pelas caixas ? para ganhar itens.",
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
  no3d: "Este navegador não consegue mostrar o campo em 3D. O minigolfe clássico funciona em qualquer lugar.",
  teach: {
    tube: "Jogue no tronco oco: ela sai bem perto do buraco.",
    pad: "O acelerador leva a bola rampa acima.",
    mill: "Bata para ela chegar ao moinho quando a passagem estiver aberta.",
    log: "Acerte o tempo para passar pelo tronco que desliza.",
    ice: "As tábuas molhadas quase não a freiam: menos força do que parece.",
    hill: "O morro tira velocidade na subida e devolve na descida.",
  },
};

const tr: LakeStrings = {
  course: "Nilüfer Gölü",
  holes: ["İlk Vuruş", "Nilüfer Virajı", "Tahta Köprü", "Tampon Virajı", "Küçük Tepe", "Kum Tuzağı", "Yel Değirmeni", "Kütük Tüneli", "Nilüfer Havuzu", "Hız Şeridi", "Zikzak", "Ada Yeşili", "İkiz Değirmen", "Kaygan İskele", "Vadi", "Yuvarlanan Kütükler", "Uzun Yol", "Büyük Final"],
  help: "Topundan geriye sürükleyerek nişan al ve gücü ayarla, sonra bırak. Kamerayı çevirmek için başka bir yeri sürükle, yakınlaştırmak için iki parmakla sıkıştır. Eşya almak için ? kutularından geç.",
  helpDesk: "Topundan geriye sürükleyerek nişan al ve gücü ayarla, sonra bırak. Kamerayı çevirmek için başka bir yeri sürükle, yakınlaştırmak için tekerleği kullan. Ok tuşlarıyla da nişan alırsın, Boşluk vurur. Eşya almak için ? kutularından geç.",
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
  no3d: "Bu tarayıcı 3D sahayı gösteremiyor. Klasik mini golf her yerde çalışır.",
  teach: {
    tube: "Topu içi boş kütüğe sok: deliğin hemen yanından çıkar.",
    pad: "Hız pedi topu yokuş yukarı taşır.",
    mill: "Top değirmene vardığında geçit açık olacak şekilde vur.",
    log: "Kayan kütüğün yanından geçecek şekilde zamanla.",
    ice: "Islak tahtalar topu neredeyse hiç yavaşlatmaz: düşündüğünden az güç.",
    hill: "Tepe çıkarken hızı alır, inerken geri verir.",
  },
};

const fr: LakeStrings = {
  course: "Lac aux Nénuphars",
  holes: ["Premier putt", "Virage du nénuphar", "Pont de planches", "Virage à rebonds", "Petite colline", "Piège de sable", "Le moulin", "Tunnel du tronc", "Mare aux nénuphars", "Voie rapide", "Zigzag", "Green île", "Moulins jumeaux", "Ponton glissant", "La vallée", "Troncs roulants", "Le long chemin", "Grand final"],
  help: "Tirez en arrière depuis votre balle pour viser et choisir la force, puis lâchez. Glissez ailleurs pour tourner la caméra, pincez pour zoomer. Passez dans les caisses ? pour gagner des objets.",
  helpDesk: "Tirez en arrière depuis votre balle pour viser et choisir la force, puis lâchez. Glissez ailleurs pour tourner la caméra, molette pour zoomer. Les flèches visent aussi, Espace tire. Passez dans les caisses ? pour gagner des objets.",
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
  no3d: "Ce navigateur ne peut pas afficher le parcours en 3D. Le mini-golf classique fonctionne partout.",
  teach: {
    tube: "Envoyez-la dans le tronc creux : elle ressort juste à côté du trou.",
    pad: "L'accélérateur la fait monter la pente.",
    mill: "Tirez pour qu'elle arrive au moulin quand le passage est ouvert.",
    log: "Choisissez le moment pour passer à côté du tronc qui glisse.",
    ice: "Les planches mouillées la freinent à peine : moins fort que vous ne pensez.",
    hill: "La colline lui prend de la vitesse à la montée et la lui rend à la descente.",
  },
};

const de: LakeStrings = {
  course: "Seerosensee",
  holes: ["Erster Putt", "Seerosenkurve", "Plankenbrücke", "Prallkurve", "Kleiner Hügel", "Sandfalle", "Die Windmühle", "Baumstammtunnel", "Seerosenteich", "Turbospur", "Zickzack", "Inselgrün", "Zwillingsmühlen", "Rutschiger Steg", "Das Tal", "Rollende Stämme", "Der lange Weg", "Großes Finale"],
  help: "Zieh von deinem Ball nach hinten, um zu zielen und die Stärke zu wählen, dann lass los. Zieh woanders, um die Kamera zu drehen, und zoome mit zwei Fingern. Roll durch ?-Kisten, um Extras zu bekommen.",
  helpDesk: "Zieh von deinem Ball nach hinten, um zu zielen und die Stärke zu wählen, dann lass los. Zieh woanders, um die Kamera zu drehen, und zoome mit dem Mausrad. Mit den Pfeiltasten zielst du auch, Leertaste puttet. Roll durch ?-Kisten, um Extras zu bekommen.",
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
  no3d: "Dieser Browser kann die 3D-Bahn nicht zeigen. Klassisches Minigolf läuft überall.",
  teach: {
    tube: "Roll ihn in den hohlen Stamm: Er kommt direkt am Loch wieder heraus.",
    pad: "Das Turbofeld trägt ihn den Hang hinauf.",
    mill: "Putte so, dass er die Mühle erreicht, wenn die Lücke offen ist.",
    log: "Pass den Moment ab, damit er am rutschenden Stamm vorbeikommt.",
    ice: "Die nassen Planken bremsen kaum: weniger Kraft, als du denkst.",
    hill: "Der Hügel kostet bergauf Tempo und gibt es bergab zurück.",
  },
};

const pl: LakeStrings = {
  course: "Jezioro Lilii",
  holes: ["Pierwszy putt", "Zakręt lilii", "Mostek z desek", "Zakręt odbojników", "Mały pagórek", "Pułapka z piasku", "Wiatrak", "Tunel z pnia", "Staw z liliami", "Szybki pas", "Zygzak", "Zielona wyspa", "Bliźniacze wiatraki", "Śliski pomost", "Dolina", "Toczące się pnie", "Długa droga", "Wielki finał"],
  help: "Pociągnij do tyłu od swojej piłki, żeby wycelować i wybrać siłę, potem puść. Przeciągnij gdzie indziej, żeby obrócić kamerę, a dwoma palcami przybliż. Przetocz się przez skrzynki ?, żeby zdobyć przedmioty.",
  helpDesk: "Pociągnij do tyłu od swojej piłki, żeby wycelować i wybrać siłę, potem puść. Przeciągnij gdzie indziej, żeby obrócić kamerę, a kółkiem myszy przybliż. Strzałki też celują, Spacja uderza. Przetocz się przez skrzynki ?, żeby zdobyć przedmioty.",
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
  no3d: "Ta przeglądarka nie pokaże pola w 3D. Klasyczny minigolf działa wszędzie.",
  teach: {
    tube: "Wtocz ją do pustego pnia: wyjdzie tuż przy dołku.",
    pad: "Przyspieszacz wniesie ją pod górę.",
    mill: "Uderz tak, żeby dotarła do wiatraka, gdy przejście jest otwarte.",
    log: "Wybierz moment, żeby minęła przesuwający się pień.",
    ice: "Mokre deski prawie jej nie hamują: mniej siły, niż myślisz.",
    hill: "Pagórek zabiera prędkość pod górę i oddaje ją w dół.",
  },
};

const it: LakeStrings = {
  course: "Lago delle Ninfee",
  holes: ["Primo putt", "Curva della ninfea", "Ponte di assi", "Curva dei respingenti", "Collinetta", "Trappola di sabbia", "Il mulino", "Tunnel del tronco", "Stagno delle ninfee", "Corsia veloce", "Zigzag", "Green isola", "Mulini gemelli", "Pontile scivoloso", "La valle", "Tronchi rotolanti", "La strada lunga", "Gran finale"],
  help: "Trascina all'indietro dalla tua pallina per mirare e scegliere la forza, poi lascia. Trascina altrove per girare la telecamera, pizzica per lo zoom. Passa nelle casse ? per prendere oggetti.",
  helpDesk: "Trascina all'indietro dalla tua pallina per mirare e scegliere la forza, poi lascia. Trascina altrove per girare la telecamera, rotellina per lo zoom. Anche le frecce mirano, Spazio tira. Passa nelle casse ? per prendere oggetti.",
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
  no3d: "Questo browser non riesce a mostrare il percorso in 3D. Il minigolf classico funziona ovunque.",
  teach: {
    tube: "Mandala nel tronco cavo: esce proprio vicino alla buca.",
    pad: "L'acceleratore la porta su per la salita.",
    mill: "Tira in modo che arrivi al mulino quando il passaggio è aperto.",
    log: "Scegli il momento per passare accanto al tronco che scivola.",
    ice: "Le assi bagnate quasi non la frenano: meno forza di quanto pensi.",
    hill: "La collina toglie velocità in salita e la restituisce in discesa.",
  },
};

export const lakeStrings: Record<Locale, LakeStrings> = { en, es, pt, tr, fr, de, pl, it };
