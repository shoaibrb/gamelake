import type { Locale } from "@/lib/i18n";
import type { Power } from "./engine";

/*
 * Rooftop Scramble's words in the 8 site languages. The race engine (shared with the online table) writes its
 * feed and pop-ups in English; `say()` turns them into the page's language as they're shown, so the engine and the
 * table never change with the language. "You" is the engine's name for the player on this screen.
 */

export type RoofStrings = {
  you: string;
  hops: string;
  runner: string;
  looks: string;
  solo: string;
  duos: string;
  mode: string;
  runners: string;
  nRunners: (n: number) => string;
  play: string;
  friends: string;
  playFriends: string;
  haveCode: string;
  join: string;
  partyCode: string;
  full: string;
  gone: string;
  offline: string;
  sfxOn: string;
  sfxOff: string;
  musicOn: string;
  musicOff: string;
  back: string;
  spin: string;
  tabs: { char: string; hoodie: string; shoes: string };
  wearing: string;
  owned: string;
  tapTry: string;
  wear: (name: string) => string;
  need: (n: number) => string;
  buy: (name: string, price: number) => string;
  making: string;
  joining: string;
  sitIn: (n: number) => string;
  team: (n: number) => string;
  copyCode: (code: string) => string;
  copied: string;
  invite: string;
  shareText: (code: string) => string;
  /** The lobby note, split round the "+" (drawn bold). */
  lobbyA: (n: number) => string;
  lobbyB: string;
  shuffle: string;
  leave: string;
  waitingFriends: string;
  nextRound: string;
  startRace: string;
  roundRunning: string;
  waitingHost: (name: string | null) => string;
  incoming: string;
  caught: string;
  watching: (name: string) => string;
  results: string;
  turnLeft: string;
  turnRight: string;
  turningLeft: string;
  turningRight: string;
  trapped: string;
  wriggle: string;
  grabbedYou: (name: string) => string;
  breakFree: (name: string) => string;
  counter: string;
  pushing: (name: string) => string;
  boost: (name: string) => string;
  push: (name: string) => string;
  throwAt: (name: string) => string;
  throwAhead: string;
  free: (name: string) => string;
  give: (name: string) => string;
  use: string;
  pickUp: string;
  powers: Record<Power, string>;
  go: string;
  win: string;
  caughtTitle: string;
  over: string;
  distance: string;
  coins: string;
  goodSport: string;
  backParty: string;
  runAgain: string;
  change: string;
  ord: (n: number) => string;
  /** HUD and end card (17 Nov 2026). */
  flockBehind: (n: number) => string;
  more: (n: number) => string;
  moreCaught: (n: number) => string;
  time: string;
  duoBoosts: string;
  newBest: string;
  soClose: string;
  outran: (time: string, mate: string | null) => string;
  behind: (n: string, name: string) => string;
  standings: string;
  teamWith: (name: string) => string;
  yourDuo: string;
  level: (n: number) => string;
  toNext: (xp: number, n: number) => string;
  wallet: (n: string) => string;
  share: string;
  shareRun: (place: string, dist: string, map: string) => string;
  yourRunner: (name: string) => string;
  /** Map picker: its label and the two maps. */
  map: string;
  maps: { day: string; harbour: string };
  /** Shop item names, by item id. */
  items: Record<string, string>;
};

