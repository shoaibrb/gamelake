import type { Locale } from "@/lib/i18n";

export type BubbleStrings = {
  help: string;
  bubbles: string;
  dropIn: string;
  swap: string;
  next: string;
  winTitle: string;
  winBody: string;
  loseTitle: string;
  loseBody: string;
  shots: string;
  /** The level journey (Nov 2026). */
  lv: {
    level: string;
    /** "Level 27" (boss levels add the boss tag). */
    levelN: (n: number) => string;
    boss: string;
    shotsLeft: string;
    /** The goal, short, for the bar over the board. */
    goal: { clear: string; turtles: (n: number) => string; drop: (n: number) => string; score: (n: string) => string };
    /** The goal said as an instruction, for Hops at the start of a level. */
    goalSay: { clear: string; turtles: (n: number) => string; drop: (n: number) => string; score: (n: string) => string };
    boosters: { fire: string; bomb: string; rainbow: string; aim: string };
    /** One line on what each booster does (shown as the button's title). */
    boosterHelp: { fire: string; bomb: string; rainbow: string; aim: string };
    /** Hops when a booster is loaded / switched on. */
    boosterReady: { fire: string; bomb: string; rainbow: string; aim: string };
    noBoosters: string;
    /** "You earned a Fireball!" (name = a booster name). */
    earned: (name: string) => string;
    nextLevel: string;
    replay: string;
    tryAgain: string;
    doneTitle: (n: number) => string;
    doneBody: string;
    outTitle: string;
    outBody: string;
    combo: (n: number) => string;
    freed: string;
    /** On the bottom strip on touch screens: slide there to aim. */
    slideAim: string;
    stars: string;
    /** The level map: its title and the close button. */
    map: string;
    close: string;
  };
  /** "Teach me": where Hops aims and why (c = the bubble's colour name, n = bubbles that pop / fall). */
  teach: {
    colours: string[];
    drop: (c: string, popped: number, dropped: number) => string;
    group: (c: string, n: number) => string;
    bounce: (c: string, n: number) => string;
    swap: (c: string, n: number) => string;
    pair: (c: string) => string;
    park: (c: string) => string;
  };
  hop: {
    start: string[];
    pop: string[];
    drop: (n: number) => string;
    warn: (n: number) => string;
    ceiling: string;
    close: string;
    swap: string;
    tip: string[];
    few: (n: number) => string;
    win: string;
    lost: string;
  };
};

