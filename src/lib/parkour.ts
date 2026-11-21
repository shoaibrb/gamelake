import { games } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, locales, type Locale } from "./i18n";
import { variantById, variantHref } from "./variants";
import type { XEntry } from "./christmas";

/**
 * The parkour games page (/parkour-games/, /tr/parkur-oyunlari/ …): GameLake's parkour games up top (Rooftop
 * Scramble), then more running and jumping games, the parkour guides, tips and an FAQ.
 * Segments follow each language's main search phrase (Ahrefs, 16 Nov 2026: US "parkour games" 11K, TR "parkur
 * oyunları" 2.8K KD 0, BR "jogo de parkour" 1.3K KD 0, ES "juegos de parkour" 300, DE "parkour spiele" 200,
 * IT "giochi parkour" 150, PL "gry parkour" 80, FR "jeux de parkour" 40). A new parkour game goes in
 * PARKOUR_IDS (maps live in the game's own map picker, not on pages of their own).
 */
export const parkourSegment: Record<Locale, string> = {
  en: "parkour-games",
  es: "juegos-de-parkour",
  pt: "jogos-de-parkour",
  tr: "parkur-oyunlari",
  fr: "jeux-de-parkour",
  de: "parkour-spiele",
  it: "giochi-parkour",
  pl: "gry-parkour",
  nl: "parkour-spelletjes",
  sv: "parkourspel",
  ja: "parkour-game",
  ko: "parkour-games",
};
export const parkourPath = (l: Locale) => localePath(l, `${parkourSegment[l]}/`);
export const parkourAlternates = Object.fromEntries(locales.map((l) => [l, parkourPath(l)])) as Record<Locale, string>;

/** The parkour games (games or variation pages), in order. */
export const PARKOUR_IDS = ["rooftop"];
/** More running, jumping and racing games under them. */
export const PARKOUR_MORE = ["dinorun", "drift", "stickragdoll", "minigolf"];

function entry(id: string): XEntry | null {
  const v = variantById(id);
  if (v) {
    const game = games.find((g) => g.id === v.parent);
    return game ? { game, variant: v, name: v.name } : null;
  }
  const game = games.find((g) => g.id === id);
  return game ? { game, name: game.name } : null;
}
export const parkourEntries = () => PARKOUR_IDS.map(entry).filter((e): e is XEntry => !!e);
export const parkourMore = () => PARKOUR_MORE.map(entry).filter((e): e is XEntry => !!e);
export function pkHref(l: Locale, e: XEntry): string {
  return e.variant ? variantHref(l, e.variant) : localePath(l, `${gamesSegment[l]}/${e.game.slug[l]}/`);
}

type Words = {
  nav: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  intro: string;
  play: string;
  gamesH2: string;
  gamesText: string;
  moreH2: string;
  moreText: string;
  guidesH2: string;
  tipsH2: string;
  tips: string[];
  faqH2: string;
  faq: [string, string][];
  breadcrumb: string;
};

