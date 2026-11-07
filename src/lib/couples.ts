import { games, type Game } from "./games";
import { localePath, locales, type Locale } from "./i18n";
import { isTableGame } from "@/games/shared/tableProtocol";

/**
 * "Games for couples": a collection that cuts across the categories (it does not move any game out of its own
 * category). Page: /couples-games/, /es/juegos-para-parejas/ …
 */
export const couplesSegment: Record<Locale, string> = {
  en: "couples-games",
  es: "juegos-para-parejas",
  pt: "jogos-para-casais",
  tr: "ciftler-icin-oyunlar",
  fr: "jeux-pour-couples",
  de: "spiele-fuer-paare",
};

export const couplesPath = (l: Locale) => localePath(l, `${couplesSegment[l]}/`);
export const couplesAlternates = Object.fromEntries(locales.map((l) => [l, couplesPath(l)])) as Record<Locale, string>;

/** Order of the language columns in `tag` below. */
const L = locales;
type Tag = [string, string, string, string, string, string];

type Group = { id: "talk" | "quick" | "evening" | "active"; ids: string[] };

/** The picks: games that are good with exactly two people and can be played online with a partner. */
export const couplesGroups: Group[] = [
  { id: "talk", ids: ["thisorthat","wouldyourather","knowme","hottakes","neverhaveiever","redgreen","lovelanguage","mostlikely","truthordare","fallinlove","deepquestions","firstdate","datenight","flirty","longdistance","memories"] },
  { id: "quick", ids: ["connect4", "tictactoe", "dotsandboxes", "hangman", "memory", "battleship"] },
  { id: "evening", ids: ["mancala", "backgammon", "cribbage", "chess", "ludo"] },
  { id: "active", ids: ["minigolf", "pingpong", "airhockey"] },
];