const enOrd = (n: number) => n + (n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th");

export const roofStrings: Record<Locale, RoofStrings> = {
  en: {
    map: "Map", maps: { day: "City Rooftops", harbour: "Harbour Docks" },
    you: "You", hops: "Hops", runner: "Runner", looks: "Looks", solo: "Solo", duos: "Duos", mode: "Mode", runners: "Runners",
    nRunners: (n) => `${n} runners`, play: "▶ PLAY", friends: "Friends", playFriends: "Play with friends", haveCode: "Have a party code?", join: "Join",
    partyCode: "Party code", full: "That party is full or already running.", gone: "That party has ended.", offline: "Online play isn't available right now.",
    sfxOn: "Sound effects on", sfxOff: "Sound effects off", musicOn: "Music on", musicOff: "Music off", back: "Back", spin: "↻ drag to spin",
    tabs: { char: "Runner", hoodie: "Hoodies", shoes: "Shoes" }, wearing: "WEARING", owned: "OWNED", tapTry: "Tap something to try it on. Coins come from your runs.",
    wear: (x) => `WEAR ${x.toUpperCase()}`, need: (n) => `${n} MORE COINS NEEDED`, buy: (x, p) => `BUY ${x.toUpperCase()} · ${p}`,
    making: "Making your party…", joining: "Joining the party…", sitIn: (n) => `Sit in seat ${n}`, team: (n) => `TEAM ${n}`,
    copyCode: (c) => `Copy party code ${c}`, copied: "Copied!", invite: "Invite", shareText: (c) => `Join my Rooftop Scramble party (code ${c})`,
    lobbyA: (n) => `${n} of 8 here · tap a`, lobbyB: "to sit there · Hops runs the empty spots", shuffle: "Shuffle", leave: "Leave",
    waitingFriends: "WAITING FOR FRIENDS…", nextRound: "NEXT ROUND", startRace: "START RACE", roundRunning: "A round is running…",
    waitingHost: (x) => `Waiting for ${x ?? "the host"} to start`,
    incoming: "Incoming! Change lane", caught: "CAUGHT BY THE FLOCK", watching: (x) => `Watching ${x}`, results: "Results",
    turnLeft: "⬅ Turn left", turnRight: "Turn right ➡", turningLeft: "⬅ Turning ✓", turningRight: "✓ Turning ➡",
    trapped: "Trapped!", wriggle: "Tap or swipe fast to wriggle free, or wait for a friend", grabbedYou: (x) => `${x} grabbed you!`,
    breakFree: (x) => `Tap or swipe fast to break free. Break free in time and ${x} falls over.`, counter: "COUNTER!", pushing: (x) => `${x} is pushing you · tap or Q`,
    boost: (x) => `Boost ${x}`, push: (x) => `Push ${x}`, throwAt: (x) => `Throw at ${x}`, throwAhead: "Throw ahead",
    free: (x) => `Free ${x}`, give: (x) => `Give ${x}`, use: "Use", pickUp: "Run through a power-up",
    powers: { speed: "Speed Boost", shield: "Bubble Shield", sticky: "Sticky Grenade", ice: "Ice Rink", double: "Double Jump", bread: "Bread Bag", balloon: "Water Balloon" },
    go: "Run!", win: "You win! 👑", caughtTitle: "Caught by the flock", over: "Run over", distance: "distance", coins: "coins", goodSport: "good sport",
    backParty: "Back to the party", runAgain: "Run again", change: "Change runners", ord: enOrd,
    flockBehind: (n) => `Flock ${n} m behind`, more: (n) => `+${n} more`, moreCaught: (n) => `+${n} more caught`, time: "Time", duoBoosts: "Duo boosts", newBest: "New best", soClose: "So close!",
    outran: (tm, x) => (x ? `Outran the flock for ${tm} with ${x}` : `Outran the flock for ${tm}`), behind: (n, x) => `${n} m behind ${x}`, standings: "Final standings",
    teamWith: (x) => `Team with ${x}`, yourDuo: "Your duo", level: (n) => `Level ${n}`, toNext: (x, n) => `${x} XP to level ${n}`, wallet: (n) => `Wallet ${n} coins`,
    share: "Share your result", shareRun: (p, d, mp) => `I came ${p} with ${d} m on ${mp} in Rooftop Scramble. Can you outrun the flock?`, yourRunner: (x) => `${x}, your runner`,
    items: {
      "h-lime": "Lime", "h-sky": "Sky", "h-tangerine": "Tangerine", "h-grape": "Grape", "h-rose": "Rose", "h-mint": "Mint", "h-snow": "Snow", "h-ink": "Ink", "h-gold": "Gold",
      "s-white": "Classic white", "s-black": "Black", "s-red": "Red", "s-blue": "Blue", "s-neon": "Neon", "s-gold": "Gold",
    },
  },
  es: {
    map: "Mapa", maps: { day: "Tejados de la ciudad", harbour: "Muelles del Puerto" },
    you: "Tú", hops: "Hops", runner: "Corredor", looks: "Estilos", solo: "Solo", duos: "Dúos", mode: "Modo", runners: "Corredores",
    nRunners: (n) => `${n} corredores`, play: "▶ JUGAR", friends: "Amigos", playFriends: "Jugar con amigos", haveCode: "¿Tienes un código de grupo?", join: "Unirse",
    partyCode: "Código de grupo", full: "Ese grupo está lleno o ya está jugando.", gone: "Ese grupo ya terminó.", offline: "El juego online no está disponible ahora.",
    sfxOn: "Efectos activados", sfxOff: "Efectos desactivados", musicOn: "Música activada", musicOff: "Música desactivada", back: "Volver", spin: "↻ arrastra para girar",
    tabs: { char: "Corredor", hoodie: "Sudaderas", shoes: "Zapatillas" }, wearing: "PUESTO", owned: "TUYO", tapTry: "Toca algo para probártelo. Las monedas salen de tus carreras.",
    wear: (x) => `PONERTE ${x.toUpperCase()}`, need: (n) => `TE FALTAN ${n} MONEDAS`, buy: (x, p) => `COMPRAR ${x.toUpperCase()} · ${p}`,
    making: "Creando tu grupo…", joining: "Entrando al grupo…", sitIn: (n) => `Sentarte en el sitio ${n}`, team: (n) => `EQUIPO ${n}`,
    copyCode: (c) => `Copiar el código ${c}`, copied: "¡Copiado!", invite: "Invitar", shareText: (c) => `Únete a mi grupo de Rooftop Scramble (código ${c})`,
    lobbyA: (n) => `${n} de 8 aquí · toca un`, lobbyB: "para ponerte ahí · Hops corre en los sitios libres", shuffle: "Mezclar", leave: "Salir",
    waitingFriends: "ESPERANDO A TUS AMIGOS…", nextRound: "SIGUIENTE RONDA", startRace: "EMPEZAR CARRERA", roundRunning: "Hay una ronda en curso…",
    waitingHost: (x) => `Esperando a que ${x ?? "el anfitrión"} empiece`,
    incoming: "¡Que viene! Cambia de carril", caught: "TE ATRAPÓ LA BANDADA", watching: (x) => `Mirando a ${x}`, results: "Resultados",
    turnLeft: "⬅ Gira a la izquierda", turnRight: "Gira a la derecha ➡", turningLeft: "⬅ Girando ✓", turningRight: "✓ Girando ➡",
    trapped: "¡Atrapado!", wriggle: "Toca o desliza rápido para soltarte, o espera a un amigo", grabbedYou: (x) => `¡${x} te ha agarrado!`,
    breakFree: (x) => `Toca o desliza rápido para soltarte. Si te sueltas a tiempo, ${x} se cae.`, counter: "¡CONTRAATACA!", pushing: (x) => `${x} te empuja · toca o Q`,
    boost: (x) => `Impulsar a ${x}`, push: (x) => `Empujar a ${x}`, throwAt: (x) => `Lanzar a ${x}`, throwAhead: "Lanzar adelante",
    free: (x) => `Liberar a ${x}`, give: (x) => `Dar a ${x}`, use: "Usar", pickUp: "Pasa por un potenciador",
    powers: { speed: "Turbo", shield: "Escudo burbuja", sticky: "Granada pegajosa", ice: "Pista de hielo", double: "Doble salto", bread: "Bolsa de pan", balloon: "Globo de agua" },
    go: "¡Corre!", win: "¡Has ganado! 👑", caughtTitle: "Te atrapó la bandada", over: "Carrera terminada", distance: "distancia", coins: "monedas", goodSport: "juego limpio",
    backParty: "Volver al grupo", runAgain: "Correr otra vez", change: "Cambiar corredores", ord: (n) => `${n}.º`,
    flockBehind: (n) => `Bandada a ${n} m`, more: (n) => `+${n} más`, moreCaught: (n) => `+${n} más atrapados`, time: "Tiempo", duoBoosts: "Impulsos al dúo", newBest: "Nuevo récord", soClose: "¡Casi!",
    outran: (tm, x) => (x ? `Escapaste de la bandada durante ${tm} con ${x}` : `Escapaste de la bandada durante ${tm}`), behind: (n, x) => `A ${n} m de ${x}`, standings: "Clasificación final",
    teamWith: (x) => `En equipo con ${x}`, yourDuo: "Tu dúo", level: (n) => `Nivel ${n}`, toNext: (x, n) => `${x} XP para el nivel ${n}`, wallet: (n) => `Monedero: ${n} monedas`,
    share: "Compartir tu resultado", shareRun: (p, d, mp) => `Quedé ${p} con ${d} m en ${mp} en Rooftop Scramble. ¿Puedes escapar de la bandada?`, yourRunner: (x) => `${x}, tu corredor`,
    items: {
      "h-lime": "Lima", "h-sky": "Cielo", "h-tangerine": "Mandarina", "h-grape": "Uva", "h-rose": "Rosa", "h-mint": "Menta", "h-snow": "Nieve", "h-ink": "Tinta", "h-gold": "Oro",
      "s-white": "Blanco clásico", "s-black": "Negro", "s-red": "Rojo", "s-blue": "Azul", "s-neon": "Neón", "s-gold": "Oro",
    },
  },
  pt: {
    map: "Mapa", maps: { day: "Telhados da cidade", harbour: "Docas do Porto" },
    you: "Você", hops: "Hops", runner: "Corredor", looks: "Visual", solo: "Solo", duos: "Duplas", mode: "Modo", runners: "Corredores",
    nRunners: (n) => `${n} corredores`, play: "▶ JOGAR", friends: "Amigos", playFriends: "Jogar com amigos", haveCode: "Tem um código de grupo?", join: "Entrar",
    partyCode: "Código do grupo", full: "Esse grupo está cheio ou já começou.", gone: "Esse grupo já acabou.", offline: "O jogo online não está disponível agora.",
    sfxOn: "Efeitos ligados", sfxOff: "Efeitos desligados", musicOn: "Música ligada", musicOff: "Música desligada", back: "Voltar", spin: "↻ arraste para girar",
    tabs: { char: "Corredor", hoodie: "Moletons", shoes: "Tênis" }, wearing: "USANDO", owned: "SEU", tapTry: "Toque em algo para experimentar. As moedas vêm das suas corridas.",
    wear: (x) => `USAR ${x.toUpperCase()}`, need: (n) => `FALTAM ${n} MOEDAS`, buy: (x, p) => `COMPRAR ${x.toUpperCase()} · ${p}`,
    making: "Criando seu grupo…", joining: "Entrando no grupo…", sitIn: (n) => `Ficar na vaga ${n}`, team: (n) => `TIME ${n}`,
    copyCode: (c) => `Copiar o código ${c}`, copied: "Copiado!", invite: "Convidar", shareText: (c) => `Entre no meu grupo de Rooftop Scramble (código ${c})`,
    lobbyA: (n) => `${n} de 8 aqui · toque num`, lobbyB: "para ficar ali · o Hops corre nas vagas livres", shuffle: "Embaralhar", leave: "Sair",
    waitingFriends: "ESPERANDO OS AMIGOS…", nextRound: "PRÓXIMA RODADA", startRace: "COMEÇAR CORRIDA", roundRunning: "Tem uma rodada rolando…",
    waitingHost: (x) => `Esperando ${x ?? "o anfitrião"} começar`,
    incoming: "Vem aí! Troque de faixa", caught: "PEGO PELO BANDO", watching: (x) => `Assistindo ${x}`, results: "Resultados",
    turnLeft: "⬅ Vire à esquerda", turnRight: "Vire à direita ➡", turningLeft: "⬅ Virando ✓", turningRight: "✓ Virando ➡",
    trapped: "Preso!", wriggle: "Toque ou deslize rápido para se soltar, ou espere um amigo", grabbedYou: (x) => `${x} agarrou você!`,
    breakFree: (x) => `Toque ou deslize rápido para se soltar. Se soltar a tempo, ${x} cai.`, counter: "CONTRA-ATAQUE!", pushing: (x) => `${x} está empurrando você · toque ou Q`,
    boost: (x) => `Impulsionar ${x}`, push: (x) => `Empurrar ${x}`, throwAt: (x) => `Jogar em ${x}`, throwAhead: "Jogar à frente",
    free: (x) => `Soltar ${x}`, give: (x) => `Dar para ${x}`, use: "Usar", pickUp: "Passe por um poder",
    powers: { speed: "Turbo", shield: "Escudo de bolha", sticky: "Granada grudenta", ice: "Pista de gelo", double: "Pulo duplo", bread: "Saco de pão", balloon: "Balão de água" },
    go: "Corra!", win: "Você venceu! 👑", caughtTitle: "Pego pelo bando", over: "Fim da corrida", distance: "distância", coins: "moedas", goodSport: "espírito esportivo",
    backParty: "Voltar ao grupo", runAgain: "Correr de novo", change: "Mudar corredores", ord: (n) => `${n}º`,
    flockBehind: (n) => `Bando a ${n} m`, more: (n) => `+${n} outros`, moreCaught: (n) => `+${n} pegos`, time: "Tempo", duoBoosts: "Impulsos na dupla", newBest: "Novo recorde", soClose: "Quase!",
    outran: (tm, x) => (x ? `Fugiu do bando por ${tm} com ${x}` : `Fugiu do bando por ${tm}`), behind: (n, x) => `${n} m atrás de ${x}`, standings: "Classificação final",
    teamWith: (x) => `Dupla com ${x}`, yourDuo: "Sua dupla", level: (n) => `Nível ${n}`, toNext: (x, n) => `${x} XP para o nível ${n}`, wallet: (n) => `Carteira: ${n} moedas`,
    share: "Compartilhar resultado", shareRun: (p, d, mp) => `Fiquei em ${p} com ${d} m em ${mp} no Rooftop Scramble. Você consegue fugir do bando?`, yourRunner: (x) => `${x}, seu corredor`,
    items: {
      "h-lime": "Limão", "h-sky": "Céu", "h-tangerine": "Tangerina", "h-grape": "Uva", "h-rose": "Rosa", "h-mint": "Menta", "h-snow": "Neve", "h-ink": "Tinta", "h-gold": "Ouro",
      "s-white": "Branco clássico", "s-black": "Preto", "s-red": "Vermelho", "s-blue": "Azul", "s-neon": "Neon", "s-gold": "Ouro",
    },
  },
  tr: {
    map: "Harita", maps: { day: "Şehir çatıları", harbour: "Liman Rıhtımı" },
    you: "Sen", hops: "Hops", runner: "Koşucu", looks: "Görünüm", solo: "Tek", duos: "İkili", mode: "Mod", runners: "Koşucu",
    nRunners: (n) => `${n} koşucu`, play: "▶ OYNA", friends: "Arkadaşlar", playFriends: "Arkadaşlarla oyna", haveCode: "Parti kodun mu var?", join: "Katıl",
    partyCode: "Parti kodu", full: "Bu parti dolu ya da başladı.", gone: "Bu parti bitti.", offline: "Çevrimiçi oyun şu an kullanılamıyor.",
    sfxOn: "Ses efektleri açık", sfxOff: "Ses efektleri kapalı", musicOn: "Müzik açık", musicOff: "Müzik kapalı", back: "Geri", spin: "↻ çevirmek için sürükle",
    tabs: { char: "Koşucu", hoodie: "Kapüşonlular", shoes: "Ayakkabılar" }, wearing: "GİYİLİ", owned: "SENİN", tapTry: "Denemek için bir şeye dokun. Altınlar koşularından gelir.",
    wear: (x) => `GİY: ${x.toLocaleUpperCase("tr")}`, need: (n) => `${n} ALTIN DAHA LAZIM`, buy: (x, p) => `SATIN AL: ${x.toLocaleUpperCase("tr")} · ${p}`,
    making: "Partin kuruluyor…", joining: "Partiye katılıyorsun…", sitIn: (n) => `${n}. yere geç`, team: (n) => `TAKIM ${n}`,
    copyCode: (c) => `Parti kodunu kopyala: ${c}`, copied: "Kopyalandı!", invite: "Davet et", shareText: (c) => `Rooftop Scramble partime katıl (kod ${c})`,
    lobbyA: (n) => `8 kişiden ${n} burada · oturmak için bir`, lobbyB: "simgesine dokun · boş yerlerde Hops koşar", shuffle: "Karıştır", leave: "Ayrıl",
    waitingFriends: "ARKADAŞLAR BEKLENİYOR…", nextRound: "SONRAKİ TUR", startRace: "YARIŞI BAŞLAT", roundRunning: "Bir tur sürüyor…",
    waitingHost: (x) => `Başlatması bekleniyor: ${x ?? "kurucu"}`,
    incoming: "Geliyor! Şerit değiştir", caught: "SÜRÜ SENİ YAKALADI", watching: (x) => `İzlenen: ${x}`, results: "Sonuçlar",
    turnLeft: "⬅ Sola dön", turnRight: "Sağa dön ➡", turningLeft: "⬅ Dönülüyor ✓", turningRight: "✓ Dönülüyor ➡",
    trapped: "Kapana kısıldın!", wriggle: "Kurtulmak için hızlı dokun ya da kaydır, ya da bir arkadaşı bekle", grabbedYou: (x) => `${x} seni yakaladı!`,
    breakFree: (x) => `Kurtulmak için hızlı dokun ya da kaydır. Zamanında kurtulursan ${x} düşer.`, counter: "KARŞILIK VER!", pushing: (x) => `${x} seni itiyor · dokun ya da Q`,
    boost: (x) => `Fırlat: ${x}`, push: (x) => `İt: ${x}`, throwAt: (x) => `At: ${x}`, throwAhead: "İleri at",
    free: (x) => `Kurtar: ${x}`, give: (x) => `Ver: ${x}`, use: "Kullan", pickUp: "Bir güçlendirmenin içinden koş",
    powers: { speed: "Hız Takviyesi", shield: "Baloncuk Kalkanı", sticky: "Yapışkan Bomba", ice: "Buz Pisti", double: "Çift Zıplama", bread: "Ekmek Torbası", balloon: "Su Balonu" },
    go: "Koş!", win: "Kazandın! 👑", caughtTitle: "Sürü seni yakaladı", over: "Koşu bitti", distance: "mesafe", coins: "altın", goodSport: "centilmenlik",
    backParty: "Partiye dön", runAgain: "Yeniden koş", change: "Koşucuları değiştir", ord: (n) => `${n}.`,
    flockBehind: (n) => `Sürü ${n} m geride`, more: (n) => `+${n} kişi daha`, moreCaught: (n) => `+${n} kişi daha yakalandı`, time: "Süre", duoBoosts: "İkili fırlatma", newBest: "Yeni rekor", soClose: "Az kalsın!",
    outran: (tm, x) => (x ? `${x} ile sürüden ${tm} boyunca kaçtın` : `Sürüden ${tm} boyunca kaçtın`), behind: (n, x) => `${x} koşucusunun ${n} m gerisinde`, standings: "Son sıralama",
    teamWith: (x) => `Takım arkadaşı: ${x}`, yourDuo: "İkilin", level: (n) => `Seviye ${n}`, toNext: (x, n) => `Seviye ${n} için ${x} XP`, wallet: (n) => `Cüzdan: ${n} altın`,
    share: "Sonucunu paylaş", shareRun: (p, d, mp) => `Rooftop Scramble'da ${mp} haritasında ${d} m ile ${p} oldum. Sen sürüden kaçabilir misin?`, yourRunner: (x) => `${x}, koşucun`,
    items: {
      "h-lime": "Misket limonu", "h-sky": "Gök", "h-tangerine": "Mandalina", "h-grape": "Üzüm", "h-rose": "Gül", "h-mint": "Nane", "h-snow": "Kar", "h-ink": "Mürekkep", "h-gold": "Altın",
      "s-white": "Klasik beyaz", "s-black": "Siyah", "s-red": "Kırmızı", "s-blue": "Mavi", "s-neon": "Neon", "s-gold": "Altın",
    },
  },
  fr: {
    map: "Carte", maps: { day: "Toits de la ville", harbour: "Docks du Port" },
    you: "Toi", hops: "Hops", runner: "Coureur", looks: "Looks", solo: "Solo", duos: "Duos", mode: "Mode", runners: "Coureurs",
    nRunners: (n) => `${n} coureurs`, play: "▶ JOUER", friends: "Amis", playFriends: "Jouer avec des amis", haveCode: "Tu as un code de groupe ?", join: "Rejoindre",
    partyCode: "Code du groupe", full: "Ce groupe est complet ou déjà en course.", gone: "Ce groupe est terminé.", offline: "Le jeu en ligne n'est pas disponible pour l'instant.",
    sfxOn: "Effets sonores activés", sfxOff: "Effets sonores coupés", musicOn: "Musique activée", musicOff: "Musique coupée", back: "Retour", spin: "↻ fais glisser pour tourner",
    tabs: { char: "Coureur", hoodie: "Sweats", shoes: "Baskets" }, wearing: "PORTÉ", owned: "À TOI", tapTry: "Touche un article pour l'essayer. Les pièces viennent de tes courses.",
    wear: (x) => `PORTER ${x.toUpperCase()}`, need: (n) => `ENCORE ${n} PIÈCES`, buy: (x, p) => `ACHETER ${x.toUpperCase()} · ${p}`,
    making: "Création de ton groupe…", joining: "Tu rejoins le groupe…", sitIn: (n) => `Prendre la place ${n}`, team: (n) => `ÉQUIPE ${n}`,
    copyCode: (c) => `Copier le code ${c}`, copied: "Copié !", invite: "Inviter", shareText: (c) => `Rejoins mon groupe Rooftop Scramble (code ${c})`,
    lobbyA: (n) => `${n} sur 8 ici · touche un`, lobbyB: "pour t'y placer · Hops court aux places libres", shuffle: "Mélanger", leave: "Quitter",
    waitingFriends: "EN ATTENTE DES AMIS…", nextRound: "MANCHE SUIVANTE", startRace: "LANCER LA COURSE", roundRunning: "Une manche est en cours…",
    waitingHost: (x) => `En attente de ${x ?? "l'hôte"} pour démarrer`,
    incoming: "Attention ! Change de couloir", caught: "RATTRAPÉ PAR LES PIGEONS", watching: (x) => `Tu regardes ${x}`, results: "Résultats",
    turnLeft: "⬅ Tourne à gauche", turnRight: "Tourne à droite ➡", turningLeft: "⬅ Virage ✓", turningRight: "✓ Virage ➡",
    trapped: "Piégé !", wriggle: "Touche ou glisse vite pour te libérer, ou attends un ami", grabbedYou: (x) => `${x} t'a attrapé !`,
    breakFree: (x) => `Touche ou glisse vite pour te dégager. Libère-toi à temps et ${x} tombe.`, counter: "CONTRE !", pushing: (x) => `${x} te pousse · touche ou Q`,
    boost: (x) => `Propulser ${x}`, push: (x) => `Pousser ${x}`, throwAt: (x) => `Lancer sur ${x}`, throwAhead: "Lancer devant",
    free: (x) => `Libérer ${x}`, give: (x) => `Donner à ${x}`, use: "Utiliser", pickUp: "Cours à travers un bonus",
    powers: { speed: "Turbo", shield: "Bouclier bulle", sticky: "Grenade gluante", ice: "Patinoire", double: "Double saut", bread: "Sac de pain", balloon: "Ballon d'eau" },
    go: "Cours !", win: "Tu as gagné ! 👑", caughtTitle: "Rattrapé par les pigeons", over: "Course terminée", distance: "distance", coins: "pièces", goodSport: "fair-play",
    backParty: "Retour au groupe", runAgain: "Recourir", change: "Changer les coureurs", ord: (n) => (n === 1 ? "1er" : `${n}e`),
    flockBehind: (n) => `Pigeons à ${n} m`, more: (n) => `+${n} autres`, moreCaught: (n) => `+${n} autres rattrapés`, time: "Temps", duoBoosts: "Propulsions en duo", newBest: "Record", soClose: "Si près !",
    outran: (tm, x) => (x ? `Tu as semé les pigeons pendant ${tm} avec ${x}` : `Tu as semé les pigeons pendant ${tm}`), behind: (n, x) => `À ${n} m de ${x}`, standings: "Classement final",
    teamWith: (x) => `En équipe avec ${x}`, yourDuo: "Ton duo", level: (n) => `Niveau ${n}`, toNext: (x, n) => `${x} XP avant le niveau ${n}`, wallet: (n) => `Porte-monnaie : ${n} pièces`,
    share: "Partager ton résultat", shareRun: (p, d, mp) => `J'ai fini ${p} avec ${d} m sur ${mp} dans Rooftop Scramble. Tu peux semer les pigeons ?`, yourRunner: (x) => `${x}, ton coureur`,
    items: {
      "h-lime": "Citron vert", "h-sky": "Ciel", "h-tangerine": "Mandarine", "h-grape": "Raisin", "h-rose": "Rose", "h-mint": "Menthe", "h-snow": "Neige", "h-ink": "Encre", "h-gold": "Or",
      "s-white": "Blanc classique", "s-black": "Noir", "s-red": "Rouge", "s-blue": "Bleu", "s-neon": "Néon", "s-gold": "Or",
    },
  },
  de: {
    map: "Karte", maps: { day: "Stadtdächer", harbour: "Hafendocks" },
    you: "Du", hops: "Hops", runner: "Läufer", looks: "Looks", solo: "Solo", duos: "Duos", mode: "Modus", runners: "Läufer",
    nRunners: (n) => `${n} Läufer`, play: "▶ SPIELEN", friends: "Freunde", playFriends: "Mit Freunden spielen", haveCode: "Hast du einen Partycode?", join: "Beitreten",
    partyCode: "Partycode", full: "Diese Party ist voll oder läuft schon.", gone: "Diese Party ist vorbei.", offline: "Online-Spiel ist gerade nicht verfügbar.",
    sfxOn: "Soundeffekte an", sfxOff: "Soundeffekte aus", musicOn: "Musik an", musicOff: "Musik aus", back: "Zurück", spin: "↻ ziehen zum Drehen",
    tabs: { char: "Läufer", hoodie: "Hoodies", shoes: "Schuhe" }, wearing: "AN", owned: "GEHÖRT DIR", tapTry: "Tipp etwas an, um es anzuprobieren. Münzen bekommst du beim Laufen.",
    wear: (x) => `${x.toUpperCase()} ANZIEHEN`, need: (n) => `NOCH ${n} MÜNZEN NÖTIG`, buy: (x, p) => `${x.toUpperCase()} KAUFEN · ${p}`,
    making: "Deine Party wird erstellt…", joining: "Du trittst der Party bei…", sitIn: (n) => `Auf Platz ${n} setzen`, team: (n) => `TEAM ${n}`,
    copyCode: (c) => `Partycode ${c} kopieren`, copied: "Kopiert!", invite: "Einladen", shareText: (c) => `Komm in meine Rooftop-Scramble-Party (Code ${c})`,
    lobbyA: (n) => `${n} von 8 da · tipp auf ein`, lobbyB: "für deinen Platz · Hops läuft auf den freien Plätzen", shuffle: "Mischen", leave: "Verlassen",
    waitingFriends: "WARTE AUF FREUNDE…", nextRound: "NÄCHSTE RUNDE", startRace: "RENNEN STARTEN", roundRunning: "Eine Runde läuft…",
    waitingHost: (x) => `Warte, bis ${x ?? "der Gastgeber"} startet`,
    incoming: "Achtung! Spur wechseln", caught: "VOM SCHWARM ERWISCHT", watching: (x) => `Du schaust ${x} zu`, results: "Ergebnis",
    turnLeft: "⬅ Links abbiegen", turnRight: "Rechts abbiegen ➡", turningLeft: "⬅ Biegt ab ✓", turningRight: "✓ Biegt ab ➡",
    trapped: "Gefangen!", wriggle: "Tipp oder wisch schnell, um dich zu befreien, oder warte auf einen Freund", grabbedYou: (x) => `${x} hat dich gepackt!`,
    breakFree: (x) => `Tipp oder wisch schnell, um dich loszureißen. Schaffst du es rechtzeitig, fällt ${x} hin.`, counter: "KONTER!", pushing: (x) => `${x} schubst dich · tippen oder Q`,
    boost: (x) => `${x} boosten`, push: (x) => `${x} schubsen`, throwAt: (x) => `Auf ${x} werfen`, throwAhead: "Nach vorn werfen",
    free: (x) => `${x} befreien`, give: (x) => `${x} geben`, use: "Benutzen", pickUp: "Lauf durch ein Power-up",
    powers: { speed: "Speed-Boost", shield: "Blasenschild", sticky: "Klebegranate", ice: "Eisbahn", double: "Doppelsprung", bread: "Brottüte", balloon: "Wasserbombe" },
    go: "Lauf!", win: "Du gewinnst! 👑", caughtTitle: "Vom Schwarm erwischt", over: "Lauf vorbei", distance: "Strecke", coins: "Münzen", goodSport: "Fairness",
    backParty: "Zurück zur Party", runAgain: "Nochmal laufen", change: "Läufer ändern", ord: (n) => `${n}.`,
    flockBehind: (n) => `Schwarm ${n} m hinter dir`, more: (n) => `+${n} weitere`, moreCaught: (n) => `+${n} weitere erwischt`, time: "Zeit", duoBoosts: "Duo-Boosts", newBest: "Neuer Rekord", soClose: "So knapp!",
    outran: (tm, x) => (x ? `${tm} lang mit ${x} dem Schwarm entkommen` : `${tm} lang dem Schwarm entkommen`), behind: (n, x) => `${n} m hinter ${x}`, standings: "Endstand",
    teamWith: (x) => `Im Team mit ${x}`, yourDuo: "Dein Duo", level: (n) => `Level ${n}`, toNext: (x, n) => `Noch ${x} XP bis Level ${n}`, wallet: (n) => `Geldbeutel: ${n} Münzen`,
    share: "Ergebnis teilen", shareRun: (p, d, mp) => `Ich bin in Rooftop Scramble mit ${d} m auf ${mp} ${p} geworden. Kannst du dem Schwarm entkommen?`, yourRunner: (x) => `${x}, dein Läufer`,
    items: {
      "h-lime": "Limette", "h-sky": "Himmel", "h-tangerine": "Mandarine", "h-grape": "Traube", "h-rose": "Rosé", "h-mint": "Minze", "h-snow": "Schnee", "h-ink": "Tinte", "h-gold": "Gold",
      "s-white": "Klassisch weiß", "s-black": "Schwarz", "s-red": "Rot", "s-blue": "Blau", "s-neon": "Neon", "s-gold": "Gold",
    },
  },
  it: {
    map: "Mappa", maps: { day: "Tetti della città", harbour: "Moli del Porto" },
    you: "Tu", hops: "Hops", runner: "Corridore", looks: "Look", solo: "Singolo", duos: "Coppie", mode: "Modalità", runners: "Corridori",
    nRunners: (n) => `${n} corridori`, play: "▶ GIOCA", friends: "Amici", playFriends: "Gioca con gli amici", haveCode: "Hai un codice del gruppo?", join: "Entra",
    partyCode: "Codice del gruppo", full: "Quel gruppo è pieno o sta già giocando.", gone: "Quel gruppo è finito.", offline: "Il gioco online non è disponibile ora.",
    sfxOn: "Effetti sonori attivi", sfxOff: "Effetti sonori spenti", musicOn: "Musica attiva", musicOff: "Musica spenta", back: "Indietro", spin: "↻ trascina per girare",
    tabs: { char: "Corridore", hoodie: "Felpe", shoes: "Scarpe" }, wearing: "INDOSSATO", owned: "TUO", tapTry: "Tocca qualcosa per provarlo. Le monete arrivano dalle tue corse.",
    wear: (x) => `INDOSSA ${x.toUpperCase()}`, need: (n) => `SERVONO ALTRE ${n} MONETE`, buy: (x, p) => `COMPRA ${x.toUpperCase()} · ${p}`,
    making: "Creo il tuo gruppo…", joining: "Entri nel gruppo…", sitIn: (n) => `Prendi il posto ${n}`, team: (n) => `SQUADRA ${n}`,
    copyCode: (c) => `Copia il codice ${c}`, copied: "Copiato!", invite: "Invita", shareText: (c) => `Entra nel mio gruppo di Rooftop Scramble (codice ${c})`,
    lobbyA: (n) => `${n} su 8 qui · tocca un`, lobbyB: "per metterti lì · Hops corre nei posti liberi", shuffle: "Mescola", leave: "Esci",
    waitingFriends: "IN ATTESA DEGLI AMICI…", nextRound: "PROSSIMO ROUND", startRace: "INIZIA LA GARA", roundRunning: "C'è un round in corso…",
    waitingHost: (x) => `In attesa che ${x ?? "l'host"} inizi`,
    incoming: "In arrivo! Cambia corsia", caught: "PRESO DALLO STORMO", watching: (x) => `Guardi ${x}`, results: "Risultati",
    turnLeft: "⬅ Gira a sinistra", turnRight: "Gira a destra ➡", turningLeft: "⬅ Svolta ✓", turningRight: "✓ Svolta ➡",
    trapped: "In trappola!", wriggle: "Tocca o scorri veloce per liberarti, o aspetta un amico", grabbedYou: (x) => `${x} ti ha afferrato!`,
    breakFree: (x) => `Tocca o scorri veloce per liberarti. Se ti liberi in tempo, ${x} cade.`, counter: "CONTRATTACCA!", pushing: (x) => `${x} ti spinge · tocca o Q`,
    boost: (x) => `Lancia ${x}`, push: (x) => `Spingi ${x}`, throwAt: (x) => `Tira a ${x}`, throwAhead: "Tira avanti",
    free: (x) => `Libera ${x}`, give: (x) => `Dai a ${x}`, use: "Usa", pickUp: "Passa su un potenziamento",
    powers: { speed: "Turbo", shield: "Scudo a bolla", sticky: "Granata appiccicosa", ice: "Pista di ghiaccio", double: "Doppio salto", bread: "Sacchetto di pane", balloon: "Gavettone" },
    go: "Corri!", win: "Hai vinto! 👑", caughtTitle: "Preso dallo stormo", over: "Corsa finita", distance: "distanza", coins: "monete", goodSport: "fair play",
    backParty: "Torna al gruppo", runAgain: "Corri di nuovo", change: "Cambia corridori", ord: (n) => `${n}º`,
    flockBehind: (n) => `Stormo a ${n} m`, more: (n) => `+${n} altri`, moreCaught: (n) => `+${n} altri presi`, time: "Tempo", duoBoosts: "Lanci in coppia", newBest: "Nuovo record", soClose: "Per un pelo!",
    outran: (tm, x) => (x ? `Hai seminato lo stormo per ${tm} con ${x}` : `Hai seminato lo stormo per ${tm}`), behind: (n, x) => `A ${n} m da ${x}`, standings: "Classifica finale",
    teamWith: (x) => `In coppia con ${x}`, yourDuo: "La tua coppia", level: (n) => `Livello ${n}`, toNext: (x, n) => `${x} XP al livello ${n}`, wallet: (n) => `Portafoglio: ${n} monete`,
    share: "Condividi il risultato", shareRun: (p, d, mp) => `Rooftop Scramble: ${p} posto con ${d} m su ${mp}. Riesci a seminare lo stormo?`, yourRunner: (x) => `${x}, il tuo corridore`,
    items: {
      "h-lime": "Lime", "h-sky": "Cielo", "h-tangerine": "Mandarino", "h-grape": "Uva", "h-rose": "Rosa", "h-mint": "Menta", "h-snow": "Neve", "h-ink": "Inchiostro", "h-gold": "Oro",
      "s-white": "Bianco classico", "s-black": "Nero", "s-red": "Rosso", "s-blue": "Blu", "s-neon": "Neon", "s-gold": "Oro",
    },
  },
  pl: {
    map: "Mapa", maps: { day: "Dachy miasta", harbour: "Doki Portowe" },
    you: "Ty", hops: "Hops", runner: "Biegacz", looks: "Wygląd", solo: "Solo", duos: "Duety", mode: "Tryb", runners: "Biegacze",
    nRunners: (n) => `Biegacze: ${n}`, play: "▶ GRAJ", friends: "Znajomi", playFriends: "Graj ze znajomymi", haveCode: "Masz kod drużyny?", join: "Dołącz",
    partyCode: "Kod drużyny", full: "Ta drużyna jest pełna albo już gra.", gone: "Ta drużyna już się skończyła.", offline: "Gra online jest teraz niedostępna.",
    sfxOn: "Efekty dźwiękowe włączone", sfxOff: "Efekty dźwiękowe wyłączone", musicOn: "Muzyka włączona", musicOff: "Muzyka wyłączona", back: "Wstecz", spin: "↻ przeciągnij, by obrócić",
    tabs: { char: "Biegacz", hoodie: "Bluzy", shoes: "Buty" }, wearing: "NA TOBIE", owned: "TWOJE", tapTry: "Dotknij czegoś, żeby przymierzyć. Monety zdobywasz w biegach.",
    wear: (x) => `ZAŁÓŻ: ${x.toUpperCase()}`, need: (n) => `BRAKUJE ${n} MONET`, buy: (x, p) => `KUP: ${x.toUpperCase()} · ${p}`,
    making: "Tworzę twoją drużynę…", joining: "Dołączasz do drużyny…", sitIn: (n) => `Zajmij miejsce ${n}`, team: (n) => `DRUŻYNA ${n}`,
    copyCode: (c) => `Skopiuj kod ${c}`, copied: "Skopiowano!", invite: "Zaproś", shareText: (c) => `Dołącz do mojej drużyny w Rooftop Scramble (kod ${c})`,
    lobbyA: (n) => `Jest ${n} z 8 · dotknij`, lobbyB: ", żeby tam stanąć · na wolnych miejscach biegnie Hops", shuffle: "Wymieszaj", leave: "Wyjdź",
    waitingFriends: "CZEKAMY NA ZNAJOMYCH…", nextRound: "NASTĘPNA RUNDA", startRace: "START WYŚCIGU", roundRunning: "Trwa runda…",
    waitingHost: (x) => `Czekamy, aż ${x ?? "gospodarz"} wystartuje`,
    incoming: "Leci! Zmień tor", caught: "STADO CIĘ DOPADŁO", watching: (x) => `Oglądasz: ${x}`, results: "Wyniki",
    turnLeft: "⬅ Skręć w lewo", turnRight: "Skręć w prawo ➡", turningLeft: "⬅ Skręcasz ✓", turningRight: "✓ Skręcasz ➡",
    trapped: "Złapany!", wriggle: "Szybko dotykaj lub przesuwaj, żeby się uwolnić, albo poczekaj na znajomego", grabbedYou: (x) => `${x} cię łapie!`,
    breakFree: (x) => `Szybko dotykaj lub przesuwaj, żeby się wyrwać. Zdążysz, a ${x} się przewróci.`, counter: "KONTRA!", pushing: (x) => `${x} cię pcha · dotknij lub Q`,
    boost: (x) => `Wybij: ${x}`, push: (x) => `Pchnij: ${x}`, throwAt: (x) => `Rzuć w: ${x}`, throwAhead: "Rzuć przed siebie",
    free: (x) => `Uwolnij: ${x}`, give: (x) => `Daj: ${x}`, use: "Użyj", pickUp: "Przebiegnij przez wzmocnienie",
    powers: { speed: "Przyspieszenie", shield: "Tarcza bańka", sticky: "Lepki granat", ice: "Lodowisko", double: "Podwójny skok", bread: "Torba chleba", balloon: "Balon z wodą" },
    go: "Biegnij!", win: "Wygrywasz! 👑", caughtTitle: "Stado cię dopadło", over: "Koniec biegu", distance: "dystans", coins: "monety", goodSport: "fair play",
    backParty: "Wróć do drużyny", runAgain: "Biegnij jeszcze raz", change: "Zmień biegaczy", ord: (n) => `${n}.`,
    flockBehind: (n) => `Stado ${n} m za tobą`, more: (n) => `+${n} więcej`, moreCaught: (n) => `+${n} złapanych`, time: "Czas", duoBoosts: "Wybicia w duecie", newBest: "Nowy rekord", soClose: "Tak blisko!",
    outran: (tm, x) => (x ? `Ucieczka przed stadem: ${tm}, razem z: ${x}` : `Ucieczka przed stadem: ${tm}`), behind: (n, x) => `${n} m za: ${x}`, standings: "Wyniki końcowe",
    teamWith: (x) => `W drużynie z: ${x}`, yourDuo: "Twój duet", level: (n) => `Poziom ${n}`, toNext: (x, n) => `${x} XP do poziomu ${n}`, wallet: (n) => `Portfel: ${n} monet`,
    share: "Udostępnij wynik", shareRun: (p, d, mp) => `Mój wynik w Rooftop Scramble: ${p} miejsce, ${d} m na mapie ${mp}. Uciekniesz stadu?`, yourRunner: (x) => `${x}, twój biegacz`,
    items: {
      "h-lime": "Limonka", "h-sky": "Niebo", "h-tangerine": "Mandarynka", "h-grape": "Winogrono", "h-rose": "Róża", "h-mint": "Mięta", "h-snow": "Śnieg", "h-ink": "Atrament", "h-gold": "Złoto",
      "s-white": "Klasyczna biel", "s-black": "Czerń", "s-red": "Czerwień", "s-blue": "Błękit", "s-neon": "Neon", "s-gold": "Złoto",
    },
  },
  nl: {
    map: "Map", maps: { day: "Daken van de stad", harbour: "Havendokken" },
    you: "Jij", hops: "Hops", runner: "Loper", looks: "Uiterlijk", solo: "Solo", duos: "Duo's", mode: "Modus", runners: "Lopers",
    nRunners: (n) => `${n} ${n === 1 ? "loper" : "lopers"}`, play: "▶ SPELEN", friends: "Vrienden", playFriends: "Speel met vrienden", haveCode: "Heb je een partycode?", join: "Meedoen",
    partyCode: "Partycode", full: "Die party zit vol of is al bezig.", gone: "Die party is afgelopen.", offline: "Online spelen kan nu even niet.",
    sfxOn: "Geluidseffecten aan", sfxOff: "Geluidseffecten uit", musicOn: "Muziek aan", musicOff: "Muziek uit", back: "Terug", spin: "↻ sleep om te draaien",
    tabs: { char: "Loper", hoodie: "Hoodies", shoes: "Schoenen" }, wearing: "AAN", owned: "IN BEZIT", tapTry: "Tik op iets om het te passen. Munten verdien je met je runs.",
    wear: (x) => `DRAAG ${x.toUpperCase()}`, need: (n) => `NOG ${n} ${n === 1 ? "MUNT" : "MUNTEN"} NODIG`, buy: (x, p) => `KOOP ${x.toUpperCase()} · ${p}`,
    making: "Je party wordt gemaakt…", joining: "Je sluit aan bij de party…", sitIn: (n) => `Ga op plek ${n} zitten`, team: (n) => `TEAM ${n}`,
    copyCode: (c) => `Kopieer partycode ${c}`, copied: "Gekopieerd!", invite: "Uitnodigen", shareText: (c) => `Doe mee met mijn Rooftop Scramble-party (code ${c})`,
    lobbyA: (n) => `${n} van 8 hier · tik op een`, lobbyB: "om daar te zitten · Hops speelt de lege plekken", shuffle: "Husselen", leave: "Verlaten",
    waitingFriends: "WACHTEN OP VRIENDEN…", nextRound: "VOLGENDE RONDE", startRace: "START DE RACE", roundRunning: "Er is een ronde bezig…",
    waitingHost: (x) => `Wachten tot ${x ?? "de host"} start`,
    incoming: "Let op! Wissel van baan", caught: "GEPAKT DOOR DE ZWERM", watching: (x) => `Je kijkt naar ${x}`, results: "Uitslag",
    turnLeft: "⬅ Links af", turnRight: "Rechts af ➡", turningLeft: "⬅ Draaien ✓", turningRight: "✓ Draaien ➡",
    trapped: "Vast!", wriggle: "Tik of swipe snel om los te komen, of wacht op een vriend", grabbedYou: (x) => `${x} heeft je te pakken!`,
    breakFree: (x) => `Tik of swipe snel om los te komen. Lukt dat op tijd, dan valt ${x} om.`, counter: "TEGENAANVAL!", pushing: (x) => `${x} duwt je · tik of Q`,
    boost: (x) => `Boost ${x}`, push: (x) => `Duw ${x}`, throwAt: (x) => `Gooi naar ${x}`, throwAhead: "Gooi vooruit",
    free: (x) => `Bevrijd ${x}`, give: (x) => `Geef ${x}`, use: "Gebruik", pickUp: "Ren door een power-up",
    powers: { speed: "Snelheidsboost", shield: "Bellenschild", sticky: "Plakgranaat", ice: "IJsbaan", double: "Dubbele sprong", bread: "Broodzak", balloon: "Waterballon" },
    go: "Rennen!", win: "Je hebt gewonnen! 👑", caughtTitle: "Gepakt door de zwerm", over: "Run voorbij", distance: "afstand", coins: "munten", goodSport: "sportief",
    backParty: "Terug naar de party", runAgain: "Nog een keer", change: "Andere lopers", ord: enOrd,
    flockBehind: (n) => `Zwerm ${n} m achter je`, more: (n) => `+${n} meer`, moreCaught: (n) => `+${n} meer gepakt`, time: "Tijd", duoBoosts: "Duo-boosts", newBest: "Nieuw record", soClose: "Bijna!",
    outran: (tm, x) => (x ? `${tm} lang de zwerm ontlopen met ${x}` : `${tm} lang de zwerm ontlopen`), behind: (n, x) => `${n} m achter ${x}`, standings: "Eindstand",
    teamWith: (x) => `Team met ${x}`, yourDuo: "Je duo", level: (n) => `Level ${n}`, toNext: (x, n) => `Nog ${x} XP tot level ${n}`, wallet: (n) => `Portemonnee: ${n} munten`,
    share: "Deel je resultaat", shareRun: (p, d, mp) => `Ik werd ${p} met ${d} m op ${mp} in Rooftop Scramble. Kun jij de zwerm ontlopen?`, yourRunner: (x) => `${x}, je loper`,
    items: {
      "h-lime": "Limoen", "h-sky": "Hemel", "h-tangerine": "Mandarijn", "h-grape": "Druif", "h-rose": "Roos", "h-mint": "Munt", "h-snow": "Sneeuw", "h-ink": "Inkt", "h-gold": "Goud",
      "s-white": "Klassiek wit", "s-black": "Zwart", "s-red": "Rood", "s-blue": "Blauw", "s-neon": "Neon", "s-gold": "Goud",
    },
  },
  sv: {
    map: "Karta", maps: { day: "Stadens hustak", harbour: "Hamnkajer" },
    you: "Du", hops: "Hops", runner: "Löpare", looks: "Utseende", solo: "Solo", duos: "Duo", mode: "Läge", runners: "Löpare",
    nRunners: (n) => `${n} löpare`, play: "▶ SPELA", friends: "Vänner", playFriends: "Spela med vänner", haveCode: "Har du en partykod?", join: "Gå med",
    partyCode: "Partykod", full: "Partyt är fullt eller har redan startat.", gone: "Partyt har tagit slut.", offline: "Onlinespel är inte tillgängligt just nu.",
    sfxOn: "Ljudeffekter på", sfxOff: "Ljudeffekter av", musicOn: "Musik på", musicOff: "Musik av", back: "Tillbaka", spin: "↻ dra för att snurra",
    tabs: { char: "Löpare", hoodie: "Luvtröjor", shoes: "Skor" }, wearing: "PÅ DIG", owned: "DU HAR", tapTry: "Tryck på något för att prova det. Mynt får du av dina lopp.",
    wear: (x) => `TA PÅ ${x.toUpperCase()}`, need: (n) => `${n} MYNT TILL BEHÖVS`, buy: (x, p) => `KÖP ${x.toUpperCase()} · ${p}`,
    making: "Skapar ditt party…", joining: "Går med i partyt…", sitIn: (n) => `Sätt dig på plats ${n}`, team: (n) => `LAG ${n}`,
    copyCode: (c) => `Kopiera partykod ${c}`, copied: "Kopierat!", invite: "Bjud in", shareText: (c) => `Hänger du med i mitt Rooftop Scramble-party? (kod ${c})`,
    lobbyA: (n) => `${n} av 8 här · tryck på`, lobbyB: "för att sitta där · Hops tar de tomma platserna", shuffle: "Blanda", leave: "Lämna",
    waitingFriends: "VÄNTAR PÅ VÄNNER…", nextRound: "NÄSTA RUNDA", startRace: "STARTA LOPPET", roundRunning: "En runda pågår…",
    waitingHost: (x) => `Väntar på att ${x ?? "värden"} ska starta`,
    incoming: "Något kommer! Byt fil", caught: "FÅNGAD AV FLOCKEN", watching: (x) => `Tittar på ${x}`, results: "Resultat",
    turnLeft: "⬅ Sväng vänster", turnRight: "Sväng höger ➡", turningLeft: "⬅ Svänger ✓", turningRight: "✓ Svänger ➡",
    trapped: "Fast!", wriggle: "Tryck eller svep snabbt för att slita dig loss, eller vänta på en vän", grabbedYou: (x) => `${x} tog tag i dig!`,
    breakFree: (x) => `Tryck eller svep snabbt för att ta dig loss. Lyckas du i tid ramlar ${x} omkull.`, counter: "MOTATTACK!", pushing: (x) => `${x} puttar på dig · tryck eller Q`,
    boost: (x) => `Boosta ${x}`, push: (x) => `Putta ${x}`, throwAt: (x) => `Kasta på ${x}`, throwAhead: "Kasta framåt",
    free: (x) => `Befria ${x}`, give: (x) => `Ge ${x}`, use: "Använd", pickUp: "Spring genom en power-up",
    powers: { speed: "Fartboost", shield: "Bubbelsköld", sticky: "Klibbgranat", ice: "Isbana", double: "Dubbelhopp", bread: "Brödpåse", balloon: "Vattenballong" },
    go: "Spring!", win: "Du vann! 👑", caughtTitle: "Fångad av flocken", over: "Loppet är slut", distance: "sträcka", coins: "mynt", goodSport: "fair play",
    backParty: "Tillbaka till partyt", runAgain: "Spring igen", change: "Byt löpare", ord: enOrd,
    flockBehind: (n) => `Flocken ${n} m bakom`, more: (n) => `+${n} till`, moreCaught: (n) => `+${n} till fångade`, time: "Tid", duoBoosts: "Duo-boostar", newBest: "Nytt rekord", soClose: "Så nära!",
    outran: (tm, x) => (x ? `Sprang ifrån flocken i ${tm} med ${x}` : `Sprang ifrån flocken i ${tm}`), behind: (n, x) => `${n} m efter ${x}`, standings: "Slutställning",
    teamWith: (x) => `Lag med ${x}`, yourDuo: "Din duo", level: (n) => `Nivå ${n}`, toNext: (x, n) => `${x} XP till nivå ${n}`, wallet: (n) => `Plånbok: ${n} mynt`,
    share: "Dela ditt resultat", shareRun: (p, d, mp) => `Jag kom ${p} med ${d} m på ${mp} i Rooftop Scramble. Kan du springa ifrån flocken?`, yourRunner: (x) => `${x}, din löpare`,
    items: {
      "h-lime": "Lime", "h-sky": "Himmel", "h-tangerine": "Mandarin", "h-grape": "Druva", "h-rose": "Ros", "h-mint": "Mynta", "h-snow": "Snö", "h-ink": "Bläck", "h-gold": "Guld",
      "s-white": "Klassisk vit", "s-black": "Svart", "s-red": "Röd", "s-blue": "Blå", "s-neon": "Neon", "s-gold": "Guld",
    },
  },
  ja: {
    map: "マップ", maps: { day: "街のルーフトップ", harbour: "港の埠頭" },
    you: "あなた", hops: "Hops", runner: "ランナー", looks: "見た目", solo: "ソロ", duos: "デュオ", mode: "モード", runners: "ランナー数",
    nRunners: (n) => `${n}人`, play: "▶ スタート", friends: "友だち", playFriends: "友だちと遊ぶ", haveCode: "パーティーコードをお持ちですか？", join: "参加",
    partyCode: "パーティーコード", full: "そのパーティーは満員か、すでに開始しています。", gone: "そのパーティーは終了しました。", offline: "現在オンラインプレイはご利用いただけません。",
    sfxOn: "効果音オン", sfxOff: "効果音オフ", musicOn: "音楽オン", musicOff: "音楽オフ", back: "戻る", spin: "↻ ドラッグで回転",
    tabs: { char: "ランナー", hoodie: "パーカー", shoes: "シューズ" }, wearing: "着用中", owned: "所持済み", tapTry: "タップして試着できます。コインはレースで貯まります。",
    wear: (x) => `${x}を着る`, need: (n) => `あと${n}コイン必要`, buy: (x, p) => `${x}を買う · ${p}`,
    making: "パーティーを作成中…", joining: "パーティーに参加中…", sitIn: (n) => `席${n}に座る`, team: (n) => `チーム${n}`,
    copyCode: (c) => `パーティーコード${c}をコピー`, copied: "コピーしました！", invite: "招待", shareText: (c) => `Rooftop Scrambleのパーティーに参加しよう（コード ${c}）`,
    lobbyA: (n) => `${n}/8人参加中 · 席を選ぶには`, lobbyB: "をタップ · 空き席はHopsが走ります", shuffle: "シャッフル", leave: "退出",
    waitingFriends: "友だちを待っています…", nextRound: "次のラウンド", startRace: "レース開始", roundRunning: "ラウンド進行中…",
    waitingHost: (x) => `${x ?? "ホスト"}の開始を待っています`,
    incoming: "来るよ！レーンを変えて", caught: "群れに捕まった", watching: (x) => `${x}を観戦中`, results: "結果",
    turnLeft: "⬅ 左に曲がる", turnRight: "右に曲がる ➡", turningLeft: "⬅ 曲がり中 ✓", turningRight: "✓ 曲がり中 ➡",
    trapped: "動けない！", wriggle: "すばやくタップかスワイプで脱出、または友だちを待とう", grabbedYou: (x) => `${x}につかまった！`,
    breakFree: (x) => `すばやくタップかスワイプで脱出！間に合えば${x}が転びます。`, counter: "反撃！", pushing: (x) => `${x}が押しています · タップかQ`,
    boost: (x) => `${x}を加速`, push: (x) => `${x}を押す`, throwAt: (x) => `${x}に投げる`, throwAhead: "前に投げる",
    free: (x) => `${x}を助ける`, give: (x) => `${x}にあげる`, use: "使う", pickUp: "パワーアップを取ろう",
    powers: { speed: "スピードブースト", shield: "バブルシールド", sticky: "ネバネバ手榴弾", ice: "アイスリンク", double: "二段ジャンプ", bread: "パン袋", balloon: "水風船" },
    go: "走れ！", win: "あなたの勝ち！👑", caughtTitle: "群れに捕まった", over: "ゲームオーバー", distance: "距離", coins: "コイン", goodSport: "スポーツマンシップ",
    backParty: "パーティーに戻る", runAgain: "もう一度走る", change: "ランナー変更", ord: enOrd,
    flockBehind: (n) => `群れは${n}m後ろ`, more: (n) => `ほか${n}人`, moreCaught: (n) => `ほか${n}人が捕まった`, time: "タイム", duoBoosts: "デュオブースト", newBest: "ベスト更新", soClose: "おしい！",
    outran: (tm, x) => (x ? `${x}と一緒に${tm}間、群れから逃げ切った` : `${tm}間、群れから逃げ切った`), behind: (n, x) => `${x}の${n}m後ろ`, standings: "最終順位",
    teamWith: (x) => `${x}とチーム`, yourDuo: "あなたのデュオ", level: (n) => `レベル${n}`, toNext: (x, n) => `レベル${n}まであと${x}XP`, wallet: (n) => `所持コイン ${n}`,
    share: "結果をシェア", shareRun: (p, d, mp) => `Rooftop Scrambleの${mp}で${d}m走って${p}位でした。群れから逃げ切れる？`, yourRunner: (x) => `${x}、あなたのランナー`,
    items: {
      "h-lime": "ライム", "h-sky": "スカイ", "h-tangerine": "タンジェリン", "h-grape": "グレープ", "h-rose": "ローズ", "h-mint": "ミント", "h-snow": "スノー", "h-ink": "インク", "h-gold": "ゴールド",
      "s-white": "クラシックホワイト", "s-black": "ブラック", "s-red": "レッド", "s-blue": "ブルー", "s-neon": "ネオン", "s-gold": "ゴールド",
    },
  },
  ko: {
    map: "맵", maps: { day: "도시 옥상", harbour: "항구 부두" },
    you: "나", hops: "홉스", runner: "러너", looks: "꾸미기", solo: "혼자", duos: "2인 팀", mode: "모드", runners: "러너 수",
    nRunners: (n) => `러너 ${n}명`, play: "▶ 플레이", friends: "친구", playFriends: "친구와 플레이", haveCode: "파티 코드가 있나요?", join: "참가",
    partyCode: "파티 코드", full: "파티가 꽉 찼거나 이미 진행 중이에요.", gone: "파티가 끝났어요.", offline: "지금은 온라인 플레이를 할 수 없어요.",
    sfxOn: "효과음 켜짐", sfxOff: "효과음 꺼짐", musicOn: "음악 켜짐", musicOff: "음악 꺼짐", back: "뒤로", spin: "↻ 드래그해서 돌리기",
    tabs: { char: "러너", hoodie: "후드티", shoes: "신발" }, wearing: "착용 중", owned: "보유", tapTry: "아이템을 탭해서 입어 보세요. 코인은 달리기로 모을 수 있어요.",
    wear: (x) => `${x} 착용`, need: (n) => `코인 ${n}개 더 필요`, buy: (x, p) => `${x} 구매 · ${p}`,
    making: "파티를 만드는 중…", joining: "파티에 참가하는 중…", sitIn: (n) => `${n}번 자리에 앉기`, team: (n) => `${n}팀`,
    copyCode: (c) => `파티 코드 ${c} 복사`, copied: "복사했어요!", invite: "초대", shareText: (c) => `내 루프탑 스크램블 파티에 들어와! (코드 ${c})`,
    lobbyA: (n) => `${n}/8명 입장 · 자리를`, lobbyB: "탭해서 앉으세요 · 빈자리는 홉스가 달려요", shuffle: "섞기", leave: "나가기",
    waitingFriends: "친구를 기다리는 중…", nextRound: "다음 라운드", startRace: "레이스 시작", roundRunning: "라운드가 진행 중이에요…",
    waitingHost: (x) => `${x ?? "방장"}이(가) 시작하기를 기다리는 중`,
    incoming: "날아와요! 레인을 바꾸세요", caught: "새 떼에게 잡혔어요", watching: (x) => `${x} 관전 중`, results: "결과",
    turnLeft: "⬅ 왼쪽으로 돌기", turnRight: "오른쪽으로 돌기 ➡", turningLeft: "⬅ 도는 중 ✓", turningRight: "✓ 도는 중 ➡",
    trapped: "갇혔어요!", wriggle: "빠르게 탭하거나 스와이프해서 빠져나오거나, 친구를 기다리세요", grabbedYou: (x) => `${x}이(가) 당신을 붙잡았어요!`,
    breakFree: (x) => `빠르게 탭하거나 스와이프해서 벗어나세요. 제때 벗어나면 ${x}이(가) 넘어져요.`, counter: "반격!", pushing: (x) => `${x}이(가) 밀고 있어요 · 탭 또는 Q`,
    boost: (x) => `${x} 부스트`, push: (x) => `${x} 밀기`, throwAt: (x) => `${x}에게 던지기`, throwAhead: "앞으로 던지기",
    free: (x) => `${x} 풀어 주기`, give: (x) => `${x}에게 주기`, use: "사용", pickUp: "파워업을 지나가며 줍기",
    powers: { speed: "스피드 부스트", shield: "버블 실드", sticky: "끈끈이 수류탄", ice: "빙판", double: "더블 점프", bread: "빵 봉지", balloon: "물풍선" },
    go: "달려!", win: "우승! 👑", caughtTitle: "새 떼에게 잡혔어요", over: "달리기 끝", distance: "거리", coins: "코인", goodSport: "좋은 매너",
    backParty: "파티로 돌아가기", runAgain: "다시 달리기", change: "러너 바꾸기", ord: (n) => `${n}위`,
    flockBehind: (n) => `새 떼가 ${n}m 뒤에`, more: (n) => `+${n}명 더`, moreCaught: (n) => `+${n}명 더 잡힘`, time: "시간", duoBoosts: "팀 부스트", newBest: "최고 기록", soClose: "아깝다!",
    outran: (tm, x) => (x ? `${x}와(과) 함께 ${tm} 동안 새 떼를 따돌렸어요` : `${tm} 동안 새 떼를 따돌렸어요`), behind: (n, x) => `${x}보다 ${n}m 뒤`, standings: "최종 순위",
    teamWith: (x) => `${x}와(과) 팀 하기`, yourDuo: "내 팀", level: (n) => `레벨 ${n}`, toNext: (x, n) => `레벨 ${n}까지 ${x} XP`, wallet: (n) => `지갑 코인 ${n}개`,
    share: "결과 공유", shareRun: (p, d, mp) => `루프탑 스크램블 ${mp}에서 ${d}m를 달려 ${p}를 했어! 너도 새 떼를 따돌릴 수 있어?`, yourRunner: (x) => `내 러너, ${x}`,
    items: {
      "h-lime": "라임", "h-sky": "하늘색", "h-tangerine": "귤색", "h-grape": "포도색", "h-rose": "장미색", "h-mint": "민트", "h-snow": "눈처럼 흰색", "h-ink": "먹색", "h-gold": "골드",
      "s-white": "클래식 화이트", "s-black": "블랙", "s-red": "레드", "s-blue": "블루", "s-neon": "네온", "s-gold": "골드",
    },
  },
};

// ---------------------------------------------------------------------------------------------------------------
// The engine's feed lines and pop-ups. Each feed line is "<a> did something (to <b>)"; A / B say whether a / b is
// you. Present tense everywhere, so no language needs to know a runner's gender.

type Fx = (a: string, b: string, A: boolean, B: boolean, x: string) => string;
type FeedId =
  | "shieldBounced" | "shieldBlockedPush" | "shieldShook" | "shieldBlockedIt" | "shieldHit" | "breadGot" | "balloonHit" | "bumped"
  | "knockedBy" | "zipBy" | "zip" | "gap" | "floor" | "wall" | "launched" | "countered" | "pushed" | "grabbed" | "brokeFree" | "freed"
  | "wriggled" | "gave" | "dropped" | "threwAt" | "threw" | "caught" | "hatch" | "trapped";

/** A pattern with named parts ((?<a>…)), turned into a plain RegExp plus the names in order (no ES2018 needed). */
type Rx = { re: RegExp; names: string[] };
function rx(src: string): Rx {
  const names: string[] = [];
  const plain = src.replace(/\(\?<([a-z])>/g, (_m, n: string) => { names.push(n); return "("; });
  return { re: new RegExp(plain), names };
}
function match(r: Rx, t: string): Record<string, string> | null {
  const m = r.re.exec(t);
  if (!m) return null;
  const g: Record<string, string> = {};
  r.names.forEach((n, i) => { g[n] = m[i + 1]; });
  return g;
}

const RULES: [FeedId, Rx][] = [
  ["shieldBlockedPush", rx(String.raw`^(?<a>.+)'s shield blocked (?<b>.+)'s push$`)],
  ["shieldBounced", rx(String.raw`^(?<a>.+)'s shield bounced (?<b>.+)$`)],
  ["shieldShook", rx(String.raw`^(?<a>.+)'s shield shook off (?<b>.+)$`)],
  ["shieldBlockedIt", rx(String.raw`^(?<a>.+)'s shield blocked it$`)],
  ["shieldHit", rx(String.raw`^(?<a>.+)'s shield took a hit$`)],
  ["breadGot", rx(String.raw`^(?<a>.+)'s bread bag got (?<b>.+)$`)],
  ["balloonHit", rx(String.raw`^(?<a>.+)'s water balloon hit (?<b>.+)$`)],
  ["zipBy", rx(String.raw`^(?<a>.+) knocked off the zipline by (?<b>.+)$`)],
  ["zip", rx(String.raw`^(?<a>.+) knocked off the zipline$`)],
  ["knockedBy", rx(String.raw`^(?<a>.+) knocked off by (?<b>.+)$`)],
  ["gap", rx(String.raw`^(?<a>.+) fell down the gap$`)],
  ["floor", rx(String.raw`^(?<a>.+) fell through the floor$`)],
  ["wall", rx(String.raw`^(?<a>.+) hit the wall$`)],
  ["caught", rx(String.raw`^(?<a>.+) was caught by the flock$`)],
  ["hatch", rx(String.raw`^(?<a>.+) fell into a hatch$`)],
  ["trapped", rx(String.raw`^(?<a>.+) is trapped$`)],
  ["wriggled", rx(String.raw`^(?<a>.+) wriggled free$`)],
  ["brokeFree", rx(String.raw`^(?<a>.+) broke free from (?<b>.+)$`)],
  ["gave", rx(String.raw`^(?<a>.+) gave (?<b>.+) (?<x>a shield|a speed boost|double jump)$`)],
  ["dropped", rx(String.raw`^(?<a>.+) dropped (?<x>sticky goo|an ice patch)$`)],
  ["threwAt", rx(String.raw`^(?<a>.+) threw (?<x>a bread bag|a water balloon) at (?<b>.+)$`)],
  ["threw", rx(String.raw`^(?<a>.+) threw (?<x>a bread bag|a water balloon)$`)],
  ["bumped", rx(String.raw`^(?<a>.+) bumped (?<b>.+)$`)],
  ["launched", rx(String.raw`^(?<a>.+) launched (?<b>.+)$`)],
  ["countered", rx(String.raw`^(?<a>.+) countered (?<b>.+)$`)],
  ["pushed", rx(String.raw`^(?<a>.+) pushed (?<b>.+)$`)],
  ["grabbed", rx(String.raw`^(?<a>.+) grabbed (?<b>.+)$`)],
  ["freed", rx(String.raw`^(?<a>.+) freed (?<b>.+)$`)],
];
const ITEM: Record<string, string> = {
  "a shield": "shield", "a speed boost": "speed", "double jump": "double", "sticky goo": "goo", "an ice patch": "ice", "a bread bag": "bread", "a water balloon": "balloon",
};

type EvId = "bumpedBy" | "launchedYou" | "pushingYou" | "counteredYou" | "pushedYou" | "grabbedYou" | "brokeFreeYou" | "intoBarrier" | "intoWall" | "turnL" | "turnR";
const EV_RULES: [EvId, Rx][] = [
  ["bumpedBy", rx(String.raw`^Bumped by (?<a>.+)$`)],
  ["launchedYou", rx(String.raw`^(?<a>.+) launched you!$`)],
  ["pushingYou", rx(String.raw`^(?<a>.+) is pushing you, counter!$`)],
  ["counteredYou", rx(String.raw`^(?<a>.+) countered, you fell!$`)],
  ["pushedYou", rx(String.raw`^(?<a>.+) pushed you!$`)],
  ["grabbedYou", rx(String.raw`^(?<a>.+) grabbed you!$`)],
  ["brokeFreeYou", rx(String.raw`^(?<a>.+) broke free, you fell!$`)],
  ["intoBarrier", rx(String.raw`^Pushed into the barrier!$`)],
  ["intoWall", rx(String.raw`^Pushed into the wall!$`)],
  ["turnL", rx(String.raw`^Missed the turn, go left!$`)],
  ["turnR", rx(String.raw`^Missed the turn, go right!$`)],
];
const FIXED = [
  "Water balloon! Into the wall!", "Splash! Water balloon!", "Pigeons! Bread crumbs!", "Climb!", "Splash! Slipping!", "Stuck in goo!", "Slipping!",
  "Hit by the wrecking ball!", "Glass slide!", "Slipped on the glass!", "Flattened by the pallet!", "Bowled over by a drum!", "Tripped by the turbine!",
  "Crashed into the turbine!", "Crashed into the drums!", "Smacked by the billboard!", "Steam blast!", "Fell into a roof hatch!", "Trapped in the laundry!",
  "Tripped!", "Crashed!",
] as const;

type Lang = { feed: Record<FeedId, Fx>; ev: Record<EvId, (a: string) => string>; fixed: string[]; items: Record<string, string>; someone: string };

const es: Lang = {
  someone: "Alguien",
  items: { shield: "un escudo", speed: "un turbo", double: "doble salto", goo: "baba pegajosa", ice: "una placa de hielo", bread: "una bolsa de pan", balloon: "un globo de agua" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `Tu escudo rechaza a ${b}` : B ? `El escudo de ${a} te rechaza` : `El escudo de ${a} rechaza a ${b}`),
    shieldBlockedPush: (a, b, A, B) => (A ? `Tu escudo para el empujón de ${b}` : B ? `El escudo de ${a} para tu empujón` : `El escudo de ${a} para el empujón de ${b}`),
    shieldShook: (a, b, A, B) => (A ? `Tu escudo te libra de ${b}` : B ? `El escudo de ${a} se libra de ti` : `El escudo de ${a} se libra de ${b}`),
    shieldBlockedIt: (a, _b, A) => (A ? "Tu escudo lo para" : `El escudo de ${a} lo para`),
    shieldHit: (a, _b, A) => (A ? "Tu escudo aguanta un golpe" : `El escudo de ${a} aguanta un golpe`),
    breadGot: (a, b, A, B) => (A ? `Tu bolsa de pan alcanza a ${b}` : B ? `La bolsa de pan de ${a} te alcanza` : `La bolsa de pan de ${a} alcanza a ${b}`),
    balloonHit: (a, b, A, B) => (A ? `Tu globo de agua alcanza a ${b}` : B ? `El globo de agua de ${a} te alcanza` : `El globo de agua de ${a} alcanza a ${b}`),
    bumped: (a, b, A, B) => (A ? `Chocas con ${b}` : B ? `${a} choca contigo` : `${a} choca con ${b}`),
    knockedBy: (a, b, A, B) => (A ? `${b} te tira del tejado` : B ? `Tiras a ${a} del tejado` : `${b} tira a ${a} del tejado`),
    zipBy: (a, b, A, B) => (A ? `${b} te tira de la tirolina` : B ? `Tiras a ${a} de la tirolina` : `${b} tira a ${a} de la tirolina`),
    zip: (a, _b, A) => (A ? "Caes de la tirolina" : `${a} cae de la tirolina`),
    gap: (a, _b, A) => (A ? "Caes por el hueco" : `${a} cae por el hueco`),
    floor: (a, _b, A) => (A ? "El suelo se hunde bajo tus pies" : `El suelo se hunde bajo ${a}`),
    wall: (a, _b, A) => (A ? "Chocas contra el muro" : `${a} choca contra el muro`),
    launched: (a, b, A, B) => (A ? `Lanzas a ${b}` : B ? `${a} te lanza` : `${a} lanza a ${b}`),
    countered: (a, b, A, B) => (A ? `Contraatacas a ${b}` : B ? `${a} te contraataca` : `${a} contraataca a ${b}`),
    pushed: (a, b, A, B) => (A ? `Empujas a ${b}` : B ? `${a} te empuja` : `${a} empuja a ${b}`),
    grabbed: (a, b, A, B) => (A ? `Agarras a ${b}` : B ? `${a} te agarra` : `${a} agarra a ${b}`),
    brokeFree: (a, b, A, B) => (A ? `Te sueltas de ${b}` : B ? `${a} se suelta de ti` : `${a} se suelta de ${b}`),
    freed: (a, b, A, B) => (A ? `Liberas a ${b}` : B ? `${a} te libera` : `${a} libera a ${b}`),
    wriggled: (a, _b, A) => (A ? "Te liberas" : `${a} se libera`),
    gave: (a, b, A, B, x) => (A ? `Das ${x} a ${b}` : B ? `${a} te da ${x}` : `${a} da ${x} a ${b}`),
    dropped: (a, _b, A, _B, x) => (A ? `Sueltas ${x}` : `${a} suelta ${x}`),
    threwAt: (a, b, A, B, x) => (A ? `Lanzas ${x} a ${b}` : B ? `${a} te lanza ${x}` : `${a} lanza ${x} a ${b}`),
    threw: (a, _b, A, _B, x) => (A ? `Lanzas ${x}` : `${a} lanza ${x}`),
    caught: (a, _b, A) => (A ? "La bandada te atrapa" : `La bandada atrapa a ${a}`),
    hatch: (a, _b, A) => (A ? "Caes por una trampilla" : `${a} cae por una trampilla`),
    trapped: (a, _b, A) => (A ? "La colada te atrapa" : `La colada atrapa a ${a}`),
  },
  ev: {
    bumpedBy: (a) => `¡${a} choca contigo!`, launchedYou: (a) => `¡${a} te lanza!`, pushingYou: (a) => `¡${a} te empuja, contraataca!`,
    counteredYou: (a) => `¡${a} contraataca y caes!`, pushedYou: (a) => `¡${a} te empuja!`, grabbedYou: (a) => `¡${a} te agarra!`,
    brokeFreeYou: (a) => `¡${a} se suelta y caes!`, intoBarrier: () => "¡Contra la valla!", intoWall: () => "¡Contra el muro!",
    turnL: () => "¡Te pasaste el giro, ve a la izquierda!", turnR: () => "¡Te pasaste el giro, ve a la derecha!",
  },
  fixed: [
    "¡Globo de agua! ¡Contra el muro!", "¡Splash! ¡Globo de agua!", "¡Palomas! ¡Migas de pan!", "¡Trepa!", "¡Splash! ¡Resbalas!", "¡Baba pegajosa!", "¡Resbalas!",
    "¡Te da la bola de demolición!", "¡Deslizas sobre el cristal!", "¡Resbalas en el cristal!", "¡Te aplasta el palé!", "¡Te arrolla un bidón!", "¡La turbina te hace tropezar!",
    "¡Chocas con la turbina!", "¡Chocas con los bidones!", "¡Te golpea el cartel!", "¡Chorro de vapor!", "¡Caes por una trampilla!", "¡La colada te atrapa!",
    "¡Tropiezas!", "¡Te chocas!",
  ],
};

const pt: Lang = {
  someone: "Alguém",
  items: { shield: "um escudo", speed: "um turbo", double: "pulo duplo", goo: "gosma grudenta", ice: "uma placa de gelo", bread: "um saco de pão", balloon: "um balão de água" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `Seu escudo rebate ${b}` : B ? `O escudo de ${a} rebate você` : `O escudo de ${a} rebate ${b}`),
    shieldBlockedPush: (a, b, A, B) => (A ? `Seu escudo bloqueia o empurrão de ${b}` : B ? `O escudo de ${a} bloqueia seu empurrão` : `O escudo de ${a} bloqueia o empurrão de ${b}`),
    shieldShook: (a, b, A, B) => (A ? `Seu escudo livra você de ${b}` : B ? `O escudo de ${a} se livra de você` : `O escudo de ${a} se livra de ${b}`),
    shieldBlockedIt: (a, _b, A) => (A ? "Seu escudo bloqueia" : `O escudo de ${a} bloqueia`),
    shieldHit: (a, _b, A) => (A ? "Seu escudo aguenta um golpe" : `O escudo de ${a} aguenta um golpe`),
    breadGot: (a, b, A, B) => (A ? `Seu saco de pão acerta ${b}` : B ? `O saco de pão de ${a} acerta você` : `O saco de pão de ${a} acerta ${b}`),
    balloonHit: (a, b, A, B) => (A ? `Seu balão de água acerta ${b}` : B ? `O balão de água de ${a} acerta você` : `O balão de água de ${a} acerta ${b}`),
    bumped: (a, b, A, B) => (A ? `Você esbarra em ${b}` : B ? `${a} esbarra em você` : `${a} esbarra em ${b}`),
    knockedBy: (a, b, A, B) => (A ? `${b} derruba você do telhado` : B ? `Você derruba ${a} do telhado` : `${b} derruba ${a} do telhado`),
    zipBy: (a, b, A, B) => (A ? `${b} derruba você da tirolesa` : B ? `Você derruba ${a} da tirolesa` : `${b} derruba ${a} da tirolesa`),
    zip: (a, _b, A) => (A ? "Você cai da tirolesa" : `${a} cai da tirolesa`),
    gap: (a, _b, A) => (A ? "Você cai no vão" : `${a} cai no vão`),
    floor: (a, _b, A) => (A ? "O piso cede sob você" : `O piso cede sob ${a}`),
    wall: (a, _b, A) => (A ? "Você bate no muro" : `${a} bate no muro`),
    launched: (a, b, A, B) => (A ? `Você lança ${b}` : B ? `${a} lança você` : `${a} lança ${b}`),
    countered: (a, b, A, B) => (A ? `Você contra-ataca ${b}` : B ? `${a} contra-ataca você` : `${a} contra-ataca ${b}`),
    pushed: (a, b, A, B) => (A ? `Você empurra ${b}` : B ? `${a} empurra você` : `${a} empurra ${b}`),
    grabbed: (a, b, A, B) => (A ? `Você agarra ${b}` : B ? `${a} agarra você` : `${a} agarra ${b}`),
    brokeFree: (a, b, A, B) => (A ? `Você se solta de ${b}` : B ? `${a} se solta de você` : `${a} se solta de ${b}`),
    freed: (a, b, A, B) => (A ? `Você solta ${b}` : B ? `${a} solta você` : `${a} solta ${b}`),
    wriggled: (a, _b, A) => (A ? "Você se solta" : `${a} se solta`),
    gave: (a, b, A, B, x) => (A ? `Você dá ${x} para ${b}` : B ? `${a} dá ${x} para você` : `${a} dá ${x} para ${b}`),
    dropped: (a, _b, A, _B, x) => (A ? `Você solta ${x}` : `${a} solta ${x}`),
    threwAt: (a, b, A, B, x) => (A ? `Você joga ${x} em ${b}` : B ? `${a} joga ${x} em você` : `${a} joga ${x} em ${b}`),
    threw: (a, _b, A, _B, x) => (A ? `Você joga ${x}` : `${a} joga ${x}`),
    caught: (a, _b, A) => (A ? "O bando pega você" : `O bando pega ${a}`),
    hatch: (a, _b, A) => (A ? "Você cai num alçapão" : `${a} cai num alçapão`),
    trapped: (a, _b, A) => (A ? "O varal prende você" : `O varal prende ${a}`),
  },
  ev: {
    bumpedBy: (a) => `${a} esbarrou em você!`, launchedYou: (a) => `${a} lançou você!`, pushingYou: (a) => `${a} está empurrando, contra-ataque!`,
    counteredYou: (a) => `${a} contra-atacou, você caiu!`, pushedYou: (a) => `${a} empurrou você!`, grabbedYou: (a) => `${a} agarrou você!`,
    brokeFreeYou: (a) => `${a} se soltou, você caiu!`, intoBarrier: () => "Contra a barreira!", intoWall: () => "Contra o muro!",
    turnL: () => "Perdeu a curva, vá para a esquerda!", turnR: () => "Perdeu a curva, vá para a direita!",
  },
  fixed: [
    "Balão de água! Contra o muro!", "Splash! Balão de água!", "Pombos! Migalhas de pão!", "Escale!", "Splash! Escorregando!", "Preso na gosma!", "Escorregando!",
    "A bola de demolição acertou você!", "Deslizando no vidro!", "Escorregou no vidro!", "O palete esmagou você!", "Um barril derrubou você!", "A turbina fez você tropeçar!",
    "Bateu na turbina!", "Bateu nos barris!", "O outdoor acertou você!", "Jato de vapor!", "Caiu num alçapão!", "Preso no varal!",
    "Tropeçou!", "Bateu!",
  ],
};

