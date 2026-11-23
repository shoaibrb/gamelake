import { games } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, locales, type Locale } from "./i18n";
import type { XEntry } from "./christmas";

/**
 * The io games page (/io-games/, /tr/io-oyunlari/ …): GameLake's io games up top (Goo Squad), then more big online
 * rooms, the io guides, tips and an FAQ, in every language. Each market's term (Ahrefs, 23 Nov 2026):
 * US "io games" 167K KD 82 (+ ".io games" 33K, "io game" 5.9K), TR "io oyunları" 10K KD 0, BR "jogos io" 8.6K KD 5
 * (+ "jogo io" 1.9K), JP "ioゲーム" 5.1K KD 0, PL "gry io" 4.4K KD 1, ES "juegos io" 3.0K KD 6, DE "io spiele" 2.7K KD 18,
 * KR "io게임" 2.5K KD 12 (+ "땅따먹기" 2.1K), FR "jeux io" 2.1K KD 0 (+ "jeu io" 900). Under 900 but built anyway (Shoaib,
 * 23 Nov 2026: the 900 rule picks the games we make; once a game exists, its pages go in every language): IT "giochi io" 800,
 * NL and SE search the English "io games" (4.6K / 2.9K, KD 76+), so their titles carry it.
 * A new io game goes in IO_IDS (and the `io` genre in categories.ts). This is a hub page, not a category: once
 * the genre holds 4 games, make it a category of its own (the release check warns then: scripts/hubs/check.ts).
 */
export const ioSegment: Partial<Record<Locale, string>> = {
  en: "io-games",
  es: "juegos-io",
  pt: "jogos-io",
  tr: "io-oyunlari",
  fr: "jeux-io",
  de: "io-spiele",
  it: "giochi-io",
  pl: "gry-io",
  nl: "io-games",
  sv: "io-spel",
  ja: "io-game",
  ko: "io-games",
};
export const ioLocales = locales.filter((l) => ioSegment[l]);
export const ioPath = (l: Locale) => (ioSegment[l] ? localePath(l, `${ioSegment[l]}/`) : undefined);
export const ioAlternates = Object.fromEntries(ioLocales.map((l) => [l, ioPath(l)!])) as Partial<Record<Locale, string>>;
/** The language switcher: this page where it exists, else that language's home. */
export const ioSwitcher = () => Object.fromEntries(locales.map((l) => [l, ioPath(l) ?? localePath(l)])) as Record<Locale, string>;

/** The io games, in order. */
export const IO_IDS = ["goosquad", "kitefight", "fireflychoir", "shadowtag", "dominorush"];
/** More big online rooms under them (up to 8 people in one game, Hops in the empty seats). */
export const IO_MORE = ["rooftop", "drift", "minigolf", "huddleup", "hopsketch"];

function entry(id: string): XEntry | null {
  const game = games.find((g) => g.id === id);
  return game ? { game, name: game.name } : null;
}
export const ioEntries = () => IO_IDS.map(entry).filter((e): e is XEntry => !!e);
export const ioMore = () => IO_MORE.map(entry).filter((e): e is XEntry => !!e);
export const ioHref = (l: Locale, e: XEntry) => localePath(l, `${gamesSegment[l]}/${e.game.slug[l]}/`);