export const bubbleStrings: Record<Locale, BubbleStrings> = {
  en: {
    help: "Drag to aim, let go to shoot. Match 3 of a colour to pop them. Tap the launcher to swap bubbles.",
    bubbles: "Bubbles",
    dropIn: "Shots until the ceiling drops",
    swap: "Swap",
    next: "Next",
    winTitle: "Daily level done!",
    winBody: "Come back tomorrow for a new one.",
    loseTitle: "Too low!",
    loseBody: "The bubbles crossed the line. Have another go?",
    shots: "Shots",
    lv: {
      level: "Level",
      levelN: (n) => `Level ${n}`,
      boss: "Boss",
      shotsLeft: "Shots left",
      goal: {
        clear: "Clear the board",
        turtles: (n) => `Free ${n} turtles`,
        drop: (n) => `Drop ${n} bubbles`,
        score: (n) => `Score ${n}`,
      },
      goalSay: {
        clear: "Pop every bubble on the board!",
        turtles: (n) => `Baby turtles are stuck in bubbles! Make all ${n} fall to set them free.`,
        drop: (n) => `Knock ${n} bubbles loose: cut what holds them up.`,
        score: (n) => `Reach ${n} points before your shots run out.`,
      },
      boosters: { fire: "Fireball", bomb: "Bomb", rainbow: "Rainbow", aim: "Long aim" },
      boosterHelp: {
        fire: "Burns straight through every bubble in its path.",
        bomb: "Blows up the bubbles where it lands.",
        rainbow: "Matches every colour it touches.",
        aim: "A full aim line for the next 4 shots.",
      },
      boosterReady: {
        fire: "Fireball loaded! Aim at the thickest part.",
        bomb: "Bomb loaded! Land it in a crowd.",
        rainbow: "Rainbow loaded! Put it between colours.",
        aim: "Long aim on: you'll see exactly where it sticks.",
      },
      noBoosters: "None left. Win levels with 3 stars to earn more.",
      earned: (name) => `You earned a ${name}!`,
      nextLevel: "Next level",
      replay: "Replay",
      tryAgain: "Try again",
      doneTitle: (n) => `Level ${n} complete!`,
      doneBody: "On to the next one?",
      outTitle: "Out of shots!",
      outBody: "So close. Give this level another go?",
      combo: (n) => `Combo ×${n}`,
      freed: "Free!",
      slideAim: "Slide here to aim, let go to shoot",
      stars: "Stars",
      map: "All levels",
      close: "Close",
    },
    teach: {
      colours: ["pink heart", "yellow star", "green leaf", "blue drop", "purple moon", "orange flower"],
      drop: (c, p, d) => `Aim here: ${p} ${c} bubbles pop, and the ${d} hanging below them lose their grip and fall. Cutting a small link to drop a whole cluster is the best shot there is.`,
      group: (c, n) => `Aim here: your ${c} joins its twins and ${n} pop. Look for a spot touching two or more of your colour.`,
      bounce: (c, n) => `Bounce it off the wall: the straight way is blocked, but off the side your ${c} reaches its colour and ${n} pop.`,
      swap: (c, n) => `Swap first! The ${c} waiting next fits better: shoot it here and ${n} pop. The bubble you swap out isn't lost, it just waits its turn.`,
      pair: (c) => `Nothing pops this time, so park your ${c} next to its colour. Next time a ${c} comes, that pair becomes a group of 3.`,
      park: (c) => `No ${c} to match yet. Put it high and out of the way, so it doesn't cover the colours you'll want to hit.`,
    },
    hop: {
      start: [
        "Aim, let go, splash!",
        "Match three to pop them!",
        "Pop the bubbles before they reach me!",
      ],
      pop: ["Pop!", "Splish!", "Nice shot!", "Bubbly!"],
      drop: (n) => `Timber! ${n} bubbles fell!`,
      warn: (n) =>
        n === 1
          ? "Careful: the ceiling drops after this shot!"
          : `The ceiling drops in ${n} shots.`,
      ceiling: "Whoa, the ceiling came down a row!",
      close: "Eek, they're getting close to the line!",
      swap: "Swapped! Use the one that fits.",
      tip: [
        "Try bouncing off the wall!",
        "Hit the bubbles holding up a big bunch.",
        "No match? Tap the launcher to swap.",
      ],
      few: (n) => `Only ${n} left. Finish them off!`,
      win: "You cleared the pond!",
      lost: "Oh no, they reached the line!",
    },
  },
  es: {
    help: "Arrastra para apuntar y suelta para disparar. Junta 3 del mismo color para explotarlas. Toca el lanzador para cambiar de burbuja.",
    bubbles: "Burbujas",
    dropIn: "Disparos hasta que baje el techo",
    swap: "Cambiar",
    next: "Siguiente",
    winTitle: "¡Nivel diario superado!",
    winBody: "Vuelve mañana para uno nuevo.",
    loseTitle: "¡Demasiado abajo!",
    loseBody: "Las burbujas cruzaron la línea. ¿Lo intentas otra vez?",
    shots: "Disparos",
    lv: {
      level: "Nivel",
      levelN: (n) => `Nivel ${n}`,
      boss: "Jefe",
      shotsLeft: "Disparos restantes",
      goal: {
        clear: "Limpia el tablero",
        turtles: (n) => (n === 1 ? "Libera 1 tortuga" : `Libera ${n} tortugas`),
        drop: (n) => (n === 1 ? "Tira 1 burbuja" : `Tira ${n} burbujas`),
        score: (n) => `Logra ${n} puntos`,
      },
      goalSay: {
        clear: "¡Explota todas las burbujas del tablero!",
        turtles: (n) => `¡Hay tortuguitas atrapadas en burbujas! Haz caer las ${n} para liberarlas.`,
        drop: (n) => `Tira ${n} burbujas: corta lo que las sostiene.`,
        score: (n) => `Consigue ${n} puntos antes de quedarte sin disparos.`,
      },
      boosters: { fire: "Bola de fuego", bomb: "Bomba", rainbow: "Arcoíris", aim: "Mira larga" },
      boosterHelp: {
        fire: "Atraviesa todas las burbujas de su camino.",
        bomb: "Hace estallar las burbujas donde cae.",
        rainbow: "Encaja con cualquier color que toque.",
        aim: "Línea de mira completa en los próximos 4 disparos.",
      },
      boosterReady: {
        fire: "¡Bola de fuego lista! Apunta a la parte más gruesa.",
        bomb: "¡Bomba lista! Mándala a un montón.",
        rainbow: "¡Arcoíris listo! Ponlo entre varios colores.",
        aim: "Mira larga activada: verás justo dónde se pega.",
      },
      noBoosters: "No te quedan. Gana niveles con 3 estrellas para conseguir más.",
      earned: (name) => `¡Ganaste: ${name}!`,
      nextLevel: "Siguiente nivel",
      replay: "Repetir",
      tryAgain: "Reintentar",
      doneTitle: (n) => `¡Nivel ${n} superado!`,
      doneBody: "¿Vamos a por el siguiente?",
      outTitle: "¡Sin disparos!",
      outBody: "Casi lo tienes. ¿Otra vez este nivel?",
      combo: (n) => `Combo ×${n}`,
      freed: "¡Libre!",
      slideAim: "Desliza aquí para apuntar y suelta",
      stars: "Estrellas",
      map: "Todos los niveles",
      close: "Cerrar",
    },
    teach: {
      colours: ["corazón rosa", "estrella amarilla", "hoja verde", "gota azul", "luna morada", "flor naranja"],
      drop: (c, p, d) => `Apunta aquí: explotan ${p} burbujas de ${c} y las ${d} que cuelgan debajo se sueltan y caen. Cortar un enlace pequeño para tirar un racimo entero es el mejor tiro que hay.`,
      group: (c, n) => `Apunta aquí: tu ${c} se junta con sus gemelas y explotan ${n}. Busca un hueco que toque dos o más de tu color.`,
      bounce: (c, n) => `Hazla rebotar en la pared: el camino recto está tapado, pero por el lado tu ${c} llega a su color y explotan ${n}.`,
      swap: (c, n) => `¡Cambia primero! La de ${c} que espera encaja mejor: dispárala aquí y explotan ${n}. La que cambias no se pierde, solo espera su turno.`,
      pair: (c) => `Esta vez no explota nada, así que deja tu ${c} junto a su color. Cuando llegue otra de ${c}, esa pareja será un grupo de 3.`,
      park: (c) => `Todavía no hay ${c} con la que juntarla. Ponla arriba y apartada, para que no tape los colores que querrás alcanzar.`,
    },
    hop: {
      start: [
        "¡Apunta, suelta y splash!",
        "¡Junta tres para explotarlas!",
        "¡Explótalas antes de que lleguen a mí!",
      ],
      pop: ["¡Pop!", "¡Splash!", "¡Buen tiro!", "¡Burbujeante!"],
      drop: (n) => `¡Cayeron ${n} burbujas!`,
      warn: (n) =>
        n === 1
          ? "¡Ojo: el techo baja después de este disparo!"
          : `El techo baja en ${n} disparos.`,
      ceiling: "¡Uy, el techo bajó una fila!",
      close: "¡Ay, se están acercando a la línea!",
      swap: "¡Cambiada! Usa la que encaje.",
      tip: [
        "¡Prueba a rebotar en la pared!",
        "Dale a las burbujas que sostienen un grupo grande.",
        "¿No encaja? Toca el lanzador para cambiar.",
      ],
      few: (n) => `Solo quedan ${n}. ¡Remátalas!`,
      win: "¡Limpiaste el estanque!",
      lost: "¡Oh, no! Llegaron a la línea.",
    },
  },
  pt: {
    help: "Arraste para mirar e solte para atirar. Junte 3 da mesma cor para estourar. Toque no lançador para trocar a bolinha.",
    bubbles: "Bolinhas",
    dropIn: "Tiros até o teto descer",
    swap: "Trocar",
    next: "Próxima",
    winTitle: "Fase do dia concluída!",
    winBody: "Volte amanhã para uma nova.",
    loseTitle: "Baixo demais!",
    loseBody: "As bolinhas passaram da linha. Tenta de novo?",
    shots: "Tiros",
    lv: {
      level: "Fase",
      levelN: (n) => `Fase ${n}`,
      boss: "Chefão",
      shotsLeft: "Tiros restantes",
      goal: {
        clear: "Limpe o tabuleiro",
        turtles: (n) => (n === 1 ? "Salve 1 tartaruga" : `Salve ${n} tartarugas`),
        drop: (n) => (n === 1 ? "Derrube 1 bolinha" : `Derrube ${n} bolinhas`),
        score: (n) => `Faça ${n} pontos`,
      },
      goalSay: {
        clear: "Estoure todas as bolinhas do tabuleiro!",
        turtles: (n) => `Tem tartaruguinhas presas nas bolhas! Derrube as ${n} para soltar todas.`,
        drop: (n) => `Derrube ${n} bolinhas: corte o que segura elas.`,
        score: (n) => `Chegue a ${n} pontos antes de acabarem os tiros.`,
      },
      boosters: { fire: "Bola de fogo", bomb: "Bomba", rainbow: "Arco-íris", aim: "Mira longa" },
      boosterHelp: {
        fire: "Atravessa todas as bolinhas no caminho.",
        bomb: "Explode as bolinhas onde cair.",
        rainbow: "Combina com qualquer cor que tocar.",
        aim: "Linha de mira completa nos próximos 4 tiros.",
      },
      boosterReady: {
        fire: "Bola de fogo pronta! Mire na parte mais cheia.",
        bomb: "Bomba pronta! Jogue no meio da galera.",
        rainbow: "Arco-íris pronto! Coloque entre as cores.",
        aim: "Mira longa ligada: você vê onde ela vai grudar.",
      },
      noBoosters: "Acabaram. Vença fases com 3 estrelas para ganhar mais.",
      earned: (name) => `Você ganhou: ${name}!`,
      nextLevel: "Próxima fase",
      replay: "Jogar de novo",
      tryAgain: "Tentar de novo",
      doneTitle: (n) => `Fase ${n} concluída!`,
      doneBody: "Bora para a próxima?",
      outTitle: "Acabaram os tiros!",
      outBody: "Foi por pouco. Tenta esta fase de novo?",
      combo: (n) => `Combo ×${n}`,
      freed: "Livre!",
      slideAim: "Deslize aqui para mirar e solte",
      stars: "Estrelas",
      map: "Todas as fases",
      close: "Fechar",
    },
    teach: {
      colours: ["coração rosa", "estrela amarela", "folha verde", "gota azul", "lua roxa", "flor laranja"],
      drop: (c, p, d) => `Mire aqui: estouram ${p} bolhas de ${c} e as ${d} penduradas embaixo se soltam e caem. Cortar um elo pequeno para derrubar um cacho inteiro é o melhor tiro que existe.`,
      group: (c, n) => `Mire aqui: sua ${c} se junta às gêmeas e estouram ${n}. Procure um lugar que encoste em duas ou mais da sua cor.`,
      bounce: (c, n) => `Faça quicar na parede: o caminho reto está bloqueado, mas pelo lado sua ${c} chega à cor dela e estouram ${n}.`,
      swap: (c, n) => `Troque primeiro! A de ${c} que vem a seguir encaixa melhor: atire aqui e estouram ${n}. A que você troca não se perde, só espera a vez.`,
      pair: (c) => `Nada estoura agora, então deixe sua ${c} perto da cor dela. Quando vier outra de ${c}, esse par vira um grupo de 3.`,
      park: (c) => `Ainda não tem ${c} para combinar. Coloque lá em cima e fora do caminho, para não cobrir as cores que você vai querer acertar.`,
    },
    hop: {
      start: [
        "Mire, solte e splash!",
        "Junte três para estourar!",
        "Estoure tudo antes que cheguem em mim!",
      ],
      pop: ["Pop!", "Splash!", "Belo tiro!", "Que bolha!"],
      drop: (n) => `Lá vão ${n} bolinhas!`,
      warn: (n) =>
        n === 1
          ? "Cuidado: o teto desce depois deste tiro!"
          : `O teto desce em ${n} tiros.`,
      ceiling: "Opa, o teto desceu uma fileira!",
      close: "Ih, estão chegando perto da linha!",
      swap: "Trocou! Use a que encaixa.",
      tip: [
        "Tente quicar na parede!",
        "Acerte as bolinhas que seguram um grupo grande.",
        "Não combina? Toque no lançador para trocar.",
      ],
      few: (n) => `Só faltam ${n}. Acaba com elas!`,
      win: "Você limpou a lagoa!",
      lost: "Ah não, elas chegaram na linha!",
    },
  },
  tr: {
    help: "Nişan almak için sürükle, atmak için bırak. Aynı renkten 3 tane birleştir, patlasınlar. Balonu değiştirmek için fırlatıcıya dokun.",
    bubbles: "Balonlar",
    dropIn: "Tavan inene kadar kalan atış",
    swap: "Değiştir",
    next: "Sıradaki",
    winTitle: "Günün bölümü tamam!",
    winBody: "Yarın yenisi için tekrar gel.",
    loseTitle: "Çok aşağıda!",
    loseBody: "Balonlar çizgiyi geçti. Bir daha dene?",
    shots: "Atış",
    lv: {
      level: "Seviye",
      levelN: (n) => `Seviye ${n}`,
      boss: "Patron",
      shotsLeft: "Kalan atış",
      goal: {
        clear: "Tahtayı temizle",
        turtles: (n) => `${n} yavruyu kurtar`,
        drop: (n) => `${n} balon düşür`,
        score: (n) => `${n} puan topla`,
      },
      goalSay: {
        clear: "Tahtadaki bütün balonları patlat!",
        turtles: (n) => `Yavru kaplumbağalar balonlarda mahsur kaldı! ${n} yavrunun hepsini düşür, kurtulsunlar.`,
        drop: (n) => `${n} balonu düşür: onları tutan bağı kes.`,
        score: (n) => `Atışların bitmeden ${n} puana ulaş.`,
      },
      boosters: { fire: "Ateş topu", bomb: "Bomba", rainbow: "Gökkuşağı", aim: "Uzun nişan" },
      boosterHelp: {
        fire: "Yolundaki bütün balonları yakıp geçer.",
        bomb: "Düştüğü yerdeki balonları patlatır.",
        rainbow: "Dokunduğu her renkle eşleşir.",
        aim: "Sonraki 4 atışta tam nişan çizgisi.",
      },
      boosterReady: {
        fire: "Ateş topu hazır! En kalın yere nişan al.",
        bomb: "Bomba hazır! Kalabalığın ortasına at.",
        rainbow: "Gökkuşağı hazır! Renklerin arasına koy.",
        aim: "Uzun nişan açık: nereye yapışacağını göreceksin.",
      },
      noBoosters: "Hiç kalmadı. Daha fazlası için seviyeleri 3 yıldızla geç.",
      earned: (name) => `${name} kazandın!`,
      nextLevel: "Sonraki seviye",
      replay: "Tekrar oyna",
      tryAgain: "Yeniden dene",
      doneTitle: (n) => `Seviye ${n} tamam!`,
      doneBody: "Sıradakine geçelim mi?",
      outTitle: "Atış bitti!",
      outBody: "Çok yaklaştın. Bu seviyeyi bir daha dene?",
      combo: (n) => `Kombo ×${n}`,
      freed: "Kurtuldu!",
      slideAim: "Nişan için burada kaydır, bırak",
      stars: "Yıldız",
      map: "Tüm bölümler",
      close: "Kapat",
    },
    teach: {
      colours: ["pembe kalp", "sarı yıldız", "yeşil yaprak", "mavi damla", "mor ay", "turuncu çiçek"],
      drop: (c, p, d) => `Buraya nişan al: ${p} ${c} balonu patlar, altlarında asılı duran ${d} balon tutunamayıp düşer. Küçük bir bağı kesip bütün bir salkımı düşürmek en iyi atıştır.`,
      group: (c, n) => `Buraya nişan al: ${c} balonun ikizlerine katılır ve ${n} balon patlar. Kendi renginden iki ya da daha fazlasına değen bir yer ara.`,
      bounce: (c, n) => `Duvardan sektir: düz yol kapalı, ama yandan ${c} balonun rengine ulaşır ve ${n} balon patlar.`,
      swap: (c, n) => `Önce değiştir! Sıradaki ${c} daha iyi oturuyor: onu buraya at, ${n} balon patlar. Değiştirdiğin balon kaybolmaz, sırasını bekler.`,
      pair: (c) => `Bu sefer bir şey patlamıyor, o yüzden ${c} balonunu kendi renginin yanına bırak. Bir ${c} daha gelince bu ikili 3'lü bir grup olur.`,
      park: (c) => `Henüz eşleşecek ${c} yok. Onu yukarıya, yoldan uzak bir yere koy ki vurmak isteyeceğin renkleri kapatmasın.`,
    },
    hop: {
      start: [
        "Nişan al, bırak, şap!",
        "Üç tane birleştir, patlasınlar!",
        "Bana ulaşmadan patlat onları!",
      ],
      pop: ["Pat!", "Şap!", "Güzel atış!", "Köpük köpük!"],
      drop: (n) => `Hops! ${n} balon düştü!`,
      warn: (n) =>
        n === 1
          ? "Dikkat: bu atıştan sonra tavan iniyor!"
          : `Tavan ${n} atış sonra iniyor.`,
      ceiling: "Vay, tavan bir sıra indi!",
      close: "Eyvah, çizgiye yaklaşıyorlar!",
      swap: "Değişti! Uyanı kullan.",
      tip: [
        "Duvardan sektirmeyi dene!",
        "Büyük bir grubu tutan balonları vur.",
        "Uymuyor mu? Değiştirmek için fırlatıcıya dokun.",
      ],
      few: (n) => `Sadece ${n} tane kaldı. Bitir onları!`,
      win: "Gölü temizledin!",
      lost: "Olamaz, çizgiye ulaştılar!",
    },
  },
  fr: {
    help: "Glissez pour viser, relâchez pour tirer. Réunissez 3 bulles d'une couleur pour les éclater. Touchez le lanceur pour échanger les bulles.",
    bubbles: "Bulles",
    dropIn: "Tirs avant que le plafond descende",
    swap: "Échanger",
    next: "Suivante",
    winTitle: "Niveau du jour réussi !",
    winBody: "Revenez demain pour un nouveau.",
    loseTitle: "Trop bas !",
    loseBody: "Les bulles ont franchi la ligne. On réessaie ?",
    shots: "Tirs",
    lv: {
      level: "Niveau",
      levelN: (n) => `Niveau ${n}`,
      boss: "Boss",
      shotsLeft: "Tirs restants",
      goal: {
        clear: "Videz le plateau",
        turtles: (n) => (n === 1 ? "Libérez 1 tortue" : `Libérez ${n} tortues`),
        drop: (n) => (n === 1 ? "Décrochez 1 bulle" : `Décrochez ${n} bulles`),
        score: (n) => `Marquez ${n} pts`,
      },
      goalSay: {
        clear: "Éclatez toutes les bulles du plateau !",
        turtles: (n) => `Des bébés tortues sont coincés dans des bulles ! Faites tomber les ${n} pour les libérer.`,
        drop: (n) => `Faites tomber ${n} bulles : coupez ce qui les retient.`,
        score: (n) => `Atteignez ${n} points avant d'être à court de tirs.`,
      },
      boosters: { fire: "Boule de feu", bomb: "Bombe", rainbow: "Arc-en-ciel", aim: "Visée longue" },
      boosterHelp: {
        fire: "Traverse toutes les bulles sur son chemin.",
        bomb: "Fait exploser les bulles là où elle atterrit.",
        rainbow: "S'associe à toutes les couleurs qu'elle touche.",
        aim: "Une ligne de visée complète pour les 4 prochains tirs.",
      },
      boosterReady: {
        fire: "Boule de feu prête ! Visez le plus gros paquet.",
        bomb: "Bombe prête ! Envoyez-la dans la foule.",
        rainbow: "Arc-en-ciel prêt ! Placez-le entre les couleurs.",
        aim: "Visée longue activée : vous voyez où elle se colle.",
      },
      noBoosters: "Plus rien. Gagnez des niveaux avec 3 étoiles pour en obtenir.",
      earned: (name) => `Vous gagnez : ${name} !`,
      nextLevel: "Niveau suivant",
      replay: "Rejouer",
      tryAgain: "Réessayer",
      doneTitle: (n) => `Niveau ${n} réussi !`,
      doneBody: "On passe au suivant ?",
      outTitle: "Plus de tirs !",
      outBody: "Presque ! On retente ce niveau ?",
      combo: (n) => `Combo ×${n}`,
      freed: "Libre !",
      slideAim: "Glissez ici pour viser, relâchez",
      stars: "Étoiles",
      map: "Tous les niveaux",
      close: "Fermer",
    },
    teach: {
      colours: ["cœur rose", "étoile jaune", "feuille verte", "goutte bleue", "lune violette", "fleur orange"],
      drop: (c, p, d) => `Visez ici : ${p} bulles ${c} éclatent, et les ${d} suspendues en dessous lâchent prise et tombent. Couper un petit lien pour faire tomber toute une grappe, c'est le meilleur tir qui soit.`,
      group: (c, n) => `Visez ici : votre bulle ${c} rejoint ses jumelles et ${n} éclatent. Cherchez une place qui touche deux bulles ou plus de votre couleur.`,
      bounce: (c, n) => `Faites-la rebondir sur le mur : le chemin direct est bloqué, mais par le côté votre bulle ${c} atteint sa couleur et ${n} éclatent.`,
      swap: (c, n) => `Échangez d'abord ! La bulle ${c} suivante va mieux : tirez-la ici et ${n} éclatent. Celle que vous échangez n'est pas perdue, elle attend son tour.`,
      pair: (c) => `Rien n'éclate cette fois, alors placez votre bulle ${c} à côté de sa couleur. À la prochaine ${c}, cette paire deviendra un groupe de 3.`,
      park: (c) => `Pas encore de ${c} à associer. Placez-la en haut et à l'écart, pour qu'elle ne cache pas les couleurs que vous voudrez toucher.`,
    },
    hop: {
      start: [
        "Visez, relâchez, plouf !",
        "Trois de la même couleur, et ça éclate !",
        "Éclatez-les avant qu'elles n'arrivent jusqu'à moi !",
      ],
      pop: ["Pop !", "Plouf !", "Joli tir !", "Pétillant !"],
      drop: (n) => `Et hop, ${n} bulles tombent !`,
      warn: (n) =>
        n === 1
          ? "Attention : le plafond descend après ce tir !"
          : `Le plafond descend dans ${n} tirs.`,
      ceiling: "Oh, le plafond est descendu d'une rangée !",
      close: "Aïe, elles s'approchent de la ligne !",
      swap: "Échangée ! Prenez celle qui va.",
      tip: [
        "Essayez de rebondir sur le bord !",
        "Visez les bulles qui retiennent un gros groupe.",
        "Pas de paire ? Touchez le lanceur pour échanger.",
      ],
      few: (n) => `Plus que ${n}. Finissez-les !`,
      win: "Vous avez nettoyé l'étang !",
      lost: "Oh non, elles ont atteint la ligne !",
    },
  },
  de: {
    help: "Ziehen zum Zielen, loslassen zum Schießen. Drei gleiche Farben platzen. Tippe auf die Schleuder, um die Blasen zu tauschen.",
    bubbles: "Blasen",
    dropIn: "Schüsse, bis die Decke sinkt",
    swap: "Tauschen",
    next: "Nächste",
    winTitle: "Tageslevel geschafft!",
    winBody: "Komm morgen für ein neues wieder.",
    loseTitle: "Zu tief!",
    loseBody: "Die Blasen haben die Linie erreicht. Noch mal?",
    shots: "Schüsse",
    lv: {
      level: "Level",
      levelN: (n) => `Level ${n}`,
      boss: "Boss",
      shotsLeft: "Schüsse übrig",
      goal: {
        clear: "Leere das Feld",
        turtles: (n) => (n === 1 ? "Rette 1 Schildkröte" : `Rette ${n} Schildkröten`),
        drop: (n) => (n === 1 ? "Wirf 1 Blase ab" : `Wirf ${n} Blasen ab`),
        score: (n) => `${n} Punkte holen`,
      },
      goalSay: {
        clear: "Lass alle Blasen auf dem Feld platzen!",
        turtles: (n) => `Babyschildkröten stecken in Blasen fest! Lass alle ${n} fallen, dann sind sie frei.`,
        drop: (n) => `Bring ${n} Blasen zum Fallen: Schieß weg, was sie hält.`,
        score: (n) => `Hol ${n} Punkte, bevor deine Schüsse alle sind.`,
      },
      boosters: { fire: "Feuerball", bomb: "Bombe", rainbow: "Regenbogen", aim: "Langes Zielen" },
      boosterHelp: {
        fire: "Brennt sich durch jede Blase auf seinem Weg.",
        bomb: "Sprengt die Blasen, wo sie landet.",
        rainbow: "Passt zu jeder Farbe, die er berührt.",
        aim: "Volle Ziellinie für die nächsten 4 Schüsse.",
      },
      boosterReady: {
        fire: "Feuerball geladen! Ziel auf die dickste Stelle.",
        bomb: "Bombe geladen! Ab in die Menge damit.",
        rainbow: "Regenbogen geladen! Setz ihn zwischen die Farben.",
        aim: "Langes Zielen an: Du siehst genau, wo sie hängen bleibt.",
      },
      noBoosters: "Keine mehr. Schaff Level mit 3 Sternen, um neue zu bekommen.",
      earned: (name) => `Du hast bekommen: ${name}!`,
      nextLevel: "Nächstes Level",
      replay: "Nochmal",
      tryAgain: "Neuer Versuch",
      doneTitle: (n) => `Level ${n} geschafft!`,
      doneBody: "Weiter zum nächsten?",
      outTitle: "Keine Schüsse mehr!",
      outBody: "Knapp! Probierst du das Level noch mal?",
      combo: (n) => `Combo ×${n}`,
      freed: "Frei!",
      slideAim: "Hier wischen zum Zielen, loslassen",
      stars: "Sterne",
      map: "Alle Level",
      close: "Schließen",
    },
    teach: {
      colours: ["rosa Herz", "gelber Stern", "grünes Blatt", "blauer Tropfen", "lila Mond", "orange Blume"],
      drop: (c, p, d) => `Ziel hierhin: ${p} Blasen mit ${c} platzen, und die ${d} darunter verlieren ihren Halt und fallen. Ein kleines Verbindungsstück wegschießen und eine ganze Traube fallen lassen, das ist der beste Schuss überhaupt.`,
      group: (c, n) => `Ziel hierhin: Deine Blase mit ${c} landet bei ihren Zwillingen und ${n} platzen. Such dir einen Platz, der zwei oder mehr deiner Farbe berührt.`,
      bounce: (c, n) => `Lass sie von der Wand abprallen: Gerade aus ist der Weg versperrt, aber über die Seite erreicht deine Blase mit ${c} ihre Farbe und ${n} platzen.`,
      swap: (c, n) => `Erst tauschen! Die nächste Blase mit ${c} passt besser: Schieß sie hierhin und ${n} platzen. Die getauschte Blase ist nicht weg, sie wartet nur.`,
      pair: (c) => `Diesmal platzt nichts, also leg deine Blase mit ${c} neben ihre Farbe. Kommt noch eine mit ${c}, wird aus dem Paar eine Dreiergruppe.`,
      park: (c) => `Noch nichts mit ${c} zum Verbinden. Setz sie weit nach oben und aus dem Weg, damit sie keine Farben verdeckt, die du treffen willst.`,
    },
    hop: {
      start: [
        "Zielen, loslassen, platsch!",
        "Drei gleiche, und sie platzen!",
        "Lass sie platzen, bevor sie bei mir sind!",
      ],
      pop: ["Plopp!", "Platsch!", "Guter Schuss!", "Sprudelig!"],
      drop: (n) => `Und runter! ${n} Blasen fallen!`,
      warn: (n) =>
        n === 1
          ? "Achtung: Nach diesem Schuss sinkt die Decke!"
          : `Die Decke sinkt in ${n} Schüssen.`,
      ceiling: "Huch, die Decke ist eine Reihe tiefer!",
      close: "Oje, sie kommen der Linie nahe!",
      swap: "Getauscht! Nimm die passende.",
      tip: [
        "Versuch's mal über die Wand!",
        "Triff die Blasen, an denen ein großer Haufen hängt.",
        "Keine passende? Tippe auf die Schleuder zum Tauschen.",
      ],
      few: (n) => `Nur noch ${n}. Mach sie fertig!`,
      win: "Du hast den Teich geleert!",
      lost: "Oh nein, sie haben die Linie erreicht!",
    },
  },
  it: {
    help: "Trascina per mirare, rilascia per sparare. Unisci 3 bolle dello stesso colore per farle scoppiare. Tocca il lanciatore per scambiare le bolle.",
    bubbles: "Bolle",
    dropIn: "Colpi prima che il soffitto scenda",
    swap: "Scambia",
    next: "Prossima",
    winTitle: "Livello del giorno superato!",
    winBody: "Torna domani per uno nuovo.",
    loseTitle: "Troppo in basso!",
    loseBody: "Le bolle hanno superato la linea. Vuoi riprovare?",
    shots: "Colpi",
    lv: {
      level: "Livello",
      levelN: (n) => `Livello ${n}`,
      boss: "Boss",
      shotsLeft: "Colpi rimasti",
      goal: {
        clear: "Svuota il campo",
        turtles: (n) => (n === 1 ? "Libera 1 tartaruga" : `Libera ${n} tartarughe`),
        drop: (n) => (n === 1 ? "Fai cadere 1 bolla" : `Fai cadere ${n} bolle`),
        score: (n) => `Fai ${n} punti`,
      },
      goalSay: {
        clear: "Fai scoppiare tutte le bolle del campo!",
        turtles: (n) => `Delle tartarughine sono intrappolate nelle bolle! Falle cadere tutte e ${n} per liberarle.`,
        drop: (n) => `Fai cadere ${n} bolle: taglia quello che le tiene su.`,
        score: (n) => `Arriva a ${n} punti prima di finire i colpi.`,
      },
      boosters: { fire: "Palla di fuoco", bomb: "Bomba", rainbow: "Arcobaleno", aim: "Mira lunga" },
      boosterHelp: {
        fire: "Brucia tutte le bolle sulla sua strada.",
        bomb: "Fa esplodere le bolle dove atterra.",
        rainbow: "Si abbina a ogni colore che tocca.",
        aim: "Linea di mira completa per i prossimi 4 colpi.",
      },
      boosterReady: {
        fire: "Palla di fuoco pronta! Mira al punto più fitto.",
        bomb: "Bomba pronta! Lanciala in mezzo al gruppo.",
        rainbow: "Arcobaleno pronto! Mettilo tra i colori.",
        aim: "Mira lunga attiva: vedi esattamente dove si attacca.",
      },
      noBoosters: "Finiti. Supera i livelli con 3 stelle per averne altri.",
      earned: (name) => `Hai vinto: ${name}!`,
      nextLevel: "Livello successivo",
      replay: "Rigioca",
      tryAgain: "Riprova",
      doneTitle: (n) => `Livello ${n} superato!`,
      doneBody: "Passiamo al prossimo?",
      outTitle: "Colpi finiti!",
      outBody: "C'eri quasi. Riprovi questo livello?",
      combo: (n) => `Combo ×${n}`,
      freed: "Libera!",
      slideAim: "Scorri qui per mirare, poi rilascia",
      stars: "Stelle",
      map: "Tutti i livelli",
      close: "Chiudi",
    },
    teach: {
      colours: ["cuore rosa", "stella gialla", "foglia verde", "goccia blu", "luna viola", "fiore arancione"],
      drop: (c, p, d) => `Mira qui: scoppiano ${p} bolle ${c}, e le ${d} appese sotto perdono la presa e cadono. Tagliare un piccolo collegamento per far cadere un intero gruppo è il colpo migliore che ci sia.`,
      group: (c, n) => `Mira qui: la tua bolla ${c} si unisce alle gemelle e ne scoppiano ${n}. Cerca un punto che tocchi due o più bolle del tuo colore.`,
      bounce: (c, n) => `Fai rimbalzare la bolla sulla parete: la strada dritta è bloccata, ma di lato la tua bolla ${c} raggiunge le sue simili e ne scoppiano ${n}.`,
      swap: (c, n) => `Prima scambia! La bolla ${c} che aspetta va meglio: sparala qui e ne scoppiano ${n}. La bolla che scambi non è persa, aspetta solo il suo turno.`,
      pair: (c) => `Stavolta non scoppia niente, quindi metti la tua bolla ${c} accanto a una dello stesso colore. Alla prossima ${c} che arriva, quella coppia diventa un gruppo da 3.`,
      park: (c) => `Ancora nessuna bolla ${c} con cui unirla. Mettila in alto e fuori mano, così non copre i colori che vorrai colpire.`,
    },
    hop: {
      start: [
        "Mira, rilascia, splash!",
        "Unisci tre bolle per farle scoppiare!",
        "Fai scoppiare le bolle prima che arrivino da me!",
      ],
      pop: ["Pop!", "Splish!", "Bel colpo!", "Che bolle!"],
      drop: (n) => `Attenzione, cadono! ${n} bolle giù!`,
      warn: (n) =>
        n === 1
          ? "Attenzione: dopo questo colpo il soffitto scende!"
          : `Il soffitto scende tra ${n} colpi.`,
      ceiling: "Whoa, il soffitto è sceso di una riga!",
      close: "Ahia, si stanno avvicinando alla linea!",
      swap: "Scambiata! Usa quella che va meglio.",
      tip: [
        "Prova a far rimbalzare la bolla sulla parete!",
        "Colpisci le bolle che reggono un grosso gruppo.",
        "Niente da unire? Tocca il lanciatore per scambiare.",
      ],
      few: (n) => `Ne restano solo ${n}. Finiscile!`,
      win: "Hai ripulito lo stagno!",
      lost: "Oh no, hanno raggiunto la linea!",
    },
  },
  pl: {
    help: "Przeciągnij, by wycelować, puść, by wystrzelić. Połącz 3 bąbelki w tym samym kolorze, żeby je rozbić. Dotknij wyrzutni, by zamienić bąbelki.",
    bubbles: "Bąbelki",
    dropIn: "Strzały do opadnięcia sufitu",
    swap: "Zamień",
    next: "Następny",
    winTitle: "Poziom dnia zaliczony!",
    winBody: "Wróć jutro po nowy.",
    loseTitle: "Za nisko!",
    loseBody: "Bąbelki przekroczyły linię. Spróbujesz jeszcze raz?",
    shots: "Strzały",
    lv: {
      level: "Poziom",
      levelN: (n) => `Poziom ${n}`,
      boss: "Boss",
      shotsLeft: "Zostało strzałów",
      goal: {
        clear: "Oczyść planszę",
        turtles: (n) =>
          `Uwolnij ${n} ${n === 1 ? "żółwika" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "żółwiki" : "żółwików"}`,
        drop: (n) =>
          `Zrzuć ${n} ${n === 1 ? "bąbelek" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "bąbelki" : "bąbelków"}`,
        score: (n) => `Zdobądź ${n} pkt`,
      },
      goalSay: {
        clear: "Rozbij wszystkie bąbelki na planszy!",
        turtles: (n) => `Małe żółwiki utknęły w bąbelkach! Zrzuć je wszystkie (${n}), żeby je uwolnić.`,
        drop: (n) => `Zrzuć bąbelki (${n}): odetnij to, na czym wiszą.`,
        score: (n) => `Zdobądź ${n} pkt, zanim skończą ci się strzały.`,
      },
      boosters: { fire: "Kula ognia", bomb: "Bomba", rainbow: "Tęcza", aim: "Długi celownik" },
      boosterHelp: {
        fire: "Przepala się przez każdy bąbelek na swojej drodze.",
        bomb: "Wysadza bąbelki tam, gdzie wyląduje.",
        rainbow: "Pasuje do każdego koloru, którego dotknie.",
        aim: "Pełna linia celowania na następne 4 strzały.",
      },
      boosterReady: {
        fire: "Kula ognia gotowa! Celuj w najgęstsze miejsce.",
        bomb: "Bomba gotowa! Wyślij ją w sam tłum.",
        rainbow: "Tęcza gotowa! Wstaw ją między kolory.",
        aim: "Długi celownik włączony: widzisz, gdzie się przyklei.",
      },
      noBoosters: "Brak. Przechodź poziomy na 3 gwiazdki, żeby zdobyć więcej.",
      earned: (name) => `Zdobywasz: ${name}!`,
      nextLevel: "Następny poziom",
      replay: "Zagraj znowu",
      tryAgain: "Spróbuj znowu",
      doneTitle: (n) => `Poziom ${n} zaliczony!`,
      doneBody: "Lecimy dalej?",
      outTitle: "Koniec strzałów!",
      outBody: "Było blisko. Spróbujesz jeszcze raz?",
      combo: (n) => `Combo ×${n}`,
      freed: "Wolny!",
      slideAim: "Przesuń tu, by celować, puść",
      stars: "Gwiazdki",
      map: "Wszystkie poziomy",
      close: "Zamknij",
    },
    teach: {
      colours: ["różowe serce", "żółta gwiazdka", "zielony liść", "niebieska kropla", "fioletowy księżyc", "pomarańczowy kwiat"],
      drop: (c, p, d) => `Celuj tutaj: pękną bąbelki (${c}), razem ${p}, a wiszące pod nimi (${d}) stracą oparcie i spadną. Przecięcie małego połączenia, żeby zrzucić całe skupisko, to najlepszy strzał.`,
      group: (c, n) => `Celuj tutaj: twój bąbelek (${c}) dołącza do swoich i razem pękają: ${n}. Szukaj miejsca, które dotyka dwóch lub więcej bąbelków w twoim kolorze.`,
      bounce: (c, n) => `Odbij od ściany: prosta droga jest zablokowana, ale z boku bąbelek (${c}) trafi w swój kolor i pęknie: ${n}.`,
      swap: (c, n) => `Najpierw zamień! Następny bąbelek (${c}) pasuje lepiej: strzel nim tutaj, a pęknie: ${n}. Zamieniony bąbelek nie przepada, po prostu czeka na swoją kolej.`,
      pair: (c) => `Tym razem nic nie pęknie, więc ustaw bąbelek (${c}) obok jego koloru. Gdy pojawi się następny taki bąbelek, ta para zmieni się w grupę 3.`,
      park: (c) => `Nie ma jeszcze do czego dopasować bąbelka (${c}). Odłóż go wysoko i na bok, żeby nie zasłaniał kolorów, w które zechcesz trafić.`,
    },
    hop: {
      start: [
        "Celuj, puść, plusk!",
        "Połącz trzy, żeby pękły!",
        "Rozbij bąbelki, zanim do mnie dotrą!",
      ],
      pop: ["Puff!", "Plum!", "Ładny strzał!", "Bąbelkowo!"],
      drop: (n) => `Bum! Spadło bąbelków: ${n}!`,
      warn: (n) =>
        n === 1
          ? "Uwaga: po tym strzale opada sufit!"
          : `Strzały do opadnięcia sufitu: ${n}.`,
      ceiling: "Ojej, sufit opadł o rząd!",
      close: "Ojej, są coraz bliżej linii!",
      swap: "Zamienione! Użyj tego, który pasuje.",
      tip: [
        "Spróbuj odbić od ściany!",
        "Trafiaj w bąbelki, na których wisi duża grupa.",
        "Brak pary? Dotknij wyrzutni, by zamienić.",
      ],
      few: (n) => `Zostało tylko: ${n}. Dobij je!`,
      win: "Staw oczyszczony!",
      lost: "O nie, dotarły do linii!",
    },
  },
  nl: {
    help: "Sleep om te richten, laat los om te schieten. Maak groepjes van 3 of meer van dezelfde kleur om ze te laten knappen. Tik op de lanceerder om te wisselen.",
    bubbles: "Bellen",
    dropIn: "Schoten tot het plafond zakt",
    swap: "Wissel",
    next: "Volgende",
    winTitle: "Dagelijks level gehaald!",
    winBody: "Kom morgen terug voor een nieuwe.",
    loseTitle: "Te laag!",
    loseBody: "De bellen zijn over de lijn. Nog een keer?",
    shots: "Schoten",
    lv: {
      level: "Level",
      levelN: (n) => `Level ${n}`,
      boss: "Eindbaas",
      shotsLeft: "Schoten over",
      goal: {
        clear: "Maak het bord leeg",
        turtles: (n) => `Schildpadjes bevrijden: ${n}`,
        drop: (n) => `Bellen laten vallen: ${n}`,
        score: (n) => `Score ${n}`,
      },
      goalSay: {
        clear: "Laat elke bel op het bord knappen!",
        turtles: (n) => `Babyschildpadjes zitten vast in bellen! Laat ze allemaal vallen om ze te bevrijden. Aantal: ${n}.`,
        drop: (n) => `Maak bellen los: ${n} in totaal. Knip door wat ze omhoog houdt.`,
        score: (n) => `Haal een score van ${n} voordat je schoten op zijn.`,
      },
      boosters: { fire: "Vuurbal", bomb: "Bom", rainbow: "Regenboog", aim: "Lang richten" },
      boosterHelp: {
        fire: "Brandt dwars door alle bellen op zijn pad.",
        bomb: "Laat de bellen ontploffen waar hij landt.",
        rainbow: "Past bij elke kleur die hij raakt.",
        aim: "Een volledige richtlijn voor de volgende 4 schoten.",
      },
      boosterReady: {
        fire: "Vuurbal geladen! Richt op het dichtste stuk.",
        bomb: "Bom geladen! Laat hem in een drom bellen landen.",
        rainbow: "Regenboog geladen! Zet hem tussen de kleuren.",
        aim: "Lang richten aan: je ziet precies waar hij blijft plakken.",
      },
      noBoosters: "Niets meer over. Haal 3 sterren in levels om meer te verdienen.",
      earned: (name) => `Verdiend: ${name}!`,
      nextLevel: "Volgend level",
      replay: "Opnieuw",
      tryAgain: "Probeer opnieuw",
      doneTitle: (n) => `Level ${n} gehaald!`,
      doneBody: "Door naar het volgende?",
      outTitle: "Geen schoten meer!",
      outBody: "Bijna. Nog een poging voor dit level?",
      combo: (n) => `Combo ×${n}`,
      freed: "Vrij!",
      slideAim: "Schuif hier om te richten, laat los om te schieten",
      stars: "Sterren",
      map: "Alle levels",
      close: "Sluiten",
    },
    teach: {
      colours: ["roze hart", "gele ster", "groen blad", "blauwe druppel", "paarse maan", "oranje bloem"],
      drop: (c, p, d) => `Richt hier: ${p} bellen met een ${c} knappen, en wat eronder hangt (${d}) verliest zijn houvast en valt. Met een klein schot een hele groep laten vallen is het beste schot dat er is.`,
      group: (c, n) => `Richt hier: je bel met ${c} sluit aan bij zijn soortgenoten en ${n} bellen knappen. Zoek een plek die twee of meer bellen van jouw kleur raakt.`,
      bounce: (c, n) => `Kaats hem tegen de wand: de rechte weg is geblokkeerd, maar via de zijkant bereikt je bel met ${c} zijn kleur en knappen er ${n}.`,
      swap: (c, n) => `Wissel eerst! De bel met ${c} die klaarstaat past beter: schiet hem hier en ${n} bellen knappen. De bel die je wisselt ben je niet kwijt, hij wacht gewoon op zijn beurt.`,
      pair: (c) => `Deze keer knapt er niets, dus zet je bel met ${c} naast dezelfde kleur. Komt er later weer zo'n bel, dan wordt dat stel een groep van 3.`,
      park: (c) => `Nog geen match voor je bel met ${c}. Zet hem hoog en uit de weg, zodat hij de kleuren die je straks wilt raken niet bedekt.`,
    },
    hop: {
      start: [
        "Richten, loslaten, plons!",
        "Maak er drie van dezelfde kleur om ze te laten knappen!",
        "Knal de bellen voordat ze bij mij zijn!",
      ],
      pop: ["Pop!", "Plons!", "Mooi schot!", "Bubbelig!"],
      drop: (n) => `Timber! Bellen omlaag: ${n}!`,
      warn: (n) =>
        n === 1
          ? "Pas op: na dit schot zakt het plafond!"
          : `Het plafond zakt over ${n} schoten.`,
      ceiling: "Wow, het plafond is een rij gezakt!",
      close: "Help, ze komen dicht bij de lijn!",
      swap: "Gewisseld! Gebruik degene die past.",
      tip: [
        "Probeer eens tegen de wand te kaatsen!",
        "Raak de bellen die een grote bos omhoog houden.",
        "Geen match? Tik op de lanceerder om te wisselen.",
      ],
      few: (n) => `Nog maar ${n} over. Maak ze af!`,
      win: "Je hebt de vijver leeggemaakt!",
      lost: "Oh nee, ze zijn bij de lijn!",
    },
  },
  sv: {
    help: "Dra för att sikta, släpp för att skjuta. Matcha 3 av samma färg så poppar de. Tryck på kanonen för att byta bubbla.",
    bubbles: "Bubblor",
    dropIn: "Skott tills taket sänks",
    swap: "Byt",
    next: "Nästa",
    winTitle: "Dagens nivå klar!",
    winBody: "Kom tillbaka imorgon för en ny.",
    loseTitle: "För lågt!",
    loseBody: "Bubblorna passerade linjen. Vill du försöka igen?",
    shots: "Skott",
    lv: {
      level: "Nivå",
      levelN: (n) => `Nivå ${n}`,
      boss: "Boss",
      shotsLeft: "Skott kvar",
      goal: {
        clear: "Rensa brädet",
        turtles: (n) => `Sköldpaddor att befria: ${n}`,
        drop: (n) => `Bubblor att fälla: ${n}`,
        score: (n) => `Nå ${n} poäng`,
      },
      goalSay: {
        clear: "Poppa varenda bubbla på brädet!",
        turtles: (n) => `Sköldpaddsungar sitter fast i bubblor! Fäll bubblorna runt dem för att befria dem. Totalt: ${n}.`,
        drop: (n) => `Slå loss bubblor: ${n} st. Kapa det som håller dem uppe.`,
        score: (n) => `Nå ${n} poäng innan skotten tar slut.`,
      },
      boosters: { fire: "Eldklot", bomb: "Bomb", rainbow: "Regnbåge", aim: "Lång sikt" },
      boosterHelp: {
        fire: "Brinner rakt igenom alla bubblor på sin väg.",
        bomb: "Sprängs där den landar och tar med sig bubblorna runt omkring.",
        rainbow: "Matchar alla färger den rör vid.",
        aim: "En hel siktlinje under de nästa 4 skotten.",
      },
      boosterReady: {
        fire: "Eldklotet är laddat! Sikta mot den tätaste delen.",
        bomb: "Bomben är laddad! Landa den mitt i klungan.",
        rainbow: "Regnbågen är laddad! Placera den mellan färgerna.",
        aim: "Lång sikt på: du ser exakt var bubblan fastnar.",
      },
      noBoosters: "Inga kvar. Vinn nivåer med 3 stjärnor för att få fler.",
      earned: (name) => `Du fick ${name}!`,
      nextLevel: "Nästa nivå",
      replay: "Spela om",
      tryAgain: "Försök igen",
      doneTitle: (n) => `Nivå ${n} klar!`,
      doneBody: "Dags för nästa?",
      outTitle: "Slut på skott!",
      outBody: "Så nära. Vill du ta nivån en gång till?",
      combo: (n) => `Combo ×${n}`,
      freed: "Fri!",
      slideAim: "Dra här för att sikta, släpp för att skjuta",
      stars: "Stjärnor",
      map: "Alla nivåer",
      close: "Stäng",
    },
    teach: {
      colours: ["rosa hjärta", "gul stjärna", "grönt blad", "blå droppe", "lila måne", "orange blomma"],
      drop: (c, p, d) => `Sikta här: ${p} bubblor med ${c} poppar, och bubblorna som hänger under (${d}) tappar fästet och faller. Att kapa en liten länk så att en hel klunga ramlar är det bästa skottet som finns.`,
      group: (c, n) => `Sikta här: din bubbla med ${c} ansluter till sina tvillingar och ${n} poppar. Leta efter en plats som rör två eller fler av samma färg.`,
      bounce: (c, n) => `Studsa mot väggen: den raka vägen är blockerad, men via sidan når din bubbla med ${c} sin färg och ${n} poppar.`,
      swap: (c, n) => `Byt först! Bubblan med ${c} som väntar passar bättre: skjut den hit så poppar ${n}. Bubblan du byter bort är inte förlorad, den väntar bara på sin tur.`,
      pair: (c) => `Inget poppar den här gången, så placera din bubbla med ${c} bredvid samma färg. Nästa gång en likadan dyker upp blir paret en grupp om 3.`,
      park: (c) => `Ingen match för din bubbla med ${c} än. Placera den högt upp och ur vägen, så att den inte täcker färgerna du vill träffa.`,
    },
    hop: {
      start: [
        "Sikta, släpp, plask!",
        "Matcha tre så poppar de!",
        "Poppa bubblorna innan de når mig!",
      ],
      pop: ["Poff!", "Plopp!", "Fint skott!", "Bubbligt!"],
      drop: (n) => `Timmer! Bubblor som föll: ${n}!`,
      warn: (n) =>
        n === 1
          ? "Se upp: taket sänks efter det här skottet!"
          : `Taket sänks om ${n} skott.`,
      ceiling: "Oj, taket sänktes en rad!",
      close: "Åh nej, de närmar sig linjen!",
      swap: "Bytt! Använd den som passar.",
      tip: [
        "Testa att studsa mot väggen!",
        "Träffa bubblorna som håller uppe en stor klunga.",
        "Ingen match? Tryck på kanonen för att byta.",
      ],
      few: (n) => `Bara ${n} kvar. Ta kål på dem!`,
      win: "Du rensade dammen!",
      lost: "Åh nej, de nådde linjen!",
    },
  },
  ja: {
    help: "ドラッグでねらいを定めて、指をはなすと発射。同じ色を3つそろえると消えます。発射台をタップするとバブルを入れ替えられます。",
    bubbles: "バブル",
    dropIn: "天井が下がるまでのショット数",
    swap: "入れ替え",
    next: "次",
    winTitle: "今日のレベルクリア！",
    winBody: "明日また新しいレベルが遊べます。",
    loseTitle: "ラインを越えた！",
    loseBody: "バブルがラインを越えてしまいました。もう一度挑戦しますか？",
    shots: "ショット",
    lv: {
      level: "レベル",
      levelN: (n) => `レベル${n}`,
      boss: "ボス",
      shotsLeft: "残りショット",
      goal: {
        clear: "全部消す",
        turtles: (n) => `カメ${n}匹を助ける`,
        drop: (n) => `バブルを${n}個落とす`,
        score: (n) => `スコア${n}`,
      },
      goalSay: {
        clear: "盤面のバブルを全部消そう！",
        turtles: (n) => `子ガメがバブルに閉じ込められています！${n}匹すべてを落として助けてあげましょう。`,
        drop: (n) => `バブルを${n}個落とそう。支えているバブルを消せば落ちます。`,
        score: (n) => `ショットがなくなる前に${n}点に到達しよう。`,
      },
      boosters: { fire: "ファイアボール", bomb: "ボム", rainbow: "レインボー", aim: "ロングエイム" },
      boosterHelp: {
        fire: "通り道のバブルをすべて焼きぬけます。",
        bomb: "当たった場所のまわりのバブルを爆破します。",
        rainbow: "触れたすべての色とそろいます。",
        aim: "次の4ショットは長い補助線が表示されます。",
      },
      boosterReady: {
        fire: "ファイアボール準備OK！バブルが多いところをねらおう。",
        bomb: "ボム準備OK！バブルが集まった場所に撃ち込もう。",
        rainbow: "レインボー準備OK！色の境目にねらいを定めよう。",
        aim: "ロングエイムON。くっつく場所がはっきり見えます。",
      },
      noBoosters: "もうありません。星3つでクリアするともらえます。",
      earned: (name) => `${name}をゲット！`,
      nextLevel: "次のレベル",
      replay: "もう一度遊ぶ",
      tryAgain: "もう一度",
      doneTitle: (n) => `レベル${n}クリア！`,
      doneBody: "次のレベルに進みますか？",
      outTitle: "ショットがなくなった！",
      outBody: "おしい！このレベルにもう一度挑戦しますか？",
      combo: (n) => `${n}コンボ`,
      freed: "助けた！",
      slideAim: "ここをスライドしてねらい、はなして発射",
      stars: "星",
      map: "全レベル",
      close: "閉じる",
    },
    teach: {
      colours: ["ピンクのハート", "黄色の星", "緑の葉っぱ", "青のしずく", "紫の月", "オレンジの花"],
      drop: (c, p, d) => `ここをねらおう。${c}のバブルが${p}個消えて、その下にぶら下がっている${d}個も支えを失って落ちます。小さなつなぎ目を切ってかたまりごと落とすのが最高のショットです。`,
      group: (c, n) => `ここをねらおう。${c}が仲間とくっついて${n}個消えます。同じ色が2つ以上ふれている場所を探しましょう。`,
      bounce: (c, n) => `壁に当てて跳ね返そう。まっすぐだと届かなくても、横の壁を使えば${c}が同じ色に届いて${n}個消えます。`,
      swap: (c, n) => `まず入れ替え！次に待っている${c}のほうがぴったり。ここに撃つと${n}個消えます。入れ替えたバブルはなくならず、順番を待っています。`,
      pair: (c) => `今回は消えないので、${c}を同じ色のとなりに置いておきましょう。次に${c}が来たら、3つのグループになります。`,
      park: (c) => `${c}とそろう色はまだありません。ほかの色をねらう邪魔にならないよう、高い位置に置いておきましょう。`,
    },
    hop: {
      start: [
        "ねらって、はなして、ぽん！",
        "3つそろえて消そう！",
        "ぼくのところに来る前にバブルを消して！",
      ],
      pop: ["ぽん！", "ぱちゃっ！", "ナイスショット！", "バブリー！"],
      drop: (n) => `どさっ！バブルが${n}個落ちたよ！`,
      warn: (n) =>
        n === 1
          ? "気をつけて！このショットのあと天井が下がるよ！"
          : `あと${n}ショットで天井が下がります。`,
      ceiling: "わっ、天井が1段下がったよ！",
      close: "うわっ、ラインにせまってる！",
      swap: "入れ替えたよ！合うほうを使おう。",
      tip: [
        "壁に当てて跳ね返してみよう！",
        "大きなかたまりを支えているバブルをねらおう。",
        "そろわないときは発射台をタップして入れ替え！",
      ],
      few: (n) => `残りは${n}個だけ。あと少し！`,
      win: "池をきれいにしたね！",
      lost: "たいへん、ラインまで来ちゃった！",
    },
  },
  ko: {
    help: "끌어서 조준하고 놓으면 쏴요. 같은 색 3개를 맞추면 터져요. 발사대를 누르면 버블을 바꿔요.",
    bubbles: "버블",
    dropIn: "천장이 내려오기까지",
    swap: "바꾸기",
    next: "다음",
    winTitle: "오늘의 레벨 완료!",
    winBody: "내일 새 레벨로 다시 만나요.",
    loseTitle: "너무 내려왔어요!",
    loseBody: "버블이 선을 넘었어요. 한 번 더 할까요?",
    shots: "발사",
    lv: {
      level: "레벨",
      levelN: (n) => `레벨 ${n}`,
      boss: "보스",
      shotsLeft: "남은 발사",
      goal: {
        clear: "판 비우기",
        turtles: (n) => `거북이 ${n}마리 구하기`,
        drop: (n) => `버블 ${n}개 떨어뜨리기`,
        score: (n) => `${n}점 내기`,
      },
      goalSay: {
        clear: "판 위의 버블을 전부 터뜨려!",
        turtles: (n) => `아기 거북이들이 버블에 갇혔어! ${n}마리 모두 떨어뜨려서 구해 줘.`,
        drop: (n) => `버블 ${n}개를 떨어뜨려. 매달린 연결을 끊어!`,
        score: (n) => `발사가 끝나기 전에 ${n}점까지 가자.`,
      },
      boosters: { fire: "불덩이", bomb: "폭탄", rainbow: "무지개", aim: "긴 조준선" },
      boosterHelp: {
        fire: "지나가는 길의 버블을 모두 태우며 뚫고 가요.",
        bomb: "떨어진 곳의 버블을 터뜨려요.",
        rainbow: "닿는 모든 색과 맞아요.",
        aim: "다음 4발 동안 조준선이 끝까지 보여요.",
      },
      boosterReady: {
        fire: "불덩이 장전! 가장 두꺼운 곳을 노려.",
        bomb: "폭탄 장전! 버블이 많은 곳에 떨어뜨려.",
        rainbow: "무지개 장전! 여러 색 사이에 붙여.",
        aim: "긴 조준선 켜짐: 어디에 붙을지 정확히 보여.",
      },
      noBoosters: "남은 게 없어요. 별 3개로 레벨을 깨면 더 얻어요.",
      earned: (name) => `${name}을(를) 얻었어요!`,
      nextLevel: "다음 레벨",
      replay: "다시 하기",
      tryAgain: "다시 도전",
      doneTitle: (n) => `레벨 ${n} 완료!`,
      doneBody: "다음 레벨로 갈까요?",
      outTitle: "발사가 끝났어요!",
      outBody: "아깝다. 이 레벨을 한 번 더 할까요?",
      combo: (n) => `콤보 ×${n}`,
      freed: "자유!",
      slideAim: "여기를 밀어 조준하고 놓으면 쏴요",
      stars: "별",
      map: "전체 레벨",
      close: "닫기",
    },
    teach: {
      colours: ["분홍 하트", "노란 별", "초록 잎", "파란 물방울", "보라 달", "주황 꽃"],
      drop: (c, p, d) => `여기를 노려: ${c} 버블 ${p}개가 터지고, 그 아래 매달린 ${d}개가 떨어져. 작은 연결을 끊어 덩어리째 떨어뜨리는 게 최고의 한 방이야.`,
      group: (c, n) => `여기를 노려: ${c}이(가) 같은 색과 만나 ${n}개가 터져. 같은 색 두 개 이상에 닿는 자리를 찾아봐.`,
      bounce: (c, n) => `벽에 튕겨 봐: 곧장 가는 길은 막혔지만 옆으로 튕기면 ${c}이(가) 같은 색에 닿아 ${n}개가 터져.`,
      swap: (c, n) => `먼저 바꿔! 다음에 기다리는 ${c}이(가) 더 잘 맞아. 여기로 쏘면 ${n}개가 터져. 바꾼 버블은 사라지지 않고 다음 차례를 기다려.`,
      pair: (c) => `이번엔 터지는 게 없으니 ${c}을(를) 같은 색 옆에 놓아 둬. 다음에 ${c}이(가) 오면 셋이 돼.`,
      park: (c) => `아직 맞출 ${c}이(가) 없어. 맞히고 싶은 색을 가리지 않게 높고 비켜난 곳에 놓아 둬.`,
    },
    hop: {
      start: [
        "조준하고, 놓고, 퐁!",
        "셋을 맞춰서 터뜨려!",
        "나한테 닿기 전에 버블을 터뜨려!",
      ],
      pop: ["퐁!", "퐁퐁!", "멋진 샷!", "보글보글!"],
      drop: (n) => `와르르! 버블 ${n}개가 떨어졌어!`,
      warn: (n) =>
        n === 1
          ? "조심해: 이번 발사 뒤에 천장이 내려와!"
          : `${n}발 뒤에 천장이 내려와.`,
      ceiling: "앗, 천장이 한 줄 내려왔어!",
      close: "으악, 선에 가까워지고 있어!",
      swap: "바꿨어! 맞는 걸 써.",
      tip: [
        "벽에 튕겨 봐!",
        "큰 덩어리를 붙잡고 있는 버블을 맞혀.",
        "맞는 게 없어? 발사대를 눌러 바꿔.",
      ],
      few: (n) => `${n}개만 남았어. 마무리하자!`,
      win: "판을 다 비웠어!",
      lost: "이런, 선에 닿았어!",
    },
  },
};