const tr: Lang = {
  someone: "Biri",
  items: { shield: "kalkan", speed: "hız takviyesi", double: "çift zıplama", goo: "yapışkan sıvı", ice: "buz", bread: "ekmek torbası", balloon: "su balonu" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `Kalkanın sekti · ${b}` : B ? `${a} kalkanıyla seni sektirdi` : `${a} kalkanıyla sektirdi · ${b}`),
    shieldBlockedPush: (a, b, A, B) => (A ? `Kalkanın itişi durdurdu · ${b}` : B ? `${a} kalkanıyla itişini durdurdu` : `${a} kalkanıyla itişi durdurdu · ${b}`),
    shieldShook: (a, b, A, B) => (A ? `Kalkanınla kurtuldun · ${b}` : B ? `${a} kalkanıyla senden kurtuldu` : `${a} kalkanıyla kurtuldu · ${b}`),
    shieldBlockedIt: (a, _b, A) => (A ? "Kalkanın durdurdu" : `${a} kalkanıyla durdurdu`),
    shieldHit: (a, _b, A) => (A ? "Kalkanın bir darbe aldı" : `${a} kalkanıyla darbeyi karşıladı`),
    breadGot: (a, b, A, B) => (A ? `Ekmek torban isabet etti · ${b}` : B ? `${a} ekmek torbasıyla seni vurdu` : `${a} ekmek torbasıyla vurdu · ${b}`),
    balloonHit: (a, b, A, B) => (A ? `Su balonun isabet etti · ${b}` : B ? `${a} su balonuyla seni vurdu` : `${a} su balonuyla vurdu · ${b}`),
    bumped: (a, b, A, B) => (A ? `Çarptın · ${b}` : B ? `${a} sana çarptı` : `${a} çarptı · ${b}`),
    knockedBy: (a, b, A, B) => (A ? `${b} seni çatıdan düşürdü` : B ? `Çatıdan düşürdün · ${a}` : `${b} çatıdan düşürdü · ${a}`),
    zipBy: (a, b, A, B) => (A ? `${b} seni teleferikten düşürdü` : B ? `Teleferikten düşürdün · ${a}` : `${b} teleferikten düşürdü · ${a}`),
    zip: (a, _b, A) => (A ? "Teleferikten düştün" : `${a} teleferikten düştü`),
    gap: (a, _b, A) => (A ? "Boşluğa düştün" : `${a} boşluğa düştü`),
    floor: (a, _b, A) => (A ? "Zemin çöktü, düştün" : `Zemin çöktü · ${a} düştü`),
    wall: (a, _b, A) => (A ? "Duvara çarptın" : `${a} duvara çarptı`),
    launched: (a, b, A, B) => (A ? `Fırlattın · ${b}` : B ? `${a} seni fırlattı` : `${a} fırlattı · ${b}`),
    countered: (a, b, A, B) => (A ? `Karşılık verdin · ${b}` : B ? `${a} sana karşılık verdi` : `${a} karşılık verdi · ${b}`),
    pushed: (a, b, A, B) => (A ? `İttin · ${b}` : B ? `${a} seni itti` : `${a} itti · ${b}`),
    grabbed: (a, b, A, B) => (A ? `Yakaladın · ${b}` : B ? `${a} seni yakaladı` : `${a} yakaladı · ${b}`),
    brokeFree: (a, b, A, B) => (A ? `Kurtuldun · ${b}` : B ? `${a} senden kurtuldu` : `${a} kurtuldu · ${b}`),
    freed: (a, b, A, B) => (A ? `Kurtardın · ${b}` : B ? `${a} seni kurtardı` : `${a} kurtardı · ${b}`),
    wriggled: (a, _b, A) => (A ? "Kurtuldun" : `${a} kurtuldu`),
    gave: (a, b, A, B, x) => (A ? `Verdin (${x}) · ${b}` : B ? `${a} sana verdi: ${x}` : `${a} verdi (${x}) · ${b}`),
    dropped: (a, _b, A, _B, x) => (A ? `Bıraktın: ${x}` : `${a} bıraktı: ${x}`),
    threwAt: (a, b, A, B, x) => (A ? `Attın (${x}) · ${b}` : B ? `${a} sana attı: ${x}` : `${a} attı (${x}) · ${b}`),
    threw: (a, _b, A, _B, x) => (A ? `Attın: ${x}` : `${a} attı: ${x}`),
    caught: (a, _b, A) => (A ? "Sürü seni yakaladı" : `Sürü yakaladı · ${a}`),
    hatch: (a, _b, A) => (A ? "Bir kapaktan düştün" : `${a} bir kapaktan düştü`),
    trapped: (a, _b, A) => (A ? "Çamaşırlara takıldın" : `${a} çamaşırlara takıldı`),
  },
  ev: {
    bumpedBy: (a) => `${a} sana çarptı!`, launchedYou: (a) => `${a} seni fırlattı!`, pushingYou: (a) => `${a} seni itiyor, karşılık ver!`,
    counteredYou: (a) => `${a} karşılık verdi, düştün!`, pushedYou: (a) => `${a} seni itti!`, grabbedYou: (a) => `${a} seni yakaladı!`,
    brokeFreeYou: (a) => `${a} kurtuldu, düştün!`, intoBarrier: () => "Bariyere itildin!", intoWall: () => "Duvara itildin!",
    turnL: () => "Dönüşü kaçırdın, sola git!", turnR: () => "Dönüşü kaçırdın, sağa git!",
  },
  fixed: [
    "Su balonu! Duvara!", "Şlap! Su balonu!", "Güvercinler! Ekmek kırıntıları!", "Tırman!", "Şlap! Kayıyorsun!", "Yapışkana saplandın!", "Kayıyorsun!",
    "Yıkım topu çarptı!", "Camda kayış!", "Camda kaydın!", "Palet seni ezdi!", "Bir varil seni devirdi!", "Türbin çelme taktı!",
    "Türbine çarptın!", "Varillere çarptın!", "Tabela çarptı!", "Buhar püskürdü!", "Çatı kapağından düştün!", "Çamaşırlara takıldın!",
    "Tökezledin!", "Çarptın!",
  ],
};