/** One line per game on why it works for two (en, es, pt, tr, fr, de). */
const tag: Record<string, Tag> = {
  connect4: [
    "Ten minutes, one clear goal, and plenty of chances for friendly trash talk.",
    "Diez minutos, un objetivo claro y mucho margen para picarse con cariño.",
    "Dez minutos, um objetivo claro e muita chance de provocação carinhosa.",
    "On dakika, net bir hedef ve bol bol tatlı sataşma fırsatı.",
    "Dix minutes, un but clair et de quoi se taquiner gentiment.",
    "Zehn Minuten, ein klares Ziel und viel Gelegenheit für liebevolles Sticheln.",
  ],
  tictactoe: [
    "The smallest game on the list: perfect for a quick round while you chat.",
    "El juego más pequeño de la lista: ideal para una partida rápida mientras charláis.",
    "O menor jogo da lista: perfeito para uma rodada rápida enquanto conversam.",
    "Listenin en küçük oyunu: sohbet ederken hızlı bir tur için ideal.",
    "Le plus petit jeu de la liste : parfait pour une partie rapide en discutant.",
    "Das kleinste Spiel der Liste: ideal für eine schnelle Runde nebenbei.",
  ],
  dotsandboxes: [
    "Take turns drawing lines and steal each other's boxes. Simple to learn, sneaky to win.",
    "Os turnáis para trazar líneas y os robáis las cajas. Fácil de aprender, difícil de ganar.",
    "Revezem para traçar linhas e roubar as caixas um do outro. Fácil de aprender, difícil de vencer.",
    "Sırayla çizgi çekin, birbirinizin kutularını kapın. Öğrenmesi kolay, kazanması kurnazlık ister.",
    "Tracez des traits à tour de rôle et volez-vous les carrés. Simple à apprendre, malin à gagner.",
    "Abwechselnd Linien ziehen und sich gegenseitig Kästchen wegschnappen. Leicht zu lernen, knifflig zu gewinnen.",
  ],
  hangman: [
    "One of you sets the word, the other guesses. Pick a word only the two of you would know.",
    "Uno elige la palabra y el otro adivina. Elige una que solo conozcáis vosotros dos.",
    "Um escolhe a palavra e o outro adivinha. Escolha uma que só vocês dois conheçam.",
    "Biriniz kelimeyi seçer, diğeriniz tahmin eder. Sadece ikinizin bileceği bir kelime seçin.",
    "L'un choisit le mot, l'autre devine. Choisissez un mot que vous seuls connaissez.",
    "Einer denkt sich das Wort aus, der andere rät. Nehmt ein Wort, das nur ihr beide kennt.",
  ],
  memory: [
    "Flip cards and find the pairs. A gentle one for finding out who remembers more.",
    "Da la vuelta a las cartas y encuentra las parejas. Suave y divertido para ver quién recuerda más.",
    "Vire as cartas e encontre os pares. Leve e divertido para ver quem lembra mais.",
    "Kartları çevirip eşleri bulun. Kimin daha çok hatırladığını görmek için rahat bir oyun.",
    "Retournez les cartes et trouvez les paires. Tout en douceur pour voir qui a la meilleure mémoire.",
    "Karten aufdecken und Paare finden. Entspannt, um zu sehen, wer sich mehr merkt.",
  ],
  battleship: [
    "Hide your fleet and hunt for theirs. Every guess is a small gamble you can tease each other about.",
    "Esconde tu flota y busca la suya. Cada tiro es una pequeña apuesta para picaros.",
    "Esconda sua frota e procure a do outro. Cada palpite é uma aposta para provocar o parceiro.",
    "Filonu saklayın, onunkini arayın. Her tahmin birbirinize takılmak için küçük bir kumar.",
    "Cachez votre flotte et traquez la sienne. Chaque tir est un petit pari à se chambrer.",
    "Versteckt eure Flotte und jagt die des anderen. Jeder Schuss ist ein kleines Spiel zum Necken.",
  ],
  mancala: [
    "Slow, calm and thoughtful. Easy to learn in a minute, deep enough for a whole evening.",
    "Tranquilo y pensado. Se aprende en un minuto y da para toda una velada.",
    "Calmo e pensado. Aprende-se em um minuto e rende uma noite inteira.",
    "Sakin ve düşünceli. Bir dakikada öğrenilir, koca bir akşama yeter.",
    "Calme et réfléchi. Une minute pour apprendre, de quoi tenir toute une soirée.",
    "Ruhig und durchdacht. In einer Minute gelernt, tief genug für einen ganzen Abend.",
  ],
  backgammon: [
    "Luck and strategy in one: the dice keep it friendly, the choices keep it interesting.",
    "Suerte y estrategia: los dados lo mantienen amistoso y las decisiones, interesante.",
    "Sorte e estratégia: os dados mantêm tudo leve e as escolhas deixam interessante.",
    "Şans ve strateji bir arada: zarlar işi samimi, seçimler ilginç tutar.",
    "Chance et stratégie : les dés gardent l'ambiance légère, les choix la rendent intéressante.",
    "Glück und Strategie: Die Würfel halten es locker, die Entscheidungen spannend.",
  ],
  thisorthat: [
    "Pick your favourite, guess your partner's, and find out how well you know each other.",
    "Elige tu favorito, adivina el de tu pareja y descubre cuánto se conocen.",
    "Escolha seu favorito, adivinhe o do seu par e descubra o quanto vocês se conhecem.",
    "Favorini seç, partnerinin seçimini tahmin et ve birbirinizi ne kadar tanıdığınızı keşfet.",
    "Choisissez votre préféré, devinez celui de l'autre et découvrez à quel point vous vous connaissez.",
    "Wähle deinen Favoriten, rate den deines Partners und finde heraus, wie gut ihr euch kennt.",
  ],
  cribbage: [
    "A classic made for two players. Count your hand, peg your points, and race to 121.",
    "Un clásico hecho para dos jugadores. Cuenta tu mano, suma puntos y corre hasta 121.",
    "Um clássico feito para dois jogadores. Conte sua mão, marque pontos e corra até 121.",
    "İki kişi için yapılmış bir klasik. Elinizi sayın, puan toplayın, 121'e koşun.",
    "Un classique pensé pour deux joueurs. Comptez votre main, marquez et filez vers 121.",
    "Ein Klassiker für zwei Spieler. Hand zählen, Punkte setzen und um die 121 wetteifern.",
  ],
  chess: [
    "The classic for two. Pick a relaxed time control and keep it friendly.",
    "El clásico para dos. Elige un ritmo tranquilo y mantenedlo amistoso.",
    "O clássico para dois. Escolha um tempo tranquilo e mantenham o clima leve.",
    "İki kişilik klasik. Rahat bir süre seçin ve keyfini çıkarın.",
    "Le classique à deux. Choisissez une cadence détendue et gardez l'esprit léger.",
    "Der Klassiker für zwei. Wählt eine entspannte Bedenkzeit und bleibt locker.",
  ],
  ludo: [
    "Race your tokens home and send your partner's back to the start. Chaos with a smile.",
    "Lleva tus fichas a casa y manda las de tu pareja al inicio. Caos con sonrisa.",
    "Leve suas peças para casa e mande as do parceiro de volta ao início. Caos com sorriso.",
    "Taşlarınızı eve götürün, eşinizinkini başa gönderin. Gülümseten bir kaos.",
    "Ramenez vos pions à la maison et renvoyez ceux de votre partenaire au départ. Du chaos avec le sourire.",
    "Bringt eure Figuren nach Hause und schickt die des anderen zurück. Chaos mit einem Lächeln.",
  ],
  minigolf: [
    "Nine holes, one putt at a time. Race each other and see who finishes more holes.",
    "Nueve hoyos, un golpe a la vez. Competid y ved quién termina más hoyos.",
    "Nove buracos, uma tacada de cada vez. Disputem e vejam quem termina mais buracos.",
    "Dokuz delik, her seferinde bir vuruş. Yarışın, kim daha çok delik bitirecek görün.",
    "Neuf trous, un coup à la fois. Faites la course et voyez qui finit le plus de trous.",
    "Neun Löcher, Schlag für Schlag. Wetteifert, wer mehr Löcher schafft.",
  ],
  pingpong: [
    "A live match in real time. Quick rallies, big comebacks and a lot of laughing.",
    "Un partido en directo y en tiempo real. Intercambios rápidos, remontadas y muchas risas.",
    "Uma partida ao vivo em tempo real. Trocas rápidas, viradas e muitas risadas.",
    "Gerçek zamanlı canlı maç. Hızlı toplar, büyük geri dönüşler ve bol kahkaha.",
    "Un match en direct, en temps réel. Échanges rapides, remontadas et beaucoup de rires.",
    "Ein Live-Match in Echtzeit. Schnelle Ballwechsel, Aufholjagden und viel Gelächter.",
  ],
  airhockey: [
    "Fast and noisy in the best way. Perfect when you want something more lively.",
    "Rápido y ruidoso, para bien. Perfecto cuando quieres algo más animado.",
    "Rápido e barulhento, no melhor sentido. Perfeito quando quer algo mais animado.",
    "Hızlı ve en güzel anlamda gürültülü. Daha hareketli bir şey istediğinizde ideal.",
    "Rapide et bruyant, dans le bon sens. Parfait quand on veut quelque chose de plus vif.",
    "Schnell und laut im besten Sinne. Perfekt, wenn es lebhafter sein darf.",
  ],
};

