import type { Locale } from "@/lib/i18n";

/** What Hops' "Teach me" coach points out. */
export type TipKind = "next" | "gold" | "turtle" | "two" | "streak";

export type WhackStrings = {
  help: string;
  helpTouch: string;
  /** Stat labels. */
  time: string;
  combo: string;
  /** Start button over the field. */
  start: string;
  startTouch: string;
  paused: string;
  pause: string;
  resume: string;
  overTitle: string;
  overBody: string;
  /** End card cells. */
  hits: string;
  bestCombo: string;
  race: { intro: string; help: string };
  teach: { hello: string; practice: string; on: Record<TipKind, string> };
  hop: {
    start: string[];
    combo: (mult: number) => string;
    gold: string[];
    turtle: string[];
    lost: string;
    hurry: string;
    great: string[];
    ok: string[];
  };
};

export const whackStrings: Record<Locale, WhackStrings> = {
  en: {
    help: "Click the moles (or press Q W E / A S D / Z X C) before they hide. Golden moles are worth 5×, and don't bonk the sleepy turtle! P to pause.",
    helpTouch: "Tap the moles. Gold ones score 5×. Let the turtle sleep!",
    time: "Time",
    combo: "Combo",
    start: "Click or press a key to start",
    startTouch: "Tap to start",
    paused: "Paused. Tap to go on",
    pause: "Pause",
    resume: "Go on",
    overTitle: "Time's up!",
    overBody: "Those moles are quick! One more round?",
    hits: "Moles",
    bestCombo: "Best combo",
    race: {
      intro: "Same moles for both of you. Most points in 60 seconds wins!",
      help: "You both get the same Medium round: the same moles pop up in the same holes at the same moments. Most points when the 60 seconds are up wins.",
    },
    teach: {
      hello:
        "I'll point at the next mole before it pops up. Coached rounds are practice: no best score.",
      practice:
        "Coached rounds are practice, so this score isn't saved as your best.",
      on: {
        next: "That hole is next! Get your mallet ready over it before the mole pops up.",
        gold: "A golden mole! Tap it first: it's worth 5 times more and hides fast.",
        turtle:
          "Leave the turtle alone! He's only napping, and bonking him costs points.",
        two: "Two moles up! Tap the one that came up first: it will hide first.",
        streak:
          "Five in a row: double points! Don't let any mole get away, or the combo starts over.",
      },
    },
    hop: {
      start: ["Mallets ready!", "Here come the moles!", "Bonk time!"],
      combo: (m) => `Combo ×${m}!`,
      gold: ["Golden mole! Shiny!", "Ka-ching!", "Gold bonk!"],
      turtle: [
        "Oops! Not the turtle!",
        "Shh, he was sleeping!",
        "Poor turtle!",
      ],
      lost: "One got away! Combo reset.",
      hurry: "10 seconds left!",
      great: ["What a round!", "Mole master!", "Bonk-tastic!"],
      ok: ["Nice whacking!", "Good round!", "The moles felt that!"],
    },
  },
  es: {
    help: "Haz clic en los topos (o pulsa Q W E / A S D / Z X C) antes de que se escondan. Los topos dorados valen 5×, ¡y no golpees a la tortuga dormilona! P para pausar.",
    helpTouch:
      "Toca los topos. Los dorados valen 5×. ¡Deja dormir a la tortuga!",
    time: "Tiempo",
    combo: "Combo",
    start: "Haz clic o pulsa una tecla para empezar",
    startTouch: "Toca para empezar",
    paused: "Pausa. Toca para seguir",
    pause: "Pausa",
    resume: "Seguir",
    overTitle: "¡Se acabó el tiempo!",
    overBody: "¡Qué rápidos son esos topos! ¿Otra ronda?",
    hits: "Topos",
    bestCombo: "Mejor combo",
    race: {
      intro:
        "Los mismos topos para los dos. ¡Gana quien haga más puntos en 60 segundos!",
      help: "Los dos juegan la misma ronda Media: los mismos topos salen por los mismos agujeros en el mismo momento. Gana quien tenga más puntos al acabar los 60 segundos.",
    },
    teach: {
      hello:
        "Te señalo el próximo topo antes de que salga. Las rondas con ayuda son práctica: no cuentan como récord.",
      practice:
        "Las rondas con ayuda son práctica, así que esta puntuación no se guarda como récord.",
      on: {
        next: "¡Ese agujero es el siguiente! Ten el mazo listo encima antes de que salga el topo.",
        gold: "¡Un topo dorado! Tócalo primero: vale 5 veces más y se esconde rápido.",
        turtle:
          "¡Deja a la tortuga! Solo está durmiendo la siesta y golpearla resta puntos.",
        two: "¡Dos topos fuera! Toca primero el que salió antes: se esconderá antes.",
        streak:
          "Cinco seguidos: ¡puntos dobles! No dejes escapar ningún topo o el combo vuelve a empezar.",
      },
    },
    hop: {
      start: ["¡Mazos listos!", "¡Ahí vienen los topos!", "¡A golpear!"],
      combo: (m) => `¡Combo ×${m}!`,
      gold: ["¡Topo dorado! ¡Cómo brilla!", "¡Premio!", "¡Golpe de oro!"],
      turtle: [
        "¡Uy! ¡La tortuga no!",
        "¡Chis, estaba durmiendo!",
        "¡Pobre tortuga!",
      ],
      lost: "¡Se escapó uno! El combo vuelve a cero.",
      hurry: "¡Quedan 10 segundos!",
      great: ["¡Vaya ronda!", "¡Maestro de los topos!", "¡Golpes de campeón!"],
      ok: ["¡Bien golpeado!", "¡Buena ronda!", "¡Los topos lo han notado!"],
    },
  },
  pt: {
    help: "Clique nas toupeiras (ou aperte Q W E / A S D / Z X C) antes que elas se escondam. Toupeiras douradas valem 5×, e não acerte a tartaruga dorminhoca! P para pausar.",
    helpTouch:
      "Toque nas toupeiras. As douradas valem 5×. Deixe a tartaruga dormir!",
    time: "Tempo",
    combo: "Combo",
    start: "Clique ou aperte uma tecla para começar",
    startTouch: "Toque para começar",
    paused: "Pausado. Toque para continuar",
    pause: "Pausar",
    resume: "Continuar",
    overTitle: "Acabou o tempo!",
    overBody: "Essas toupeiras são rápidas! Mais uma rodada?",
    hits: "Toupeiras",
    bestCombo: "Melhor combo",
    race: {
      intro:
        "As mesmas toupeiras para os dois. Quem fizer mais pontos em 60 segundos vence!",
      help: "Vocês dois jogam a mesma rodada Média: as mesmas toupeiras saem dos mesmos buracos na mesma hora. Quem tiver mais pontos no fim dos 60 segundos vence.",
    },
    teach: {
      hello:
        "Eu aponto a próxima toupeira antes de ela sair. Rodadas com ajuda são treino: não contam como recorde.",
      practice:
        "Rodadas com ajuda são treino, então essa pontuação não é salva como recorde.",
      on: {
        next: "Esse buraco é o próximo! Deixe o martelo pronto em cima antes de a toupeira sair.",
        gold: "Uma toupeira dourada! Acerte ela primeiro: vale 5 vezes mais e se esconde rápido.",
        turtle:
          "Deixe a tartaruga em paz! Ela só está cochilando, e acertar ela tira pontos.",
        two: "Duas toupeiras de fora! Acerte primeiro a que saiu antes: ela vai se esconder antes.",
        streak:
          "Cinco seguidas: pontos em dobro! Não deixe nenhuma toupeira escapar, ou o combo recomeça.",
      },
    },
    hop: {
      start: [
        "Martelos prontos!",
        "Lá vêm as toupeiras!",
        "Hora da martelada!",
      ],
      combo: (m) => `Combo ×${m}!`,
      gold: ["Toupeira dourada! Que brilho!", "Bingo!", "Martelada de ouro!"],
      turtle: [
        "Opa! A tartaruga não!",
        "Psiu, ela estava dormindo!",
        "Coitada da tartaruga!",
      ],
      lost: "Uma escapou! O combo zerou.",
      hurry: "Faltam 10 segundos!",
      great: ["Que rodada!", "Mestre das toupeiras!", "Marteladas de campeão!"],
      ok: ["Boas marteladas!", "Boa rodada!", "As toupeiras sentiram essa!"],
    },
  },
  tr: {
    help: "Köstebekler saklanmadan tıkla (ya da Q W E / A S D / Z X C tuşlarına bas). Altın köstebekler 5 kat puan verir, uykucu kaplumbağaya vurma! Duraklatmak için P.",
    helpTouch:
      "Köstebeklere dokun. Altın olanlar 5 kat puan! Kaplumbağayı uyut!",
    time: "Süre",
    combo: "Kombo",
    start: "Başlamak için tıkla ya da bir tuşa bas",
    startTouch: "Başlamak için dokun",
    paused: "Duraklatıldı. Devam için dokun",
    pause: "Duraklat",
    resume: "Devam",
    overTitle: "Süre doldu!",
    overBody: "Bu köstebekler çok hızlı! Bir tur daha?",
    hits: "Köstebek",
    bestCombo: "En iyi kombo",
    race: {
      intro:
        "İkiniz için aynı köstebekler. 60 saniyede en çok puanı yapan kazanır!",
      help: "İkiniz de aynı Orta turu oynarsınız: aynı köstebekler aynı anda aynı deliklerden çıkar. 60 saniye bittiğinde en çok puanı olan kazanır.",
    },
    teach: {
      hello:
        "Sıradaki köstebeği çıkmadan önce gösteririm. Yardımlı turlar antrenmandır: rekor sayılmaz.",
      practice:
        "Yardımlı turlar antrenmandır, bu yüzden bu puan rekor olarak kaydedilmez.",
      on: {
        next: "Sıradaki delik bu! Köstebek çıkmadan tokmağını üstünde hazır tut.",
        gold: "Altın köstebek! Önce ona vur: 5 kat puan verir ve çabuk saklanır.",
        turtle:
          "Kaplumbağaya dokunma! Sadece kestiriyor, ona vurursan puan kaybedersin.",
        two: "İki köstebek dışarıda! Önce çıkana vur: o daha önce saklanacak.",
        streak:
          "Arka arkaya beş: çift puan! Hiçbir köstebeği kaçırma, yoksa kombo sıfırlanır.",
      },
    },
    hop: {
      start: [
        "Tokmaklar hazır!",
        "Köstebekler geliyor!",
        "Vurma zamanı!",
      ],
      combo: (m) => `Kombo ×${m}!`,
      gold: ["Altın köstebek! Parıl parıl!", "Şıngırdak!", "Altın vuruş!"],
      turtle: [
        "Eyvah! Kaplumbağa değil!",
        "Şşş, uyuyordu!",
        "Zavallı kaplumbağa!",
      ],
      lost: "Biri kaçtı! Kombo sıfırlandı.",
      hurry: "10 saniye kaldı!",
      great: ["Ne tur ama!", "Köstebek ustası!", "Şampiyon vuruşlar!"],
      ok: ["Güzel vuruşlar!", "İyi tur!", "Köstebekler bunu hissetti!"],
    },
  },
  fr: {
    help: "Cliquez sur les taupes (ou appuyez sur A Z E / Q S D / W X C) avant qu'elles se cachent. Les taupes dorées valent 5×, et ne tapez pas la tortue qui dort ! P pour la pause.",
    helpTouch:
      "Touchez les taupes. Les dorées valent 5×. Laissez dormir la tortue !",
    time: "Temps",
    combo: "Combo",
    start: "Cliquez ou appuyez sur une touche pour commencer",
    startTouch: "Touchez pour commencer",
    paused: "Pause. Touchez pour reprendre",
    pause: "Pause",
    resume: "Reprendre",
    overTitle: "Temps écoulé !",
    overBody: "Elles sont rapides, ces taupes ! Encore une manche ?",
    hits: "Taupes",
    bestCombo: "Meilleur combo",
    race: {
      intro:
        "Les mêmes taupes pour vous deux. Le plus de points en 60 secondes gagne !",
      help: "Vous jouez tous les deux la même manche Moyen : les mêmes taupes sortent des mêmes trous au même moment. Le plus de points à la fin des 60 secondes gagne.",
    },
    teach: {
      hello:
        "Je montre la prochaine taupe avant qu'elle sorte. Les manches guidées sont un entraînement : pas de record.",
      practice:
        "Les manches guidées sont un entraînement, ce score n'est donc pas enregistré comme record.",
      on: {
        next: "Ce trou est le prochain ! Préparez le maillet au-dessus avant que la taupe sorte.",
        gold: "Une taupe dorée ! Tapez-la d'abord : elle vaut 5 fois plus et se cache vite.",
        turtle:
          "Laissez la tortue tranquille ! Elle fait juste la sieste, et la taper coûte des points.",
        two: "Deux taupes dehors ! Tapez d'abord celle sortie en premier : elle se cachera en premier.",
        streak:
          "Cinq d'affilée : points doublés ! Ne laissez filer aucune taupe, sinon le combo repart à zéro.",
      },
    },
    hop: {
      start: [
        "Maillets prêts !",
        "Voici les taupes !",
        "À vos maillets !",
      ],
      combo: (m) => `Combo ×${m} !`,
      gold: ["Taupe dorée ! Ça brille !", "Jackpot !", "Coup en or !"],
      turtle: [
        "Oups ! Pas la tortue !",
        "Chut, elle dormait !",
        "Pauvre tortue !",
      ],
      lost: "Une taupe s'est échappée ! Combo remis à zéro.",
      hurry: "Plus que 10 secondes !",
      great: ["Quelle manche !", "Roi des taupes !", "Des coups de champion !"],
      ok: ["Bien tapé !", "Belle manche !", "Les taupes s'en souviendront !"],
    },
  },
  de: {
    help: "Klick die Maulwürfe an (oder drück Q W E / A S D / Y X C), bevor sie sich verstecken. Goldene Maulwürfe zählen 5×, und hau nicht die schlafende Schildkröte! P für Pause.",
    helpTouch:
      "Tipp die Maulwürfe an. Goldene zählen 5×. Lass die Schildkröte schlafen!",
    time: "Zeit",
    combo: "Combo",
    start: "Klicken oder Taste drücken zum Starten",
    startTouch: "Tippen zum Starten",
    paused: "Pause. Tippen zum Weiterspielen",
    pause: "Pause",
    resume: "Weiter",
    overTitle: "Die Zeit ist um!",
    overBody: "Die Maulwürfe sind flink! Noch eine Runde?",
    hits: "Maulwürfe",
    bestCombo: "Beste Combo",
    race: {
      intro:
        "Dieselben Maulwürfe für euch beide. Die meisten Punkte in 60 Sekunden gewinnen!",
      help: "Ihr spielt beide dieselbe mittlere Runde: Dieselben Maulwürfe kommen im selben Moment aus denselben Löchern. Wer nach 60 Sekunden die meisten Punkte hat, gewinnt.",
    },
    teach: {
      hello:
        "Ich zeige dir den nächsten Maulwurf, bevor er rauskommt. Runden mit Hilfe sind Training: kein Rekord.",
      practice:
        "Runden mit Hilfe sind Training, deshalb zählt diese Punktzahl nicht als Rekord.",
      on: {
        next: "Das Loch ist als Nächstes dran! Halte den Hammer schon darüber, bevor der Maulwurf rauskommt.",
        gold: "Ein goldener Maulwurf! Hau ihn zuerst: Er zählt 5-mal so viel und versteckt sich schnell.",
        turtle:
          "Lass die Schildkröte in Ruhe! Sie macht nur ein Nickerchen, und sie zu hauen kostet Punkte.",
        two: "Zwei Maulwürfe draußen! Hau zuerst den, der früher kam: Er versteckt sich zuerst.",
        streak:
          "Fünf am Stück: doppelte Punkte! Lass keinen Maulwurf entkommen, sonst fängt die Combo von vorn an.",
      },
    },
    hop: {
      start: [
        "Hämmer bereit!",
        "Da kommen die Maulwürfe!",
        "Ran an die Hämmer!",
      ],
      combo: (m) => `Combo ×${m}!`,
      gold: [
        "Goldener Maulwurf! Wie das glänzt!",
        "Volltreffer!",
        "Goldschlag!",
      ],
      turtle: [
        "Hoppla! Nicht die Schildkröte!",
        "Psst, sie hat geschlafen!",
        "Arme Schildkröte!",
      ],
      lost: "Einer ist entwischt! Combo weg.",
      hurry: "Noch 10 Sekunden!",
      great: ["Was für eine Runde!", "Maulwurf-Meister!", "Hammer-Leistung!"],
      ok: ["Gut gehauen!", "Schöne Runde!", "Das haben die Maulwürfe gespürt!"],
    },
  },
  it: {
    help: "Clicca le talpe (o premi Q W E / A S D / Z X C) prima che si nascondano. Le talpe dorate valgono 5×, e non colpire la tartaruga addormentata! P per la pausa.",
    helpTouch: "Tocca le talpe. Quelle d’oro valgono 5×. Lascia dormire la tartaruga!",
    time: "Tempo",
    combo: "Combo",
    start: "Clicca o premi un tasto per iniziare",
    startTouch: "Tocca per iniziare",
    paused: "In pausa. Tocca per continuare",
    pause: "Pausa",
    resume: "Continua",
    overTitle: "Tempo scaduto!",
    overBody: "Che talpe veloci! Un’altra partita?",
    hits: "Talpe",
    bestCombo: "Combo migliore",
    race: {
      intro: "Stesse talpe per entrambi. Vince chi fa più punti in 60 secondi!",
      help: "Fate entrambi lo stesso round Medio: le stesse talpe spuntano dalle stesse buche negli stessi momenti. Vince chi ha più punti allo scadere dei 60 secondi.",
    },
    teach: {
      hello:
        "Ti indico la prossima talpa prima che spunti. I round con consigli sono allenamento: niente record.",
      practice:
        "I round con consigli sono allenamento, quindi questo punteggio non viene salvato come record.",
      on: {
        next: "Quella buca è la prossima! Tieni pronto il martello lì sopra prima che spunti la talpa.",
        gold: "Una talpa dorata! Colpiscila per prima: vale 5 volte di più e si nasconde in fretta.",
        turtle:
          "Lascia stare la tartaruga! Sta solo facendo un pisolino, e colpirla ti costa punti.",
        two: "Due talpe fuori! Colpisci quella spuntata per prima: sarà la prima a nascondersi.",
        streak:
          "Cinque di fila: punti doppi! Non lasciarti scappare nessuna talpa, o la combo riparte da zero.",
      },
    },
    hop: {
      start: ["Martelli pronti!", "Arrivano le talpe!", "È ora di colpire!"],
      combo: (m) => `Combo ×${m}!`,
      gold: ["Talpa dorata! Che brillantezza!", "Cha-ching!", "Colpo d’oro!"],
      turtle: [
        "Ops! Non la tartaruga!",
        "Shh, dormiva!",
        "Povera tartaruga!",
      ],
      lost: "Una è scappata! Combo azzerata.",
      hurry: "Mancano 10 secondi!",
      great: ["Che partita!", "Maestro delle talpe!", "Colpi fantastici!"],
      ok: ["Bei colpi!", "Bella partita!", "Le talpe l’hanno sentita!"],
    },
  },
  pl: {
    help: "Klikaj krety (albo naciskaj Q W E / A S D / Z X C), zanim się schowają. Złote krety dają 5× więcej, a śpiącego żółwia nie ruszaj! P to pauza.",
    helpTouch: "Stukaj w krety. Złote dają 5×. Pozwól żółwiowi spać!",
    time: "Czas",
    combo: "Combo",
    start: "Kliknij lub naciśnij klawisz, aby zacząć",
    startTouch: "Stuknij, aby zacząć",
    paused: "Pauza. Stuknij, aby wrócić",
    pause: "Pauza",
    resume: "Dalej",
    overTitle: "Koniec czasu!",
    overBody: "Ale szybkie te krety! Jeszcze jedna runda?",
    hits: "Krety",
    bestCombo: "Najlepsze combo",
    race: {
      intro: "Te same krety dla was obojga. Wygrywa, kto zdobędzie więcej punktów w 60 sekund!",
      help: "Oboje gracie tę samą rundę na poziomie Średnim: te same krety wyskakują z tych samych dziur w tych samych momentach. Wygrywa ten, kto po 60 sekundach ma więcej punktów.",
    },
    teach: {
      hello:
        "Wskażę następnego kreta, zanim wyskoczy. Rundy z trenerem to trening: bez rekordu.",
      practice:
        "Rundy z trenerem to trening, więc ten wynik nie zapisze się jako rekord.",
      on: {
        next: "Ta dziura będzie następna! Przygotuj młotek, zanim kret wyskoczy.",
        gold: "Złoty kret! Uderz go najpierw: jest wart 5 razy więcej i szybko się chowa.",
        turtle:
          "Zostaw żółwia w spokoju! On tylko drzemie, a uderzenie go kosztuje punkty.",
        two: "Dwa krety na wierzchu! Uderz ten, który wyszedł pierwszy: schowa się pierwszy.",
        streak:
          "Pięć pod rząd: podwójne punkty! Nie daj uciec żadnemu kretowi, bo combo zacznie się od nowa.",
      },
    },
    hop: {
      start: ["Młotki w gotowości!", "Nadchodzą krety!", "Czas na łup!"],
      combo: (m) => `Combo ×${m}!`,
      gold: ["Złoty kret! Błyszczy!", "Ding-ding!", "Złote trafienie!"],
      turtle: [
        "Ups! Tylko nie żółw!",
        "Ciii, on spał!",
        "Biedny żółw!",
      ],
      lost: "Jeden uciekł! Combo od nowa.",
      hurry: "Zostało 10 sekund!",
      great: ["Co za runda!", "Mistrz kretów!", "Mega łupnięcie!"],
      ok: ["Ładnie bijesz!", "Dobra runda!", "Krety to poczuły!"],
    },
  },
  nl: {
    help: "Klik op de mollen (of druk op Q W E / A S D / Z X C) voordat ze zich verstoppen. Gouden mollen zijn 5× zoveel waard, en sla de slapende schildpad niet! P om te pauzeren.",
    helpTouch: "Tik op de mollen. Gouden scoren 5×. Laat de schildpad slapen!",
    time: "Tijd",
    combo: "Combo",
    start: "Klik of druk op een toets om te starten",
    startTouch: "Tik om te starten",
    paused: "Gepauzeerd. Tik om door te gaan",
    pause: "Pauze",
    resume: "Verder",
    overTitle: "De tijd is om!",
    overBody: "Wat zijn die mollen snel! Nog een ronde?",
    hits: "Mollen",
    bestCombo: "Beste combo",
    race: {
      intro: "Dezelfde mollen voor jullie allebei. Wie na 60 seconden de meeste punten heeft, wint!",
      help: "Jullie spelen allebei dezelfde ronde op Gemiddeld: dezelfde mollen komen op dezelfde momenten uit dezelfde gaten. Wie na 60 seconden de meeste punten heeft, wint.",
    },
    teach: {
      hello:
        "Ik wijs de volgende mol aan voordat hij omhoogkomt. Begeleide rondes zijn oefenrondes: geen record.",
      practice:
        "Begeleide rondes zijn oefenrondes, dus deze score wordt niet als je record opgeslagen.",
      on: {
        next: "Dat gat is de volgende! Houd je hamer klaar boven dat gat voordat de mol opkomt.",
        gold: "Een gouden mol! Tik hem als eerste aan: hij is 5 keer zoveel waard en verdwijnt snel.",
        turtle:
          "Blijf van de schildpad af! Hij doet alleen een dutje, en als je hem raakt, verlies je punten.",
        two: "Twee mollen! Tik de mol aan die als eerste omhoogkwam: die verdwijnt ook als eerste.",
        streak:
          "Vijf op rij: dubbele punten! Laat geen mol ontsnappen, anders begint je combo opnieuw.",
      },
    },
    hop: {
      start: ["Hamers klaar!", "Daar komen de mollen!", "Tijd om te meppen!"],
      combo: (m) => `Combo ×${m}!`,
      gold: ["Gouden mol! Wat glimt-ie!", "Ka-ching!", "Gouden mep!"],
      turtle: [
        "Oeps! Niet de schildpad!",
        "Sst, hij lag te slapen!",
        "Arme schildpad!",
      ],
      lost: "Eentje ontsnapt! Combo weg.",
      hurry: "Nog 10 seconden!",
      great: ["Wat een ronde!", "Mollenmeester!", "Meppend mooi!"],
      ok: ["Lekker gemept!", "Goede ronde!", "Die mollen voelden dat!"],
    },
  },
  sv: {
    help: "Klicka på mullvadarna (eller tryck Q W E / A S D / Z X C) innan de gömmer sig. Gyllene mullvadar ger 5× poäng, och klubba inte den sömniga sköldpaddan! P för paus.",
    helpTouch: "Tryck på mullvadarna. Gyllene ger 5× poäng. Låt sköldpaddan sova!",
    time: "Tid",
    combo: "Combo",
    start: "Klicka eller tryck på en tangent för att starta",
    startTouch: "Tryck för att starta",
    paused: "Pausad. Tryck för att fortsätta",
    pause: "Paus",
    resume: "Fortsätt",
    overTitle: "Tiden är ute!",
    overBody: "Mullvadarna är snabba! En runda till?",
    hits: "Mullvadar",
    bestCombo: "Bästa combo",
    race: {
      intro: "Samma mullvadar för er båda. Flest poäng på 60 sekunder vinner!",
      help: "Ni får exakt samma runda på Medel: samma mullvadar dyker upp i samma hål vid samma tillfällen. Flest poäng när de 60 sekunderna är slut vinner.",
    },
    teach: {
      hello:
        "Jag pekar ut nästa mullvad innan den dyker upp. Coachade rundor är träning: inget rekord.",
      practice:
        "Coachade rundor är träning, så den här poängen sparas inte som ditt rekord.",
      on: {
        next: "Det hålet är näst på tur! Ha klubban redo över det innan mullvaden dyker upp.",
        gold: "En gyllene mullvad! Ta den först: den ger 5 gånger mer och gömmer sig snabbt.",
        turtle:
          "Låt sköldpaddan vara! Han tar bara en tupplur, och om du klubbar honom förlorar du poäng.",
        two: "Två mullvadar uppe! Ta den som kom upp först: den gömmer sig först.",
        streak:
          "Fem i rad: dubbla poäng! Låt ingen mullvad komma undan, annars börjar kombon om.",
      },
    },
    hop: {
      start: ["Klubborna redo!", "Här kommer mullvadarna!", "Dags att klubba!"],
      combo: (m) => `Combo ×${m}!`,
      gold: ["Gyllene mullvad! Blänkande!", "Pling!", "Guldsmäll!"],
      turtle: [
        "Hoppsan! Inte sköldpaddan!",
        "Sch, han sov ju!",
        "Stackars sköldpadda!",
      ],
      lost: "En smet iväg! Kombon nollställs.",
      hurry: "10 sekunder kvar!",
      great: ["Vilken runda!", "Mullvadsmästare!", "Klubbtastiskt!"],
      ok: ["Fint klubbat!", "Bra runda!", "Mullvadarna kände det!"],
    },
  },
  ja: {
    help: "モグラをクリック（またはキー Q W E / A S D / Z X C）して、隠れる前にたたきましょう。金のモグラは5倍！眠っているカメはたたかないでくださいね。Pで一時停止。",
    helpTouch: "モグラをタップ。金色は5倍です。カメは寝かせてあげて！",
    time: "残り時間",
    combo: "コンボ",
    start: "クリックかキーを押してスタート",
    startTouch: "タップでスタート",
    paused: "一時停止中。タップで再開",
    pause: "一時停止",
    resume: "再開",
    overTitle: "タイムアップ！",
    overBody: "モグラたちは素早いですね！もう1回やりますか？",
    hits: "モグラ",
    bestCombo: "最大コンボ",
    race: {
      intro: "ふたりとも同じモグラが出ます。60秒でいちばん高得点の人が勝ち！",
      help: "ふたりとも同じ「ふつう」のラウンドで遊びます。同じモグラが同じ穴に同じタイミングで出てきます。60秒たった時点で得点が多い人の勝ちです。",
    },
    teach: {
      hello:
        "次のモグラが出る前に、場所を教えますね。教えながらのラウンドは練習なので、ベストスコアは更新されません。",
      practice:
        "教えながらのラウンドは練習なので、このスコアはベストとして保存されません。",
      on: {
        next: "次はその穴です！モグラが出る前に、ハンマーを構えておきましょう。",
        gold: "金のモグラです！先にたたきましょう。5倍の得点ですが、すぐ隠れます。",
        turtle:
          "カメはたたかないで！お昼寝中なだけです。たたくと減点されます。",
        two: "モグラが2匹！先に出たほうをたたきましょう。先に隠れてしまいます。",
        streak:
          "5連続で得点2倍！逃がさないようにね。逃がすとコンボはリセットです。",
      },
    },
    hop: {
      start: ["ハンマー準備OK？", "モグラが出てくるよ！", "たたくぞー！"],
      combo: (m) => `コンボ ×${m}！`,
      gold: ["金のモグラ！ピカピカ！", "チャリーン！", "金色ヒット！"],
      turtle: [
        "あっ、カメはダメ！",
        "しーっ、寝てたのに！",
        "カメさんかわいそう！",
      ],
      lost: "1匹逃げた！コンボリセット。",
      hurry: "あと10秒！",
      great: ["すごいラウンド！", "モグラ名人！", "たたきまくり！"],
      ok: ["いい調子！", "いいラウンドでした！", "モグラも驚いてたよ！"],
    },
  },
  ko: {
    help: "두더지가 숨기 전에 클릭하세요 (또는 Q W E / A S D / Z X C 키). 황금 두더지는 5배 점수예요. 졸린 거북이는 때리지 마세요! P로 일시정지해요.",
    helpTouch: "두더지를 탭하세요. 황금 두더지는 5배 점수! 거북이는 자게 두세요.",
    time: "시간",
    combo: "콤보",
    start: "클릭하거나 키를 눌러 시작",
    startTouch: "탭해서 시작",
    paused: "일시정지. 탭하면 계속해요",
    pause: "일시정지",
    resume: "계속",
    overTitle: "시간 끝!",
    overBody: "두더지들 정말 빠르네요! 한 판 더 할까요?",
    hits: "두더지",
    bestCombo: "최고 콤보",
    race: {
      intro: "둘 다 같은 두더지가 나와요. 60초 동안 점수가 가장 높은 사람이 이겨요!",
      help: "둘 다 똑같은 보통 난이도 판을 해요. 같은 두더지가 같은 구멍에서 같은 순간에 튀어나와요. 60초가 끝났을 때 점수가 높은 사람이 이겨요.",
    },
    teach: {
      hello:
        "다음 두더지가 나오기 전에 어디서 나올지 알려 줄게. 코치를 받는 판은 연습이라 최고 점수에 안 남아.",
      practice:
        "코치를 받는 판은 연습이라 이 점수는 최고 점수로 저장되지 않아.",
      on: {
        next: "다음은 저 구멍이야! 두더지가 나오기 전에 망치를 그 위에 준비해.",
        gold: "황금 두더지다! 먼저 쳐: 점수가 5배인데 빨리 숨어.",
        turtle:
          "거북이는 건드리지 마! 낮잠 자는 중이고, 때리면 점수가 깎여.",
        two: "두더지가 둘이야! 먼저 나온 걸 쳐: 그게 먼저 숨어.",
        streak:
          "다섯 번 연속: 점수 두 배! 한 마리도 놓치지 마, 놓치면 콤보가 처음부터야.",
      },
    },
    hop: {
      start: ["망치 준비!", "두더지들이 온다!", "뿅망치 타임!"],
      combo: (m) => `콤보 ×${m}!`,
      gold: ["황금 두더지! 반짝반짝!", "짤랑!", "황금 뿅!"],
      turtle: [
        "앗! 거북이는 안 돼!",
        "쉿, 자고 있었는데!",
        "불쌍한 거북이!",
      ],
      lost: "한 마리 놓쳤어! 콤보 초기화.",
      hurry: "10초 남았어!",
      great: ["대단한 판이야!", "두더지 달인!", "뿅뿅 최고!"],
      ok: ["잘 때렸어!", "좋은 판이었어!", "두더지들이 혼쭐났겠다!"],
    },
  },
};