const fr: Lang = {
  someone: "Quelqu'un",
  items: { shield: "un bouclier", speed: "un turbo", double: "un double saut", goo: "de la glu", ice: "une plaque de glace", bread: "un sac de pain", balloon: "un ballon d'eau" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `Ton bouclier repousse ${b}` : B ? `Le bouclier de ${a} te repousse` : `Le bouclier de ${a} repousse ${b}`),
    shieldBlockedPush: (a, b, A, B) => (A ? `Ton bouclier bloque la poussée de ${b}` : B ? `Le bouclier de ${a} bloque ta poussée` : `Le bouclier de ${a} bloque la poussée de ${b}`),
    shieldShook: (a, b, A, B) => (A ? `Ton bouclier te libère de ${b}` : B ? `Le bouclier de ${a} se libère de toi` : `Le bouclier de ${a} se libère de ${b}`),
    shieldBlockedIt: (a, _b, A) => (A ? "Ton bouclier l'arrête" : `Le bouclier de ${a} l'arrête`),
    shieldHit: (a, _b, A) => (A ? "Ton bouclier encaisse un coup" : `Le bouclier de ${a} encaisse un coup`),
    breadGot: (a, b, A, B) => (A ? `Ton sac de pain touche ${b}` : B ? `Le sac de pain de ${a} te touche` : `Le sac de pain de ${a} touche ${b}`),
    balloonHit: (a, b, A, B) => (A ? `Ton ballon d'eau touche ${b}` : B ? `Le ballon d'eau de ${a} te touche` : `Le ballon d'eau de ${a} touche ${b}`),
    bumped: (a, b, A, B) => (A ? `Tu bouscules ${b}` : B ? `${a} te bouscule` : `${a} bouscule ${b}`),
    knockedBy: (a, b, A, B) => (A ? `${b} te fait tomber du toit` : B ? `Tu fais tomber ${a} du toit` : `${b} fait tomber ${a} du toit`),
    zipBy: (a, b, A, B) => (A ? `${b} te fait tomber de la tyrolienne` : B ? `Tu fais tomber ${a} de la tyrolienne` : `${b} fait tomber ${a} de la tyrolienne`),
    zip: (a, _b, A) => (A ? "Tu tombes de la tyrolienne" : `${a} tombe de la tyrolienne`),
    gap: (a, _b, A) => (A ? "Tu tombes dans le vide" : `${a} tombe dans le vide`),
    floor: (a, _b, A) => (A ? "Le sol cède sous tes pieds" : `Le sol cède sous ${a}`),
    wall: (a, _b, A) => (A ? "Tu percutes le mur" : `${a} percute le mur`),
    launched: (a, b, A, B) => (A ? `Tu propulses ${b}` : B ? `${a} te propulse` : `${a} propulse ${b}`),
    countered: (a, b, A, B) => (A ? `Tu contres ${b}` : B ? `${a} te contre` : `${a} contre ${b}`),
    pushed: (a, b, A, B) => (A ? `Tu pousses ${b}` : B ? `${a} te pousse` : `${a} pousse ${b}`),
    grabbed: (a, b, A, B) => (A ? `Tu attrapes ${b}` : B ? `${a} t'attrape` : `${a} attrape ${b}`),
    brokeFree: (a, b, A, B) => (A ? `Tu te dégages de ${b}` : B ? `${a} se dégage de toi` : `${a} se dégage de ${b}`),
    freed: (a, b, A, B) => (A ? `Tu libères ${b}` : B ? `${a} te libère` : `${a} libère ${b}`),
    wriggled: (a, _b, A) => (A ? "Tu te libères" : `${a} se libère`),
    gave: (a, b, A, B, x) => (A ? `Tu donnes ${x} à ${b}` : B ? `${a} te donne ${x}` : `${a} donne ${x} à ${b}`),
    dropped: (a, _b, A, _B, x) => (A ? `Tu lâches ${x}` : `${a} lâche ${x}`),
    threwAt: (a, b, A, B, x) => (A ? `Tu lances ${x} sur ${b}` : B ? `${a} te lance ${x}` : `${a} lance ${x} sur ${b}`),
    threw: (a, _b, A, _B, x) => (A ? `Tu lances ${x}` : `${a} lance ${x}`),
    caught: (a, _b, A) => (A ? "Les pigeons te rattrapent" : `Les pigeons rattrapent ${a}`),
    hatch: (a, _b, A) => (A ? "Tu tombes dans une trappe" : `${a} tombe dans une trappe`),
    trapped: (a, _b, A) => (A ? "Le linge te piège" : `Le linge piège ${a}`),
  },
  ev: {
    bumpedBy: (a) => `${a} te bouscule !`, launchedYou: (a) => `${a} te propulse !`, pushingYou: (a) => `${a} te pousse, contre !`,
    counteredYou: (a) => `${a} a contré, tu tombes !`, pushedYou: (a) => `${a} t'a poussé !`, grabbedYou: (a) => `${a} t'a attrapé !`,
    brokeFreeYou: (a) => `${a} s'est dégagé, tu tombes !`, intoBarrier: () => "Contre la barrière !", intoWall: () => "Contre le mur !",
    turnL: () => "Virage raté, va à gauche !", turnR: () => "Virage raté, va à droite !",
  },
  fixed: [
    "Ballon d'eau ! Dans le mur !", "Splash ! Ballon d'eau !", "Pigeons ! Miettes de pain !", "Grimpe !", "Splash ! Ça glisse !", "Collé dans la glu !", "Ça glisse !",
    "Touché par la boule de démolition !", "Glissade sur la verrière !", "Glissade sur le verre !", "Écrasé par la palette !", "Renversé par un fût !", "Fauché par la turbine !",
    "Dans la turbine !", "Dans les fûts !", "Frappé par le panneau !", "Jet de vapeur !", "Tombé dans une trappe !", "Piégé dans le linge !",
    "Trébuché !", "Boum !",
  ],
};

