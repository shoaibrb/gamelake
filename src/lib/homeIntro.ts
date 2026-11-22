import type { Locale } from "./i18n";

/**
 * The home page's heading and the short "About GameLake" text at its foot (23 Nov 2026, AdSense prep):
 * the h1 says what the site is in the words people search for (the slogan "Come play by the lake." stays in
 * the hero, the app splash and the mails), and the text gives the home page a few lines of real description.
 * `n` = the number of games on the site.
 */
export const homeIntro: Record<Locale, { h1: string; title: string; text: (n: number) => string }> = {
  en: {
    h1: "Free online games to play alone or with friends",
    title: "About GameLake",
    text: (n) =>
      `GameLake is a free games site with ${n} games that run in your browser on phone, tablet and computer, with nothing to install. Play card games, board games, puzzles, word games and arcade games against Hops, play a friend online with a link, or take on the daily puzzles that are the same for everyone. Every game has its rules, tips and answers to common questions on its page, and our guides explain the strategy.`,
  },
  es: {
    h1: "Juegos online gratis para jugar solo o con amigos",
    title: "Sobre GameLake",
    text: (n) =>
      `GameLake es una web de juegos gratis con ${n} juegos que funcionan en el navegador del móvil, la tablet o el ordenador, sin instalar nada. Juega a cartas, juegos de mesa, puzles, juegos de palabras y arcade contra Hops, reta a un amigo online con un enlace o resuelve los puzles diarios, iguales para todos. Cada juego tiene en su página las reglas, consejos y respuestas a las dudas más comunes, y nuestras guías explican la estrategia.`,
  },
  pt: {
    h1: "Jogos online grátis para jogar sozinho ou com amigos",
    title: "Sobre o GameLake",
    text: (n) =>
      `O GameLake é um site de jogos grátis com ${n} jogos que rodam no navegador do celular, tablet ou computador, sem instalar nada. Jogue cartas, jogos de tabuleiro, quebra-cabeças, jogos de palavras e jogos de arcade contra o Hops, desafie um amigo online com um link ou encare os desafios diários, iguais para todos. Cada jogo traz na sua página as regras, dicas e respostas às dúvidas mais comuns, e nossos guias explicam a estratégia.`,
  },
  tr: {
    h1: "Tek başına ya da arkadaşlarınla oynayabileceğin ücretsiz online oyunlar",
    title: "GameLake hakkında",
    text: (n) =>
      `GameLake, telefonda, tablette ve bilgisayarda tarayıcıda çalışan ${n} oyunluk ücretsiz bir oyun sitesi; hiçbir şey yüklemen gerekmez. Kart oyunları, masa oyunları, bulmacalar, kelime oyunları ve arcade oyunlarını Hops'a karşı oyna, bir bağlantıyla arkadaşınla online oyna ya da herkes için aynı olan günlük bulmacaları çöz. Her oyunun sayfasında kuralları, ipuçları ve sık sorulan soruların cevapları var; rehberlerimiz de stratejiyi anlatıyor.`,
  },
  fr: {
    h1: "Jeux en ligne gratuits, seul ou entre amis",
    title: "À propos de GameLake",
    text: (n) =>
      `GameLake est un site de jeux gratuits avec ${n} jeux qui tournent dans le navigateur du téléphone, de la tablette ou de l'ordinateur, sans rien installer. Jouez aux cartes, aux jeux de société, aux puzzles, aux jeux de mots et aux jeux d'arcade contre Hops, défiez un ami en ligne avec un lien ou relevez les défis du jour, les mêmes pour tout le monde. Chaque jeu présente sur sa page les règles, des conseils et les réponses aux questions courantes, et nos guides expliquent la stratégie.`,
  },
  de: {
    h1: "Kostenlose Online-Spiele für dich allein oder mit Freunden",
    title: "Über GameLake",
    text: (n) =>
      `GameLake ist eine kostenlose Spieleseite mit ${n} Spielen, die im Browser auf Handy, Tablet und Computer laufen, ganz ohne Installation. Spiel Kartenspiele, Brettspiele, Rätsel, Wortspiele und Arcade-Spiele gegen Hops, fordere einen Freund online per Link heraus oder löse die täglichen Rätsel, die für alle gleich sind. Auf jeder Spielseite findest du die Regeln, Tipps und Antworten auf häufige Fragen, und unsere Ratgeber erklären die Strategie.`,
  },
  pl: {
    h1: "Darmowe gry online do grania w pojedynkę lub ze znajomymi",
    title: "O GameLake",
    text: (n) =>
      `GameLake to darmowy serwis z grami: ${n} gier działa w przeglądarce na telefonie, tablecie i komputerze, bez instalowania czegokolwiek. Graj w gry karciane, planszowe, łamigłówki, gry słowne i zręcznościowe przeciwko Hopsowi, zmierz się ze znajomym online przez link albo rozwiąż codzienne zagadki, takie same dla wszystkich. Na stronie każdej gry znajdziesz zasady, wskazówki i odpowiedzi na częste pytania, a nasze poradniki tłumaczą strategię.`,
  },
  it: {
    h1: "Giochi online gratis da giocare da solo o con gli amici",
    title: "Cos'è GameLake",
    text: (n) =>
      `GameLake è un sito di giochi gratis con ${n} giochi che funzionano nel browser di telefono, tablet e computer, senza installare nulla. Gioca a carte, giochi da tavolo, puzzle, giochi di parole e giochi arcade contro Hops, sfida un amico online con un link o prova le sfide del giorno, uguali per tutti. Ogni gioco ha nella sua pagina le regole, i consigli e le risposte alle domande più comuni, e le nostre guide spiegano la strategia.`,
  },
  nl: {
    h1: "Gratis online spelletjes om alleen of met vrienden te spelen",
    title: "Over GameLake",
    text: (n) =>
      `GameLake is een gratis spelletjessite met ${n} spellen die in je browser werken op telefoon, tablet en computer, zonder iets te installeren. Speel kaartspellen, bordspellen, puzzels, woordspellen en arcadespellen tegen Hops, daag een vriend online uit met een link of los de dagelijkse puzzels op die voor iedereen hetzelfde zijn. Op de pagina van elk spel staan de regels, tips en antwoorden op veelgestelde vragen, en onze uitleg gaat dieper in op de strategie.`,
  },
  sv: {
    h1: "Gratis onlinespel att spela själv eller med vänner",
    title: "Om GameLake",
    text: (n) =>
      `GameLake är en gratis spelsajt med ${n} spel som fungerar i webbläsaren på mobil, surfplatta och dator, utan att du behöver installera något. Spela kortspel, brädspel, pussel, ordspel och arkadspel mot Hops, utmana en vän online med en länk eller lös de dagliga pusslen som är likadana för alla. På varje spels sida finns reglerna, tips och svar på vanliga frågor, och våra guider förklarar strategin.`,
  },
  ja: {
    h1: "ひとりでも友だちとでも遊べる無料オンラインゲーム",
    title: "GameLakeについて",
    text: (n) =>
      `GameLakeは、スマホ・タブレット・パソコンのブラウザで遊べる${n}本の無料ゲームサイトです。インストールは必要ありません。トランプ、ボードゲーム、パズル、ことばゲーム、アーケードゲームをHopsと対戦したり、リンクを送って友だちとオンラインで勝負したり、みんな同じ問題に挑む毎日のパズルを解いたりできます。各ゲームのページにはルール、コツ、よくある質問への答えがあり、攻略ガイドでは戦略をくわしく説明しています。`,
  },
  ko: {
    h1: "혼자서도 친구와도 즐기는 무료 온라인 게임",
    title: "GameLake 소개",
    text: (n) =>
      `GameLake는 휴대폰, 태블릿, 컴퓨터 브라우저에서 바로 즐기는 무료 게임 사이트예요. 게임 ${n}개를 설치 없이 할 수 있어요. 카드 게임, 보드게임, 퍼즐, 단어 게임, 아케이드 게임을 Hops와 겨루거나, 링크를 보내 친구와 온라인으로 대결하거나, 모두에게 같은 오늘의 퍼즐에 도전해 보세요. 게임마다 페이지에 규칙, 팁, 자주 묻는 질문의 답이 있고, 공략 가이드에서 전략을 자세히 알려 드려요.`,
  },
};