export const parkourWords: Record<Locale, Words> = {
  en: {
    nav: "Parkour games",
    title: "Parkour Games: Play Free Parkour Games Online",
    description: "Free parkour games online: race up to 8 friends across the rooftops, jump gaps, slide under bars and ride ziplines. Play in your browser on phone or computer.",
    kicker: "FREE · NO DOWNLOAD",
    h1: "Parkour Games",
    intro: "Run, jump and slide across the city rooftops: free parkour games you play in your browser, alone or racing your friends.",
    play: "Play Rooftop Scramble",
    gamesH2: "Parkour games to play now",
    gamesText: "Free running across the roofs: three lanes, gaps to jump, bars to slide under, ziplines and drainpipes, and up to 8 runners racing at once ahead of a pigeon flock.",
    moreH2: "More running and jumping games",
    moreText: "If you like parkour games, try these: a one-button runner, a drift race, a ragdoll brawl and a mini golf course full of obstacles.",
    guidesH2: "Parkour game guides",
    tipsH2: "How to get better at parkour games",
    tips: [
      "Look at the roof ahead, not at your runner: pick your lane before you reach the obstacle.",
      "Jump low barriers and gaps, slide under bars and washing lines, and step round crates.",
      "Turn early at corners: swipe toward the turn as you run up to it.",
      "Keep a shield for gaps, and in a race with friends, stay ahead of at least one runner.",
    ],
    faqH2: "Parkour games: questions",
    faq: [
      ["What are parkour games?", "Games about free running: your runner sprints across roofs and over obstacles, and you jump, slide, climb and swing to keep going. Rooftop Scramble adds a race against other players."],
      ["Can I play parkour games with friends?", "Yes. In Rooftop Scramble up to 8 people race in one online party: share the link, pick seats, and race solo or in teams of two."],
      ["Are these parkour games free?", "Yes. Every game is free in your browser, with no download and no account."],
      ["Can I play parkour games on my phone?", "Yes. They're made for swiping on a phone, and they also play with a keyboard on a computer."],
    ],
    breadcrumb: "Breadcrumb",
  },
  es: {
    nav: "Juegos de parkour",
    title: "Juegos de parkour gratis online",
    description: "Juegos de parkour gratis online: compite con hasta 8 amigos por los tejados, salta huecos, deslízate bajo barras y usa tirolinas. En el móvil o el ordenador.",
    kicker: "GRATIS · SIN DESCARGAS",
    h1: "Juegos de parkour",
    intro: "Corre, salta y deslízate por los tejados de la ciudad: juegos de parkour gratis en el navegador, solo o contra tus amigos.",
    play: "Jugar a Rooftop Scramble",
    gamesH2: "Juegos de parkour para jugar ya",
    gamesText: "Carrera libre por los tejados: tres carriles, huecos que saltar, barras para deslizarte, tirolinas y bajantes, y hasta 8 corredores a la vez huyendo de una bandada de palomas.",
    moreH2: "Más juegos de correr y saltar",
    moreText: "Si te gustan los juegos de parkour, prueba estos: un runner de un botón, una carrera de derrapes, una pelea ragdoll y un minigolf lleno de obstáculos.",
    guidesH2: "Guías de juegos de parkour",
    tipsH2: "Cómo mejorar en los juegos de parkour",
    tips: [
      "Mira el tejado que viene, no a tu corredor: elige carril antes de llegar al obstáculo.",
      "Salta las vallas bajas y los huecos, deslízate bajo barras y ropa tendida, y esquiva las cajas.",
      "Gira pronto en las esquinas: desliza hacia el giro al acercarte.",
      "Guarda el escudo para los huecos y, en una carrera con amigos, mantente por delante de al menos uno.",
    ],
    faqH2: "Juegos de parkour: preguntas",
    faq: [
      ["¿Qué son los juegos de parkour?", "Juegos de carrera libre: tu corredor cruza tejados y obstáculos a toda velocidad, y tú saltas, te deslizas, trepas y te balanceas para seguir. Rooftop Scramble añade una carrera contra otros jugadores."],
      ["¿Puedo jugar a juegos de parkour con amigos?", "Sí. En Rooftop Scramble compiten hasta 8 personas en un grupo online: comparte el enlace, elegid sitio y corred solos o en equipos de dos."],
      ["¿Estos juegos de parkour son gratis?", "Sí. Todos son gratis en el navegador, sin descargas ni cuenta."],
      ["¿Puedo jugar a juegos de parkour en el móvil?", "Sí. Están hechos para deslizar en el móvil y también se juegan con teclado en el ordenador."],
    ],
    breadcrumb: "Ruta de navegación",
  },
  pt: {
    nav: "Jogos de parkour",
    title: "Jogos de parkour: jogo de parkour grátis online",
    description: "Jogo de parkour grátis online: corra com até 8 amigos pelos telhados, pule vãos, deslize sob barras e use tirolesas. No celular ou no computador.",
    kicker: "GRÁTIS · SEM DOWNLOAD",
    h1: "Jogos de parkour",
    intro: "Corra, pule e deslize pelos telhados da cidade: jogos de parkour grátis no navegador, sozinho ou contra seus amigos.",
    play: "Jogar Rooftop Scramble",
    gamesH2: "Jogos de parkour para jogar agora",
    gamesText: "Corrida livre pelos telhados: três faixas, vãos para pular, barras para deslizar, tirolesas e canos, e até 8 corredores ao mesmo tempo fugindo de um bando de pombos.",
    moreH2: "Mais jogos de correr e pular",
    moreText: "Se você gosta de jogos de parkour, experimente estes: um corredor de um botão, uma corrida de drift, uma luta ragdoll e um minigolfe cheio de obstáculos.",
    guidesH2: "Guias de jogos de parkour",
    tipsH2: "Como melhorar nos jogos de parkour",
    tips: [
      "Olhe o telhado à frente, não o seu corredor: escolha a faixa antes de chegar ao obstáculo.",
      "Pule barreiras baixas e vãos, deslize sob barras e varais, e desvie das caixas.",
      "Vire cedo nas esquinas: deslize para o lado da curva ao chegar perto.",
      "Guarde o escudo para os vãos e, numa corrida com amigos, fique à frente de pelo menos um.",
    ],
    faqH2: "Jogos de parkour: perguntas",
    faq: [
      ["O que são jogos de parkour?", "Jogos de corrida livre: seu corredor atravessa telhados e obstáculos a toda velocidade, e você pula, desliza, escala e se pendura para continuar. Rooftop Scramble acrescenta uma corrida contra outros jogadores."],
      ["Dá para jogar jogos de parkour com amigos?", "Sim. Em Rooftop Scramble até 8 pessoas correm num grupo online: compartilhe o link, escolham as vagas e corram sozinhos ou em duplas."],
      ["Esses jogos de parkour são grátis?", "Sim. Todos são grátis no navegador, sem download e sem conta."],
      ["Dá para jogar jogo de parkour no celular?", "Sim. Eles são feitos para deslizar no celular e também funcionam com teclado no computador."],
    ],
    breadcrumb: "Navegação",
  },
  tr: {
    nav: "Parkur oyunları",
    title: "Parkur oyunları: ücretsiz online parkur oyunu",
    description: "Ücretsiz online parkur oyunu: 8 arkadaşınla çatılarda yarış, boşluklardan zıpla, çubukların altından kay, teleferiğe bin. Telefonda ya da bilgisayarda oyna.",
    kicker: "ÜCRETSİZ · İNDİRME YOK",
    h1: "Parkur oyunları",
    intro: "Şehrin çatılarında koş, zıpla ve kay: tarayıcıda tek başına ya da arkadaşlarınla yarışarak oynayabileceğin ücretsiz parkur oyunları.",
    play: "Rooftop Scramble oyna",
    gamesH2: "Hemen oynanacak parkur oyunları",
    gamesText: "Çatılarda serbest koşu: üç şerit, zıplanacak boşluklar, altından kayılacak çubuklar, teleferikler ve borular; bir güvercin sürüsünün önünde aynı anda 8 koşucuya kadar.",
    moreH2: "Daha fazla koşu ve zıplama oyunu",
    moreText: "Parkur oyunlarını seviyorsan bunları da dene: tek tuşlu bir koşu oyunu, bir drift yarışı, bir ragdoll dövüşü ve engellerle dolu bir mini golf.",
    guidesH2: "Parkur oyunu rehberleri",
    tipsH2: "Parkur oyunlarında nasıl daha iyi olunur",
    tips: [
      "Koşucuna değil, öndeki çatıya bak: engele varmadan şeridini seç.",
      "Alçak bariyerlerin ve boşlukların üstünden zıpla, çubukların ve çamaşır iplerinin altından kay, kasaların yanından geç.",
      "Köşelerde erken dön: yaklaşırken dönüş yönüne kaydır.",
      "Kalkanını boşluklara sakla; arkadaşlarla yarışta en az bir koşucunun önünde kal.",
    ],
    faqH2: "Parkur oyunları: sorular",
    faq: [
      ["Parkur oyunları nedir?", "Serbest koşu oyunları: koşucun çatıların ve engellerin üstünden hızla geçer, sen de devam etmek için zıplar, kayar, tırmanır ve sallanırsın. Rooftop Scramble buna diğer oyunculara karşı bir yarış ekler."],
      ["Parkur oyunlarını arkadaşlarla oynayabilir miyim?", "Evet. Rooftop Scramble'da bir çevrimiçi partide 8 kişiye kadar yarışılır: bağlantıyı paylaş, yerlerinizi seçin ve tek ya da ikili takımlar hâlinde koşun."],
      ["Bu parkur oyunları ücretsiz mi?", "Evet. Hepsi tarayıcıda ücretsiz; indirme ve hesap gerekmez."],
      ["Parkur oyunu telefonda oynanır mı?", "Evet. Telefonda kaydırarak oynamak için yapıldılar; bilgisayarda klavyeyle de oynanır."],
    ],
    breadcrumb: "İçerik yolu",
  },
  fr: {
    nav: "Jeux de parkour",
    title: "Jeux de parkour gratuits en ligne",
    description: "Jeux de parkour gratuits en ligne : fais la course avec jusqu'à 8 amis sur les toits, saute les vides, glisse sous les barres, prends les tyroliennes.",
    kicker: "GRATUIT · SANS TÉLÉCHARGEMENT",
    h1: "Jeux de parkour",
    intro: "Cours, saute et glisse sur les toits de la ville : des jeux de parkour gratuits dans ton navigateur, seul ou en course contre tes amis.",
    play: "Jouer à Rooftop Scramble",
    gamesH2: "Jeux de parkour à jouer maintenant",
    gamesText: "Course libre sur les toits : trois couloirs, des vides à sauter, des barres sous lesquelles glisser, des tyroliennes et des gouttières, et jusqu'à 8 coureurs à la fois devant une nuée de pigeons.",
    moreH2: "D'autres jeux de course et de saut",
    moreText: "Si tu aimes les jeux de parkour, essaie aussi : un runner à un bouton, une course de drift, une bagarre ragdoll et un mini-golf plein d'obstacles.",
    guidesH2: "Guides des jeux de parkour",
    tipsH2: "Comment progresser aux jeux de parkour",
    tips: [
      "Regarde le toit devant, pas ton coureur : choisis ton couloir avant d'arriver à l'obstacle.",
      "Saute les barrières basses et les vides, glisse sous les barres et les cordes à linge, contourne les caisses.",
      "Tourne tôt aux angles : glisse vers le virage en arrivant.",
      "Garde le bouclier pour les vides et, en course entre amis, reste devant au moins un coureur.",
    ],
    faqH2: "Jeux de parkour : questions",
    faq: [
      ["Qu'est-ce qu'un jeu de parkour ?", "Un jeu de course libre : ton coureur fonce sur les toits et par-dessus les obstacles, et tu sautes, glisses, grimpes et te balances pour continuer. Rooftop Scramble y ajoute une course contre d'autres joueurs."],
      ["Peut-on jouer à des jeux de parkour entre amis ?", "Oui. Dans Rooftop Scramble, jusqu'à 8 personnes courent dans un groupe en ligne : partage le lien, choisissez vos places et courez en solo ou en duos."],
      ["Ces jeux de parkour sont-ils gratuits ?", "Oui. Tous sont gratuits dans le navigateur, sans téléchargement ni compte."],
      ["Peut-on jouer aux jeux de parkour sur téléphone ?", "Oui. Ils sont faits pour glisser du doigt sur téléphone et se jouent aussi au clavier sur ordinateur."],
    ],
    breadcrumb: "Fil d'Ariane",
  },
  de: {
    nav: "Parkour-Spiele",
    title: "Parkour-Spiele kostenlos online spielen",
    description: "Parkour-Spiele kostenlos online: Lauf mit bis zu 8 Freunden über die Dächer, spring über Lücken, rutsch unter Stangen durch, nimm Seilrutschen. Am Handy oder PC.",
    kicker: "KOSTENLOS · OHNE DOWNLOAD",
    h1: "Parkour-Spiele",
    intro: "Lauf, spring und rutsch über die Dächer der Stadt: kostenlose Parkour-Spiele im Browser, allein oder im Rennen gegen deine Freunde.",
    play: "Rooftop Scramble spielen",
    gamesH2: "Parkour-Spiele zum Sofortspielen",
    gamesText: "Freerunning über die Dächer: drei Spuren, Lücken zum Springen, Stangen zum Drunterrutschen, Seilrutschen und Regenrohre, und bis zu 8 Läufer gleichzeitig vor einem Taubenschwarm.",
    moreH2: "Mehr Lauf- und Sprungspiele",
    moreText: "Wenn du Parkour-Spiele magst, probier auch: einen Ein-Knopf-Runner, ein Drift-Rennen, eine Ragdoll-Prügelei und eine Minigolf-Runde voller Hindernisse.",
    guidesH2: "Ratgeber zu Parkour-Spielen",
    tipsH2: "So wirst du in Parkour-Spielen besser",
    tips: [
      "Schau aufs Dach vor dir, nicht auf deinen Läufer: Wähl die Spur, bevor du am Hindernis bist.",
      "Spring über niedrige Absperrungen und Lücken, rutsch unter Stangen und Wäscheleinen durch, lauf um Kisten herum.",
      "Bieg an Ecken früh ab: Wisch beim Anlauf in Richtung der Kurve.",
      "Heb den Schild für Lücken auf und bleib im Rennen mit Freunden vor mindestens einem Läufer.",
    ],
    faqH2: "Parkour-Spiele: Fragen",
    faq: [
      ["Was sind Parkour-Spiele?", "Freerunning-Spiele: Dein Läufer rennt über Dächer und Hindernisse, und du springst, rutschst, kletterst und schwingst dich weiter. Rooftop Scramble macht daraus ein Rennen gegen andere Spieler."],
      ["Kann ich Parkour-Spiele mit Freunden spielen?", "Ja. In Rooftop Scramble laufen bis zu 8 Leute in einer Online-Party: Link teilen, Plätze wählen und solo oder in Zweierteams laufen."],
      ["Sind diese Parkour-Spiele kostenlos?", "Ja. Alle sind kostenlos im Browser, ohne Download und ohne Konto."],
      ["Kann ich Parkour-Spiele am Handy spielen?", "Ja. Sie sind zum Wischen am Handy gemacht und laufen am Computer auch mit der Tastatur."],
    ],
    breadcrumb: "Brotkrümelnavigation",
  },
  it: {
    nav: "Giochi parkour",
    title: "Giochi parkour gratis online",
    description: "Giochi parkour gratis online: sfida fino a 8 amici sui tetti, salta i vuoti, scivola sotto le sbarre e usa le teleferiche. Su telefono o computer.",
    kicker: "GRATIS · SENZA DOWNLOAD",
    h1: "Giochi parkour",
    intro: "Corri, salta e scivola sui tetti della città: giochi di parkour gratis nel browser, da solo o in gara contro i tuoi amici.",
    play: "Gioca a Rooftop Scramble",
    gamesH2: "Giochi parkour da giocare subito",
    gamesText: "Corsa libera sui tetti: tre corsie, vuoti da saltare, sbarre sotto cui scivolare, teleferiche e grondaie, e fino a 8 corridori insieme davanti a uno stormo di piccioni.",
    moreH2: "Altri giochi di corsa e salto",
    moreText: "Se ti piacciono i giochi parkour, prova anche: un runner a un tasto, una gara di drift, una rissa ragdoll e un minigolf pieno di ostacoli.",
    guidesH2: "Guide ai giochi parkour",
    tipsH2: "Come migliorare nei giochi parkour",
    tips: [
      "Guarda il tetto davanti, non il tuo corridore: scegli la corsia prima di arrivare all'ostacolo.",
      "Salta le barriere basse e i vuoti, scivola sotto sbarre e fili del bucato, aggira le casse.",
      "Gira presto agli angoli: scorri verso la svolta mentre ti avvicini.",
      "Tieni lo scudo per i vuoti e, in gara con gli amici, resta davanti ad almeno un corridore.",
    ],
    faqH2: "Giochi parkour: domande",
    faq: [
      ["Cosa sono i giochi parkour?", "Giochi di corsa libera: il tuo corridore sfreccia su tetti e ostacoli, e tu salti, scivoli, ti arrampichi e ti appendi per andare avanti. Rooftop Scramble aggiunge una gara contro altri giocatori."],
      ["Posso giocare ai giochi parkour con gli amici?", "Sì. In Rooftop Scramble fino a 8 persone corrono in un gruppo online: condividi il link, scegliete i posti e correte da soli o in coppia."],
      ["Questi giochi parkour sono gratis?", "Sì. Sono tutti gratis nel browser, senza download e senza account."],
      ["Posso giocare ai giochi parkour sul telefono?", "Sì. Sono fatti per scorrere sul telefono e si giocano anche con la tastiera sul computer."],
    ],
    breadcrumb: "Percorso",
  },
  pl: {
    nav: "Gry parkour",
    title: "Gry parkour za darmo online",
    description: "Gry parkour za darmo online: ścigaj się z maksymalnie 8 znajomymi po dachach, przeskakuj przepaści, ślizgaj się pod drążkami, jedź tyrolką. Na telefonie lub komputerze.",
    kicker: "ZA DARMO · BEZ POBIERANIA",
    h1: "Gry parkour",
    intro: "Biegaj, skacz i ślizgaj się po dachach miasta: darmowe gry parkour w przeglądarce, solo albo w wyścigu ze znajomymi.",
    play: "Zagraj w Rooftop Scramble",
    gamesH2: "Gry parkour do zagrania od razu",
    gamesText: "Swobodny bieg po dachach: trzy tory, przepaści do przeskoczenia, drążki do prześlizgnięcia, tyrolki i rynny, a do 8 biegaczy naraz ucieka przed stadem gołębi.",
    moreH2: "Więcej gier z bieganiem i skakaniem",
    moreText: "Jeśli lubisz gry parkour, spróbuj też: biegu na jeden przycisk, wyścigu z driftem, bijatyki ragdoll i minigolfa pełnego przeszkód.",
    guidesH2: "Poradniki do gier parkour",
    tipsH2: "Jak grać lepiej w gry parkour",
    tips: [
      "Patrz na dach przed sobą, nie na biegacza: wybierz tor, zanim dobiegniesz do przeszkody.",
      "Przeskakuj niskie barierki i przepaści, prześlizguj się pod drążkami i praniem, omijaj skrzynie.",
      "Skręcaj na rogach wcześnie: dobiegając, przesuń palcem w stronę zakrętu.",
      "Tarczę zostaw na przepaści, a w wyścigu ze znajomymi trzymaj się przed co najmniej jednym biegaczem.",
    ],
    faqH2: "Gry parkour: pytania",
    faq: [
      ["Czym są gry parkour?", "To gry o swobodnym bieganiu: twój biegacz pędzi po dachach i nad przeszkodami, a ty skaczesz, ślizgasz się, wspinasz i huśtasz, żeby biec dalej. Rooftop Scramble dodaje do tego wyścig z innymi graczami."],
      ["Czy w gry parkour można grać ze znajomymi?", "Tak. W Rooftop Scramble do 8 osób ściga się w jednej drużynie online: udostępnij link, wybierzcie miejsca i biegnijcie solo albo w parach."],
      ["Czy te gry parkour są darmowe?", "Tak. Wszystkie są darmowe w przeglądarce, bez pobierania i bez konta."],
      ["Czy w gry parkour zagram na telefonie?", "Tak. Są zrobione pod przesuwanie palcem na telefonie, a na komputerze działają też z klawiaturą."],
    ],
    breadcrumb: "Ścieżka",
  },
  nl: {
    nav: "Parkour spelletjes",
    title: "Parkour spelletjes: gratis online spelen",
    description: "Gratis parkour spelletjes online: race met maximaal 8 vrienden over de daken, spring over gaten en glij onder stangen door. Speel in je browser.",
    kicker: "GRATIS · GEEN DOWNLOAD",
    h1: "Parkour spelletjes",
    intro: "Ren, spring en glij over de daken van de stad: gratis parkour spelletjes die je in je browser speelt, alleen of in een race tegen je vrienden.",
    play: "Speel Rooftop Scramble",
    gamesH2: "Parkour spelletjes om nu te spelen",
    gamesText: "Free running over de daken: drie banen, gaten om over te springen, stangen om onder door te glijden, ziplines en regenpijpen, en tot 8 lopers die tegelijk racen voor een zwerm duiven uit.",
    moreH2: "Meer ren- en springspelletjes",
    moreText: "Hou je van parkour spelletjes? Probeer dan deze: een runner met één knop, een driftrace, een ragdoll-gevecht en een minigolfbaan vol obstakels.",
    guidesH2: "Uitleg over parkour spelletjes",
    tipsH2: "Zo word je beter in parkour spelletjes",
    tips: [
      "Kijk naar het dak voor je, niet naar je loper: kies je baan voordat je bij het obstakel bent.",
      "Spring over lage hindernissen en gaten, glij onder stangen en waslijnen door en loop om kratten heen.",
      "Draai op tijd in bochten: veeg richting de bocht terwijl je erop af rent.",
      "Bewaar een schild voor gaten en blijf in een race met vrienden minstens één loper voor.",
    ],
    faqH2: "Parkour spelletjes: veelgestelde vragen",
    faq: [
      ["Wat zijn parkour spelletjes?", "Spelletjes over free running: je loper sprint over daken en obstakels, en jij springt, glijdt, klimt en zwaait om door te blijven gaan. Rooftop Scramble voegt daar een race tegen andere spelers aan toe."],
      ["Kan ik parkour spelletjes met vrienden spelen?", "Ja. In Rooftop Scramble racen tot 8 mensen samen in één online partij: deel de link, kies een plek en race alleen of in teams van twee."],
      ["Zijn deze parkour spelletjes gratis?", "Ja. Elk spel is gratis in je browser, zonder download en zonder account."],
      ["Kan ik parkour spelletjes op mijn telefoon spelen?", "Ja. Ze zijn gemaakt om mee te vegen op een telefoon en je kunt ze ook met een toetsenbord op een computer spelen."],
    ],
    breadcrumb: "Kruimelpad",
  },
  sv: {
    nav: "Parkourspel",
    title: "Parkourspel: Spela gratis parkourspel online",
    description: "Gratis parkourspel online: tävla mot upp till 8 vänner över hustaken, hoppa över gap, glid under stänger och åk linbana. Spela på mobil eller dator.",
    kicker: "GRATIS · INGEN NEDLADDNING",
    h1: "Parkourspel",
    intro: "Spring, hoppa och glid över stadens hustak: gratis parkourspel som du spelar i webbläsaren, själv eller i race mot dina vänner.",
    play: "Spela Rooftop Scramble",
    gamesH2: "Parkourspel att spela nu",
    gamesText: "Fri löpning över taken: tre banor, gap att hoppa över, stänger att glida under, linbanor och stuprör, och upp till 8 löpare som tävlar samtidigt med en duvflock i hälarna.",
    moreH2: "Fler spel med spring och hopp",
    moreText: "Gillar du parkourspel? Testa de här: ett löparspel med en enda knapp, ett driftrace, en ragdoll-slagsmål och en minigolfbana full av hinder.",
    guidesH2: "Guider till parkourspel",
    tipsH2: "Så blir du bättre på parkourspel",
    tips: [
      "Titta på taket framför dig, inte på löparen: välj bana innan du kommer fram till hindret.",
      "Hoppa över låga hinder och gap, glid under stänger och tvättlinor, och gå runt lådor.",
      "Sväng i god tid i kurvorna: svep mot svängen medan du springer mot den.",
      "Spara en sköld till gapen, och i ett race med vänner gäller det att ligga före minst en annan löpare.",
    ],
    faqH2: "Parkourspel: vanliga frågor",
    faq: [
      ["Vad är parkourspel?", "Spel om fri löpning: din löpare springer över tak och hinder, och du hoppar, glider, klättrar och svingar dig för att ta dig vidare. I Rooftop Scramble får du dessutom tävla mot andra spelare."],
      ["Kan jag spela parkourspel med vänner?", "Ja. I Rooftop Scramble tävlar upp till 8 personer i samma onlinerum: dela länken, välj platser och kör på egen hand eller i lag om två."],
      ["Är de här parkourspelen gratis?", "Ja. Alla spel är gratis i webbläsaren, utan nedladdning och utan konto."],
      ["Kan jag spela parkourspel på mobilen?", "Ja. De är gjorda för att svepa med fingret på mobilen, och går också att spela med tangentbord på datorn."],
    ],
    breadcrumb: "Sökväg",
  },
  ja: {
    nav: "パルクールゲーム",
    title: "パルクールゲーム｜無料でオンラインで遊べる",
    description: "無料のパルクールゲーム。最大8人の友だちと屋上を駆け抜け、すき間をジャンプ、バーをスライディング、ジップラインにも挑戦。スマホでもパソコンでもブラウザで遊べます。",
    kicker: "無料 · ダウンロード不要",
    h1: "パルクールゲーム",
    intro: "街の屋上を走って、跳んで、滑り抜けよう。ブラウザで遊べる無料のパルクールゲームです。ひとりでも、友だちとのレースでも。",
    play: "ルーフトップ・スクランブルを遊ぶ",
    gamesH2: "今すぐ遊べるパルクールゲーム",
    gamesText: "屋根の上を駆け抜ける無料ゲームです。3つのレーン、ジャンプで越えるすき間、くぐり抜けるバー、ジップラインや排水管もあり、ハトの群れを追い抜きながら最大8人が同時にレースできます。",
    moreH2: "ほかの走る・跳ぶゲーム",
    moreText: "パルクールゲームが好きなら、こちらもどうぞ。ワンボタンで遊べるランゲーム、ドリフトレース、棒人間のバトル、障害物だらけのミニゴルフがあります。",
    guidesH2: "パルクールゲームの攻略ガイド",
    tipsH2: "パルクールゲームが上手くなるコツ",
    tips: [
      "キャラではなく、先の屋根を見ましょう。障害物にぶつかる前にレーンを決めておきます。",
      "低い障害物とすき間はジャンプ、バーや物干しロープの下はスライディング、木箱はよけて進みます。",
      "曲がり角は早めに。近づいたら曲がる方向へスワイプしましょう。",
      "シールドはすき間のために取っておき、友だちとのレースでは最低でも1人は抜いておきましょう。",
    ],
    faqH2: "パルクールゲームのよくある質問",
    faq: [
      ["パルクールゲームとは？", "フリーランニングをテーマにしたゲームです。屋根の上や障害物の上を走るキャラを、ジャンプ、スライディング、よじ登り、ぶら下がりで進めていきます。ルーフトップ・スクランブルには、ほかのプレイヤーとのレースもあります。"],
      ["友だちとパルクールゲームを遊べますか？", "はい。ルーフトップ・スクランブルでは、最大8人が1つのオンラインパーティーでレースできます。リンクを共有して席を選び、ひとりずつでも2人チームでも遊べます。"],
      ["これらのパルクールゲームは無料ですか？", "はい。すべて無料で、ブラウザですぐ遊べます。ダウンロードもアカウント登録も不要です。"],
      ["スマホでもパルクールゲームを遊べますか？", "はい。スマホのスワイプ操作に合わせて作られていて、パソコンならキーボードでも遊べます。"],
    ],
    breadcrumb: "パンくずリスト",
  },
  ko: {
    nav: "파쿠르 게임",
    title: "파쿠르 게임: 무료 파쿠르 게임 온라인 플레이",
    description: "무료 온라인 파쿠르 게임: 친구 최대 8명과 옥상을 가로질러 달리고, 틈을 뛰어넘고, 장애물 밑으로 미끄러지고, 집라인을 타요. 휴대폰이나 컴퓨터 브라우저에서 플레이하세요.",
    kicker: "무료 · 다운로드 없음",
    h1: "파쿠르 게임",
    intro: "도시의 옥상을 달리고, 뛰고, 미끄러져요. 혼자서 또는 친구들과 레이스로 즐기는 브라우저 무료 파쿠르 게임이에요.",
    play: "루프탑 스크램블 플레이",
    gamesH2: "지금 할 수 있는 파쿠르 게임",
    gamesText: "옥상 위 프리 러닝: 레인 세 개, 뛰어넘을 틈, 밑으로 미끄러질 장애물, 집라인과 배수관, 그리고 비둘기 떼에 쫓기며 최대 8명이 동시에 달리는 레이스.",
    moreH2: "달리고 뛰는 게임 더 보기",
    moreText: "파쿠르 게임을 좋아한다면 이것도 해 보세요: 버튼 하나로 하는 러너, 드리프트 레이스, 졸라맨 난투, 장애물 가득한 미니 골프 코스.",
    guidesH2: "파쿠르 게임 가이드",
    tipsH2: "파쿠르 게임 실력을 키우는 방법",
    tips: [
      "내 캐릭터가 아니라 앞쪽 옥상을 보세요. 장애물에 닿기 전에 레인을 정해 두세요.",
      "낮은 장벽과 틈은 뛰어넘고, 봉과 빨랫줄 밑으로는 미끄러지고, 상자는 옆으로 피하세요.",
      "모퉁이에서는 일찍 꺾으세요. 다가가면서 꺾을 방향으로 밀어 두세요.",
      "틈을 대비해 방패를 아껴 두고, 친구들과 레이스할 때는 적어도 한 명보다는 앞서 있으세요.",
    ],
    faqH2: "파쿠르 게임: 질문",
    faq: [
      ["파쿠르 게임이 뭐예요?", "프리 러닝 게임이에요. 캐릭터가 옥상과 장애물 위를 질주하고, 계속 나아가려면 점프하고, 미끄러지고, 오르고, 매달려야 해요. 루프탑 스크램블에는 다른 플레이어와의 레이스도 있어요."],
      ["친구와 파쿠르 게임을 할 수 있나요?", "네. 루프탑 스크램블에서는 최대 8명이 하나의 온라인 파티에서 레이스해요. 링크를 공유하고 자리를 고른 뒤 개인전이나 2인 팀전으로 달리세요."],
      ["이 파쿠르 게임들은 무료인가요?", "네. 모든 게임은 브라우저에서 무료이고, 다운로드도 계정도 필요 없어요."],
      ["휴대폰으로 파쿠르 게임을 할 수 있나요?", "네. 휴대폰에서 스와이프로 하도록 만들어졌고, 컴퓨터에서는 키보드로도 플레이할 수 있어요."],
    ],
    breadcrumb: "이동 경로",
  },
};