const de: Lang = {
  someone: "Jemand",
  items: { shield: "einen Schild", speed: "einen Speed-Boost", double: "einen Doppelsprung", goo: "Klebeschleim", ice: "eine Eisfläche", bread: "eine Brottüte", balloon: "eine Wasserbombe" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `${b} prallt an deinem Schild ab` : B ? `Du prallst am Schild von ${a} ab` : `${b} prallt am Schild von ${a} ab`),
    shieldBlockedPush: (a, b, A, B) => (A ? `Dein Schild blockt den Schubser von ${b}` : B ? `Der Schild von ${a} blockt deinen Schubser` : `Der Schild von ${a} blockt den Schubser von ${b}`),
    shieldShook: (a, b, A, B) => (A ? `Dein Schild schüttelt ${b} ab` : B ? `Der Schild von ${a} schüttelt dich ab` : `Der Schild von ${a} schüttelt ${b} ab`),
    shieldBlockedIt: (a, _b, A) => (A ? "Dein Schild blockt es" : `Der Schild von ${a} blockt es`),
    shieldHit: (a, _b, A) => (A ? "Dein Schild fängt einen Treffer ab" : `Der Schild von ${a} fängt einen Treffer ab`),
    breadGot: (a, b, A, B) => (A ? `Deine Brottüte trifft ${b}` : B ? `Die Brottüte von ${a} trifft dich` : `Die Brottüte von ${a} trifft ${b}`),
    balloonHit: (a, b, A, B) => (A ? `Deine Wasserbombe trifft ${b}` : B ? `Die Wasserbombe von ${a} trifft dich` : `Die Wasserbombe von ${a} trifft ${b}`),
    bumped: (a, b, A, B) => (A ? `Du rempelst ${b} an` : B ? `${a} rempelt dich an` : `${a} rempelt ${b} an`),
    knockedBy: (a, b, A, B) => (A ? `${b} stößt dich vom Dach` : B ? `Du stößt ${a} vom Dach` : `${b} stößt ${a} vom Dach`),
    zipBy: (a, b, A, B) => (A ? `${b} stößt dich von der Seilrutsche` : B ? `Du stößt ${a} von der Seilrutsche` : `${b} stößt ${a} von der Seilrutsche`),
    zip: (a, _b, A) => (A ? "Du fällst von der Seilrutsche" : `${a} fällt von der Seilrutsche`),
    gap: (a, _b, A) => (A ? "Du fällst in die Lücke" : `${a} fällt in die Lücke`),
    floor: (a, _b, A) => (A ? "Der Boden bricht unter dir ein" : `Der Boden bricht unter ${a} ein`),
    wall: (a, _b, A) => (A ? "Du knallst gegen die Wand" : `${a} knallt gegen die Wand`),
    launched: (a, b, A, B) => (A ? `Du schleuderst ${b} nach vorn` : B ? `${a} schleudert dich nach vorn` : `${a} schleudert ${b} nach vorn`),
    countered: (a, b, A, B) => (A ? `Du konterst ${b}` : B ? `${a} kontert dich` : `${a} kontert ${b}`),
    pushed: (a, b, A, B) => (A ? `Du schubst ${b}` : B ? `${a} schubst dich` : `${a} schubst ${b}`),
    grabbed: (a, b, A, B) => (A ? `Du packst ${b}` : B ? `${a} packt dich` : `${a} packt ${b}`),
    brokeFree: (a, b, A, B) => (A ? `Du reißt dich von ${b} los` : B ? `${a} reißt sich von dir los` : `${a} reißt sich von ${b} los`),
    freed: (a, b, A, B) => (A ? `Du befreist ${b}` : B ? `${a} befreit dich` : `${a} befreit ${b}`),
    wriggled: (a, _b, A) => (A ? "Du befreist dich" : `${a} befreit sich`),
    gave: (a, b, A, B, x) => (A ? `Du gibst ${b} ${x}` : B ? `${a} gibt dir ${x}` : `${a} gibt ${b} ${x}`),
    dropped: (a, _b, A, _B, x) => (A ? `Du lässt ${x} fallen` : `${a} lässt ${x} fallen`),
    threwAt: (a, b, A, B, x) => (A ? `Du wirfst ${x} auf ${b}` : B ? `${a} wirft ${x} auf dich` : `${a} wirft ${x} auf ${b}`),
    threw: (a, _b, A, _B, x) => (A ? `Du wirfst ${x}` : `${a} wirft ${x}`),
    caught: (a, _b, A) => (A ? "Der Schwarm erwischt dich" : `Der Schwarm erwischt ${a}`),
    hatch: (a, _b, A) => (A ? "Du fällst in eine Luke" : `${a} fällt in eine Luke`),
    trapped: (a, _b, A) => (A ? "Die Wäsche hält dich fest" : `Die Wäsche hält ${a} fest`),
  },
  ev: {
    bumpedBy: (a) => `${a} rempelt dich an!`, launchedYou: (a) => `${a} schleudert dich nach vorn!`, pushingYou: (a) => `${a} schubst dich, konter!`,
    counteredYou: (a) => `${a} kontert, du fällst!`, pushedYou: (a) => `${a} hat dich geschubst!`, grabbedYou: (a) => `${a} hat dich gepackt!`,
    brokeFreeYou: (a) => `${a} reißt sich los, du fällst!`, intoBarrier: () => "Gegen die Absperrung!", intoWall: () => "Gegen die Wand!",
    turnL: () => "Kurve verpasst, nach links!", turnR: () => "Kurve verpasst, nach rechts!",
  },
  fixed: [
    "Wasserbombe! Gegen die Wand!", "Platsch! Wasserbombe!", "Tauben! Brotkrümel!", "Klettern!", "Platsch! Rutschig!", "Im Schleim stecken!", "Rutschig!",
    "Von der Abrissbirne getroffen!", "Glasrutscher!", "Auf dem Glas ausgerutscht!", "Von der Palette umgehauen!", "Von einem Fass umgerollt!", "Über die Turbine gestolpert!",
    "In die Turbine gekracht!", "In die Fässer gekracht!", "Von der Werbetafel erwischt!", "Dampfstoß!", "In eine Dachluke gefallen!", "In der Wäsche gefangen!",
    "Gestolpert!", "Gekracht!",
  ],
};