type Words = {
  nav: string;
  title: string;
  description: string;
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

export const ioWords: Partial<Record<Locale, Words>> = {
  en: {
    nav: "io games",
    title: "io Games: Play Free .io Games Online",
    description: "Free io games in your browser: drop into a live room, claim territory with your squad and outlast everyone on the map. No download, no sign-up, on phone or computer.",
    h1: "io Games",
    intro: "Drop into a live room with other players, grab as much of the map as you can and try to stay on top: free io games you play straight in your browser.",
    play: "Play Goo Squad",
    gamesH2: "io games to play now",
    gamesText: "A land-grab io game for 16 in squads of two: leave your land, draw a slime line and loop back to claim the mat, while you splat rivals' lines and revive your partner.",
    moreH2: "More big online games",
    moreText: "If you like io games, try these rooms for up to 8: a rooftop race, a drift race, a mini golf party, a co-op party game and a drawing game.",
    guidesH2: "io game guides",
    tipsH2: "How to get better at io games",
    tips: [
      "Start with small loops close to your land: a short line is a short time anyone can cut it.",
      "Watch the minimap, and head home the moment a rival turns toward your line.",
      "Hunt lines, not players: a rival far from home with a long line is the easiest splat on the map.",
      "Play with your partner: loops that meet join up, and you can revive each other after a splat.",
    ],
    faqH2: "io games: questions",
    faq: [
      ["What are io games?", "Online browser games where you drop into a live room with lots of other players at once, with nothing to install. The name comes from the .io web addresses the first ones used. Most are simple to learn: grow, grab land or outlast everyone else."],
      ["Do I play io games against real people?", "Yes. In Goo Squad you join a room other people are already playing in; when there aren't enough people, Hops' blobs fill the empty seats, and a person who joins takes one over."],
      ["Can I play io games with friends?", "Yes. Make a party room in Goo Squad and send your friends the link: you can pick the room size and play in squads of two."],
      ["Are these io games free?", "Yes. Every game is free in your browser, with no download and no account."],
      ["Can I play io games on my phone?", "Yes. You steer by dragging on a touch screen, and with the mouse or the arrow keys on a computer."],
    ],
    breadcrumb: "Breadcrumb",
  },
  es: {
    nav: "Juegos io",
    title: "Juegos io gratis online",
    description: "Juegos io gratis en el navegador: entra en una sala en directo, conquista terreno con tu escuadrón y aguanta más que nadie. Sin descargas ni registro, en el móvil o el ordenador.",
    h1: "Juegos io",
    intro: "Entra en una sala en directo con otros jugadores, quédate con todo el mapa que puedas e intenta seguir arriba: juegos io gratis que juegas directamente en el navegador.",
    play: "Jugar a Goo Squad",
    gamesH2: "Juegos io para jugar ya",
    gamesText: "Un juego io de conquistar terreno para 16 en escuadrones de dos: sal de tu terreno, traza una línea de baba y vuelve para quedarte la alfombrilla, mientras aplastas líneas rivales y revives a tu compañero.",
    moreH2: "Más juegos online con mucha gente",
    moreText: "Si te gustan los juegos io, prueba estas salas de hasta 8: una carrera por los tejados, una carrera de derrapes, una fiesta de minigolf, un juego cooperativo y un juego de dibujar.",
    guidesH2: "Guías de juegos io",
    tipsH2: "Cómo mejorar en los juegos io",
    tips: [
      "Empieza con vueltas pequeñas cerca de tu terreno: una línea corta es poco tiempo para que te la corten.",
      "Mira el minimapa y vuelve a casa en cuanto un rival gire hacia tu línea.",
      "Caza líneas, no jugadores: un rival lejos de casa con una línea larga es lo más fácil de aplastar.",
      "Juega con tu compañero: las vueltas que se tocan se unen y podéis revivir al otro tras un aplastón.",
    ],
    faqH2: "Juegos io: preguntas",
    faq: [
      ["¿Qué son los juegos io?", "Juegos online del navegador en los que entras en una sala en directo con muchos jugadores a la vez, sin instalar nada. El nombre viene de las direcciones .io que usaron los primeros. Casi todos se aprenden en un momento: crecer, conquistar terreno o aguantar más que el resto."],
      ["¿Juego contra personas de verdad?", "Sí. En Goo Squad entras en una sala donde ya hay gente jugando; si no hay suficientes personas, las babas de Hops ocupan los sitios libres, y quien llega se queda con una."],
      ["¿Puedo jugar a juegos io con amigos?", "Sí. Crea una sala de grupo en Goo Squad y envía el enlace a tus amigos: eliges el tamaño de la sala y jugáis en escuadrones de dos."],
      ["¿Estos juegos io son gratis?", "Sí. Todos son gratis en el navegador, sin descargas ni cuenta."],
      ["¿Puedo jugar a juegos io en el móvil?", "Sí. En pantalla táctil diriges arrastrando el dedo, y en el ordenador con el ratón o las flechas."],
    ],
    breadcrumb: "Ruta de navegación",
  },
  pt: {
    nav: "Jogos io",
    title: "Jogos io grátis online",
    description: "Jogos io grátis no navegador: entre numa sala ao vivo, conquiste território com seu esquadrão e dure mais que todo mundo. Sem download nem cadastro, no celular ou no computador.",
    h1: "Jogos io",
    intro: "Entre numa sala ao vivo com outros jogadores, pegue o máximo do mapa que conseguir e tente ficar no topo: jogos io grátis direto no navegador.",
    play: "Jogar Goo Squad",
    gamesH2: "Jogos io para jogar agora",
    gamesText: "Um jogo io de conquistar território para 16 em esquadrões de dois: saia do seu território, trace uma linha de gosma e volte para dominar o tapete, enquanto esmaga linhas rivais e revive seu parceiro.",
    moreH2: "Mais jogos online com muita gente",
    moreText: "Se você gosta de jogos io, experimente estas salas para até 8: uma corrida pelos telhados, uma corrida de drift, uma festa de minigolfe, um jogo cooperativo e um jogo de desenhar.",
    guidesH2: "Guias de jogos io",
    tipsH2: "Como melhorar nos jogos io",
    tips: [
      "Comece com voltas pequenas perto do seu território: linha curta é pouco tempo para alguém cortar.",
      "Fique de olho no minimapa e volte para casa assim que um rival virar na direção da sua linha.",
      "Cace linhas, não jogadores: um rival longe de casa com uma linha comprida é o alvo mais fácil.",
      "Jogue com seu parceiro: voltas que se encostam se juntam, e vocês podem reviver um ao outro.",
    ],
    faqH2: "Jogos io: perguntas",
    faq: [
      ["O que são jogos io?", "Jogos online de navegador em que você entra numa sala ao vivo com muitos jogadores ao mesmo tempo, sem instalar nada. O nome vem dos endereços .io que os primeiros usavam. Quase todos se aprendem na hora: crescer, conquistar território ou durar mais que os outros."],
      ["Eu jogo contra pessoas de verdade?", "Sim. No Goo Squad você entra numa sala onde já tem gente jogando; quando faltam pessoas, as gosmas do Hops ocupam os lugares vazios, e quem chega assume uma delas."],
      ["Dá para jogar jogos io com amigos?", "Sim. Crie uma sala de grupo no Goo Squad e mande o link para os amigos: você escolhe o tamanho da sala e vocês jogam em esquadrões de dois."],
      ["Esses jogos io são grátis?", "Sim. Todos são grátis no navegador, sem download e sem conta."],
      ["Dá para jogar jogos io no celular?", "Sim. Na tela de toque você guia arrastando o dedo, e no computador com o mouse ou as setas."],
    ],
    breadcrumb: "Navegação estrutural",
  },
  tr: {
    nav: "io oyunları",
    title: "io oyunları: Ücretsiz online io oyunları oyna",
    description: "Tarayıcıda ücretsiz io oyunları: canlı bir odaya gir, takımınla alan kap ve haritada herkesten uzun dayan. İndirme ve üyelik yok, telefonda ve bilgisayarda.",
    h1: "io oyunları",
    intro: "Başka oyuncularla canlı bir odaya gir, haritadan alabildiğin kadar alan kap ve zirvede kalmaya çalış: doğrudan tarayıcıda oynanan ücretsiz io oyunları.",
    play: "Goo Squad oyna",
    gamesH2: "Hemen oynanacak io oyunları",
    gamesText: "İkili takımlarla 16 kişilik bir alan kapma io oyunu: bölgenden çık, jöle çizgini çiz ve geri dönüp matı ele geçir; bu arada rakip çizgileri ez, ortağını canlandır.",
    moreH2: "Daha fazla kalabalık online oyun",
    moreText: "io oyunlarını seviyorsan 8 kişiye kadar şu odaları dene: çatılarda yarış, drift yarışı, mini golf partisi, ortak parti oyunu ve çizim oyunu.",
    guidesH2: "io oyunu rehberleri",
    tipsH2: "io oyunlarında nasıl daha iyi olunur",
    tips: [
      "Bölgene yakın küçük turlarla başla: kısa çizgi, birinin onu kesebileceği kısa bir süre demek.",
      "Mini haritaya bak ve bir rakip çizgine doğru döner dönmez eve dön.",
      "Oyuncuları değil çizgileri avla: evinden uzakta uzun çizgisi olan rakip en kolay hedeftir.",
      "Ortağınla oyna: birbirine değen turlar birleşir ve ezildikten sonra birbirinizi canlandırabilirsiniz.",
    ],
    faqH2: "io oyunları: sorular",
    faq: [
      ["io oyunları nedir?", "Hiçbir şey kurmadan, aynı anda pek çok oyuncuyla canlı bir odaya girdiğin tarayıcı oyunları. Adını ilk oyunların kullandığı .io adreslerinden alır. Çoğu bir dakikada öğrenilir: büyü, alan kap ya da herkesten uzun dayan."],
      ["Gerçek insanlara karşı mı oynuyorum?", "Evet. Goo Squad'da başkalarının zaten oynadığı bir odaya girersin; yeterince insan yoksa boş yerleri Hops'un jöleleri doldurur ve gelen kişi bunlardan birinin yerini alır."],
      ["io oyunlarını arkadaşlarımla oynayabilir miyim?", "Evet. Goo Squad'da bir parti odası aç ve bağlantıyı arkadaşlarına gönder: oda boyutunu seçersin ve ikili takımlar halinde oynarsınız."],
      ["Bu io oyunları ücretsiz mi?", "Evet. Hepsi tarayıcıda ücretsiz; indirme ve hesap gerekmez."],
      ["io oyunlarını telefonda oynayabilir miyim?", "Evet. Dokunmatik ekranda parmağını sürükleyerek, bilgisayarda fare ya da ok tuşlarıyla yönlendirirsin."],
    ],
    breadcrumb: "İçerik haritası",
  },
  fr: {
    nav: "Jeux io",
    title: "Jeux io gratuits en ligne",
    description: "Jeux io gratuits dans le navigateur : rejoins une salle en direct, conquiers du terrain avec ton équipe et tiens plus longtemps que tout le monde. Sans téléchargement ni inscription.",
    h1: "Jeux io",
    intro: "Rejoins une salle en direct avec d'autres joueurs, prends le plus de carte possible et essaie de rester en tête : des jeux io gratuits à lancer directement dans le navigateur.",
    play: "Jouer à Goo Squad",
    gamesH2: "Jeux io à lancer tout de suite",
    gamesText: "Un jeu io de conquête de territoire pour 16 en équipes de deux : sors de ton territoire, trace une ligne de slime et reviens conquérir le tapis, en écrasant les lignes adverses et en ranimant ton coéquipier.",
    moreH2: "D'autres jeux en ligne à plusieurs",
    moreText: "Si tu aimes les jeux io, essaie ces salles jusqu'à 8 : une course sur les toits, une course de drift, une fête de minigolf, un jeu de fête en coop et un jeu de dessin.",
    guidesH2: "Guides des jeux io",
    tipsH2: "Comment progresser aux jeux io",
    tips: [
      "Commence par de petites boucles près de ton territoire : une ligne courte laisse peu de temps pour la couper.",
      "Surveille la minicarte et rentre dès qu'un rival se tourne vers ta ligne.",
      "Chasse les lignes, pas les joueurs : un rival loin de chez lui avec une longue ligne est la cible la plus facile.",
      "Joue avec ton coéquipier : les boucles qui se touchent se rejoignent et vous pouvez vous ranimer.",
    ],
    faqH2: "Jeux io : questions",
    faq: [
      ["Que sont les jeux io ?", "Des jeux en ligne dans le navigateur où tu rejoins une salle en direct avec beaucoup de joueurs à la fois, sans rien installer. Le nom vient des adresses en .io des premiers. La plupart s'apprennent en un instant : grandir, conquérir du terrain ou survivre aux autres."],
      ["Est-ce que je joue contre de vraies personnes ?", "Oui. Dans Goo Squad, tu rejoins une salle où d'autres jouent déjà ; quand il manque du monde, les slimes de Hops prennent les places libres, et une personne qui arrive en reprend une."],
      ["Peut-on jouer aux jeux io entre amis ?", "Oui. Crée une salle de groupe dans Goo Squad et envoie le lien à tes amis : tu choisis la taille de la salle et vous jouez en équipes de deux."],
      ["Ces jeux io sont-ils gratuits ?", "Oui. Tous sont gratuits dans le navigateur, sans téléchargement ni compte."],
      ["Peut-on jouer aux jeux io sur mobile ?", "Oui. Sur écran tactile, tu diriges en glissant le doigt, et sur ordinateur à la souris ou aux flèches."],
    ],
    breadcrumb: "Fil d'Ariane",
  },
  de: {
    nav: "io-Spiele",
    title: "io-Spiele: Kostenlose io Spiele online spielen",
    description: "Kostenlose io Spiele im Browser: Spring in einen Live-Raum, erobere mit deinem Team Gebiet und halte länger durch als alle anderen. Ohne Download und Anmeldung.",
    h1: "io-Spiele",
    intro: "Spring mit anderen Spielern in einen Live-Raum, schnapp dir so viel von der Karte wie möglich und bleib oben: kostenlose io Spiele direkt im Browser.",
    play: "Goo Squad spielen",
    gamesH2: "io-Spiele zum Sofortspielen",
    gamesText: "Ein io-Spiel zum Gebieterobern für 16 in Zweierteams: Verlass dein Gebiet, zieh eine Schleimlinie und kehr zurück, um die Matte zu erobern, während du fremde Linien zerplatschst und deinen Partner rettest.",
    moreH2: "Mehr Online-Spiele mit vielen Leuten",
    moreText: "Wenn du io-Spiele magst, probier diese Räume für bis zu 8: ein Rennen über die Dächer, ein Driftrennen, eine Minigolf-Party, ein Koop-Partyspiel und ein Zeichenspiel.",
    guidesH2: "Ratgeber zu io-Spielen",
    tipsH2: "So wirst du besser in io-Spielen",
    tips: [
      "Fang mit kleinen Runden nah an deinem Gebiet an: Eine kurze Linie lässt wenig Zeit, sie zu durchschneiden.",
      "Behalte die Minikarte im Blick und kehr heim, sobald ein Gegner auf deine Linie zusteuert.",
      "Jag Linien, nicht Spieler: Ein Gegner weit weg von zu Hause mit langer Linie ist das leichteste Ziel.",
      "Spiel mit deinem Partner: Runden, die sich berühren, verbinden sich, und ihr könnt euch gegenseitig retten.",
    ],
    faqH2: "io-Spiele: Fragen",
    faq: [
      ["Was sind io-Spiele?", "Online-Browserspiele, in denen du mit vielen Spielern gleichzeitig in einen Live-Raum springst, ohne etwas zu installieren. Der Name kommt von den .io-Adressen der ersten Spiele. Die meisten lernt man in einer Minute: wachsen, Gebiet erobern oder alle anderen überleben."],
      ["Spiele ich gegen echte Menschen?", "Ja. In Goo Squad kommst du in einen Raum, in dem schon andere spielen; fehlen Leute, füllen Hops' Schleimkleckse die freien Plätze, und wer dazukommt, übernimmt einen davon."],
      ["Kann ich io-Spiele mit Freunden spielen?", "Ja. Erstell in Goo Squad einen Partyraum und schick deinen Freunden den Link: Du wählst die Raumgröße und ihr spielt in Zweierteams."],
      ["Sind diese io-Spiele kostenlos?", "Ja. Alle sind kostenlos im Browser, ohne Download und ohne Konto."],
      ["Kann ich io-Spiele auf dem Handy spielen?", "Ja. Auf dem Touchscreen lenkst du durch Ziehen, am Computer mit der Maus oder den Pfeiltasten."],
    ],
    breadcrumb: "Brotkrümelnavigation",
  },
  it: {
    nav: "Giochi io",
    title: "Giochi io gratis online",
    description: "Giochi io gratis nel browser: entra in una stanza dal vivo, conquista territorio con la tua squadra e resisti più di tutti. Senza download né registrazione, su telefono e computer.",
    h1: "Giochi io",
    intro: "Entra in una stanza dal vivo con altri giocatori, prendi più mappa che puoi e prova a restare in testa: giochi io gratis da giocare subito nel browser.",
    play: "Gioca a Goo Squad",
    gamesH2: "Giochi io da giocare subito",
    gamesText: "Un gioco io di conquista del territorio per 16 in squadre da due: esci dal tuo territorio, traccia una linea di slime e torna per conquistare il tappetino, spiaccicando le linee rivali e rianimando il compagno.",
    moreH2: "Altri giochi online in tanti",
    moreText: "Se ti piacciono i giochi io, prova queste stanze fino a 8: una corsa sui tetti, una gara di drift, una festa di minigolf, un gioco di squadra cooperativo e un gioco di disegno.",
    guidesH2: "Guide ai giochi io",
    tipsH2: "Come migliorare nei giochi io",
    tips: [
      "Inizia con piccoli giri vicino al tuo territorio: una linea corta lascia poco tempo per tagliarla.",
      "Guarda la minimappa e torna a casa appena un rivale punta verso la tua linea.",
      "Caccia le linee, non i giocatori: un rivale lontano da casa con una linea lunga è il bersaglio più facile.",
      "Gioca con il compagno: i giri che si toccano si uniscono e potete rianimarvi a vicenda.",
    ],
    faqH2: "Giochi io: domande",
    faq: [
      ["Cosa sono i giochi io?", "Giochi online nel browser in cui entri in una stanza dal vivo con tanti giocatori insieme, senza installare nulla. Il nome viene dagli indirizzi .io usati dai primi. Quasi tutti si imparano in un attimo: crescere, conquistare territorio o resistere più degli altri."],
      ["Gioco contro persone vere?", "Sì. In Goo Squad entri in una stanza dove altri stanno già giocando; se mancano persone, le gelatine di Hops occupano i posti liberi e chi arriva ne prende una."],
      ["Posso giocare ai giochi io con gli amici?", "Sì. Crea una stanza di gruppo in Goo Squad e manda il link agli amici: scegli quanti siete e giocate in squadre da due."],
      ["Questi giochi io sono gratis?", "Sì. Sono tutti gratis nel browser, senza download e senza account."],
      ["Posso giocare ai giochi io sul telefono?", "Sì. Sullo schermo touch guidi trascinando il dito, sul computer con il mouse o le frecce."],
    ],
    breadcrumb: "Percorso di navigazione",
  },
  pl: {
    nav: "Gry io",
    title: "Gry io za darmo online",
    description: "Darmowe gry io w przeglądarce: wejdź do pokoju na żywo, zajmuj teren ze swoją drużyną i przetrwaj dłużej niż wszyscy. Bez pobierania i rejestracji, na telefonie i komputerze.",
    h1: "Gry io",
    intro: "Wejdź do pokoju na żywo z innymi graczami, zajmij jak najwięcej mapy i spróbuj utrzymać się na szczycie: darmowe gry io prosto w przeglądarce.",
    play: "Graj w Goo Squad",
    gamesH2: "Gry io do zagrania od razu",
    gamesText: "Gra io w zajmowanie terenu dla 16 osób w parach: wyjdź ze swojego terenu, narysuj linię z gluta i wróć, żeby zająć matę, rozpłaszczając linie rywali i wskrzeszając partnera.",
    moreH2: "Więcej gier online dla wielu osób",
    moreText: "Jeśli lubisz gry io, spróbuj tych pokoi do 8 osób: wyścig po dachach, wyścig driftu, impreza minigolfowa, gra imprezowa w kooperacji i gra w rysowanie.",
    guidesH2: "Poradniki do gier io",
    tipsH2: "Jak grać lepiej w gry io",
    tips: [
      "Zacznij od małych pętli blisko swojego terenu: krótka linia to mało czasu, żeby ktoś ją przeciął.",
      "Patrz na minimapę i wracaj do siebie, gdy tylko rywal skręci w stronę twojej linii.",
      "Poluj na linie, nie na graczy: rywal daleko od domu z długą linią to najłatwiejszy cel.",
      "Graj z partnerem: stykające się pętle łączą się, a po rozpłaszczeniu możecie się wskrzesić.",
    ],
    faqH2: "Gry io: pytania",
    faq: [
      ["Czym są gry io?", "To gry online w przeglądarce, w których wchodzisz do pokoju na żywo z wieloma graczami naraz, bez instalowania czegokolwiek. Nazwa pochodzi od adresów .io, których używały pierwsze z nich. Większość opanujesz w minutę: rośnij, zajmuj teren albo przetrwaj resztę."],
      ["Czy gram z prawdziwymi ludźmi?", "Tak. W Goo Squad wchodzisz do pokoju, w którym ktoś już gra; gdy brakuje ludzi, wolne miejsca zajmują gluty Hopsa, a nowa osoba przejmuje jednego z nich."],
      ["Czy mogę grać w gry io ze znajomymi?", "Tak. Utwórz pokój imprezowy w Goo Squad i wyślij znajomym link: wybierasz wielkość pokoju i gracie w parach."],
      ["Czy te gry io są darmowe?", "Tak. Wszystkie są darmowe w przeglądarce, bez pobierania i bez konta."],
      ["Czy mogę grać w gry io na telefonie?", "Tak. Na ekranie dotykowym kierujesz, przesuwając palcem, a na komputerze myszką albo strzałkami."],
    ],
    breadcrumb: "Ścieżka nawigacji",
  },
  nl: {
    nav: "io games",
    title: "io games: gratis online io spelletjes spelen",
    description: "Gratis io games in je browser: stap in een live kamer, verover gebied met je team en houd het langer vol dan iedereen. Zonder downloaden en zonder account, op telefoon en computer.",
    h1: "io games",
    intro: "Stap in een live kamer met andere spelers, pak zoveel mogelijk van de kaart en probeer bovenaan te blijven: gratis io games die je meteen in je browser speelt.",
    play: "Speel Goo Squad",
    gamesH2: "io games om nu te spelen",
    gamesText: "Een io-game om gebied te veroveren voor 16 in teams van twee: verlaat je gebied, trek een slijmlijn en kom terug om de mat te veroveren, terwijl je lijnen van rivalen plet en je partner redt.",
    moreH2: "Meer online spellen met veel spelers",
    moreText: "Hou je van io games, probeer dan deze kamers tot 8 spelers: een race over de daken, een driftrace, een minigolffeest, een coöp-partyspel en een tekenspel.",
    guidesH2: "Uitleg over io games",
    tipsH2: "Zo word je beter in io games",
    tips: [
      "Begin met kleine rondjes dicht bij je gebied: een korte lijn geeft anderen weinig tijd om hem door te snijden.",
      "Houd de minikaart in de gaten en ga terug zodra een rivaal naar je lijn draait.",
      "Jaag op lijnen, niet op spelers: een rivaal ver van huis met een lange lijn is het makkelijkste doelwit.",
      "Speel samen met je partner: rondjes die elkaar raken worden één, en jullie kunnen elkaar redden.",
    ],
    faqH2: "io games: vragen",
    faq: [
      ["Wat zijn io games?", "Online browserspellen waarin je met heel veel spelers tegelijk in een live kamer stapt, zonder iets te installeren. De naam komt van de .io-adressen van de eerste. De meeste leer je in een minuut: groeien, gebied veroveren of het langst overleven."],
      ["Speel ik tegen echte mensen?", "Ja. In Goo Squad kom je in een kamer waar al mensen spelen; zijn er te weinig, dan vullen de slijmpjes van Hops de lege plekken en neemt wie erbij komt er een over."],
      ["Kan ik io games met vrienden spelen?", "Ja. Maak in Goo Squad een feestkamer en stuur je vrienden de link: je kiest hoe groot de kamer is en jullie spelen in teams van twee."],
      ["Zijn deze io games gratis?", "Ja. Alles is gratis in je browser, zonder downloaden en zonder account."],
      ["Kan ik io games op mijn telefoon spelen?", "Ja. Op een touchscreen stuur je door te slepen, op de computer met de muis of de pijltjestoetsen."],
    ],
    breadcrumb: "Kruimelpad",
  },
  sv: {
    nav: "io-spel",
    title: "io-spel: spela gratis io games online",
    description: "Gratis io-spel i webbläsaren: hoppa in i ett liverum, ta mark med ditt lag och håll ut längre än alla andra. Utan nedladdning och konto, på mobil och dator.",
    h1: "io-spel",
    intro: "Hoppa in i ett liverum med andra spelare, ta så mycket av kartan du kan och försök hålla dig i toppen: gratis io games som du spelar direkt i webbläsaren.",
    play: "Spela Goo Squad",
    gamesH2: "io-spel att spela nu",
    gamesText: "Ett io-spel om att ta mark för 16 i lag om två: lämna ditt område, dra en slemlinje och kom tillbaka för att ta över mattan, medan du klafsar motståndarnas linjer och väcker din partner.",
    moreH2: "Fler onlinespel för många",
    moreText: "Gillar du io-spel, prova de här rummen för upp till 8: ett lopp över taken, ett driftrace, en minigolffest, ett sällskapsspel i samarbete och ett ritspel.",
    guidesH2: "Guider till io-spel",
    tipsH2: "Så blir du bättre på io-spel",
    tips: [
      "Börja med små varv nära ditt område: en kort linje ger andra lite tid att skära av den.",
      "Håll koll på minikartan och åk hem så fort en motståndare svänger mot din linje.",
      "Jaga linjer, inte spelare: en motståndare långt hemifrån med en lång linje är lättast att ta.",
      "Spela ihop med din partner: varv som möts blir ett, och ni kan väcka varandra.",
    ],
    faqH2: "io-spel: frågor",
    faq: [
      ["Vad är io-spel?", "Onlinespel i webbläsaren där du hoppar in i ett liverum med många spelare samtidigt, utan att installera något. Namnet kommer från .io-adresserna som de första använde. De flesta lär man sig på en minut: växa, ta mark eller överleva längst."],
      ["Spelar jag mot riktiga människor?", "Ja. I Goo Squad kommer du in i ett rum där andra redan spelar; saknas det folk fyller Hops slemklickar de tomma platserna, och den som kommer in tar över en av dem."],
      ["Kan jag spela io-spel med kompisar?", "Ja. Skapa ett festrum i Goo Squad och skicka länken till dina kompisar: du väljer hur stort rummet är och ni spelar i lag om två."],
      ["Är de här io-spelen gratis?", "Ja. Allt är gratis i webbläsaren, utan nedladdning och utan konto."],
      ["Kan jag spela io-spel i mobilen?", "Ja. På pekskärm styr du genom att dra med fingret, på datorn med musen eller piltangenterna."],
    ],
    breadcrumb: "Brödsmulor",
  },
  ja: {
    nav: "ioゲーム",
    title: "ioゲーム｜無料で遊べるオンラインioゲーム",
    description: "ブラウザで遊べる無料のioゲーム。ライブのルームに入り、チームで陣地を広げて最後まで生き残りましょう。ダウンロードも登録も不要、スマホでもパソコンでも。",
    h1: "ioゲーム",
    intro: "ほかのプレイヤーがいるライブのルームに入り、マップをできるだけ広く取ってトップを目指しましょう。ブラウザですぐに遊べる無料のioゲームです。",
    play: "グースクワッドで遊ぶ",
    gamesH2: "今すぐ遊べるioゲーム",
    gamesText: "2人1組、16人で遊ぶ陣取りioゲーム。陣地から出てスライムの線を引き、戻ってマットを広げます。ライバルの線をつぶし、相棒を復活させましょう。",
    moreH2: "大人数で遊べるオンラインゲーム",
    moreText: "ioゲームが好きなら、最大8人で遊べるこちらもどうぞ。屋上レース、ドリフトレース、ミニゴルフパーティー、協力パーティーゲーム、お絵かきゲームです。",
    guidesH2: "ioゲームの攻略ガイド",
    tipsH2: "ioゲームが上手くなるコツ",
    tips: [
      "最初は陣地の近くで小さく回りましょう。線が短ければ、切られる時間も短くなります。",
      "ミニマップを見て、ライバルが自分の線に向かってきたらすぐ陣地に戻りましょう。",
      "プレイヤーではなく線を狙いましょう。陣地から遠く、長い線を引いているライバルがいちばん狙い目です。",
      "相棒と一緒に動きましょう。触れ合った線はつながり、つぶされても助け合えます。",
    ],
    faqH2: "ioゲームのよくある質問",
    faq: [
      ["ioゲームとは何ですか？", "何もインストールせず、たくさんのプレイヤーと同時にライブのルームで遊ぶブラウザのオンラインゲームです。名前は、初期の作品が使っていた .io のアドレスから来ています。大きくなる、陣地を取る、最後まで生き残るなど、ルールはすぐ覚えられます。"],
      ["本物の人と対戦しますか？", "はい。グースクワッドでは、ほかの人がすでに遊んでいるルームに入ります。人が足りないときは空いた席をホップスのスライムが埋め、新しく来た人がその1つを引き継ぎます。"],
      ["友だちとioゲームで遊べますか？", "はい。グースクワッドでパーティールームを作り、友だちにリンクを送りましょう。ルームの人数を選び、2人1組で遊べます。"],
      ["このioゲームは無料ですか？", "はい。すべてブラウザで無料、ダウンロードもアカウントも不要です。"],
      ["スマホでioゲームを遊べますか？", "はい。タッチ画面では指でなぞって、パソコンではマウスか矢印キーで操作します。"],
    ],
    breadcrumb: "パンくずリスト",
  },
  ko: {
    nav: "io게임",
    title: "io게임: 무료 온라인 io 게임 하기",
    description: "브라우저에서 바로 하는 무료 io게임: 실시간 방에 들어가 팀과 함께 땅따먹기를 하고 끝까지 살아남으세요. 다운로드도 가입도 필요 없어요. 휴대폰과 컴퓨터에서.",
    h1: "io게임",
    intro: "다른 플레이어들이 있는 실시간 방에 들어가 맵을 최대한 넓게 차지하고 1위를 지켜 보세요. 브라우저에서 바로 하는 무료 io게임이에요.",
    play: "구 스쿼드 하기",
    gamesH2: "지금 바로 하는 io게임",
    gamesText: "2인 1팀으로 16명이 노는 땅따먹기 io게임: 내 땅에서 나가 슬라임 선을 긋고 돌아와 매트를 차지하고, 상대 선을 납작하게 만들고 짝꿍을 살려요.",
    moreH2: "여럿이 하는 온라인 게임 더 보기",
    moreText: "io게임을 좋아한다면 최대 8명이 함께하는 이 방들도 해 보세요: 옥상 레이스, 드리프트 레이스, 미니 골프 파티, 협동 파티 게임, 그림 맞히기 게임이에요.",
    guidesH2: "io게임 가이드",
    tipsH2: "io게임 잘하는 법",
    tips: [
      "처음엔 내 땅 가까이에서 작게 돌아요. 선이 짧으면 끊길 시간도 짧아요.",
      "미니맵을 보다가 상대가 내 선 쪽으로 방향을 틀면 바로 집으로 돌아가요.",
      "사람이 아니라 선을 노려요. 집에서 멀리 나와 선이 긴 상대가 가장 쉬운 목표예요.",
      "짝꿍과 함께 움직여요. 맞닿은 선은 이어지고, 납작해져도 서로 살릴 수 있어요.",
    ],
    faqH2: "io게임: 자주 묻는 질문",
    faq: [
      ["io게임이 뭔가요?", "아무것도 설치하지 않고 많은 플레이어와 동시에 실시간 방에서 하는 브라우저 온라인 게임이에요. 이름은 초기 게임들이 쓰던 .io 주소에서 왔어요. 커지기, 땅따먹기, 끝까지 살아남기처럼 금방 배울 수 있어요."],
      ["진짜 사람과 대결하나요?", "네. 구 스쿼드에서는 다른 사람들이 이미 하고 있는 방에 들어가요. 사람이 모자라면 홉스의 슬라임이 빈자리를 채우고, 새로 온 사람이 그중 하나를 이어받아요."],
      ["친구들과 io게임을 할 수 있나요?", "네. 구 스쿼드에서 파티 방을 만들고 친구에게 링크를 보내세요. 방 인원을 고르고 2인 1팀으로 놀 수 있어요."],
      ["이 io게임은 무료인가요?", "네. 모두 브라우저에서 무료이고, 다운로드도 계정도 필요 없어요."],
      ["휴대폰으로 io게임을 할 수 있나요?", "네. 터치 화면에서는 손가락으로 끌어서, 컴퓨터에서는 마우스나 방향키로 조종해요."],
    ],
    breadcrumb: "탐색 경로",
  },
};
