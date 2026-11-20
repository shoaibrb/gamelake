import type { Locale } from "@/lib/i18n";
import type { CoachKind } from "./teach";

/** "Teach me" in Snake: Hops' coaching lines, and the note that a coached game stays off the leaderboard. */
export type SnakeTeachStrings = {
  on: (kind: CoachKind) => string;
  /** Shown when Teach me is first turned on. */
  hello: string;
  /** End card / Hops: the score of a coached game isn't sent to the leaderboard. */
  practice: string;
};

export const snakeTeach: Record<Locale, SnakeTeachStrings> = {
  en: {
    hello: "I'll slow things down a little and show you a safe way to the food. Follow the arrow!",
    practice: "Teach me was on, so this score is for practice and stays off the leaderboard.",
    on: (k) =>
      ({
        food: "The way to the food is clear. Follow the dots.",
        tail: "Follow your tail. The space behind it keeps opening up, so you can't get stuck there.",
        corner: "Don't head straight for it: that way leads into a pocket smaller than you. Go round.",
        longWay: "The food is behind your body. Take the long way round instead of squeezing past yourself.",
        wrap: "No walls here: slip out through the edge and you pop up on the other side, closer to the food.",
        wall: "The walls are solid on Hard. Turn now, before your head reaches the edge.",
        edges: "You're long now. Sweep along the edges and keep the middle open for turning.",
        stuck: "Tight spot! Take the way with the most room and let your tail open a gap.",
      })[k],
  },
  es: {
    hello: "Iré un poco más despacio y te enseñaré un camino seguro hasta la comida. ¡Sigue la flecha!",
    practice: "Enséñame estaba activado, así que esta puntuación es de práctica y no entra en la clasificación.",
    on: (k) =>
      ({
        food: "El camino hasta la comida está libre. Sigue los puntos.",
        tail: "Sigue tu cola. El hueco detrás de ella se va abriendo, así que ahí no te quedas atrapada.",
        corner: "No vayas directa: por ahí hay un rincón más pequeño que tú. Rodéalo.",
        longWay: "La comida está detrás de tu cuerpo. Da la vuelta larga en vez de apretujarte junto a ti misma.",
        wrap: "Aquí no hay paredes: sal por el borde y aparecerás al otro lado, más cerca de la comida.",
        wall: "En Difícil las paredes son sólidas. Gira ya, antes de que la cabeza llegue al borde.",
        edges: "Ya eres larga. Recorre los bordes y deja el centro libre para girar.",
        stuck: "¡Qué apuro! Ve por donde haya más sitio y deja que tu cola abra un hueco.",
      })[k],
  },
  pt: {
    hello: "Vou deixar tudo um pouco mais devagar e mostrar um caminho seguro até a comida. Siga a seta!",
    practice: "O Me ensina estava ligado, então esta pontuação é de treino e fica fora do ranking.",
    on: (k) =>
      ({
        food: "O caminho até a comida está livre. Siga os pontinhos.",
        tail: "Siga o seu rabo. O espaço atrás dele vai se abrindo, então ali você não fica presa.",
        corner: "Não vá direto: por ali tem um cantinho menor que você. Dê a volta.",
        longWay: "A comida está atrás do seu corpo. Dê a volta longa em vez de se espremer ao lado de si mesma.",
        wrap: "Aqui não tem paredes: saia pela borda e você aparece do outro lado, mais perto da comida.",
        wall: "No Difícil as paredes são sólidas. Vire agora, antes de a cabeça chegar à borda.",
        edges: "Você já está comprida. Passe pelas bordas e deixe o meio livre para manobrar.",
        stuck: "Que aperto! Vá para onde tiver mais espaço e deixe o rabo abrir uma brecha.",
      })[k],
  },
  tr: {
    hello: "Oyunu biraz yavaşlatıp sana yeme giden güvenli bir yol göstereceğim. Oku takip et!",
    practice: "Öğret açıktı, bu yüzden bu puan alıştırma sayılır ve sıralamaya girmez.",
    on: (k) =>
      ({
        food: "Yeme giden yol açık. Noktaları takip et.",
        tail: "Kuyruğunu takip et. Arkasındaki boşluk hep açılır, orada sıkışıp kalmazsın.",
        corner: "Doğrudan gitme: o yol senden küçük bir köşeye çıkıyor. Etrafından dolaş.",
        longWay: "Yem gövdenin arkasında. Kendi yanından sıkışarak geçmek yerine uzun yoldan dolaş.",
        wrap: "Burada duvar yok: kenardan çık, öbür taraftan yeme daha yakın bir yerden girersin.",
        wall: "Zor seviyede duvarlar sağlam. Başın kenara varmadan şimdi dön.",
        edges: "Artık uzunsun. Kenarlar boyunca dolaş, ortayı dönüşler için boş bırak.",
        stuck: "Sıkışık bir yer! En çok boşluk olan yöne git ve kuyruğunun yol açmasını bekle.",
      })[k],
  },
  fr: {
    hello: "Je ralentis un peu le jeu et je vous montre un chemin sûr jusqu'à la nourriture. Suivez la flèche !",
    practice: "Apprends-moi était activé : ce score compte comme un entraînement et n'entre pas au classement.",
    on: (k) =>
      ({
        food: "Le chemin vers la nourriture est libre. Suivez les points.",
        tail: "Suivez votre queue. L'espace derrière elle se libère sans cesse, vous ne pouvez pas y rester coincé.",
        corner: "N'y allez pas tout droit : ce chemin mène à un recoin plus petit que vous. Contournez-le.",
        longWay: "La nourriture est derrière votre corps. Faites le grand tour au lieu de vous faufiler le long de vous-même.",
        wrap: "Pas de murs ici : sortez par le bord et vous réapparaissez de l'autre côté, plus près de la nourriture.",
        wall: "En Difficile, les murs sont solides. Tournez maintenant, avant que la tête n'atteigne le bord.",
        edges: "Vous êtes long maintenant. Longez les bords et gardez le milieu libre pour tourner.",
        stuck: "Passage serré ! Prenez le côté le plus dégagé et laissez votre queue ouvrir une brèche.",
      })[k],
  },
  de: {
    hello: "Ich mache das Spiel etwas langsamer und zeige dir einen sicheren Weg zum Futter. Folge dem Pfeil!",
    practice: "„Zeig's mir“ war an, darum zählt diese Punktzahl als Übung und kommt nicht in die Bestenliste.",
    on: (k) =>
      ({
        food: "Der Weg zum Futter ist frei. Folge den Punkten.",
        tail: "Folge deinem Schwanz. Der Platz dahinter wird immer wieder frei, dort sitzt du nie fest.",
        corner: "Nicht direkt hin: Dieser Weg führt in eine Ecke, die kleiner ist als du. Lauf außen herum.",
        longWay: "Das Futter liegt hinter deinem Körper. Nimm den langen Weg, statt dich an dir selbst vorbeizuquetschen.",
        wrap: "Hier gibt es keine Wände: Schlüpf über den Rand hinaus und du kommst auf der anderen Seite näher am Futter wieder rein.",
        wall: "Auf Schwer sind die Wände fest. Bieg jetzt ab, bevor dein Kopf den Rand erreicht.",
        edges: "Du bist jetzt lang. Zieh deine Bahnen am Rand entlang und lass die Mitte zum Wenden frei.",
        stuck: "Eng hier! Nimm die Seite mit dem meisten Platz und lass deinen Schwanz eine Lücke öffnen.",
      })[k],
  },
  it: {
    hello: "Rallento un po' il gioco e ti mostro una strada sicura verso il cibo. Segui la freccia!",
    practice: "Insegnami era attivo, quindi questo punteggio è solo di allenamento e non va in classifica.",
    on: (k) =>
      ({
        food: "La strada verso il cibo è libera. Segui i puntini.",
        tail: "Segui la tua coda. Lo spazio dietro continua ad aprirsi, quindi non rischi di restare bloccato.",
        corner: "Non andarci dritto: da lì finisci in una tasca più piccola di te. Fai il giro.",
        longWay: "Il cibo è dietro al tuo corpo. Fai il giro largo invece di strisciare contro te stesso.",
        wrap: "Qui non ci sono muri: esci dal bordo e ricompari dall'altra parte, più vicino al cibo.",
        wall: "In Difficile i muri sono solidi. Gira adesso, prima che la testa arrivi al bordo.",
        edges: "Ormai sei lungo. Costeggia i bordi e lascia libero il centro per girare.",
        stuck: "Posto stretto! Prendi la strada con più spazio e lascia che la coda apra un varco.",
      })[k],
  },
  pl: {
    hello: "Trochę zwolnię grę i pokażę ci bezpieczną drogę do jedzenia. Idź za strzałką!",
    practice: "Tryb „Naucz mnie” był włączony, więc ten wynik to trening i nie trafi do rankingu.",
    on: (k) =>
      ({
        food: "Droga do jedzenia jest wolna. Idź za kropkami.",
        tail: "Podążaj za ogonem. Miejsce za nim stale się zwalnia, więc tam nie utkniesz.",
        corner: "Nie jedź prosto na jedzenie: tam czeka kieszeń mniejsza niż ty. Objedź ją dookoła.",
        longWay: "Jedzenie jest za twoim ciałem. Wybierz długą drogę dookoła, zamiast przeciskać się obok siebie.",
        wrap: "Tu nie ma ścian: wyjedź przez krawędź, a pojawisz się po drugiej stronie, bliżej jedzenia.",
        wall: "Na poziomie Trudny ściany są twarde. Skręć teraz, zanim głowa dotrze do krawędzi.",
        edges: "Masz już długiego węża. Płyń wzdłuż krawędzi i zostaw środek wolny do skrętów.",
        stuck: "Ciasno! Wybierz drogę z największą ilością miejsca i poczekaj, aż ogon odsłoni lukę.",
      })[k],
  },
  nl: {
    hello: "Ik zet het tempo iets lager en laat je een veilige weg naar het eten zien. Volg de pijl!",
    practice: "Leer het me stond aan, dus deze score is om te oefenen en komt niet op de ranglijst.",
    on: (k) =>
      ({
        food: "De weg naar het eten is vrij. Volg de stipjes.",
        tail: "Volg je staart. De ruimte erachter komt steeds vrij, dus je kunt daar niet vastlopen.",
        corner: "Ga er niet recht op af: dan beland je in een hoekje dat kleiner is dan jij. Ga eromheen.",
        longWay: "Het eten ligt achter je lijf. Neem de lange weg eromheen in plaats van langs jezelf te knijpen.",
        wrap: "Hier zijn geen muren: glip door de rand naar buiten en je komt aan de andere kant weer uit, dichter bij het eten.",
        wall: "De muren zijn massief op Moeilijk. Draai nu, voordat je kop de rand raakt.",
        edges: "Je bent nu lang. Veeg langs de randen en houd het midden vrij om te draaien.",
        stuck: "Krap! Kies de weg met de meeste ruimte en laat je staart een gat openen.",
      })[k],
  },
  sv: {
    hello: "Jag saktar ner lite och visar dig en säker väg till maten. Följ pilen!",
    practice: "Lär mig var på, så den här poängen är bara övning och hamnar inte på topplistan.",
    on: (k) =>
      ({
        food: "Vägen till maten är fri. Följ prickarna.",
        tail: "Följ din svans. Utrymmet bakom den öppnar sig hela tiden, så där kan du inte fastna.",
        corner: "Gå inte rakt mot den: den vägen leder in i en ficka som är mindre än du. Ta en omväg.",
        longWay: "Maten ligger bakom din kropp. Ta den långa vägen runt i stället för att tränga dig förbi dig själv.",
        wrap: "Inga väggar här: glid ut genom kanten så dyker du upp på andra sidan, närmare maten.",
        wall: "Väggarna är fasta på Svår. Sväng nu, innan huvudet når kanten.",
        edges: "Du är lång nu. Svep längs kanterna och håll mitten öppen för svängar.",
        stuck: "Trångt! Ta vägen med mest utrymme och låt svansen öppna en lucka.",
      })[k],
  },
  ja: {
    hello: "ちょっとゆっくりにして、エサまでの安全な道を教えますね。矢印について行ってください！",
    practice: "「教えて」がオンだったので、このスコアは練習用です。ランキングには載りません。",
    on: (k) =>
      ({
        food: "エサまでの道は空いています。ドットについて行きましょう。",
        tail: "しっぽを追いかけましょう。しっぽの後ろは空きつづけるので、行き止まりになりません。",
        corner: "まっすぐ向かわないで。その先は自分より小さい袋小路です。回り込みましょう。",
        longWay: "エサは体の向こう側です。自分の体をかすめて通らず、遠回りしましょう。",
        wrap: "ここには壁がありません。端から出ると反対側に出てきて、エサに近づけます。",
        wall: "「むずかしい」では壁にぶつかります。頭が端に着く前に、今のうちに曲がりましょう。",
        edges: "ずいぶん長くなりましたね。端に沿って動いて、真ん中は曲がるために空けておきましょう。",
        stuck: "ピンチ！いちばん広い道に進んで、しっぽが空くのを待ちましょう。",
      })[k],
  },
  ko: {
    hello: "내가 속도를 조금 늦추고 먹이까지 가는 안전한 길을 보여 줄게. 화살표를 따라가!",
    practice: "가르쳐 줘가 켜져 있어서 이 점수는 연습용이야. 순위표에는 안 올라가.",
    on: (k) =>
      ({
        food: "먹이까지 가는 길이 뻥 뚫렸어. 점을 따라가.",
        tail: "꼬리를 따라가. 꼬리 뒤 공간은 계속 열리니까 거기선 갇힐 일이 없어.",
        corner: "곧장 가지 마: 그쪽은 네 몸보다 작은 구석으로 이어져. 돌아서 가.",
        longWay: "먹이가 네 몸 뒤에 있어. 몸 옆으로 비집고 가지 말고 멀리 돌아서 가.",
        wrap: "여긴 벽이 없어: 가장자리로 빠져나가면 반대편으로 나와서 먹이에 더 가까워져.",
        wall: "어려움에서는 벽이 단단해. 머리가 가장자리에 닿기 전에 지금 돌아.",
        edges: "이제 꽤 길어졌어. 가장자리를 따라 돌고 가운데는 회전할 공간으로 비워 둬.",
        stuck: "위험해! 공간이 제일 넓은 쪽으로 가서 꼬리가 틈을 열어 주게 해.",
      })[k],
  },
};