const it: Lang = {
  someone: "Qualcuno",
  items: { shield: "uno scudo", speed: "un turbo", double: "un doppio salto", goo: "della melma", ice: "una lastra di ghiaccio", bread: "un sacchetto di pane", balloon: "un gavettone" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `Il tuo scudo respinge ${b}` : B ? `Lo scudo di ${a} ti respinge` : `Lo scudo di ${a} respinge ${b}`),
    shieldBlockedPush: (a, b, A, B) => (A ? `Il tuo scudo blocca la spinta di ${b}` : B ? `Lo scudo di ${a} blocca la tua spinta` : `Lo scudo di ${a} blocca la spinta di ${b}`),
    shieldShook: (a, b, A, B) => (A ? `Il tuo scudo ti libera da ${b}` : B ? `Lo scudo di ${a} si libera di te` : `Lo scudo di ${a} si libera di ${b}`),
    shieldBlockedIt: (a, _b, A) => (A ? "Il tuo scudo lo blocca" : `Lo scudo di ${a} lo blocca`),
    shieldHit: (a, _b, A) => (A ? "Il tuo scudo incassa un colpo" : `Lo scudo di ${a} incassa un colpo`),
    breadGot: (a, b, A, B) => (A ? `Il tuo sacchetto di pane colpisce ${b}` : B ? `Il sacchetto di pane di ${a} ti colpisce` : `Il sacchetto di pane di ${a} colpisce ${b}`),
    balloonHit: (a, b, A, B) => (A ? `Il tuo gavettone colpisce ${b}` : B ? `Il gavettone di ${a} ti colpisce` : `Il gavettone di ${a} colpisce ${b}`),
    bumped: (a, b, A, B) => (A ? `Urti ${b}` : B ? `${a} ti urta` : `${a} urta ${b}`),
    knockedBy: (a, b, A, B) => (A ? `${b} ti butta giù dal tetto` : B ? `Butti ${a} giù dal tetto` : `${b} butta ${a} giù dal tetto`),
    zipBy: (a, b, A, B) => (A ? `${b} ti butta giù dalla teleferica` : B ? `Butti ${a} giù dalla teleferica` : `${b} butta ${a} giù dalla teleferica`),
    zip: (a, _b, A) => (A ? "Cadi dalla teleferica" : `${a} cade dalla teleferica`),
    gap: (a, _b, A) => (A ? "Cadi nel vuoto" : `${a} cade nel vuoto`),
    floor: (a, _b, A) => (A ? "Il pavimento cede sotto di te" : `Il pavimento cede sotto ${a}`),
    wall: (a, _b, A) => (A ? "Sbatti contro il muro" : `${a} sbatte contro il muro`),
    launched: (a, b, A, B) => (A ? `Lanci ${b}` : B ? `${a} ti lancia` : `${a} lancia ${b}`),
    countered: (a, b, A, B) => (A ? `Contrattacchi ${b}` : B ? `${a} ti contrattacca` : `${a} contrattacca ${b}`),
    pushed: (a, b, A, B) => (A ? `Spingi ${b}` : B ? `${a} ti spinge` : `${a} spinge ${b}`),
    grabbed: (a, b, A, B) => (A ? `Afferri ${b}` : B ? `${a} ti afferra` : `${a} afferra ${b}`),
    brokeFree: (a, b, A, B) => (A ? `Ti liberi da ${b}` : B ? `${a} si libera da te` : `${a} si libera da ${b}`),
    freed: (a, b, A, B) => (A ? `Liberi ${b}` : B ? `${a} ti libera` : `${a} libera ${b}`),
    wriggled: (a, _b, A) => (A ? "Ti liberi" : `${a} si libera`),
    gave: (a, b, A, B, x) => (A ? `Dai ${x} a ${b}` : B ? `${a} ti dà ${x}` : `${a} dà ${x} a ${b}`),
    dropped: (a, _b, A, _B, x) => (A ? `Lasci ${x}` : `${a} lascia ${x}`),
    threwAt: (a, b, A, B, x) => (A ? `Tiri ${x} a ${b}` : B ? `${a} ti tira ${x}` : `${a} tira ${x} a ${b}`),
    threw: (a, _b, A, _B, x) => (A ? `Tiri ${x}` : `${a} tira ${x}`),
    caught: (a, _b, A) => (A ? "Lo stormo ti prende" : `Lo stormo prende ${a}`),
    hatch: (a, _b, A) => (A ? "Cadi in una botola" : `${a} cade in una botola`),
    trapped: (a, _b, A) => (A ? "Il bucato ti intrappola" : `Il bucato intrappola ${a}`),
  },
  ev: {
    bumpedBy: (a) => `${a} ti urta!`, launchedYou: (a) => `${a} ti lancia!`, pushingYou: (a) => `${a} ti spinge, contrattacca!`,
    counteredYou: (a) => `${a} contrattacca, cadi!`, pushedYou: (a) => `${a} ti ha spinto!`, grabbedYou: (a) => `${a} ti ha afferrato!`,
    brokeFreeYou: (a) => `${a} si libera, cadi!`, intoBarrier: () => "Contro la barriera!", intoWall: () => "Contro il muro!",
    turnL: () => "Svolta mancata, vai a sinistra!", turnR: () => "Svolta mancata, vai a destra!",
  },
  fixed: [
    "Gavettone! Contro il muro!", "Splash! Gavettone!", "Piccioni! Briciole di pane!", "Arrampicati!", "Splash! Scivoli!", "Bloccato nella melma!", "Scivoli!",
    "Colpito dalla palla da demolizione!", "Scivolata sul vetro!", "Scivolato sul vetro!", "Schiacciato dal pallet!", "Travolto da un bidone!", "Sgambettato dalla turbina!",
    "Contro la turbina!", "Contro i bidoni!", "Colpito dal cartellone!", "Getto di vapore!", "Caduto in una botola!", "Intrappolato nel bucato!",
    "Inciampi!", "Botta!",
  ],
};

