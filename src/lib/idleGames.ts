import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, locales, type Locale } from "./i18n";

/**
 * The idle games page (/idle-games/, /ja/houchi-game/ …): GameLake's idle and clicker games, what idle games are and how to get
 * good at them. Only where the market's own term passes the 900 rule (Ahrefs 26 Nov 2026): US "idle games" 30K KD 19 (+ clicker
 * games 68K KD 55, incremental games 7.9K), JP 放置ゲーム 7.5K KD 0 (+ クリッカーゲーム 4.6K), DE idle games 4.7K (+ clicker games
 * 1.6K), SE clicker games 2.1K + idle games 1.0K, FR idle game 1.7K, BR idle games 1.5K + clicker games 1.5K, PL idle games 1.1K,
 * ES idle games 900 KD 13. Under 900: TR 800, IT 700, NL 800, KR 방치형 게임 700. Markets that search the English term keep it in
 * the title. When GameLake ranks for "idle games", "clicker games" comes next.
 */
export const idleSegment: Partial<Record<Locale, string>> = {
  en: "idle-games",
  ja: "houchi-game",
  de: "idle-games",
  sv: "idle-spel",
  fr: "jeux-idle",
  pt: "jogos-idle",
  pl: "gry-idle",
  es: "juegos-idle",
};
export const idleLocales = locales.filter((l) => idleSegment[l]);
export const idlePath = (l: Locale) => (idleSegment[l] ? localePath(l, `${idleSegment[l]}/`) : undefined);
export const idleAlternates = Object.fromEntries(idleLocales.map((l) => [l, idlePath(l)!])) as Partial<Record<Locale, string>>;
export const idleSwitcher = () => Object.fromEntries(locales.map((l) => [l, idlePath(l) ?? localePath(l)])) as Record<Locale, string>;

/** GameLake's idle games, newest last; each with what it grows */
export const IDLE_IDS = ["puddle", "starseed", "candycounter", "lanternnight"] as const;
export const idleGames = (): Game[] => IDLE_IDS.flatMap((id) => games.filter((g) => g.id === id));
export const idleHref = (l: Locale, g: Game) => localePath(l, `${gamesSegment[l]}/${g.slug[l]}/`);

type Words = {
  nav: string;
  title: string;
  description: string;
  h1: string;
  intro: (n: number) => string;
  gamesH2: string;
  /** what each game grows, and its reset */
  grows: Record<(typeof IDLE_IDS)[number], [string, string]>;
  resetLabel: string;
  play: string;
  whatH2: string;
  what: string[];
  tipsH2: string;
  tips: [string, string][];
  faqH2: string;
  faq: [string, string][];
  guideLink: string;
  breadcrumb: string;
};