export type CouplesWords = {
  h1: string;
  title: string;
  description: string;
  intro: string;
  breadcrumb: string;
  nav: string;
  groups: Record<Group["id"], { title: string; text: string }>;
  online: string;
  howTitle: string;
  how: string[];
  playNow: string;
  guidesH2: string;
  faqH2: string;
  moreH2: string;
  moreLead: string;
  faq: [string, string][];
};

export const couplesWords: Record<Locale, CouplesWords> = {
  en: {
    h1: "Free Online Games for Couples",
    title: "Free Online Games for Couples, Play Together",
    description:
      "Free online games for couples: question games like Would You Rather, How Well Do You Know Me and 36 Questions, plus 2 player classics, even long distance. No download, no sign-up.",
    intro:
      "The best online games for couples are simple two-player games you can start in seconds: **4 in a Row, Dots and Boxes, Mancala, Mini Golf and Ping Pong** all work well. On GameLake they're free, run in your browser on any phone or computer, and have online tables, so you can play together on the same couch or from different countries.",
    breadcrumb: "Breadcrumb",
    nav: "Couples games",
    groups: {
      talk: { title: "Question games for couples", text: "Would you rather, how well do you know me, 36 questions and more. Read, answer, guess each other, and talk." },
      quick: { title: "Quick games for two", text: "Five to ten minutes, easy to learn. Good for a break or while you talk." },
      evening: { title: "Games for a long evening", text: "A little more to think about. Settle in and play a few rounds." },
      active: { title: "Lively and competitive", text: "Real-time and skill games when you want some energy." },
    },
    online: "Online",
    howTitle: "How to play together online",
    how: [
      "Open any game below and choose Online.",
      "Create a table and send your partner the link or the 6-letter code.",
      "They open it on their phone or computer and join straight away. No account needed.",
    ],
    playNow: "Play",
    guidesH2: "Guides to win more often",
    faqH2: "Frequently asked questions",
    moreH2: "Browse by category",
    moreLead: "Every game also has its own category page.",
    faq: [
      ["What are the best online games for couples?", "Easy two-player games work best: 4 in a Row, Dots and Boxes, Mancala, Mini Golf, Ping Pong and Backgammon. They take a minute to learn, so you spend your time playing rather than reading rules."],
      ["Can we play long distance?", "Yes. Choose Online in any game, create a table and send your partner the link or the 6-letter code. You can play from different cities or countries, on a phone or a computer."],
      ["Do we both need an account?", "No. Both of you can play as guests. An account only keeps your scores and progress safe across devices."],
      ["Are these games free?", "Yes. Every game on GameLake is free, with no download and no sign-up."],
      ["Which game is best for a first date night?", "Start with something light, like 4 in a Row or Dots and Boxes, then move on to Mini Golf or Ping Pong once you're warmed up. Short games make it easy to switch whenever you like."],
    ],
  },
  es: {
    h1: "Juegos online gratis para parejas",
    title: "Juegos para parejas online gratis, jugad juntos",
    description:
      "Juegos online gratis para parejas: juegos de preguntas como ¿Qué prefieres? y ¿Cuánto me conoces?, más clásicos para dos, también a distancia. Sin descargas ni registro.",
    intro:
      "Los mejores juegos online para parejas son los de dos jugadores que se empiezan en segundos: **4 en raya, Timbiriche, Mancala, Minigolf y Ping Pong** funcionan muy bien. En GameLake son gratis, se juegan en el navegador desde cualquier móvil u ordenador y tienen mesas online, así que podéis jugar en el mismo sofá o desde países distintos.",
    breadcrumb: "Ruta de navegación",
    nav: "Juegos para parejas",
    groups: {
      talk: { title: "Juegos de preguntas para parejas", text: "¿Qué prefieres?, ¿cuánto me conoces?, 36 preguntas y más. Leed, responded, adivinad al otro y hablad." },
      quick: { title: "Juegos rápidos para dos", text: "De cinco a diez minutos y fáciles de aprender. Ideales para una pausa o para charlar." },
      evening: { title: "Juegos para una noche larga", text: "Algo más de reflexión. Acomodaos y jugad varias partidas." },
      active: { title: "Animados y competitivos", text: "Juegos en tiempo real y de habilidad cuando queréis energía." },
    },
    online: "Online",
    howTitle: "Cómo jugar juntos online",
    how: [
      "Abre cualquiera de los juegos de abajo y elige Online.",
      "Crea una mesa y envía a tu pareja el enlace o el código de 6 letras.",
      "Lo abre en su móvil u ordenador y entra al instante. No hace falta cuenta.",
    ],
    playNow: "Jugar",
    guidesH2: "Guías para ganar más",
    faqH2: "Preguntas frecuentes",
    moreH2: "Explora por categoría",
    moreLead: "Cada juego también tiene su página de categoría.",
    faq: [
      ["¿Cuáles son los mejores juegos online para parejas?", "Los juegos sencillos para dos funcionan mejor: 4 en raya, Timbiriche, Mancala, Minigolf, Ping Pong y Backgammon. Se aprenden en un minuto, así que dedicáis el tiempo a jugar y no a leer reglas."],
      ["¿Podemos jugar a distancia?", "Sí. Elige Online en cualquier juego, crea una mesa y envía a tu pareja el enlace o el código de 6 letras. Podéis jugar desde ciudades o países distintos, en móvil o en ordenador."],
      ["¿Necesitamos los dos una cuenta?", "No. Los dos podéis jugar como invitados. La cuenta solo guarda tus puntuaciones y tu progreso entre dispositivos."],
      ["¿Son gratis estos juegos?", "Sí. Todos los juegos de GameLake son gratis, sin descargas ni registro."],
      ["¿Qué juego va mejor para una primera cita en casa?", "Empezad con algo ligero, como 4 en raya o Timbiriche, y pasad al Minigolf o al Ping Pong cuando ya estéis en ambiente. Las partidas cortas permiten cambiar cuando queráis."],
    ],
  },
  pt: {
    h1: "Jogos online grátis para casais",
    title: "Jogos para casais online grátis, joguem juntos",
    description:
      "Jogos online grátis para casais: jogos de perguntas como Você Prefere e O Quanto Você Me Conhece, mais clássicos para dois, mesmo à distância. Sem download e sem cadastro.",
    intro:
      "Os melhores jogos online para casais são os de dois jogadores que começam em segundos: **4 em Linha, Jogo dos Pontinhos, Mancala, Mini Golf e Ping Pong** funcionam muito bem. No GameLake são grátis, rodam no navegador em qualquer celular ou computador e têm mesas online, então vocês podem jogar no mesmo sofá ou de países diferentes.",
    breadcrumb: "Navegação",
    nav: "Jogos para casais",
    groups: {
      talk: { title: "Jogos de perguntas para casais", text: "Você prefere, o quanto você me conhece, 36 perguntas e mais. Leiam, respondam, adivinhem um ao outro e conversem." },
      quick: { title: "Jogos rápidos para dois", text: "De cinco a dez minutos e fáceis de aprender. Ótimos para uma pausa ou para conversar." },
      evening: { title: "Jogos para uma noite longa", text: "Um pouco mais para pensar. Acomodem-se e joguem várias partidas." },
      active: { title: "Animados e competitivos", text: "Jogos em tempo real e de habilidade quando querem energia." },
    },
    online: "Online",
    howTitle: "Como jogar juntos online",
    how: [
      "Abra qualquer jogo abaixo e escolha Online.",
      "Crie uma mesa e envie ao seu parceiro o link ou o código de 6 letras.",
      "Ele abre no celular ou computador e entra na hora. Não precisa de conta.",
    ],
    playNow: "Jogar",
    guidesH2: "Guias para ganhar mais",
    faqH2: "Perguntas frequentes",
    moreH2: "Explore por categoria",
    moreLead: "Cada jogo também tem sua página de categoria.",
    faq: [
      ["Quais são os melhores jogos online para casais?", "Jogos simples para dois funcionam melhor: 4 em Linha, Jogo dos Pontinhos, Mancala, Mini Golf, Ping Pong e Gamão. Aprende-se em um minuto, então o tempo vai para o jogo e não para as regras."],
      ["Dá para jogar à distância?", "Dá. Escolha Online em qualquer jogo, crie uma mesa e envie ao seu parceiro o link ou o código de 6 letras. Vocês podem jogar de cidades ou países diferentes, no celular ou no computador."],
      ["Os dois precisam de conta?", "Não. Os dois podem jogar como convidados. A conta só guarda suas pontuações e seu progresso entre dispositivos."],
      ["Esses jogos são grátis?", "Sim. Todos os jogos do GameLake são grátis, sem download e sem cadastro."],
      ["Qual jogo é melhor para um primeiro encontro em casa?", "Comecem com algo leve, como 4 em Linha ou Jogo dos Pontinhos, e passem para o Mini Golf ou o Ping Pong quando já estiverem à vontade. Partidas curtas deixam trocar de jogo quando quiserem."],
    ],
  },
  tr: {
    h1: "Çiftler İçin Ücretsiz Online Oyunlar",
    title: "Çiftler İçin Ücretsiz Online Oyunlar, Birlikte Oynayın",
    description:
      "Çiftler için ücretsiz online oyunlar: Hangisini Seçerdin ve Beni Ne Kadar Tanıyorsun gibi soru oyunları ve iki kişilik klasikler, uzak mesafeden bile. İndirme ve üyelik yok.",
    intro:
      "Çiftler için en iyi online oyunlar saniyeler içinde başlayan iki kişilik oyunlardır: **4 Taş, Kutu Kapmaca, Mangala, Mini Golf ve Masa Tenisi** çok iyi çalışır. GameLake'te hepsi ücretsizdir, her telefonda ve bilgisayarda tarayıcıda açılır ve online masalar vardır; aynı koltukta ya da farklı ülkelerden birlikte oynayabilirsiniz.",
    breadcrumb: "Gezinti yolu",
    nav: "Çiftler için oyunlar",
    groups: {
      talk: { title: "Çiftler için soru oyunları", text: "Hangisini seçerdin, beni ne kadar tanıyorsun, 36 soru ve fazlası. Okuyun, cevaplayın, birbirinizi tahmin edin, sohbet edin." },
      quick: { title: "İki kişilik hızlı oyunlar", text: "Beş-on dakika sürer, öğrenmesi kolaydır. Mola için ya da sohbet ederken iyi gider." },
      evening: { title: "Uzun akşamlar için oyunlar", text: "Biraz daha düşünmek gerekir. Yerleşin ve birkaç tur oynayın." },
      active: { title: "Hareketli ve rekabetçi", text: "Enerji istediğinizde gerçek zamanlı ve beceri oyunları." },
    },
    online: "Online",
    howTitle: "Online birlikte nasıl oynanır",
    how: [
      "Aşağıdaki oyunlardan birini açın ve Online'ı seçin.",
      "Bir masa kurun ve eşinize bağlantıyı ya da 6 harfli kodu gönderin.",
      "Telefonunda veya bilgisayarında açıp hemen katılır. Hesap gerekmez.",
    ],
    playNow: "Oyna",
    guidesH2: "Daha çok kazanmak için rehberler",
    faqH2: "Sık sorulan sorular",
    moreH2: "Kategoriye göre keşfedin",
    moreLead: "Her oyunun kendi kategori sayfası da var.",
    faq: [
      ["Çiftler için en iyi online oyunlar hangileri?", "Kolay iki kişilik oyunlar en iyisidir: 4 Taş, Kutu Kapmaca, Mangala, Mini Golf, Masa Tenisi ve Tavla. Bir dakikada öğrenilir, böylece zamanınızı kural okumaya değil oynamaya harcarsınız."],
      ["Uzak mesafeden oynayabilir miyiz?", "Evet. Herhangi bir oyunda Online'ı seçin, bir masa kurun ve eşinize bağlantıyı ya da 6 harfli kodu gönderin. Farklı şehirlerden veya ülkelerden, telefon ya da bilgisayarla oynayabilirsiniz."],
      ["İkimizin de hesabı olmalı mı?", "Hayır. İkiniz de misafir olarak oynayabilirsiniz. Hesap yalnızca puanlarınızı ve ilerlemenizi cihazlar arasında saklar."],
      ["Bu oyunlar ücretsiz mi?", "Evet. GameLake'teki tüm oyunlar ücretsizdir; indirme ve üyelik gerekmez."],
      ["İlk buluşma gecesi için en iyi oyun hangisi?", "4 Taş veya Kutu Kapmaca gibi hafif bir oyunla başlayın, ısındıktan sonra Mini Golf'e ya da Masa Tenisi'a geçin. Kısa oyunlar istediğiniz an değiştirmeyi kolaylaştırır."],
    ],
  },
  fr: {
    h1: "Jeux en ligne gratuits pour couples",
    title: "Jeux pour couples en ligne gratuits, jouez ensemble",
    description:
      "Jeux en ligne gratuits pour couples : jeux de questions comme Tu préfères et Me connais-tu bien, plus des classiques à deux, même à distance. Sans téléchargement ni inscription.",
    intro:
      "Les meilleurs jeux en ligne pour couples sont des jeux à deux qui se lancent en quelques secondes : **4 en ligne, Pipopipette, Mancala, Mini-golf et Ping-pong** fonctionnent très bien. Sur GameLake, ils sont gratuits, se jouent dans le navigateur sur n'importe quel téléphone ou ordinateur et ont des tables en ligne : vous pouvez jouer sur le même canapé ou depuis deux pays différents.",
    breadcrumb: "Fil d'Ariane",
    nav: "Jeux pour couples",
    groups: {
      talk: { title: "Jeux de questions pour couples", text: "Tu préfères, me connais-tu bien, 36 questions et plus. Lisez, répondez, devinez-vous et discutez." },
      quick: { title: "Jeux rapides à deux", text: "Cinq à dix minutes, faciles à apprendre. Parfaits pour une pause ou en discutant." },
      evening: { title: "Jeux pour une longue soirée", text: "Un peu plus de réflexion. Installez-vous et enchaînez quelques parties." },
      active: { title: "Dynamiques et compétitifs", text: "Jeux en temps réel et d'adresse quand vous voulez de l'énergie." },
    },
    online: "En ligne",
    howTitle: "Comment jouer ensemble en ligne",
    how: [
      "Ouvrez l'un des jeux ci-dessous et choisissez En ligne.",
      "Créez une table et envoyez à votre partenaire le lien ou le code à 6 lettres.",
      "Il l'ouvre sur son téléphone ou son ordinateur et rejoint aussitôt. Aucun compte requis.",
    ],
    playNow: "Jouer",
    guidesH2: "Guides pour gagner plus souvent",
    faqH2: "Questions fréquentes",
    moreH2: "Parcourir par catégorie",
    moreLead: "Chaque jeu a aussi sa page de catégorie.",
    faq: [
      ["Quels sont les meilleurs jeux en ligne pour couples ?", "Les jeux simples à deux marchent le mieux : 4 en ligne, Pipopipette, Mancala, Mini-golf, Ping-pong et Backgammon. On les apprend en une minute, donc vous jouez au lieu de lire les règles."],
      ["Peut-on jouer à distance ?", "Oui. Choisissez En ligne dans n'importe quel jeu, créez une table et envoyez à votre partenaire le lien ou le code à 6 lettres. Vous pouvez jouer depuis des villes ou des pays différents, sur téléphone ou ordinateur."],
      ["Faut-il un compte pour chacun ?", "Non. Vous pouvez jouer tous les deux en invités. Un compte sert seulement à garder vos scores et votre progression d'un appareil à l'autre."],
      ["Ces jeux sont-ils gratuits ?", "Oui. Tous les jeux de GameLake sont gratuits, sans téléchargement ni inscription."],
      ["Quel jeu pour une première soirée à deux ?", "Commencez par quelque chose de léger, comme 4 en ligne ou le Pipopipette, puis passez au Mini-golf ou au Ping-pong une fois détendus. Les parties courtes permettent de changer quand vous voulez."],
    ],
  },
  de: {
    h1: "Kostenlose Online-Spiele für Paare",
    title: "Kostenlose Online-Spiele für Paare, spielt gemeinsam",
    description:
      "Kostenlose Online-Spiele für Paare: Fragespiele wie Würdest du eher und Wie gut kennst du mich, dazu Zwei-Spieler-Klassiker, auch auf Distanz. Ohne Download und Anmeldung.",
    intro:
      "Die besten Online-Spiele für Paare sind einfache Spiele für zwei, die in Sekunden starten: **Vier in einer Reihe, Käsekästchen, Kalaha, Minigolf und Ping Pong** funktionieren sehr gut. Bei GameLake sind sie kostenlos, laufen im Browser auf jedem Handy und Computer und haben Online-Tische, ihr könnt also auf demselben Sofa oder aus verschiedenen Ländern spielen.",
    breadcrumb: "Brotkrümelnavigation",
    nav: "Spiele für Paare",
    groups: {
      talk: { title: "Fragespiele für Paare", text: "Würdest du eher, wie gut kennst du mich, 36 Fragen und mehr. Lesen, antworten, einander erraten und reden." },
      quick: { title: "Schnelle Spiele für zwei", text: "Fünf bis zehn Minuten, leicht zu lernen. Gut für eine Pause oder nebenbei." },
      evening: { title: "Spiele für einen langen Abend", text: "Etwas mehr zum Nachdenken. Macht es euch bequem und spielt ein paar Runden." },
      active: { title: "Lebhaft und kompetitiv", text: "Echtzeit- und Geschicklichkeitsspiele, wenn ihr Energie wollt." },
    },
    online: "Online",
    howTitle: "So spielt ihr online zusammen",
    how: [
      "Öffne eines der Spiele unten und wähle Online.",
      "Erstelle einen Tisch und schicke deinem Partner den Link oder den 6-stelligen Buchstabencode.",
      "Er öffnet ihn auf Handy oder Computer und ist sofort dabei. Kein Konto nötig.",
    ],
    playNow: "Spielen",
    guidesH2: "Anleitungen, um öfter zu gewinnen",
    faqH2: "Häufige Fragen",
    moreH2: "Nach Kategorie stöbern",
    moreLead: "Jedes Spiel hat auch seine eigene Kategorieseite.",
    faq: [
      ["Welche Online-Spiele sind am besten für Paare?", "Einfache Spiele für zwei funktionieren am besten: Vier in einer Reihe, Käsekästchen, Kalaha, Minigolf, Ping Pong und Backgammon. Sie sind in einer Minute gelernt, ihr spielt also, statt Regeln zu lesen."],
      ["Können wir auch auf Distanz spielen?", "Ja. Wähle in einem Spiel Online, erstelle einen Tisch und schicke deinem Partner den Link oder den 6-stelligen Buchstabencode. Ihr könnt aus verschiedenen Städten oder Ländern spielen, am Handy oder am Computer."],
      ["Brauchen wir beide ein Konto?", "Nein. Ihr könnt beide als Gast spielen. Ein Konto sichert nur eure Punkte und euren Fortschritt geräteübergreifend."],
      ["Sind diese Spiele kostenlos?", "Ja. Alle Spiele bei GameLake sind kostenlos, ohne Download und ohne Anmeldung."],
      ["Welches Spiel passt zum ersten gemeinsamen Spieleabend?", "Startet mit etwas Leichtem wie Vier in einer Reihe oder Käsekästchen und wechselt zu Minigolf oder Ping Pong, wenn ihr warm seid. Kurze Partien machen es leicht, jederzeit das Spiel zu wechseln."],
    ],
  },
};