const ko: Lang = {
  someone: "누군가",
  items: { shield: "방패", speed: "터보", double: "더블 점프", goo: "끈적이 슬라임", ice: "얼음판", bread: "빵 봉지", balloon: "물풍선" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `내 방패가 ${b}을(를) 튕겨 냈어요` : B ? `${a}의 방패가 나를 튕겨 냈어요` : `${a}의 방패가 ${b}을(를) 튕겨 냈어요`),
    shieldBlockedPush: (a, b, A, B) => (A ? `내 방패가 ${b}의 밀치기를 막았어요` : B ? `${a}의 방패가 내 밀치기를 막았어요` : `${a}의 방패가 ${b}의 밀치기를 막았어요`),
    shieldShook: (a, b, A, B) => (A ? `내 방패로 ${b}을(를) 떨쳐 냈어요` : B ? `${a}의 방패가 나를 떨쳐 냈어요` : `${a}의 방패가 ${b}을(를) 떨쳐 냈어요`),
    shieldBlockedIt: (a, _b, A) => (A ? "내 방패가 막아 냈어요" : `${a}의 방패가 막아 냈어요`),
    shieldHit: (a, _b, A) => (A ? "내 방패가 한 방을 버텼어요" : `${a}의 방패가 한 방을 버텼어요`),
    breadGot: (a, b, A, B) => (A ? `내 빵 봉지가 ${b}에게 명중했어요` : B ? `${a}의 빵 봉지에 맞았어요` : `${a}의 빵 봉지가 ${b}에게 명중했어요`),
    balloonHit: (a, b, A, B) => (A ? `내 물풍선이 ${b}에게 명중했어요` : B ? `${a}의 물풍선에 맞았어요` : `${a}의 물풍선이 ${b}에게 명중했어요`),
    bumped: (a, b, A, B) => (A ? `${b}와(과) 부딪혔어요` : B ? `${a}이(가) 나와 부딪혔어요` : `${a}이(가) ${b}와(과) 부딪혔어요`),
    knockedBy: (a, b, A, B) => (A ? `${b}이(가) 나를 지붕에서 떨어뜨렸어요` : B ? `${a}을(를) 지붕에서 떨어뜨렸어요` : `${b}이(가) ${a}을(를) 지붕에서 떨어뜨렸어요`),
    zipBy: (a, b, A, B) => (A ? `${b}이(가) 나를 집라인에서 떨어뜨렸어요` : B ? `${a}을(를) 집라인에서 떨어뜨렸어요` : `${b}이(가) ${a}을(를) 집라인에서 떨어뜨렸어요`),
    zip: (a, _b, A) => (A ? "집라인에서 떨어졌어요" : `${a}이(가) 집라인에서 떨어졌어요`),
    gap: (a, _b, A) => (A ? "틈으로 떨어졌어요" : `${a}이(가) 틈으로 떨어졌어요`),
    floor: (a, _b, A) => (A ? "발밑 바닥이 무너졌어요" : `${a}의 발밑 바닥이 무너졌어요`),
    wall: (a, _b, A) => (A ? "벽에 부딪혔어요" : `${a}이(가) 벽에 부딪혔어요`),
    launched: (a, b, A, B) => (A ? `${b}을(를) 날려 보냈어요` : B ? `${a}이(가) 나를 날려 보냈어요` : `${a}이(가) ${b}을(를) 날려 보냈어요`),
    countered: (a, b, A, B) => (A ? `${b}에게 반격했어요` : B ? `${a}이(가) 나에게 반격했어요` : `${a}이(가) ${b}에게 반격했어요`),
    pushed: (a, b, A, B) => (A ? `${b}을(를) 밀쳤어요` : B ? `${a}이(가) 나를 밀쳤어요` : `${a}이(가) ${b}을(를) 밀쳤어요`),
    grabbed: (a, b, A, B) => (A ? `${b}을(를) 붙잡았어요` : B ? `${a}이(가) 나를 붙잡았어요` : `${a}이(가) ${b}을(를) 붙잡았어요`),
    brokeFree: (a, b, A, B) => (A ? `${b}에게서 빠져나왔어요` : B ? `${a}이(가) 나에게서 빠져나갔어요` : `${a}이(가) ${b}에게서 빠져나왔어요`),
    freed: (a, b, A, B) => (A ? `${b}을(를) 풀어 줬어요` : B ? `${a}이(가) 나를 풀어 줬어요` : `${a}이(가) ${b}을(를) 풀어 줬어요`),
    wriggled: (a, _b, A) => (A ? "빠져나왔어요" : `${a}이(가) 빠져나왔어요`),
    gave: (a, b, A, B, x) => (A ? `${b}에게 ${x}을(를) 줬어요` : B ? `${a}이(가) 나에게 ${x}을(를) 줬어요` : `${a}이(가) ${b}에게 ${x}을(를) 줬어요`),
    dropped: (a, _b, A, _B, x) => (A ? `${x}을(를) 떨어뜨렸어요` : `${a}이(가) ${x}을(를) 떨어뜨렸어요`),
    threwAt: (a, b, A, B, x) => (A ? `${b}에게 ${x}을(를) 던졌어요` : B ? `${a}이(가) 나에게 ${x}을(를) 던졌어요` : `${a}이(가) ${b}에게 ${x}을(를) 던졌어요`),
    threw: (a, _b, A, _B, x) => (A ? `${x}을(를) 던졌어요` : `${a}이(가) ${x}을(를) 던졌어요`),
    caught: (a, _b, A) => (A ? "새 떼에게 잡혔어요" : `${a}이(가) 새 떼에게 잡혔어요`),
    hatch: (a, _b, A) => (A ? "뚜껑 문으로 떨어졌어요" : `${a}이(가) 뚜껑 문으로 떨어졌어요`),
    trapped: (a, _b, A) => (A ? "빨래에 걸렸어요" : `${a}이(가) 빨래에 걸렸어요`),
  },
  ev: {
    bumpedBy: (a) => `${a}이(가) 부딪혀 왔어요!`, launchedYou: (a) => `${a}이(가) 나를 날려 보냈어요!`, pushingYou: (a) => `${a}이(가) 밀고 있어요, 반격하세요!`,
    counteredYou: (a) => `${a}의 반격에 떨어졌어요!`, pushedYou: (a) => `${a}이(가) 밀쳤어요!`, grabbedYou: (a) => `${a}이(가) 붙잡았어요!`,
    brokeFreeYou: (a) => `${a}이(가) 빠져나가서 떨어졌어요!`, intoBarrier: () => "울타리에 쾅!", intoWall: () => "벽에 쾅!",
    turnL: () => "모퉁이를 지나쳤어요, 왼쪽으로!", turnR: () => "모퉁이를 지나쳤어요, 오른쪽으로!",
  },
  fixed: [
    "물풍선! 벽에 쾅!", "철퍽! 물풍선!", "비둘기다! 빵 부스러기!", "기어올라!", "철퍽! 미끄러졌어요!", "끈적이 슬라임!", "미끄러졌어요!",
    "철거용 쇳덩이에 맞았어요!", "유리 위로 슬라이딩!", "유리에서 미끄러졌어요!", "팔레트에 깔렸어요!", "드럼통에 치였어요!", "터빈에 걸려 넘어졌어요!",
    "터빈에 부딪혔어요!", "드럼통에 부딪혔어요!", "간판에 맞았어요!", "증기 분출!", "뚜껑 문으로 떨어졌어요!", "빨래에 걸렸어요!",
    "걸려 넘어졌어요!", "부딪혔어요!",
  ],
};

const ja: Lang = {
  someone: "だれか",
  items: { shield: "シールド", speed: "ターボ", double: "二段ジャンプ", goo: "ねばねばスライム", ice: "氷の板", bread: "パン袋", balloon: "水風船" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `あなたのシールドが${b}をはね返した` : B ? `${a}のシールドにはね返された` : `${a}のシールドが${b}をはね返した`),
    shieldBlockedPush: (a, b, A, B) => (A ? `あなたのシールドが${b}の押しを防いだ` : B ? `${a}のシールドがあなたの押しを防いだ` : `${a}のシールドが${b}の押しを防いだ`),
    shieldShook: (a, b, A, B) => (A ? `あなたのシールドが${b}を振り払った` : B ? `${a}のシールドに振り払われた` : `${a}のシールドが${b}を振り払った`),
    shieldBlockedIt: (a, _b, A) => (A ? "あなたのシールドが防いだ" : `${a}のシールドが防いだ`),
    shieldHit: (a, _b, A) => (A ? "あなたのシールドが一撃に耐えた" : `${a}のシールドが一撃に耐えた`),
    breadGot: (a, b, A, B) => (A ? `あなたのパン袋が${b}に命中した` : B ? `${a}のパン袋があなたに命中した` : `${a}のパン袋が${b}に命中した`),
    balloonHit: (a, b, A, B) => (A ? `あなたの水風船が${b}に命中した` : B ? `${a}の水風船があなたに命中した` : `${a}の水風船が${b}に命中した`),
    bumped: (a, b, A, B) => (A ? `${b}にぶつかった` : B ? `${a}にぶつかられた` : `${a}が${b}にぶつかった`),
    knockedBy: (a, b, A, B) => (A ? `${b}に屋上から落とされた` : B ? `${a}を屋上から落とした` : `${b}が${a}を屋上から落とした`),
    zipBy: (a, b, A, B) => (A ? `${b}にジップラインから落とされた` : B ? `${a}をジップラインから落とした` : `${b}が${a}をジップラインから落とした`),
    zip: (a, _b, A) => (A ? "ジップラインから落ちた" : `${a}がジップラインから落ちた`),
    gap: (a, _b, A) => (A ? "すき間から落ちた" : `${a}がすき間から落ちた`),
    floor: (a, _b, A) => (A ? "足元の床が崩れた" : `${a}の足元の床が崩れた`),
    wall: (a, _b, A) => (A ? "壁に激突した" : `${a}が壁に激突した`),
    launched: (a, b, A, B) => (A ? `${b}を投げ飛ばした` : B ? `${a}に投げ飛ばされた` : `${a}が${b}を投げ飛ばした`),
    countered: (a, b, A, B) => (A ? `${b}に反撃した` : B ? `${a}に反撃された` : `${a}が${b}に反撃した`),
    pushed: (a, b, A, B) => (A ? `${b}を押した` : B ? `${a}に押された` : `${a}が${b}を押した`),
    grabbed: (a, b, A, B) => (A ? `${b}をつかんだ` : B ? `${a}につかまれた` : `${a}が${b}をつかんだ`),
    brokeFree: (a, b, A, B) => (A ? `${b}から抜け出した` : B ? `${a}があなたから抜け出した` : `${a}が${b}から抜け出した`),
    freed: (a, b, A, B) => (A ? `${b}を助け出した` : B ? `${a}に助け出された` : `${a}が${b}を助け出した`),
    wriggled: (a, _b, A) => (A ? "抜け出した" : `${a}が抜け出した`),
    gave: (a, b, A, B, x) => (A ? `${b}に${x}を渡した` : B ? `${a}から${x}をもらった` : `${a}が${b}に${x}を渡した`),
    dropped: (a, _b, A, _B, x) => (A ? `${x}を落とした` : `${a}が${x}を落とした`),
    threwAt: (a, b, A, B, x) => (A ? `${b}に${x}を投げた` : B ? `${a}に${x}を投げられた` : `${a}が${b}に${x}を投げた`),
    threw: (a, _b, A, _B, x) => (A ? `${x}を投げた` : `${a}が${x}を投げた`),
    caught: (a, _b, A) => (A ? "鳥の群れにつかまった" : `${a}が鳥の群れにつかまった`),
    hatch: (a, _b, A) => (A ? "ハッチから落ちた" : `${a}がハッチから落ちた`),
    trapped: (a, _b, A) => (A ? "洗濯物に絡まった" : `${a}が洗濯物に絡まった`),
  },
  ev: {
    bumpedBy: (a) => `${a}にぶつかられた！`, launchedYou: (a) => `${a}に投げ飛ばされた！`, pushingYou: (a) => `${a}に押されている、反撃だ！`,
    counteredYou: (a) => `${a}に反撃されて落ちた！`, pushedYou: (a) => `${a}に押された！`, grabbedYou: (a) => `${a}につかまれた！`,
    brokeFreeYou: (a) => `${a}が抜け出して落ちた！`, intoBarrier: () => "柵に激突！", intoWall: () => "壁に激突！",
    turnL: () => "曲がり角を通り過ぎた、左へ！", turnR: () => "曲がり角を通り過ぎた、右へ！",
  },
  fixed: [
    "水風船！壁に激突！", "バシャッ！水風船！", "ハトだ！パンくず！", "よじ登れ！", "バシャッ！すべった！", "ねばねばスライム！", "すべった！",
    "鉄球が直撃！", "ガラスの上をスライディング！", "ガラスで滑った！", "パレットに押しつぶされた！", "ドラム缶にひかれた！", "タービンにつまずいた！",
    "タービンに衝突！", "ドラム缶に衝突！", "看板に直撃された！", "蒸気が噴き出した！", "ハッチから落ちた！", "洗濯物に絡まった！",
    "つまずいた！", "ぶつかった！",
  ],
};