export const idleWords: Partial<Record<Locale, Words>> = {
  en: {
    nav: "Idle games",
    title: "Idle Games: Free Idle Clicker Games Online",
    description: "Free idle games and clicker games in your browser: grow a puddle into a sea, a red dwarf into a blue giant, a candy stall into an emporium. They keep going while you're away. No download.",
    h1: "Idle Games",
    intro: (n) => `${n} free idle clicker games that keep going while you're away. Tap to start, build things that earn by themselves, and come back to see how far they got.`,
    gamesH2: "Our idle games",
    grows: {
      puddle: ["A puddle into a pond, a lake and the open sea, in a 3D valley.", "New valley: +50% rain for good"],
      starseed: ["A red dwarf into a blue giant, with real-looking 3D planets you tune into resonance.", "Supernova: starseeds, +50% each"],
      candycounter: ["A corner candy stall into an emporium; flavours side by side make mixes.", "New town: sugar stars, +50% each"],
      lanternnight: ["A dark canal town on festival night; one tap lights a chain of lanterns.", "New town: +50% light each"],
    },
    resetLabel: "Reset for a bonus",
    play: "Play",
    whatH2: "What are idle games?",
    what: [
      "An idle game (also called a clicker or incremental game) starts with you tapping or clicking to earn a little. You spend it on things that earn by themselves: rain that falls, worlds that mine, machines that make candy. Those earn more, you buy more, and the numbers grow faster and faster.",
      "Because the things you build keep working, an idle game also moves on while you're away. In our games you come back to whatever was made at half speed, for up to eight hours.",
      "Most idle games have a reset: you start over on purpose, and get a bonus that lasts for good. Each run is faster than the last, so the game keeps opening up.",
    ],
    tipsH2: "How to get good at idle games",
    tips: [
      ["Buy what pays back fastest", "Divide a thing's price by what it adds each second: the smallest number wins. Teach me in our games does this sum for you."],
      ["Don't skip the multipliers", "Mixes, resonance and sights multiply everything at once. One good multiplier often beats ten levels of a single machine."],
      ["Reset a little later than you can", "The bonus grows the further you go past the reset point. Waiting a bit past it usually makes the next run much quicker."],
      ["Check in, don't sit there", "Away time counts at half speed. Short visits a few times a day get you further than one long session."],
    ],
    faqH2: "Idle games: questions",
    faq: [
      ["Are idle games and clicker games the same?", "Nearly. Clicker games lean on tapping, idle games on what keeps earning while you're away; most games, ours included, are both."],
      ["Do these idle games keep going when I close the tab?", "Yes. When you come back, what you built has kept earning at half speed for up to eight hours."],
      ["Is my progress saved?", "In your browser every few seconds, and on your GameLake account if you have one, so you can carry on from another device."],
      ["Are they free?", "Yes. All of them are free to play in your browser, with no download and nothing to buy."],
      ["Which idle game should I start with?", "Puddle to Sea is the calmest, Starseed adds a little puzzle with its orbits, and Candy Counter is about putting the right flavours side by side."],
    ],
    guideLink: "Read our guide to the best idle games",
    breadcrumb: "Breadcrumb",
  },
  ja: {
    nav: "放置ゲーム",
    title: "放置ゲーム：無料で遊べる放置・クリッカーゲーム",
    description: "ブラウザで遊べる無料の放置ゲーム・クリッカーゲーム。水たまりを海に、赤い星を青色巨星に、お菓子の屋台を大きなお店に。遊んでいないあいだも進みます。ダウンロード不要。",
    h1: "放置ゲーム",
    intro: (n) => `遊んでいないあいだも進む、無料の放置クリッカーゲーム ${n} 本。タップで始めて、自動で稼ぐものを育て、戻ってきたらどこまで進んだか見てみましょう。`,
    gamesH2: "GameLake の放置ゲーム",
    grows: {
      puddle: ["3D の谷で、水たまりを池、湖、そして海へ。", "新しい谷：雨がずっと +50%"],
      starseed: ["赤色矮星を青色巨星に。本物そっくりの 3D 惑星の軌道をそろえます。", "超新星：スターシード 1つで +50%"],
      candycounter: ["街角の屋台をお菓子の館に。隣り合う味がミックスになります。", "新しい町：シュガースター 1つで +50%"],
      lanternnight: ["祭りの夜の水路の町。ひとつのタップでちょうちんが連鎖して灯ります。", "新しい町：灯り +50%"],
    },
    resetLabel: "リセットでボーナス",
    play: "遊ぶ",
    whatH2: "放置ゲームとは？",
    what: [
      "放置ゲーム（クリッカーゲーム、インクリメンタルゲームとも呼ばれます）は、最初はタップやクリックで少しずつ稼ぎます。稼いだもので、自分で稼いでくれるもの（降る雨、掘る惑星、お菓子を作る機械）を買い、それがもっと稼いで、数字がどんどん速く増えていきます。",
      "作ったものは働き続けるので、遊んでいないあいだもゲームは進みます。GameLake の放置ゲームでは、最大8時間ぶんが半分の速さで貯まります。",
      "多くの放置ゲームにはリセットがあります。わざと最初からやり直し、ずっと残るボーナスをもらいます。周回のたびに速くなり、ゲームが広がっていきます。",
    ],
    tipsH2: "放置ゲームのコツ",
    tips: [
      ["いちばん早く元が取れるものを買う", "値段を、1秒あたりに増える量で割ります。いちばん小さいものが正解。Teach me がこの計算をしてくれます。"],
      ["倍率を後回しにしない", "ミックス、共鳴、名所はすべてをまとめて何倍にもします。1つのよい倍率は、ひとつの機械の10レベルに勝つこともよくあります。"],
      ["リセットは少し待ってから", "リセットのボーナスは先へ進むほど大きくなります。少し待つだけで次の周回がずっと速くなります。"],
      ["こまめにのぞく", "留守のあいだは半分の速さです。1日に数回のぞくほうが、1回長く遊ぶより進みます。"],
    ],
    faqH2: "放置ゲーム：よくある質問",
    faq: [
      ["放置ゲームとクリッカーゲームは同じ？", "ほぼ同じです。クリッカーはタップ中心、放置は留守中も稼ぐことが中心。GameLake のゲームを含め、多くはその両方です。"],
      ["タブを閉じても進みますか？", "はい。戻ってくると、作ったものが最大8時間、半分の速さで稼いでいます。"],
      ["進み具合は保存されますか？", "数秒ごとにブラウザに、GameLake のアカウントがあればアカウントにも保存され、別の端末で続けられます。"],
      ["無料ですか？", "はい。すべてブラウザで無料で遊べ、ダウンロードも課金もありません。"],
      ["どれから始めればいい？", "いちばんのんびりなのは水たまりから海へ、軌道のパズルが少しあるのがスターシード、味の並べ方を考えるのがキャンディカウンターです。"],
    ],
    guideLink: "",
    breadcrumb: "パンくずリスト",
  },
  de: {
    nav: "Idle Games",
    title: "Idle Games: Kostenlose Idle- und Clicker-Spiele online",
    description: "Kostenlose Idle Games und Clicker-Spiele im Browser: Lass eine Pfütze zum Meer wachsen, einen roten Zwerg zum Blauen Riesen und einen Süßigkeitenstand zum Kaufhaus. Sie laufen weiter, auch wenn du weg bist.",
    h1: "Idle Games",
    intro: (n) => `${n} kostenlose Idle-Clicker-Spiele, die weiterlaufen, während du weg bist. Tippe zum Start, baue Dinge, die von allein verdienen, und schau später nach, wie weit sie gekommen sind.`,
    gamesH2: "Unsere Idle Games",
    grows: {
      puddle: ["Eine Pfütze wird zu Teich, See und offenem Meer, in einem 3D-Tal.", "Neues Tal: +50 % Regen für immer"],
      starseed: ["Ein roter Zwerg wird zum Blauen Riesen, mit echt wirkenden 3D-Planeten in Resonanz.", "Supernova: Sternsamen, je +50 %"],
      candycounter: ["Ein Eckstand wird zum Süßwarenkaufhaus; Sorten nebeneinander ergeben Mischungen.", "Neue Stadt: Zuckersterne, je +50 %"],
      lanternnight: ["Eine dunkle Kanalstadt in der Festnacht; ein Tipp zündet eine Laternenkette an.", "Neue Stadt: je +50 % Licht"],
    },
    resetLabel: "Neustart mit Bonus",
    play: "Spielen",
    whatH2: "Was sind Idle Games?",
    what: [
      "Ein Idle Game (auch Clicker- oder Incremental-Spiel) beginnt damit, dass du tippst oder klickst und ein wenig verdienst. Davon kaufst du Dinge, die von allein verdienen: Regen, der fällt, Welten, die fördern, Maschinen, die Süßes machen. Die verdienen mehr, du kaufst mehr, und die Zahlen wachsen immer schneller.",
      "Weil das Gebaute weiterarbeitet, läuft ein Idle Game auch weiter, wenn du weg bist. In unseren Spielen sammelt sich bis zu acht Stunden lang etwas mit halber Geschwindigkeit an.",
      "Die meisten Idle Games haben einen Neustart: Du fängst absichtlich von vorn an und bekommst einen Bonus, der bleibt. Jeder Durchgang ist schneller als der letzte.",
    ],
    tipsH2: "So wirst du gut in Idle Games",
    tips: [
      ["Kauf, was sich am schnellsten auszahlt", "Teile den Preis durch das, was ein Kauf pro Sekunde bringt: Die kleinste Zahl gewinnt. Teach me rechnet das in unseren Spielen für dich aus."],
      ["Lass die Multiplikatoren nicht aus", "Mischungen, Resonanz und Sehenswürdigkeiten vervielfachen alles auf einmal. Ein guter Multiplikator schlägt oft zehn Stufen einer einzelnen Maschine."],
      ["Starte etwas später neu, als du könntest", "Der Bonus wächst, je weiter du über den Neustartpunkt hinauskommst. Ein bisschen Warten macht den nächsten Durchgang oft viel schneller."],
      ["Schau öfter kurz vorbei", "Abwesenheit zählt mit halber Geschwindigkeit. Ein paar kurze Besuche am Tag bringen mehr als eine lange Runde."],
    ],
    faqH2: "Idle Games: Fragen",
    faq: [
      ["Sind Idle Games und Clicker-Spiele dasselbe?", "Fast. Clicker setzen aufs Tippen, Idle Games auf das, was weiterverdient, während du weg bist; die meisten Spiele, auch unsere, sind beides."],
      ["Laufen die Spiele weiter, wenn ich den Tab schließe?", "Ja. Wenn du zurückkommst, hat das Gebaute bis zu acht Stunden lang mit halber Geschwindigkeit weiterverdient."],
      ["Wird mein Fortschritt gespeichert?", "Alle paar Sekunden im Browser und in deinem GameLake-Konto, falls du eins hast, damit du auf einem anderen Gerät weitermachen kannst."],
      ["Sind die Spiele kostenlos?", "Ja. Alle sind kostenlos im Browser spielbar, ohne Download und ohne etwas zu kaufen."],
      ["Mit welchem Idle Game soll ich anfangen?", "Von der Pfütze zum Meer ist das ruhigste, Starseed hat mit seinen Bahnen ein kleines Rätsel, und bei Candy Counter geht es darum, die richtigen Sorten nebeneinanderzustellen."],
    ],
    guideLink: "",
    breadcrumb: "Navigationspfad",
  },
  sv: {
    nav: "Idle-spel",
    title: "Idle-spel och clicker-spel: gratis online",
    description: "Gratis idle-spel och clicker-spel i webbläsaren: låt en pöl växa till ett hav, en röd dvärg till en blå jätte och ett godisstånd till ett palats. De fortsätter medan du är borta.",
    h1: "Idle-spel och clicker-spel",
    intro: (n) => `${n} gratis idle- och clicker-spel som fortsätter medan du är borta. Tryck för att börja, bygg saker som tjänar av sig själva och kom tillbaka för att se hur långt de har kommit.`,
    gamesH2: "Våra idle-spel",
    grows: {
      puddle: ["En pöl blir damm, sjö och öppet hav, i en 3D-dal.", "Ny dal: +50 % regn för gott"],
      starseed: ["En röd dvärg blir en blå jätte, med verklighetstrogna 3D-planeter i resonans.", "Supernova: stjärnfrön, +50 % var"],
      candycounter: ["Ett hörnstånd blir ett godispalats; smaker bredvid varandra blir blandningar.", "Ny stad: sockerstjärnor, +50 % var"],
      lanternnight: ["En mörk kanalstad på festnatten; ett tryck tänder en kedja av lyktor.", "Ny stad: +50 % ljus var"],
    },
    resetLabel: "Omstart med bonus",
    play: "Spela",
    whatH2: "Vad är idle-spel?",
    what: [
      "Ett idle-spel (även kallat clicker- eller inkrementellt spel) börjar med att du trycker eller klickar och tjänar lite. Det lägger du på saker som tjänar av sig själva: regn som faller, världar som utvinner, maskiner som gör godis. De tjänar mer, du köper mer, och siffrorna växer allt snabbare.",
      "Eftersom det du bygger fortsätter jobba, går ett idle-spel vidare även när du är borta. I våra spel samlas upp till åtta timmar i halv fart.",
      "De flesta idle-spel har en omstart: du börjar om med flit och får en bonus som stannar. Varje omgång går snabbare än den förra.",
    ],
    tipsH2: "Så blir du bra på idle-spel",
    tips: [
      ["Köp det som betalar sig snabbast", "Dela priset med vad köpet ger i sekunden: det minsta talet vinner. Teach me räknar ut det åt dig i våra spel."],
      ["Hoppa inte över multiplikatorerna", "Blandningar, resonans och sevärdheter mångdubblar allt på en gång. En bra multiplikator slår ofta tio nivåer av en enda maskin."],
      ["Börja om lite senare än du kan", "Bonusen växer ju längre förbi omstartspunkten du kommer. Att vänta lite gör ofta nästa omgång mycket snabbare."],
      ["Titta in ofta", "Bortatid räknas i halv fart. Några korta besök om dagen tar dig längre än en lång stund."],
    ],
    faqH2: "Idle-spel: frågor",
    faq: [
      ["Är idle-spel och clicker-spel samma sak?", "Nästan. Clicker-spel bygger på att trycka, idle-spel på det som tjänar medan du är borta; de flesta spel, våra också, är både och."],
      ["Fortsätter spelen när jag stänger fliken?", "Ja. När du kommer tillbaka har det du byggt tjänat i halv fart i upp till åtta timmar."],
      ["Sparas mina framsteg?", "I webbläsaren med några sekunders mellanrum, och på ditt GameLake-konto om du har ett, så att du kan fortsätta på en annan enhet."],
      ["Är de gratis?", "Ja. Alla är gratis att spela i webbläsaren, utan nedladdning och utan köp."],
      ["Vilket idle-spel ska jag börja med?", "Från Pöl till Hav är lugnast, Starseed har ett litet pussel med banorna, och i Candy Counter gäller det att ställa rätt smaker bredvid varandra."],
    ],
    guideLink: "",
    breadcrumb: "Brödsmulor",
  },
  fr: {
    nav: "Jeux idle",
    title: "Jeux idle : jeux idle et clicker gratuits en ligne",
    description: "Jeux idle et jeux clicker gratuits dans le navigateur : fais d'une flaque une mer, d'une naine rouge une géante bleue et d'une échoppe de bonbons un palais. Ils continuent pendant ton absence.",
    h1: "Jeux idle",
    intro: (n) => `${n} jeux idle clicker gratuits qui continuent pendant ton absence. Touche pour commencer, construis des choses qui rapportent toutes seules et reviens voir jusqu'où elles sont allées.`,
    gamesH2: "Nos jeux idle",
    grows: {
      puddle: ["Une flaque devient étang, lac puis mer, dans une vallée en 3D.", "Nouvelle vallée : +50 % de pluie pour de bon"],
      starseed: ["Une naine rouge devient géante bleue, avec des planètes 3D réalistes mises en résonance.", "Supernova : graines d'étoile, +50 % chacune"],
      candycounter: ["Une petite échoppe devient palais des douceurs ; les parfums côte à côte font des mélanges.", "Nouvelle ville : étoiles de sucre, +50 % chacune"],
      lanternnight: ["Une ville de canaux sombre un soir de fête ; une touche allume une chaîne de lanternes.", "Nouvelle ville : +50 % de lumière chacune"],
    },
    resetLabel: "Recommencer avec un bonus",
    play: "Jouer",
    whatH2: "Qu'est-ce qu'un jeu idle ?",
    what: [
      "Un jeu idle (aussi appelé jeu clicker ou incrémental) commence quand tu touches ou cliques pour gagner un peu. Tu dépenses ce gain en choses qui rapportent toutes seules : une pluie qui tombe, des mondes qui extraient, des machines à bonbons. Elles rapportent plus, tu achètes plus, et les chiffres grimpent de plus en plus vite.",
      "Comme ce que tu construis continue de travailler, le jeu avance aussi pendant ton absence. Dans nos jeux, jusqu'à huit heures s'accumulent à mi-vitesse.",
      "La plupart des jeux idle ont une remise à zéro : tu recommences exprès et gagnes un bonus qui reste. Chaque partie va plus vite que la précédente.",
    ],
    tipsH2: "Comment devenir bon aux jeux idle",
    tips: [
      ["Achète ce qui se rembourse le plus vite", "Divise le prix par ce que l'achat rapporte chaque seconde : le plus petit nombre gagne. Teach me fait ce calcul pour toi dans nos jeux."],
      ["Ne néglige pas les multiplicateurs", "Mélanges, résonance et lieux multiplient tout d'un coup. Un bon multiplicateur bat souvent dix niveaux d'une seule machine."],
      ["Recommence un peu plus tard que possible", "Le bonus grandit à mesure que tu dépasses le seuil. Attendre un peu rend souvent la partie suivante bien plus rapide."],
      ["Passe souvent, brièvement", "L'absence compte à mi-vitesse. Quelques courtes visites par jour mènent plus loin qu'une longue séance."],
    ],
    faqH2: "Jeux idle : questions",
    faq: [
      ["Jeux idle et jeux clicker, c'est pareil ?", "Presque. Les clickers misent sur les touches, les jeux idle sur ce qui rapporte pendant ton absence ; la plupart des jeux, dont les nôtres, sont les deux."],
      ["Les jeux continuent-ils quand je ferme l'onglet ?", "Oui. À ton retour, ce que tu as construit a continué de rapporter à mi-vitesse pendant jusqu'à huit heures."],
      ["Ma progression est-elle sauvegardée ?", "Dans ton navigateur toutes les quelques secondes, et sur ton compte GameLake si tu en as un, pour continuer sur un autre appareil."],
      ["Sont-ils gratuits ?", "Oui. Tous se jouent gratuitement dans le navigateur, sans téléchargement et sans rien à acheter."],
      ["Par quel jeu idle commencer ?", "De la Flaque à la Mer est le plus calme, Starseed ajoute une petite énigme avec ses orbites, et Candy Counter consiste à placer les bons parfums côte à côte."],
    ],
    guideLink: "",
    breadcrumb: "Fil d'Ariane",
  },
  pt: {
    nav: "Jogos idle",
    title: "Jogos Idle: jogos idle e clicker grátis online",
    description: "Jogos idle e jogos clicker grátis no navegador: faça uma poça virar mar, uma anã vermelha virar gigante azul e uma banquinha de doces virar empório. Eles continuam enquanto você está fora.",
    h1: "Jogos idle",
    intro: (n) => `${n} jogos idle clicker grátis que continuam enquanto você está fora. Toque para começar, construa coisas que rendem sozinhas e volte para ver até onde chegaram.`,
    gamesH2: "Nossos jogos idle",
    grows: {
      puddle: ["Uma poça vira lagoa, lago e mar aberto, num vale em 3D.", "Novo vale: +50% de chuva para sempre"],
      starseed: ["Uma anã vermelha vira gigante azul, com planetas 3D realistas em ressonância.", "Supernova: sementes estelares, +50% cada"],
      candycounter: ["Uma banquinha de esquina vira empório; sabores lado a lado fazem misturas.", "Nova cidade: estrelas de açúcar, +50% cada"],
      lanternnight: ["Uma cidade de canais escura em noite de festa; um toque acende uma corrente de lanternas.", "Nova cidade: +50% de luz cada"],
    },
    resetLabel: "Recomeçar com bônus",
    play: "Jogar",
    whatH2: "O que são jogos idle?",
    what: [
      "Um jogo idle (também chamado de clicker ou incremental) começa com você tocando ou clicando para ganhar um pouco. Você gasta em coisas que rendem sozinhas: chuva que cai, mundos que extraem, máquinas que fazem doces. Elas rendem mais, você compra mais, e os números crescem cada vez mais rápido.",
      "Como o que você constrói continua trabalhando, o jogo também avança quando você sai. Nos nossos jogos, até oito horas se acumulam na metade da velocidade.",
      "A maioria dos jogos idle tem um recomeço: você volta do zero de propósito e ganha um bônus que fica. Cada rodada é mais rápida que a anterior.",
    ],
    tipsH2: "Como mandar bem em jogos idle",
    tips: [
      ["Compre o que se paga mais rápido", "Divida o preço pelo que a compra rende por segundo: o menor número vence. O Teach me faz essa conta para você nos nossos jogos."],
      ["Não deixe os multiplicadores de lado", "Misturas, ressonância e pontos turísticos multiplicam tudo de uma vez. Um bom multiplicador muitas vezes vale mais que dez níveis de uma máquina."],
      ["Recomece um pouco depois do que daria", "O bônus cresce quanto mais você passa do ponto de recomeço. Esperar um pouco costuma deixar a rodada seguinte bem mais rápida."],
      ["Passe para ver várias vezes", "O tempo fora conta na metade da velocidade. Algumas visitas curtas por dia rendem mais que uma sessão longa."],
    ],
    faqH2: "Jogos idle: perguntas",
    faq: [
      ["Jogos idle e jogos clicker são a mesma coisa?", "Quase. Os clickers apostam nos toques, os idle no que rende enquanto você está fora; a maioria, incluindo os nossos, é as duas coisas."],
      ["Os jogos continuam se eu fechar a aba?", "Sim. Quando você volta, o que construiu continuou rendendo na metade da velocidade por até oito horas."],
      ["Meu progresso fica salvo?", "No navegador a cada poucos segundos, e na sua conta GameLake se você tiver uma, para continuar em outro aparelho."],
      ["São grátis?", "Sim. Todos são grátis no navegador, sem download e sem nada para comprar."],
      ["Por qual jogo idle começar?", "Da Poça ao Mar é o mais tranquilo, Starseed tem um pequeno quebra-cabeça com as órbitas e em Candy Counter o segredo é colocar os sabores certos lado a lado."],
    ],
    guideLink: "",
    breadcrumb: "Navegação",
  },
  pl: {
    nav: "Gry idle",
    title: "Gry idle: darmowe gry idle i clicker online",
    description: "Darmowe gry idle i gry clicker w przeglądarce: zmień kałużę w morze, czerwonego karła w niebieskiego olbrzyma, a budkę ze słodyczami w dom słodyczy. Grają dalej, gdy cię nie ma.",
    h1: "Gry idle",
    intro: (n) => `${n} darmowe gry idle i clicker, które toczą się dalej, gdy cię nie ma. Stuknij, żeby zacząć, buduj rzeczy, które same zarabiają, i wróć zobaczyć, jak daleko zaszły.`,
    gamesH2: "Nasze gry idle",
    grows: {
      puddle: ["Kałuża staje się stawem, jeziorem i otwartym morzem, w dolinie 3D.", "Nowa dolina: +50% deszczu na zawsze"],
      starseed: ["Czerwony karzeł staje się niebieskim olbrzymem, z realistycznymi planetami 3D w rezonansie.", "Supernowa: gwiezdne nasiona, każde +50%"],
      candycounter: ["Budka na rogu staje się domem słodyczy; smaki obok siebie tworzą mieszanki.", "Nowe miasto: cukrowe gwiazdki, każda +50%"],
      lanternnight: ["Ciemne miasto kanałów w noc święta; jedno dotknięcie zapala łańcuch lampionów.", "Nowe miasto: każde +50% światła"],
    },
    resetLabel: "Restart z bonusem",
    play: "Graj",
    whatH2: "Czym są gry idle?",
    what: [
      "Gra idle (zwana też grą clicker albo inkrementalną) zaczyna się od stukania lub klikania, żeby trochę zarobić. Wydajesz to na rzeczy, które same zarabiają: deszcz, który pada, światy, które wydobywają, maszyny, które robią słodycze. Zarabiają więcej, kupujesz więcej, a liczby rosną coraz szybciej.",
      "Ponieważ to, co zbudujesz, dalej pracuje, gra idzie naprzód także wtedy, gdy cię nie ma. W naszych grach zbiera się do ośmiu godzin z połową prędkości.",
      "Większość gier idle ma restart: zaczynasz od nowa celowo i dostajesz bonus, który zostaje. Każde podejście jest szybsze od poprzedniego.",
    ],
    tipsH2: "Jak dobrze grać w gry idle",
    tips: [
      ["Kupuj to, co zwraca się najszybciej", "Podziel cenę przez to, co zakup daje na sekundę: wygrywa najmniejsza liczba. Teach me liczy to za ciebie w naszych grach."],
      ["Nie pomijaj mnożników", "Mieszanki, rezonans i atrakcje mnożą wszystko naraz. Jeden dobry mnożnik często bije dziesięć poziomów jednej maszyny."],
      ["Restartuj trochę później, niż możesz", "Bonus rośnie, im dalej przekroczysz próg restartu. Odrobina czekania często bardzo przyspiesza kolejne podejście."],
      ["Zaglądaj często", "Czas nieobecności liczy się z połową prędkości. Kilka krótkich wizyt dziennie da więcej niż jedna długa sesja."],
    ],
    faqH2: "Gry idle: pytania",
    faq: [
      ["Czy gry idle i gry clicker to to samo?", "Prawie. Clickery stawiają na stukanie, gry idle na to, co zarabia, gdy cię nie ma; większość gier, także naszych, to jedno i drugie."],
      ["Czy gry toczą się, gdy zamknę kartę?", "Tak. Gdy wrócisz, to, co zbudowałeś, zarabiało z połową prędkości przez maksymalnie osiem godzin."],
      ["Czy mój postęp się zapisuje?", "Co kilka sekund w przeglądarce, a także na koncie GameLake, jeśli je masz, więc możesz grać dalej na innym urządzeniu."],
      ["Czy są darmowe?", "Tak. Wszystkie są darmowe w przeglądarce, bez pobierania i bez kupowania czegokolwiek."],
      ["Od której gry idle zacząć?", "Od Kałuży do Morza jest najspokojniejsza, Starseed ma małą łamigłówkę z orbitami, a w Candy Counter chodzi o stawianie właściwych smaków obok siebie."],
    ],
    guideLink: "",
    breadcrumb: "Ścieżka nawigacji",
  },
  es: {
    nav: "Juegos idle",
    title: "Juegos Idle: juegos idle y clicker gratis online",
    description: "Juegos idle y juegos clicker gratis en el navegador: convierte un charco en mar, una enana roja en gigante azul y un puesto de dulces en un emporio. Siguen avanzando mientras no estás.",
    h1: "Juegos idle",
    intro: (n) => `${n} juegos idle clicker gratis que siguen avanzando mientras no estás. Toca para empezar, construye cosas que ganan solas y vuelve a ver hasta dónde han llegado.`,
    gamesH2: "Nuestros juegos idle",
    grows: {
      puddle: ["Un charco se vuelve estanque, lago y mar abierto, en un valle en 3D.", "Valle nuevo: +50% de lluvia para siempre"],
      starseed: ["Una enana roja se vuelve gigante azul, con planetas 3D realistas en resonancia.", "Supernova: semillas estelares, +50% cada una"],
      candycounter: ["Un puesto de esquina se vuelve emporio; los sabores juntos hacen mezclas.", "Ciudad nueva: estrellas de azúcar, +50% cada una"],
      lanternnight: ["Un pueblo de canales a oscuras en noche de fiesta; un toque enciende una cadena de faroles.", "Ciudad nueva: +50% de luz cada una"],
    },
    resetLabel: "Reiniciar con bonificación",
    play: "Jugar",
    whatH2: "¿Qué son los juegos idle?",
    what: [
      "Un juego idle (también llamado clicker o incremental) empieza con que tocas o haces clic para ganar un poco. Lo gastas en cosas que ganan solas: lluvia que cae, mundos que extraen, máquinas que hacen dulces. Ganan más, compras más y los números crecen cada vez más rápido.",
      "Como lo que construyes sigue trabajando, el juego también avanza cuando no estás. En nuestros juegos se acumulan hasta ocho horas a media velocidad.",
      "La mayoría de los juegos idle tienen un reinicio: empiezas de cero a propósito y ganas una bonificación que se queda. Cada partida va más rápido que la anterior.",
    ],
    tipsH2: "Cómo jugar bien a los juegos idle",
    tips: [
      ["Compra lo que antes se paga solo", "Divide el precio entre lo que la compra da por segundo: gana el número más pequeño. Teach me hace esa cuenta por ti en nuestros juegos."],
      ["No te saltes los multiplicadores", "Mezclas, resonancia y lugares lo multiplican todo a la vez. Un buen multiplicador suele valer más que diez niveles de una sola máquina."],
      ["Reinicia un poco más tarde de lo que podrías", "La bonificación crece cuanto más pasas del punto de reinicio. Esperar un poco suele hacer la siguiente partida mucho más rápida."],
      ["Pásate a menudo", "El tiempo fuera cuenta a media velocidad. Unas cuantas visitas cortas al día te llevan más lejos que una sesión larga."],
    ],
    faqH2: "Juegos idle: preguntas",
    faq: [
      ["¿Juegos idle y juegos clicker son lo mismo?", "Casi. Los clicker se basan en tocar, los idle en lo que se gana mientras no estás; la mayoría, los nuestros incluidos, son las dos cosas."],
      ["¿Siguen avanzando si cierro la pestaña?", "Sí. Al volver, lo que construiste habrá seguido ganando a media velocidad durante hasta ocho horas."],
      ["¿Se guarda mi progreso?", "En el navegador cada pocos segundos, y en tu cuenta de GameLake si tienes una, para seguir desde otro dispositivo."],
      ["¿Son gratis?", "Sí. Todos son gratis en el navegador, sin descargas y sin nada que comprar."],
      ["¿Con qué juego idle empiezo?", "Del Charco al Mar es el más tranquilo, Starseed añade un pequeño rompecabezas con sus órbitas y en Candy Counter se trata de juntar los sabores adecuados."],
    ],
    guideLink: "",
    breadcrumb: "Ruta de navegación",
  },
};
