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
  it: "giochi-per-coppie",
  pl: "gry-dla-par",
  nl: "spelletjes-voor-koppels",
  sv: "spel-for-par",
  ja: "couple-games",
  ko: "couples-games",
};

export const couplesPath = (l: Locale) => localePath(l, `${couplesSegment[l]}/`);
export const couplesAlternates = Object.fromEntries(locales.map((l) => [l, couplesPath(l)])) as Record<Locale, string>;

/** Order of the language columns in `tag` below. */
const L = locales;
type Tag = [string, string, string, string, string, string];

type Group = { id: "talk" | "quick" | "evening" | "active"; ids: string[] };

/** The picks: games that are good with exactly two people and can be played online with a partner. */
export const couplesGroups: Group[] = [
  { id: "talk", ids: ["compatibility", "thisorthat", "twentyone","wouldyourather","knowme","hottakes","neverhaveiever","redgreen","lovelanguage","mostlikely","truthordare","fallinlove","deepquestions","firstdate","datenight","flirty","longdistance","memories"] },
  { id: "quick", ids: ["lovetester", "mash", "fortune", "connect4", "tictactoe", "dotsandboxes", "hangman", "memory", "battleship"] },
  { id: "evening", ids: ["escaperoom", "twotruths", "coupleshow", "minddial", "drawtogether", "mancala", "backgammon", "cribbage", "chess", "ludo"] },
  { id: "active", ids: ["heartstring", "cindercove", "seesaw", "duet", "minigolf", "pingpong", "airhockey"] },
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
    "El juego más pequeño de la lista: ideal para una partida rápida mientras charlan.",
    "O menor jogo da lista: perfeito para uma rodada rápida enquanto conversam.",
    "Listenin en küçük oyunu: sohbet ederken hızlı bir tur için ideal.",
    "Le plus petit jeu de la liste : parfait pour une partie rapide en discutant.",
    "Das kleinste Spiel der Liste: ideal für eine schnelle Runde nebenbei.",
  ],
  dotsandboxes: [
    "Take turns drawing lines and steal each other's boxes. Simple to learn, sneaky to win.",
    "Se turnan para trazar líneas y se roban las cajas. Fácil de aprender, difícil de ganar.",
    "Revezem para traçar linhas e roubar as caixas um do outro. Fácil de aprender, difícil de vencer.",
    "Sırayla çizgi çekin, birbirinizin kutularını kapın. Öğrenmesi kolay, kazanması kurnazlık ister.",
    "Tracez des traits à tour de rôle et volez-vous les carrés. Simple à apprendre, plus rusé qu'il n'y paraît.",
    "Abwechselnd Linien ziehen und sich gegenseitig Kästchen wegschnappen. Leicht zu lernen, knifflig zu gewinnen.",
  ],
  hangman: [
    "One of you sets the word, the other guesses. Pick a word only the two of you would know.",
    "Uno elige la palabra y el otro la adivina. Elijan una que solo conozcan ustedes dos.",
    "Um escolhe a palavra e o outro adivinha. Escolha uma que só vocês dois conheçam.",
    "Biriniz kelimeyi seçer, diğeriniz tahmin eder. Sadece ikinizin bileceği bir kelime seçin.",
    "L'un choisit le mot, l'autre devine. Choisissez un mot que vous seuls connaissez.",
    "Einer denkt sich das Wort aus, der andere rät. Nehmt ein Wort, das nur ihr beide kennt.",
  ],
  memory: [
    "Flip cards and find the pairs. A gentle one for finding out who remembers more.",
    "Den la vuelta a las cartas y encuentren las parejas. Ligero y divertido para ver quién tiene mejor memoria.",
    "Vire as cartas e encontre os pares. Leve e divertido para ver quem lembra mais.",
    "Kartları çevirip eşleri bulun. Kimin daha çok hatırladığını görmek için rahat bir oyun.",
    "Retournez les cartes et trouvez les paires. Tout en douceur pour voir qui a la meilleure mémoire.",
    "Karten aufdecken und Paare finden. Ganz entspannt, und ihr seht, wer das bessere Gedächtnis hat.",
  ],
  battleship: [
    "Hide your fleet and hunt for theirs. Every guess is a small gamble you can tease each other about.",
    "Escondan sus flotas y busquen la del otro. Cada disparo es una pequeña apuesta con la que picarse.",
    "Esconda sua frota e cace a do outro. Cada palpite é uma chance de provocar seu par.",
    "Filonuzu saklayın, karşı tarafınkini avlayın. Her atış, birbirinize takılmak için küçük bir risk.",
    "Cachez votre flotte et traquez celle de l'autre. Chaque tir est un petit pari, de quoi se chambrer.",
    "Versteckt eure Flotte und jagt die des anderen. Jeder Schuss ist ein kleines Wagnis, über das ihr euch necken könnt.",
  ],
  mancala: [
    "Slow, calm and thoughtful. Easy to learn in a minute, deep enough for a whole evening.",
    "Tranquilo y estratégico. Se aprende en un minuto y da para toda una velada.",
    "Calmo e estratégico. Dá para aprender em um minuto, e rende uma noite inteira.",
    "Yavaş, sakin ve düşündürücü. Bir dakikada öğrenilir, koca bir akşama yetecek kadar derindir.",
    "Calme et réfléchi. Une minute pour apprendre, de quoi tenir toute une soirée.",
    "Ruhig und durchdacht. In einer Minute gelernt, tief genug für einen ganzen Abend.",
  ],
  backgammon: [
    "Luck and strategy in one: the dice keep it friendly, the choices keep it interesting.",
    "Suerte y estrategia: los dados lo mantienen amistoso y las decisiones, interesante.",
    "Sorte e estratégia: os dados mantêm tudo leve e as escolhas deixam interessante.",
    "Şans ve strateji bir arada: zarlar havayı dostane, seçimler oyunu ilginç tutar.",
    "Chance et stratégie : les dés gardent l'ambiance légère, les choix la rendent intéressante.",
    "Glück und Strategie: Die Würfel halten es locker, die Entscheidungen spannend.",
  ],
  drawtogether: [
    "Paint one picture at the same time from two phones. No winner, just something you made together.",
    "Pinten un cuadro a la vez desde dos móviles. Nadie gana: es algo que hicieron juntos.",
    "Pintem um quadro ao mesmo tempo em dois celulares. Ninguém ganha: é algo que vocês fizeram juntos.",
    "İki telefondan aynı anda tek bir resim boyayın. Kazanan yok, birlikte yaptığınız bir şey var.",
    "Peignez un même tableau en même temps depuis deux téléphones. Pas de gagnant, juste une œuvre à deux.",
    "Malt gleichzeitig ein Bild auf zwei Handys. Keiner gewinnt, ihr habt einfach etwas zusammen gemacht.",
  ],
  thisorthat: [
    "Pick your favourite, guess your partner's, and find out how well you know each other.",
    "Elige tu favorito, adivina el de tu pareja y descubran cuánto se conocen.",
    "Escolha seu favorito, adivinhe o do seu par e descubra o quanto vocês se conhecem.",
    "Favorini seç, partnerinin seçimini tahmin et ve birbirinizi ne kadar tanıdığınızı keşfedin.",
    "Choisissez votre préféré, devinez celui de l'autre et découvrez à quel point vous vous connaissez.",
    "Wähle deinen Favoriten, rate den deines Schatzes und findet heraus, wie gut ihr euch kennt.",
  ],
  cribbage: [
    "A classic made for two players. Count your hand, peg your points, and race to 121.",
    "Un clásico hecho para dos jugadores. Cuenta tu mano, suma puntos y corre hasta 121.",
    "Um clássico feito para dois jogadores. Conte sua mão, marque pontos e corra até 121.",
    "İki kişi için yapılmış bir klasik. Elinizi sayın, puan toplayın, 121'e koşun.",
    "Un classique pensé pour deux joueurs. Comptez votre main, marquez et filez vers 121.",
    "Ein Klassiker für zwei. Karten zählen, Punkte stecken und als Erstes die 121 erreichen.",
  ],
  chess: [
    "The classic for two. Pick a relaxed time control and keep it friendly.",
    "El clásico para dos. Elijan un ritmo tranquilo y que sea una partida amistosa.",
    "O clássico para dois. Escolha um tempo tranquilo e mantenham o clima leve.",
    "İki kişilik klasik. Rahat bir süre seçin ve keyfini çıkarın.",
    "Le classique à deux. Choisissez une cadence détendue et gardez l'esprit léger.",
    "Der Klassiker für zwei. Wählt eine entspannte Bedenkzeit und bleibt locker.",
  ],
  ludo: [
    "Race your tokens home and send your partner's back to the start. Chaos with a smile.",
    "Lleva tus fichas a casa y manda las de tu pareja al inicio. Caos con sonrisa.",
    "Leve suas peças para casa e mande as do seu par de volta ao início. Caos com sorriso no rosto.",
    "Taşlarınızı eve götürün, partnerinizinkileri başa gönderin. Gülümseten bir kaos.",
    "Ramenez vos pions à la maison et renvoyez ceux de votre partenaire au départ. Du chaos avec le sourire.",
    "Bringt eure Figuren nach Hause und schickt die des anderen zurück. Chaos mit einem Lächeln.",
  ],
  minigolf: [
    "Nine holes, one putt at a time. Race each other and see who finishes more holes.",
    "Nueve hoyos, golpe a golpe. Compitan y vean quién termina más hoyos.",
    "Nove buracos, uma tacada de cada vez. Disputem e vejam quem termina mais buracos.",
    "Dokuz delik, her seferinde bir vuruş. Yarışın ve kimin daha çok deliği tamamlayacağını görün.",
    "Neuf trous, un coup à la fois. Faites la course et voyez qui finit le plus de trous.",
    "Neun Löcher, Schlag für Schlag. Spielt um die Wette und schaut, wer mehr Löcher schafft.",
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
    "Rápido y ruidoso, en el buen sentido. Perfecto cuando les apetece algo más animado.",
    "Rápido e barulhento, no melhor sentido. Perfeito para quando vocês querem algo mais animado.",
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
      "Free online games for couples: Would You Rather, How Well Do You Know Me, 36 Questions and two-player classics, even long distance. No sign-up.",
    intro:
      "The best online games for couples mix talking and playing: question games like **Would You Rather, Deep Questions, Truth or Dare and Never Have I Ever** to get closer, and two-player classics like **4 in a Row, Mini Golf and Ping Pong** for a friendly match. On GameLake they're all free, run in your browser on any phone or computer, and have online tables, so you can play together on the same couch or from different countries.",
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
      "Create a table and send your partner the link or the 6-character code.",
      "They open it on their phone or computer and join straight away. No account needed.",
    ],
    playNow: "Play",
    guidesH2: "Guides and ideas",
    faqH2: "Frequently asked questions",
    moreH2: "Browse by category",
    moreLead: "Every game also has its own category page.",
    faq: [
      ["What are the best online games for couples?", "Easy two-player games work best: 4 in a Row, Dots and Boxes, Mancala, Mini Golf, Ping Pong and Backgammon. They take a minute to learn, so you spend your time playing rather than reading rules."],
      ["Can we play long distance?", "Yes. Choose Online in any game, create a table and send your partner the link or the 6-character code. You can play from different cities or countries, on a phone or a computer."],
      ["Do we both need an account?", "No. Both of you can play as guests. An account only keeps your scores and progress safe across devices."],
      ["Are these games free?", "Yes. Every game on GameLake is free, with no download and no sign-up."],
      ["Which game is best for a first date night?", "Start with something light, like 4 in a Row or Dots and Boxes, then move on to Mini Golf or Ping Pong once you're warmed up. Short games make it easy to switch whenever you like."],
    ],
  },
  es: {
    h1: "Juegos online gratis para parejas",
    title: "Juegos para parejas online gratis, jueguen juntos",
    description:
      "Juegos online gratis para parejas: ¿Qué prefieres?, ¿Cuánto me conoces?, las 36 preguntas y clásicos para dos, también a distancia. Sin registro.",
    intro:
      "Los mejores juegos online para parejas mezclan charla y juego: juegos de preguntas como **¿Qué prefieres?, Preguntas profundas, Verdad o reto y Yo nunca nunca** para conocerse mejor, y clásicos para dos como **4 en raya, Minigolf y Ping Pong** para una partida amistosa. En GameLake son todos gratis, se juegan en el navegador desde cualquier móvil u ordenador y tienen mesas online, así que pueden jugar en el mismo sofá o desde países distintos.",
    breadcrumb: "Ruta de navegación",
    nav: "Juegos para parejas",
    groups: {
      talk: { title: "Juegos de preguntas para parejas", text: "¿Qué prefieres?, ¿cuánto me conoces?, 36 preguntas y más. Lean, respondan, adivinen al otro y hablen." },
      quick: { title: "Juegos rápidos para dos", text: "De cinco a diez minutos y fáciles de aprender. Ideales para un descanso o para jugar mientras charlan." },
      evening: { title: "Juegos para una noche larga", text: "Para pensar un poco más. Pónganse cómodos y jueguen unas cuantas partidas." },
      active: { title: "Animados y competitivos", text: "Juegos en tiempo real y de habilidad para cuando les apetece algo de marcha." },
    },
    online: "En línea",
    howTitle: "Cómo jugar juntos online",
    how: [
      "Abre cualquiera de los juegos de abajo y elige En línea.",
      "Crea una mesa y envía a tu pareja el enlace o el código de 6 caracteres.",
      "Lo abre en su móvil u ordenador y entra al instante. No hace falta cuenta.",
    ],
    playNow: "Jugar",
    guidesH2: "Guías e ideas",
    faqH2: "Preguntas frecuentes",
    moreH2: "Explora por categoría",
    moreLead: "Cada juego también tiene su página de categoría.",
    faq: [
      ["¿Cuáles son los mejores juegos online para parejas?", "Los juegos sencillos para dos funcionan mejor: 4 en raya, Timbiriche, Mancala, Minigolf, Ping Pong y Backgammon. Se aprenden en un minuto, así que dedican el tiempo a jugar y no a leer reglas."],
      ["¿Podemos jugar a distancia?", "Sí. Elige En línea en cualquier juego, crea una mesa y envía a tu pareja el enlace o el código de 6 caracteres. Pueden jugar desde ciudades o países distintos, en el móvil o en el ordenador."],
      ["¿Necesitamos los dos una cuenta?", "No. Los dos pueden jugar como invitados. La cuenta solo guarda tus puntuaciones y tu progreso entre dispositivos."],
      ["¿Son gratis estos juegos?", "Sí. Todos los juegos de GameLake son gratis, sin descargas ni registro."],
      ["¿Qué juego va mejor para una primera cita en casa?", "Empiecen con algo ligero, como 4 en raya o Timbiriche, y pasen al Minigolf o al Ping Pong cuando ya estén en ambiente. Las partidas cortas permiten cambiar cuando quieran."],
    ],
  },
  pt: {
    h1: "Jogos online grátis para casais",
    title: "Jogos para casais online grátis: joguem juntos",
    description:
      "Jogos online grátis para casais: Você Prefere, O quanto você me conhece? e clássicos para dois, até à distância. Sem download nem cadastro.",
    intro:
      "Os melhores jogos online para casais misturam conversa e diversão: jogos de perguntas como **Você Prefere, Perguntas profundas, Verdade ou desafio e Eu nunca** para se aproximarem, e clássicos para dois como **4 em Linha, Mini Golf e Ping Pong** para uma partida amistosa. No GameLake são todos grátis, rodam no navegador em qualquer celular ou computador e têm mesas online, então vocês podem jogar no mesmo sofá ou de países diferentes.",
    breadcrumb: "Navegação",
    nav: "Jogos para casais",
    groups: {
      talk: { title: "Jogos de perguntas para casais", text: "Você Prefere, 36 perguntas para se apaixonar, Eu nunca e muito mais. Leiam, respondam, adivinhem o que o outro pensa e conversem." },
      quick: { title: "Jogos rápidos para dois", text: "De cinco a dez minutos e fáceis de aprender. Ótimos para uma pausa ou para conversar." },
      evening: { title: "Jogos para uma noite longa", text: "Um pouco mais para pensar. Acomodem-se e joguem várias partidas." },
      active: { title: "Animados e competitivos", text: "Jogos em tempo real e de habilidade para quando vocês querem energia." },
    },
    online: "Online",
    howTitle: "Como jogar juntos online",
    how: [
      "Abra qualquer jogo abaixo e escolha Online.",
      "Crie uma mesa e envie ao seu par o link ou o código da mesa.",
      "Seu par abre no celular ou no computador e entra na hora. Não precisa de conta.",
    ],
    playNow: "Jogar",
    guidesH2: "Guias e ideias",
    faqH2: "Perguntas frequentes",
    moreH2: "Explore por categoria",
    moreLead: "Cada jogo também tem sua página de categoria.",
    faq: [
      ["Quais são os melhores jogos online para casais?", "Jogos simples para dois funcionam melhor: 4 em Linha, Jogo dos Pontinhos, Mancala, Mini Golf, Ping Pong e Gamão. Dá para aprender em um minuto, então o tempo vai para o jogo e não para as regras."],
      ["Dá para jogar à distância?", "Dá. Escolha Online em qualquer jogo, crie uma mesa e envie ao seu par o link ou o código da mesa. Vocês podem jogar de cidades ou países diferentes, no celular ou no computador."],
      ["Os dois precisam de conta?", "Não. Os dois podem jogar como convidados. A conta só guarda suas pontuações e seu progresso entre dispositivos."],
      ["Esses jogos são grátis?", "Sim. Todos os jogos do GameLake são grátis, sem download e sem cadastro."],
      ["Qual jogo é melhor para um primeiro encontro em casa?", "Comecem com algo leve, como 4 em Linha ou Jogo dos Pontinhos, e passem para o Mini Golf ou o Ping Pong quando já estiverem à vontade. Como as partidas são curtas, dá para trocar de jogo quando quiserem."],
    ],
  },
  tr: {
    h1: "Çiftler İçin Ücretsiz Online Oyunlar",
    title: "Çiftler İçin Ücretsiz Online Oyunlar, Birlikte Oynayın",
    description:
      "Çiftler için ücretsiz online oyunlar: Hangisini Seçerdin ve Beni Ne Kadar Tanıyorsun gibi soru oyunları ve iki kişilik klasikler, uzak mesafeden bile. İndirme ve üyelik yok.",
    intro:
      "Çiftler için en iyi online oyunlar sohbeti ve oyunu bir araya getirir: yakınlaşmak için **Hangisini Seçerdin?, Derin Sorular, Doğruluk mu Cesaret mi ve Ben Hiç** gibi soru oyunları, dostça bir maç için **4 Taş, Mini Golf ve Masa Tenisi** gibi iki kişilik klasikler. GameLake'te hepsi ücretsizdir, her telefonda ve bilgisayarda tarayıcıda açılır ve online masalar vardır; aynı koltukta ya da farklı ülkelerden birlikte oynayabilirsiniz.",
    breadcrumb: "Gezinti yolu",
    nav: "Çiftler için oyunlar",
    groups: {
      talk: { title: "Çiftler için soru oyunları", text: "Hangisini Seçerdin?, Beni Ne Kadar Tanıyorsun?, 36 soru ve daha fazlası. Okuyun, cevaplayın, birbirinizin cevabını tahmin edin ve sohbet edin." },
      quick: { title: "İki kişilik hızlı oyunlar", text: "Beş-on dakika sürer, öğrenmesi kolaydır. Mola için ya da sohbet ederken iyi gider." },
      evening: { title: "Uzun akşamlar için oyunlar", text: "Biraz daha düşünmek gerekir. Arkanıza yaslanın ve birkaç tur oynayın." },
      active: { title: "Hareketli ve rekabetçi", text: "Enerji istediğinizde gerçek zamanlı ve beceri oyunları." },
    },
    online: "Çevrimiçi",
    howTitle: "Birlikte online nasıl oynanır?",
    how: [
      "Aşağıdaki oyunlardan birini açın ve Çevrimiçi'yi seçin.",
      "Bir masa açın ve partnerinize bağlantıyı ya da 6 karakterlik kodu gönderin.",
      "Partneriniz telefonunda ya da bilgisayarında açıp hemen katılır. Hesap gerekmez.",
    ],
    playNow: "Oyna",
    guidesH2: "Rehberler ve fikirler",
    faqH2: "Sık sorulan sorular",
    moreH2: "Kategoriye göre keşfedin",
    moreLead: "Her oyunun kendi kategori sayfası da var.",
    faq: [
      ["Çiftler için en iyi online oyunlar hangileri?", "Kolay iki kişilik oyunlar en iyisidir: 4 Taş, Kutu Kapmaca, Mangala, Mini Golf, Masa Tenisi ve Tavla. Bir dakikada öğrenilir, böylece zamanınızı kural okumaya değil oynamaya harcarsınız."],
      ["Uzak mesafeden oynayabilir miyiz?", "Evet. Herhangi bir oyunda Çevrimiçi'yi seçin, bir masa açın ve partnerinize bağlantıyı ya da 6 karakterlik kodu gönderin. Farklı şehirlerden veya ülkelerden, telefon ya da bilgisayarla oynayabilirsiniz."],
      ["İkimizin de hesabı olmalı mı?", "Hayır. İkiniz de misafir olarak oynayabilirsiniz. Hesap yalnızca puanlarınızı ve ilerlemenizi cihazlar arasında saklar."],
      ["Bu oyunlar ücretsiz mi?", "Evet. GameLake'teki tüm oyunlar ücretsizdir; indirme ve üyelik gerekmez."],
      ["Bir buluşma gecesi için en iyi oyun hangisi?", "4 Taş veya Kutu Kapmaca gibi hafif bir oyunla başlayın, ısındıktan sonra Mini Golf'e ya da Masa Tenisi'ne geçin. Kısa oyunlar istediğiniz an değiştirmeyi kolaylaştırır."],
    ],
  },
  fr: {
    h1: "Jeux en ligne gratuits pour couples",
    title: "Jeux pour couples en ligne gratuits : jouez à deux",
    description:
      "Jeux en ligne gratuits pour couples : Tu préfères, Me connais-tu bien ? et autres jeux de questions, plus des classiques à deux, même à distance. Sans inscription.",
    intro:
      "Les meilleurs jeux en ligne pour couples mêlent discussion et jeu : des jeux de questions comme **Tu préfères ?, Questions profondes, Action ou vérité et Je n'ai jamais** pour se rapprocher, et des classiques à deux comme **4 en ligne, Mini-golf et Ping-pong** pour une partie amicale. Sur GameLake, ils sont tous gratuits, se jouent dans le navigateur sur n'importe quel téléphone ou ordinateur et ont des tables en ligne : vous pouvez jouer sur le même canapé ou depuis deux pays différents.",
    breadcrumb: "Fil d'Ariane",
    nav: "Jeux pour couples",
    groups: {
      talk: { title: "Jeux de questions pour couples", text: "Tu préfères, Me connais-tu bien ?, 36 questions et bien d'autres. Lisez, répondez, devinez les réponses de l'autre et discutez." },
      quick: { title: "Jeux rapides à deux", text: "Cinq à dix minutes, faciles à apprendre. Parfaits pour une pause ou pour jouer en papotant." },
      evening: { title: "Jeux pour une longue soirée", text: "Un peu plus de réflexion. Installez-vous et enchaînez quelques parties." },
      active: { title: "Dynamiques et compétitifs", text: "Jeux en temps réel et d'adresse quand vous voulez de l'énergie." },
    },
    online: "En ligne",
    howTitle: "Comment jouer ensemble en ligne",
    how: [
      "Ouvrez l'un des jeux ci-dessous et choisissez En ligne.",
      "Créez une table et envoyez à votre partenaire le lien ou le code à 6 caractères.",
      "Il suffit de l'ouvrir sur un téléphone ou un ordinateur pour vous rejoindre aussitôt. Aucun compte requis.",
    ],
    playNow: "Jouer",
    guidesH2: "Guides et idées",
    faqH2: "Questions fréquentes",
    moreH2: "Parcourir par catégorie",
    moreLead: "Chaque jeu a aussi sa page de catégorie.",
    faq: [
      ["Quels sont les meilleurs jeux en ligne pour couples ?", "Les jeux simples à deux marchent le mieux : 4 en ligne, Pipopipette, Mancala, Mini-golf, Ping-pong et Backgammon. On les apprend en une minute, donc vous jouez au lieu de lire les règles."],
      ["Peut-on jouer à distance ?", "Oui. Choisissez En ligne dans n'importe quel jeu, créez une table et envoyez à votre partenaire le lien ou le code à 6 caractères. Vous pouvez jouer depuis des villes ou des pays différents, sur téléphone ou ordinateur."],
      ["Faut-il un compte pour chacun ?", "Non. Vous pouvez jouer tous les deux en invités. Un compte sert seulement à garder vos scores et votre progression d'un appareil à l'autre."],
      ["Ces jeux sont-ils gratuits ?", "Oui. Tous les jeux de GameLake sont gratuits, sans téléchargement ni inscription."],
      ["Quel jeu pour une première soirée à deux ?", "Commencez par quelque chose de léger, comme 4 en ligne ou Pipopipette, puis passez au Mini-golf ou au Ping-pong une fois détendus. Les parties courtes permettent de changer quand vous voulez."],
    ],
  },
  de: {
    h1: "Kostenlose Online-Spiele für Paare",
    title: "Kostenlose Online-Spiele für Paare: gemeinsam spielen",
    description:
      "Kostenlose Online-Spiele für Paare: Fragespiele wie „Würdest du eher?“ und „Wie gut kennst du mich?“, dazu Klassiker für zwei, auch auf Distanz.",
    intro:
      "Die besten Online-Spiele für Paare verbinden Reden und Spielen: Fragespiele wie **Würdest du eher?, Tiefgründige Fragen, Wahrheit oder Pflicht und Ich hab noch nie**, um sich näherzukommen, und Klassiker für zwei wie **Vier in einer Reihe, Minigolf und Ping Pong** für eine freundschaftliche Runde. Bei GameLake sind alle kostenlos, laufen im Browser auf jedem Handy und Computer und haben Online-Tische, ihr könnt also auf demselben Sofa oder aus verschiedenen Ländern spielen.",
    breadcrumb: "Brotkrümelnavigation",
    nav: "Spiele für Paare",
    groups: {
      talk: { title: "Fragespiele für Paare", text: "„Würdest du eher?“, „Wie gut kennst du mich?“, die 36 Fragen und mehr. Lest, antwortet, ratet, was der oder die andere wählt, und kommt ins Gespräch." },
      quick: { title: "Schnelle Spiele für zwei", text: "Fünf bis zehn Minuten, leicht zu lernen. Gut für eine Pause oder nebenbei." },
      evening: { title: "Spiele für einen langen Abend", text: "Etwas mehr zum Nachdenken. Macht es euch bequem und spielt ein paar Runden." },
      active: { title: "Action und Wettkampf", text: "Echtzeit- und Geschicklichkeitsspiele, wenn ihr Lust auf Action habt." },
    },
    online: "Online",
    howTitle: "So spielt ihr online zusammen",
    how: [
      "Öffne eines der Spiele unten und wähle „Online“.",
      "Erstelle einen Tisch und schick deinem Schatz den Link oder den 6-stelligen Code.",
      "Dein Schatz öffnet ihn auf dem Handy oder Computer und ist sofort dabei. Kein Konto nötig.",
    ],
    playNow: "Spielen",
    guidesH2: "Anleitungen und Ideen",
    faqH2: "Häufige Fragen",
    moreH2: "Nach Kategorie stöbern",
    moreLead: "Jedes Spiel hat auch seine eigene Kategorieseite.",
    faq: [
      ["Welche Online-Spiele sind am besten für Paare?", "Einfache Spiele für zwei funktionieren am besten: Vier in einer Reihe, Käsekästchen, Kalaha, Minigolf, Ping Pong und Backgammon. Sie sind in einer Minute gelernt, ihr spielt also, statt Regeln zu lesen."],
      ["Können wir auch auf Distanz spielen?", "Ja. Wähle in einem beliebigen Spiel „Online“, erstelle einen Tisch und schick deinem Schatz den Link oder den 6-stelligen Code. Ihr könnt aus verschiedenen Städten oder Ländern spielen, am Handy oder am Computer."],
      ["Brauchen wir beide ein Konto?", "Nein. Ihr könnt beide als Gast spielen. Ein Konto sichert nur eure Punkte und euren Fortschritt geräteübergreifend."],
      ["Sind diese Spiele kostenlos?", "Ja. Alle Spiele bei GameLake sind kostenlos, ohne Download und ohne Anmeldung."],
      ["Welches Spiel passt zum ersten gemeinsamen Spieleabend?", "Startet mit etwas Leichtem wie Vier in einer Reihe oder Käsekästchen und wechselt zu Minigolf oder Ping Pong, wenn ihr warm geworden seid. Bei kurzen Partien könnt ihr jederzeit das Spiel wechseln."],
    ],
  },
  it: {
    h1: "Giochi per coppie gratis online",
    title: "Giochi per coppie gratis online, per giocare insieme",
    description:
      "Giochi per coppie gratis online: Preferiresti, Quanto mi conosci, 36 domande per innamorarsi e classici per due, anche a distanza. Senza registrazione.",
    intro:
      "I migliori giochi online per coppie mescolano chiacchiere e partite: giochi di domande come **Preferiresti, Domande profonde, Obbligo o verità e Non ho mai** per avvicinarvi, e classici per due come **Forza 4, Minigolf e Ping Pong** per una sfida tra amici. Su GameLake sono tutti gratis, si giocano nel browser da qualsiasi telefono o computer e hanno i tavoli online, così potete giocare insieme sullo stesso divano o da paesi diversi.",
    breadcrumb: "Breadcrumb",
    nav: "Giochi per coppie",
    groups: {
      talk: { title: "Giochi di domande per coppie", text: "Preferiresti, quanto mi conosci, 36 domande e altro ancora. Leggete, rispondete, indovinate l’uno dell’altra e parlate." },
      quick: { title: "Giochi veloci per due", text: "Cinque o dieci minuti, facili da imparare. Perfetti per una pausa o mentre chiacchierate." },
      evening: { title: "Giochi per una lunga serata", text: "C’è un po’ più da pensare. Mettetevi comodi e fate qualche partita." },
      active: { title: "Vivaci e competitivi", text: "Giochi in tempo reale e di abilità, per quando avete voglia di energia." },
    },
    online: "Online",
    howTitle: "Come giocare insieme online",
    how: [
      "Apri uno dei giochi qui sotto e scegli Online.",
      "Crea un tavolo e manda al tuo partner il link o il codice di 6 caratteri.",
      "Lo apre dal telefono o dal computer e entra subito. Non serve nessun account.",
    ],
    playNow: "Gioca",
    guidesH2: "Guide e idee",
    faqH2: "Domande frequenti",
    moreH2: "Sfoglia per categoria",
    moreLead: "Ogni gioco ha anche la sua pagina di categoria.",
    faq: [
      ["Quali sono i migliori giochi online per coppie?", "I giochi semplici per due funzionano meglio: Forza 4, Punti e quadrati, Mancala, Minigolf, Ping Pong e Backgammon. Si imparano in un minuto, così passate il tempo a giocare invece di leggere le regole."],
      ["Possiamo giocare a distanza?", "Sì. Scegli Online in uno qualsiasi dei giochi, crea un tavolo e manda al tuo partner il link o il codice di 6 caratteri. Potete giocare da città o paesi diversi, da telefono o da computer."],
      ["Serve un account a tutti e due?", "No. Potete giocare tutti e due come ospiti. L’account serve solo a tenere al sicuro punteggi e progressi su tutti i dispositivi."],
      ["Questi giochi sono gratis?", "Sì. Ogni gioco di GameLake è gratis, senza download né registrazione."],
      ["Qual è il gioco migliore per la prima serata a due?", "Inizia con qualcosa di leggero, come Forza 4 o Punti e quadrati, poi passa al Minigolf o al Ping Pong quando vi siete scaldati. Con le partite brevi cambiare gioco è facilissimo, quando volete."],
    ],
  },
  pl: {
    h1: "Darmowe gry online dla par",
    title: "Gry dla par online za darmo, grajcie razem",
    description:
      "Gry dla par online za darmo: Wolałbyś?, Jak dobrze mnie znasz?, 36 pytań do zakochania i klasyki dla dwojga, także na odległość. Bez rejestracji.",
    intro:
      "Najlepsze gry online dla par łączą rozmowę z zabawą: pytania, takie jak **Wolałbyś?, Głębokie pytania, Prawda czy wyzwanie i Nigdy przenigdy**, zbliżają, a klasyki dla dwojga, jak **Cztery w rzędzie, Minigolf i Ping Pong**, dają okazję do przyjacielskiego pojedynku. Na GameLake wszystkie są darmowe, działają w przeglądarce na każdym telefonie i komputerze oraz mają tryb online, więc zagracie razem na jednej kanapie albo z różnych krajów.",
    breadcrumb: "Ścieżka nawigacji",
    nav: "Gry dla par",
    groups: {
      talk: { title: "Pytania dla par", text: "Wolałbyś?, Jak dobrze mnie znasz?, 36 pytań i inne. Czytajcie, odpowiadajcie, zgadujcie się nawzajem i rozmawiajcie." },
      quick: { title: "Szybkie gry dla dwojga", text: "Pięć do dziesięciu minut, łatwe do nauki. Dobre na przerwę albo do rozmowy." },
      evening: { title: "Gry na długi wieczór", text: "Trochę więcej myślenia. Rozsiądźcie się i zagrajcie kilka rund." },
      active: { title: "Dynamiczne i z rywalizacją", text: "Gry zręcznościowe i w czasie rzeczywistym, gdy macie ochotę na odrobinę energii." },
    },
    online: "Online",
    howTitle: "Jak grać razem online",
    how: [
      "Otwórz dowolną grę poniżej i wybierz Online.",
      "Utwórz grę i wyślij drugiej osobie link albo 6-znakowy kod.",
      "Druga osoba otwiera go na telefonie lub komputerze i od razu dołącza. Konto nie jest potrzebne.",
    ],
    playNow: "Graj",
    guidesH2: "Poradniki i pomysły",
    faqH2: "Najczęstsze pytania",
    moreH2: "Przeglądaj według kategorii",
    moreLead: "Każda gra ma też własną stronę kategorii.",
    faq: [
      ["Jakie są najlepsze gry online dla par?", "Najlepiej sprawdzają się proste gry dla dwojga: Cztery w rzędzie, Kropki i kreski, Mancala, Minigolf, Ping Pong i Tryktrak. Zasad uczysz się w minutę, więc zamiast czytać, od razu gracie."],
      ["Czy możemy grać na odległość?", "Tak. Wybierz Online w dowolnej grze, utwórz grę i wyślij drugiej osobie link albo 6-znakowy kod. Możecie grać z różnych miast czy krajów, na telefonie lub komputerze."],
      ["Czy oboje potrzebujemy konta?", "Nie. Oboje możecie grać jako goście. Konto tylko chroni wyniki i postępy na różnych urządzeniach."],
      ["Czy te gry są darmowe?", "Tak. Każda gra na GameLake jest darmowa, bez pobierania i rejestracji."],
      ["Jaka gra najlepiej sprawdzi się na pierwszą randkę?", "Zacznijcie od czegoś lekkiego, jak Cztery w rzędzie albo Kropki i kreski, a gdy się rozkręcicie, przejdźcie do Minigolfa lub Ping Ponga. Krótkie gry ułatwiają zmianę, kiedy tylko macie ochotę."],
    ],
  },
  nl: {
    h1: "Gratis online spelletjes voor koppels",
    title: "Gratis online spelletjes voor koppels, speel samen",
    description:
      "Gratis online spelletjes voor koppels: Zou je liever, Hoe goed ken je mij?, 36 vragen en klassiekers voor twee, ook op afstand. Zonder account.",
    intro:
      "De beste online spelletjes voor koppels combineren praten en spelen: vraagspellen als **Zou je liever, Diepe vragen, Waarheid of durf en Nooit heb ik ooit** om dichter bij elkaar te komen, en klassiekers voor twee zoals **Vier op een rij, Minigolf en Pingpong** voor een gezellig potje. Op GameLake zijn ze allemaal gratis, werken ze in je browser op elke telefoon of computer en kun je online aan tafel, dus je speelt samen op dezelfde bank of vanuit verschillende landen.",
    breadcrumb: "Kruimelpad",
    nav: "Spelletjes voor koppels",
    groups: {
      talk: { title: "Vraagspellen voor koppels", text: "Zou je liever, hoe goed ken je mij, 36 vragen en meer. Lees, antwoord, raad elkaar en praat." },
      quick: { title: "Snelle spelletjes voor twee", text: "Vijf tot tien minuten, makkelijk te leren. Fijn voor een pauze of tijdens het kletsen." },
      evening: { title: "Spelletjes voor een lange avond", text: "Wat meer om over na te denken. Ga er lekker voor zitten en speel een paar rondes." },
      active: { title: "Levendig en competitief", text: "Spellen in real time en met vaardigheid, voor als je wat energie wilt." },
    },
    online: "Online",
    howTitle: "Zo speel je samen online",
    how: [
      "Open hieronder een spel en kies Online.",
      "Maak een tafel en stuur je partner de link of de code van 6 tekens.",
      "Je partner opent die op een telefoon of computer en doet meteen mee. Geen account nodig.",
    ],
    playNow: "Speel",
    guidesH2: "Uitleg en ideeën",
    faqH2: "Veelgestelde vragen",
    moreH2: "Bekijk per categorie",
    moreLead: "Elk spel heeft ook een eigen categoriepagina.",
    faq: [
      ["Wat zijn de beste online spelletjes voor koppels?", "Makkelijke spellen voor twee werken het best: Vier op een rij, Kamertje verhuren, Mancala, Minigolf, Pingpong en Backgammon. Je hebt ze zo door, dus je speelt in plaats van regels te lezen."],
      ["Kunnen we op afstand spelen?", "Ja. Kies Online bij een spel, maak een tafel en stuur je partner de link of de code van 6 tekens. Je kunt spelen vanuit verschillende steden of landen, op een telefoon of computer."],
      ["Hebben we allebei een account nodig?", "Nee. Jullie kunnen allebei als gast spelen. Een account bewaart alleen je scores en voortgang veilig op al je apparaten."],
      ["Zijn deze spelletjes gratis?", "Ja. Elk spel op GameLake is gratis, zonder download en zonder account."],
      ["Welk spel is het best voor een eerste date night?", "Begin met iets luchtigs, zoals Vier op een rij of Kamertje verhuren, en ga daarna door met Minigolf of Pingpong als jullie warm zijn. Met korte spelletjes wissel je makkelijk wanneer je wilt."],
    ],
  },
  sv: {
    h1: "Gratis onlinespel för par",
    title: "Gratis onlinespel för par – spela tillsammans",
    description:
      "Gratis onlinespel för par: Vad väljer du?, Hur väl känner du mig?, 36 frågor och klassiska tvåspelarspel, även på distans. Ingen registrering.",
    intro:
      "De bästa onlinespelen för par blandar prat och spelande: frågespel som **Vad väljer du?, Djupa frågor, Sanning eller konsekvens och Jag har aldrig** för att komma varandra närmare, och klassiska tvåspelarspel som **Fyra i rad, Minigolf och Pingis** för en vänskaplig match. På GameLake är alla gratis, fungerar i webbläsaren på vilken mobil eller dator som helst och har onlinebord, så ni kan spela tillsammans i samma soffa eller från olika länder.",
    breadcrumb: "Brödsmulor",
    nav: "Spel för par",
    groups: {
      talk: { title: "Frågespel för par", text: "Vad väljer du?, Hur väl känner du mig?, 36 frågor och mer. Läs, svara, gissa vad den andra tänker och prata." },
      quick: { title: "Snabba spel för två", text: "Fem till tio minuter och lätta att lära sig. Perfekt som paus eller medan ni pratar." },
      evening: { title: "Spel för en lång kväll", text: "Lite mer att klura på. Sätt er till rätta och spela några rundor." },
      active: { title: "Fartfyllt och tävlingsinriktat", text: "Realtidsspel och skicklighetsspel när ni vill ha lite energi." },
    },
    online: "Online",
    howTitle: "Så spelar ni tillsammans online",
    how: [
      "Öppna ett spel nedan och välj Online.",
      "Skapa ett bord och skicka länken eller koden på 6 tecken till din partner.",
      "Din partner öppnar den på mobilen eller datorn och är med direkt. Inget konto behövs.",
    ],
    playNow: "Spela",
    guidesH2: "Guider och idéer",
    faqH2: "Vanliga frågor",
    moreH2: "Bläddra bland kategorier",
    moreLead: "Varje spel har också en egen kategorisida.",
    faq: [
      ["Vilka är de bästa onlinespelen för par?", "Enkla tvåspelarspel fungerar bäst: Fyra i rad, Prickar och streck, Kalaha, Minigolf, Pingis och Backgammon. De går att lära sig på en minut, så ni spelar i stället för att läsa regler."],
      ["Kan vi spela på distans?", "Ja. Välj Online i valfritt spel, skapa ett bord och skicka länken eller koden på 6 tecken till din partner. Ni kan spela från olika städer eller länder, på mobil eller dator."],
      ["Behöver vi båda ha ett konto?", "Nej. Ni kan båda spela som gäster. Ett konto behövs bara om du vill spara poäng och framsteg mellan olika enheter."],
      ["Är spelen gratis?", "Ja. Alla spel på GameLake är gratis, utan nedladdning och utan registrering."],
      ["Vilket spel passar bäst på en första dejtkväll?", "Börja med något lätt som Fyra i rad eller Prickar och streck, och gå sedan vidare till Minigolf eller Pingis när ni har kommit igång. Med korta spel är det enkelt att byta när ni vill."],
    ],
  },
  ja: {
    h1: "カップル向け無料オンラインゲーム",
    title: "カップル向け無料オンラインゲーム｜いっしょに遊ぼう",
    description:
      "究極の選択、私のことどれだけ知ってる？、恋に落ちる36の質問、2人用の定番ゲームまで。遠距離でも遊べるカップル向け無料オンラインゲーム。登録不要。",
    intro:
      "カップルで遊ぶオンラインゲームは、おしゃべりと対戦のバランスが大切です。**究極の選択、カップルの深い質問、真実か挑戦か、ネバーハブアイエバー**などの質問ゲームでぐっと距離を縮めたり、**四目並べ、ミニゴルフ、ピンポン**などの2人用ゲームで気軽に対戦したり。GameLakeならどれも無料で、スマホでもパソコンでもブラウザですぐ遊べます。オンライン対戦にも対応しているので、同じソファでも、離れた場所からでもいっしょに楽しめます。",
    breadcrumb: "パンくずリスト",
    nav: "カップル向けゲーム",
    groups: {
      talk: { title: "カップル向け質問ゲーム", text: "究極の選択、私のことどれだけ知ってる？、36の質問など。読んで、答えて、お互いを当てながら話そう。" },
      quick: { title: "2人でサクッと遊べるゲーム", text: "5〜10分で遊べて、ルールも簡単。休憩中やおしゃべりしながらにぴったりです。" },
      evening: { title: "ゆっくり夜に遊ぶゲーム", text: "少し考えごたえのあるゲーム。腰を据えて何ゲームか楽しもう。" },
      active: { title: "盛り上がる対戦ゲーム", text: "リアルタイム対戦や腕前勝負で、元気に遊びたいときに。" },
    },
    online: "オンライン",
    howTitle: "オンラインでいっしょに遊ぶ方法",
    how: [
      "下のゲームを開いて「オンライン」を選びます。",
      "テーブルを作って、リンクか6文字のコードを相手に送ります。",
      "相手がスマホやパソコンで開けば、すぐに参加できます。アカウントは不要です。",
    ],
    playNow: "遊ぶ",
    guidesH2: "攻略ガイドとアイデア",
    faqH2: "よくある質問",
    moreH2: "カテゴリから探す",
    moreLead: "どのゲームにも専用のカテゴリページがあります。",
    faq: [
      ["カップルにおすすめのオンラインゲームは？", "ルールが簡単な2人用ゲームがおすすめです。四目並べ、ドット・アンド・ボックス、マンカラ、ミニゴルフ、ピンポン、バックギャモンなら、ルールを読む時間より遊ぶ時間のほうが長くなります。"],
      ["遠距離でも遊べますか？", "はい。ゲームで「オンライン」を選び、テーブルを作ってリンクか6文字のコードを相手に送るだけ。離れた街や国からでも、スマホやパソコンで遊べます。"],
      ["ふたりともアカウントが必要ですか？", "いいえ。ふたりともゲストで遊べます。アカウントは、スコアや進行状況を端末をまたいで保存したいときだけ使います。"],
      ["これらのゲームは無料ですか？", "はい。GameLakeのゲームはすべて無料で、ダウンロードも登録も不要です。"],
      ["初デートの夜におすすめのゲームは？", "まずは四目並べやドット・アンド・ボックスなど軽いゲームから。慣れてきたらミニゴルフやピンポンへ。短いゲームなら、気分に合わせていつでも切り替えられます。"],
    ],
  },
  ko: {
    h1: "커플을 위한 무료 온라인 게임",
    title: "커플 무료 온라인 게임, 함께 플레이하세요",
    description:
      "커플을 위한 무료 온라인 게임: 밸런스 게임, 나를 얼마나 알아?, 36가지 질문과 2인용 클래식 게임까지, 장거리 연애 중에도 즐겨요. 가입 필요 없음.",
    intro:
      "최고의 커플 온라인 게임은 대화와 놀이를 함께 담고 있어요. 더 가까워지고 싶다면 **밸런스 게임, 깊은 질문, 진실 혹은 도전, 나는 해 본 적 없다** 같은 질문 게임을, 가벼운 승부를 원한다면 **사목, 미니 골프, 핑퐁** 같은 2인용 클래식 게임을 즐겨 보세요. GameLake에서는 모두 무료이고, 휴대폰이나 컴퓨터 브라우저에서 바로 실행되며, 온라인 테이블이 있어서 같은 소파에서도, 서로 다른 나라에서도 함께 플레이할 수 있어요.",
    breadcrumb: "이동 경로",
    nav: "커플 게임",
    groups: {
      talk: { title: "커플 질문 게임", text: "밸런스 게임, 나를 얼마나 알아?, 36가지 질문 등. 읽고, 답하고, 서로 맞혀 보며 이야기를 나눠요." },
      quick: { title: "둘이 하는 짧은 게임", text: "5~10분이면 충분하고 배우기 쉬워요. 잠깐 쉴 때나 대화하면서 하기 좋아요." },
      evening: { title: "긴 저녁을 위한 게임", text: "조금 더 생각할 거리가 있어요. 편하게 앉아서 몇 판 즐겨 보세요." },
      active: { title: "활기차고 승부욕 넘치는 게임", text: "에너지가 필요할 때 즐기는 실시간 게임과 실력 게임이에요." },
    },
    online: "온라인",
    howTitle: "온라인으로 함께 플레이하는 방법",
    how: [
      "아래에서 아무 게임이나 열고 온라인을 선택하세요.",
      "테이블을 만들고 상대에게 링크나 6자리 코드를 보내세요.",
      "상대가 휴대폰이나 컴퓨터에서 열면 바로 참여해요. 계정은 필요 없어요.",
    ],
    playNow: "플레이",
    guidesH2: "가이드와 아이디어",
    faqH2: "자주 묻는 질문",
    moreH2: "카테고리별로 보기",
    moreLead: "모든 게임에는 각자의 카테고리 페이지도 있어요.",
    faq: [
      ["커플에게 가장 좋은 온라인 게임은 뭐예요?", "쉬운 2인용 게임이 가장 좋아요: 사목, 점 잇기 땅따먹기, 만칼라, 미니 골프, 핑퐁, 백가몬. 1분이면 배울 수 있어서 규칙을 읽는 대신 플레이하는 데 시간을 쓸 수 있어요."],
      ["장거리 연애 중에도 할 수 있나요?", "네. 아무 게임에서나 온라인을 선택하고 테이블을 만든 뒤 상대에게 링크나 6자리 코드를 보내세요. 다른 도시나 다른 나라에서도 휴대폰이나 컴퓨터로 함께 플레이할 수 있어요."],
      ["둘 다 계정이 있어야 하나요?", "아니요. 둘 다 게스트로 플레이할 수 있어요. 계정은 여러 기기에서 점수와 진행 상황을 안전하게 지켜 줄 뿐이에요."],
      ["이 게임들은 무료인가요?", "네. GameLake의 모든 게임은 무료이고, 다운로드도 가입도 필요 없어요."],
      ["첫 데이트 밤에는 어떤 게임이 좋아요?", "사목이나 점 잇기 땅따먹기처럼 가벼운 게임으로 시작해서, 분위기가 풀리면 미니 골프나 핑퐁으로 넘어가 보세요. 짧은 게임이라 언제든 쉽게 바꿀 수 있어요."],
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
export const moodWords: Record<Locale, { cta: string; how: string; hops: string }> = {
  en: { cta: "Play together", how: "How it works", hops: "Hops the turtle in a cupid look" },
  es: { cta: "Jugar juntos", how: "Cómo funciona", hops: "Hops la tortuga con look de cupido" },
  pt: { cta: "Jogar juntos", how: "Como funciona", hops: "Hops, a tartaruga, com visual de cupido" },
  tr: { cta: "Birlikte oyna", how: "Nasıl çalışır", hops: "Kupid görünümlü kaplumbağa Hops" },
  fr: { cta: "Jouer ensemble", how: "Comment ça marche", hops: "Hops la tortue, déguisée en Cupidon" },
  de: { cta: "Zusammen spielen", how: "So funktioniert's", hops: "Schildkröte Hops im Amor-Look" },
  it: { cta: "Giocate insieme", how: "Come funziona", hops: "Hops la tartaruga in versione cupido" },
  pl: { cta: "Grajcie razem", how: "Jak to działa", hops: "Żółw Hops w stroju amora" },
  nl: { cta: "Speel samen", how: "Zo werkt het", hops: "Hops de schildpad als cupido" },
  sv: { cta: "Spela tillsammans", how: "Så funkar det", hops: "Sköldpaddan Hops som amor" },
  ja: { cta: "いっしょに遊ぶ", how: "しくみ", hops: "キューピッド姿のカメ、Hops" },
  ko: { cta: "함께 하기", how: "진행 방법", hops: "큐피드 차림의 거북이 홉스" },
};

/** The couples section promoted elsewhere on the site: header link, Games menu tile, home strip. */
export const couplesPromo: Record<Locale, { link: string; count: (n: number) => string; badge: string; sub: string; cta: (n: number) => string }> = {
  en: { link: "Couples", count: (n) => `${n} games for two`, badge: "New · For two", sub: "Questions, dares and two-player classics. Same phone or online.", cta: (n) => `See all ${n} games` },
  es: { link: "Parejas", count: (n) => `${n} juegos para dos`, badge: "Nuevo · Para dos", sub: "Preguntas, retos y clásicos para dos. En el mismo móvil u online.", cta: (n) => `Ver los ${n} juegos` },
  pt: { link: "Casais", count: (n) => `${n} jogos para dois`, badge: "Novo · Para dois", sub: "Perguntas, desafios e clássicos para dois. No mesmo celular ou online.", cta: (n) => `Ver os ${n} jogos` },
  tr: { link: "Çiftler", count: (n) => `İki kişilik ${n} oyun`, badge: "Yeni · İki kişilik", sub: "Sorular, cesaret görevleri ve iki kişilik klasikler. Aynı telefonda ya da online.", cta: (n) => `${n} oyunun hepsini gör` },
  fr: { link: "Couples", count: (n) => `${n} jeux à deux`, badge: "Nouveau · À deux", sub: "Questions, défis et classiques à deux. Sur le même téléphone ou en ligne.", cta: (n) => `Voir les ${n} jeux` },
  de: { link: "Paare", count: (n) => `${n} Spiele zu zweit`, badge: "Neu · Zu zweit", sub: "Fragen, Mutproben und Klassiker für zwei. Auf einem Handy oder online.", cta: (n) => `Alle ${n} Spiele ansehen` },
  it: { link: "Per coppie", count: (n) => `${n} giochi per due`, badge: "Novità · Per due", sub: "Domande, sfide e classici per due. Sullo stesso telefono o online.", cta: (n) => `Vedi tutti i ${n} giochi` },
  pl: { link: "Dla par", count: (n) => `Gry dla dwojga: ${n}`, badge: "Nowość · Dla dwojga", sub: "Pytania, wyzwania i klasyki dla dwojga. Na jednym telefonie albo online.", cta: (n) => `Zobacz wszystkie gry (${n})` },
  nl: { link: "Voor koppels", count: (n) => `${n} ${n === 1 ? "spelletje" : "spelletjes"} voor twee`, badge: "Nieuw · Voor twee", sub: "Vragen, opdrachten en klassiekers voor twee. Op één telefoon of online.", cta: (n) => `Bekijk alle ${n} spelletjes` },
  sv: { link: "För par", count: (n) => `${n} spel för två`, badge: "Nytt · För två", sub: "Frågor, utmaningar och klassiska tvåspelarspel. På samma telefon eller online.", cta: (n) => `Se alla ${n} spel` },
  ja: { link: "カップル向け", count: (n) => `2人で遊べる${n}ゲーム`, badge: "NEW · 2人用", sub: "質問、チャレンジ、2人用の定番ゲーム。1台でもオンラインでも。", cta: (n) => `${n}ゲームをすべて見る` },
  ko: { link: "커플", count: (n) => `둘이 하는 게임 ${n}개`, badge: "새로움 · 둘이서", sub: "질문, 도전, 2인용 고전 게임. 한 폰으로도 온라인으로도.", cta: (n) => `게임 ${n}개 모두 보기` },
};
/** The six question games shown in the home strip. */
export const couplesShowcase = ["compatibility", "thisorthat", "wouldyourather", "truthordare", "deepquestions", "neverhaveiever"];