export function couplesGames(ids: string[]): Game[] {
  return ids.flatMap((id) => games.filter((g) => g.id === id));
}

export const couplesTag = (id: string, locale: Locale): string => tag[id]?.[L.indexOf(locale)] ?? games.find((g) => g.id === id)?.blurb[locale] ?? "";
export const couplesOnline = (g: Game) => isTableGame(g.id);
export const couplesAll = (): Game[] => couplesGames(couplesGroups.flatMap((g) => g.ids));

/** Labels of the colour-look switch on the couples page (en, es, pt, tr, fr, de). */
export const moodWords: Record<Locale, { group: string; playful: string; soft: string; cta: string; how: string; hops: string }> = {
  en: { group: "Colour look", playful: "Playful", soft: "Soft", cta: "Play together", how: "How it works", hops: "Hops the turtle in a cupid look" },
  es: { group: "Estilo de color", playful: "Divertido", soft: "Suave", cta: "Jugar juntos", how: "Cómo funciona", hops: "Hops la tortuga con look de cupido" },
  pt: { group: "Estilo de cor", playful: "Divertido", soft: "Suave", cta: "Jogar juntos", how: "Como funciona", hops: "Hops, a tartaruga, com visual de cupido" },
  tr: { group: "Renk stili", playful: "Neşeli", soft: "Yumuşak", cta: "Birlikte oyna", how: "Nasıl çalışır", hops: "Kupid görünümlü kaplumbağa Hops" },
  fr: { group: "Style de couleur", playful: "Ludique", soft: "Doux", cta: "Jouer ensemble", how: "Comment ça marche", hops: "Hops la tortue en look de cupidon" },
  de: { group: "Farbstil", playful: "Verspielt", soft: "Sanft", cta: "Zusammen spielen", how: "So funktioniert's", hops: "Schildkröte Hops im Amor-Look" },
};