const nl: Lang = {
  someone: "Iemand",
  items: { shield: "een schild", speed: "een turbo", double: "een dubbele sprong", goo: "kleverige smurrie", ice: "een ijsplaat", bread: "een zak brood", balloon: "een waterballon" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `Jouw schild kaatst ${b} terug` : B ? `Het schild van ${a} kaatst je terug` : `Het schild van ${a} kaatst ${b} terug`),
    shieldBlockedPush: (a, b, A, B) => (A ? `Jouw schild houdt de duw van ${b} tegen` : B ? `Het schild van ${a} houdt je duw tegen` : `Het schild van ${a} houdt de duw van ${b} tegen`),
    shieldShook: (a, b, A, B) => (A ? `Jouw schild schudt ${b} van zich af` : B ? `Het schild van ${a} schudt je van zich af` : `Het schild van ${a} schudt ${b} van zich af`),
    shieldBlockedIt: (a, _b, A) => (A ? "Jouw schild houdt het tegen" : `Het schild van ${a} houdt het tegen`),
    shieldHit: (a, _b, A) => (A ? "Jouw schild vangt een klap op" : `Het schild van ${a} vangt een klap op`),
    breadGot: (a, b, A, B) => (A ? `Jouw zak brood raakt ${b}` : B ? `De zak brood van ${a} raakt je` : `De zak brood van ${a} raakt ${b}`),
    balloonHit: (a, b, A, B) => (A ? `Jouw waterballon raakt ${b}` : B ? `De waterballon van ${a} raakt je` : `De waterballon van ${a} raakt ${b}`),
    bumped: (a, b, A, B) => (A ? `Je botst tegen ${b}` : B ? `${a} botst tegen je aan` : `${a} botst tegen ${b}`),
    knockedBy: (a, b, A, B) => (A ? `${b} gooit je van het dak` : B ? `Je gooit ${a} van het dak` : `${b} gooit ${a} van het dak`),
    zipBy: (a, b, A, B) => (A ? `${b} gooit je van de zipline` : B ? `Je gooit ${a} van de zipline` : `${b} gooit ${a} van de zipline`),
    zip: (a, _b, A) => (A ? "Je valt van de zipline" : `${a} valt van de zipline`),
    gap: (a, _b, A) => (A ? "Je valt in de kloof" : `${a} valt in de kloof`),
    floor: (a, _b, A) => (A ? "De vloer zakt onder je voeten weg" : `De vloer zakt onder ${a} weg`),
    wall: (a, _b, A) => (A ? "Je knalt tegen de muur" : `${a} knalt tegen de muur`),
    launched: (a, b, A, B) => (A ? `Je slingert ${b} weg` : B ? `${a} slingert je weg` : `${a} slingert ${b} weg`),
    countered: (a, b, A, B) => (A ? `Je slaat terug naar ${b}` : B ? `${a} slaat terug naar je` : `${a} slaat terug naar ${b}`),
    pushed: (a, b, A, B) => (A ? `Je duwt ${b}` : B ? `${a} duwt je` : `${a} duwt ${b}`),
    grabbed: (a, b, A, B) => (A ? `Je grijpt ${b} vast` : B ? `${a} grijpt je vast` : `${a} grijpt ${b} vast`),
    brokeFree: (a, b, A, B) => (A ? `Je maakt je los van ${b}` : B ? `${a} maakt zich los van je` : `${a} maakt zich los van ${b}`),
    freed: (a, b, A, B) => (A ? `Je bevrijdt ${b}` : B ? `${a} bevrijdt je` : `${a} bevrijdt ${b}`),
    wriggled: (a, _b, A) => (A ? "Je wurmt je los" : `${a} wurmt zich los`),
    gave: (a, b, A, B, x) => (A ? `Je geeft ${b} ${x}` : B ? `${a} geeft je ${x}` : `${a} geeft ${b} ${x}`),
    dropped: (a, _b, A, _B, x) => (A ? `Je laat ${x} vallen` : `${a} laat ${x} vallen`),
    threwAt: (a, b, A, B, x) => (A ? `Je gooit ${x} naar ${b}` : B ? `${a} gooit ${x} naar je` : `${a} gooit ${x} naar ${b}`),
    threw: (a, _b, A, _B, x) => (A ? `Je gooit ${x}` : `${a} gooit ${x}`),
    caught: (a, _b, A) => (A ? "De zwerm duiven grijpt je" : `De zwerm duiven grijpt ${a}`),
    hatch: (a, _b, A) => (A ? "Je valt door een luik" : `${a} valt door een luik`),
    trapped: (a, _b, A) => (A ? "De was verstrikt je" : `De was verstrikt ${a}`),
  },
  ev: {
    bumpedBy: (a) => `${a} botst tegen je aan!`, launchedYou: (a) => `${a} slingert je weg!`, pushingYou: (a) => `${a} duwt je, sla terug!`,
    counteredYou: (a) => `${a} slaat terug en je valt!`, pushedYou: (a) => `${a} duwt je!`, grabbedYou: (a) => `${a} grijpt je vast!`,
    brokeFreeYou: (a) => `${a} maakt zich los en je valt!`, intoBarrier: () => "Tegen het hek!", intoWall: () => "Tegen de muur!",
    turnL: () => "Bocht gemist, ga naar links!", turnR: () => "Bocht gemist, ga naar rechts!",
  },
  fixed: [
    "Waterballon! Tegen de muur!", "Splash! Waterballon!", "Duiven! Broodkruimels!", "Klim!", "Splash! Je glijdt uit!", "Kleverige smurrie!", "Je glijdt uit!",
    "De sloopkogel raakt je!", "Je glijdt over het glas!", "Je glijdt uit op het glas!", "De pallet verplettert je!", "Een vat rolt over je heen!", "De turbine laat je struikelen!",
    "Je botst tegen de turbine!", "Je botst tegen de vaten!", "Het bord raakt je!", "Stoomstraal!", "Je valt door een luik!", "De was verstrikt je!",
    "Je struikelt!", "Je botst!",
  ],
};

const sv: Lang = {
  someone: "Någon",
  items: { shield: "en sköld", speed: "en turbo", double: "ett dubbelhopp", goo: "klibbigt slem", ice: "en isplatta", bread: "en brödpåse", balloon: "en vattenballong" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `Du studsar bort ${b} med skölden` : B ? `${a} studsar bort dig med skölden` : `${a} studsar bort ${b} med skölden`),
    shieldBlockedPush: (a, b, A, B) => (A ? `Du stoppar knuffen från ${b} med skölden` : B ? `${a} stoppar din knuff med skölden` : `${a} stoppar knuffen från ${b} med skölden`),
    shieldShook: (a, b, A, B) => (A ? `Du skakar av dig ${b} med skölden` : B ? `${a} skakar av sig dig med skölden` : `${a} skakar av sig ${b} med skölden`),
    shieldBlockedIt: (a, _b, A) => (A ? "Din sköld stoppar det" : `${a} stoppar det med skölden`),
    shieldHit: (a, _b, A) => (A ? "Din sköld klarar en smäll" : `${a} klarar en smäll tack vare skölden`),
    breadGot: (a, b, A, B) => (A ? `Du träffar ${b} med en brödpåse` : B ? `${a} träffar dig med en brödpåse` : `${a} träffar ${b} med en brödpåse`),
    balloonHit: (a, b, A, B) => (A ? `Du träffar ${b} med en vattenballong` : B ? `${a} träffar dig med en vattenballong` : `${a} träffar ${b} med en vattenballong`),
    bumped: (a, b, A, B) => (A ? `Du krockar med ${b}` : B ? `${a} krockar med dig` : `${a} krockar med ${b}`),
    knockedBy: (a, b, A, B) => (A ? `${b} petar ner dig från taket` : B ? `Du petar ner ${a} från taket` : `${b} petar ner ${a} från taket`),
    zipBy: (a, b, A, B) => (A ? `${b} petar ner dig från linbanan` : B ? `Du petar ner ${a} från linbanan` : `${b} petar ner ${a} från linbanan`),
    zip: (a, _b, A) => (A ? "Du ramlar av linbanan" : `${a} ramlar av linbanan`),
    gap: (a, _b, A) => (A ? "Du faller ner i gapet" : `${a} faller ner i gapet`),
    floor: (a, _b, A) => (A ? "Golvet ger vika under dig" : `Golvet ger vika under ${a}`),
    wall: (a, _b, A) => (A ? "Du kör in i väggen" : `${a} kör in i väggen`),
    launched: (a, b, A, B) => (A ? `Du slungar iväg ${b}` : B ? `${a} slungar iväg dig` : `${a} slungar iväg ${b}`),
    countered: (a, b, A, B) => (A ? `Du kontrar ${b}` : B ? `${a} kontrar dig` : `${a} kontrar ${b}`),
    pushed: (a, b, A, B) => (A ? `Du knuffar ${b}` : B ? `${a} knuffar dig` : `${a} knuffar ${b}`),
    grabbed: (a, b, A, B) => (A ? `Du tar tag i ${b}` : B ? `${a} tar tag i dig` : `${a} tar tag i ${b}`),
    brokeFree: (a, b, A, B) => (A ? `Du rycker dig loss från ${b}` : B ? `${a} rycker sig loss från dig` : `${a} rycker sig loss från ${b}`),
    freed: (a, b, A, B) => (A ? `Du befriar ${b}` : B ? `${a} befriar dig` : `${a} befriar ${b}`),
    wriggled: (a, _b, A) => (A ? "Du vrider dig loss" : `${a} vrider sig loss`),
    gave: (a, b, A, B, x) => (A ? `Du ger ${x} till ${b}` : B ? `${a} ger dig ${x}` : `${a} ger ${x} till ${b}`),
    dropped: (a, _b, A, _B, x) => (A ? `Du tappar ${x}` : `${a} tappar ${x}`),
    threwAt: (a, b, A, B, x) => (A ? `Du kastar ${x} på ${b}` : B ? `${a} kastar ${x} på dig` : `${a} kastar ${x} på ${b}`),
    threw: (a, _b, A, _B, x) => (A ? `Du kastar ${x}` : `${a} kastar ${x}`),
    caught: (a, _b, A) => (A ? "Duvflocken fångar dig" : `Duvflocken fångar ${a}`),
    hatch: (a, _b, A) => (A ? "Du faller ner genom en lucka" : `${a} faller ner genom en lucka`),
    trapped: (a, _b, A) => (A ? "Du fastnar i tvätten" : `${a} fastnar i tvätten`),
  },
  ev: {
    bumpedBy: (a) => `${a} krockar med dig!`, launchedYou: (a) => `${a} slungar iväg dig!`, pushingYou: (a) => `${a} knuffar dig – kontra!`,
    counteredYou: (a) => `${a} kontrar och du faller!`, pushedYou: (a) => `${a} knuffar dig!`, grabbedYou: (a) => `${a} tar tag i dig!`,
    brokeFreeYou: (a) => `${a} rycker sig loss och du faller!`, intoBarrier: () => "Rakt in i staketet!", intoWall: () => "Rakt in i väggen!",
    turnL: () => "Du missade svängen – gå åt vänster!", turnR: () => "Du missade svängen – gå åt höger!",
  },
  fixed: [
    "Vattenballong! Rakt in i väggen!", "Splash! Vattenballong!", "Duvor! Brödsmulor!", "Klättra!", "Splash! Du halkar!", "Klibbigt slem!", "Du halkar!",
    "Rivningskulan träffar dig!", "Du glider på glaset!", "Du halkar på glaset!", "Lastpallen krossar dig!", "En tunna rullar över dig!", "Turbinen får dig att snubbla!",
    "Du krockar med turbinen!", "Du krockar med tunnorna!", "Skylten träffar dig!", "Ångstråle!", "Du faller ner genom en lucka!", "Tvätten fångar dig!",
    "Du snubblar!", "Du krockar!",
  ],
};

const pl: Lang = {
  someone: "Ktoś",
  items: { shield: "tarczę", speed: "przyspieszenie", double: "podwójny skok", goo: "lepką maź", ice: "plamę lodu", bread: "torbę chleba", balloon: "balon z wodą" },
  feed: {
    shieldBounced: (a, b, A, B) => (A ? `Twoja tarcza odbija: ${b}` : B ? `Tarcza (${a}) cię odbija` : `Tarcza (${a}) odbija: ${b}`),
    shieldBlockedPush: (a, b, A, B) => (A ? `Twoja tarcza blokuje pchnięcie: ${b}` : B ? `Tarcza (${a}) blokuje twoje pchnięcie` : `Tarcza (${a}) blokuje pchnięcie: ${b}`),
    shieldShook: (a, b, A, B) => (A ? `Twoja tarcza strząsa: ${b}` : B ? `Tarcza (${a}) cię strząsa` : `Tarcza (${a}) strząsa: ${b}`),
    shieldBlockedIt: (a, _b, A) => (A ? "Twoja tarcza to blokuje" : `Tarcza (${a}) to blokuje`),
    shieldHit: (a, _b, A) => (A ? "Twoja tarcza przyjmuje cios" : `Tarcza (${a}) przyjmuje cios`),
    breadGot: (a, b, A, B) => (A ? `Twoja torba chleba trafia: ${b}` : B ? `Torba chleba (${a}) cię trafia` : `Torba chleba (${a}) trafia: ${b}`),
    balloonHit: (a, b, A, B) => (A ? `Twój balon z wodą trafia: ${b}` : B ? `Balon z wodą (${a}) cię trafia` : `Balon z wodą (${a}) trafia: ${b}`),
    bumped: (a, b, A, B) => (A ? `Wpadasz na: ${b}` : B ? `${a} wpada na ciebie` : `${a} wpada na: ${b}`),
    knockedBy: (a, b, A, B) => (A ? `${b} zrzuca cię z dachu` : B ? `Zrzucasz z dachu: ${a}` : `${b} zrzuca z dachu: ${a}`),
    zipBy: (a, b, A, B) => (A ? `${b} zrzuca cię z tyrolki` : B ? `Zrzucasz z tyrolki: ${a}` : `${b} zrzuca z tyrolki: ${a}`),
    zip: (a, _b, A) => (A ? "Spadasz z tyrolki" : `${a} spada z tyrolki`),
    gap: (a, _b, A) => (A ? "Spadasz w przepaść" : `${a} spada w przepaść`),
    floor: (a, _b, A) => (A ? "Podłoga zapada się pod tobą" : `Podłoga zapada się pod: ${a}`),
    wall: (a, _b, A) => (A ? "Uderzasz w ścianę" : `${a} uderza w ścianę`),
    launched: (a, b, A, B) => (A ? `Wybijasz do przodu: ${b}` : B ? `${a} wybija cię do przodu` : `${a} wybija do przodu: ${b}`),
    countered: (a, b, A, B) => (A ? `Kontrujesz: ${b}` : B ? `${a} cię kontruje` : `${a} kontruje: ${b}`),
    pushed: (a, b, A, B) => (A ? `Pchasz: ${b}` : B ? `${a} cię pcha` : `${a} pcha: ${b}`),
    grabbed: (a, b, A, B) => (A ? `Łapiesz: ${b}` : B ? `${a} cię łapie` : `${a} łapie: ${b}`),
    brokeFree: (a, b, A, B) => (A ? `Wyrywasz się: ${b}` : B ? `${a} wyrywa ci się` : `${a} wyrywa się: ${b}`),
    freed: (a, b, A, B) => (A ? `Uwalniasz: ${b}` : B ? `${a} cię uwalnia` : `${a} uwalnia: ${b}`),
    wriggled: (a, _b, A) => (A ? "Uwalniasz się" : `${a} się uwalnia`),
    gave: (a, b, A, B, x) => (A ? `Dajesz ${x}: ${b}` : B ? `${a} daje ci ${x}` : `${a} daje ${x}: ${b}`),
    dropped: (a, _b, A, _B, x) => (A ? `Zostawiasz ${x}` : `${a} zostawia ${x}`),
    threwAt: (a, b, A, B, x) => (A ? `Rzucasz ${x}: ${b}` : B ? `${a} rzuca w ciebie ${x}` : `${a} rzuca ${x}: ${b}`),
    threw: (a, _b, A, _B, x) => (A ? `Rzucasz ${x}` : `${a} rzuca ${x}`),
    caught: (a, _b, A) => (A ? "Stado cię dopada" : `Stado dopada: ${a}`),
    hatch: (a, _b, A) => (A ? "Wpadasz do włazu" : `${a} wpada do włazu`),
    trapped: (a, _b, A) => (A ? "Pranie cię oplątuje" : `Pranie oplątuje: ${a}`),
  },
  ev: {
    bumpedBy: (a) => `${a} wpada na ciebie!`, launchedYou: (a) => `${a} wybija cię do przodu!`, pushingYou: (a) => `${a} cię pcha, kontruj!`,
    counteredYou: (a) => `${a} kontruje, upadasz!`, pushedYou: (a) => `${a} cię pcha!`, grabbedYou: (a) => `${a} cię łapie!`,
    brokeFreeYou: (a) => `${a} się wyrywa, upadasz!`, intoBarrier: () => "Na barierkę!", intoWall: () => "Na ścianę!",
    turnL: () => "Zakręt przegapiony, w lewo!", turnR: () => "Zakręt przegapiony, w prawo!",
  },
  fixed: [
    "Balon z wodą! Na ścianę!", "Plusk! Balon z wodą!", "Gołębie! Okruchy chleba!", "Wspinaj się!", "Plusk! Ślizgasz się!", "Utknięcie w mazi!", "Ślizgasz się!",
    "Trafia cię kula wyburzeniowa!", "Ślizg po szkle!", "Poślizg na szkle!", "Paleta cię przygniata!", "Beczka cię przewraca!", "Turbina podcina ci nogi!",
    "Uderzasz w turbinę!", "Uderzasz w beczki!", "Bilbord cię trafia!", "Strumień pary!", "Wpadasz do włazu w dachu!", "Pranie cię oplątuje!",
    "Potknięcie!", "Zderzenie!",
  ],
};

const LANGS: Partial<Record<Locale, Lang>> = { es, pt, tr, fr, de, it, pl, nl, sv, ja };

/** One of the engine's feed lines or pop-ups, in the page's language ("You" = the player on this screen). */
export function say(locale: Locale, text: string): string {
  if (locale === "en" || !LANGS[locale]) return text.replace(/^You was /, "You were ").replace(/^You is /, "You are ");
  const L = LANGS[locale]!;
  const nm = (n?: string) => (n === "Someone" ? L.someone : n ?? "");
  const feed = (t: string) => {
    if (t.endsWith("!")) return null; // pop-ups end with "!", feed lines never do
    for (const [id, re] of RULES) {
      const g = match(re, t);
      if (!g) continue;
      return L.feed[id](nm(g.a), nm(g.b), g.a === "You", g.b === "You", g.x ? L.items[ITEM[g.x]] ?? g.x : "");
    }
    return null;
  };
  const f = feed(text);
  if (f) return f;
  for (const [id, re] of EV_RULES) {
    const g = match(re, text);
    if (g) return L.ev[id](nm(g.a));
  }
  const k = (FIXED as readonly string[]).indexOf(text);
  if (k >= 0) return L.fixed[k];
  // a fall's reason shown as your own pop-up ("fell down the gap"): the feed line with you as the runner
  return feed(`You ${text}`) ?? text;
}
