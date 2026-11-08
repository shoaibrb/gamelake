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
    winTitle: "Pond cleared!",
    winBody: "Every bubble popped. Ready for a fresh pond?",
    loseTitle: "Too low!",
    loseBody: "The bubbles crossed the line. Have another go?",
    shots: "Shots",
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
    winTitle: "¡Estanque limpio!",
    winBody: "Explotaste todas las burbujas. ¿Otro estanque?",
    loseTitle: "¡Demasiado abajo!",
    loseBody: "Las burbujas cruzaron la línea. ¿Lo intentas otra vez?",
    shots: "Disparos",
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
    winTitle: "Lagoa limpa!",
    winBody: "Você estourou todas as bolinhas. Mais uma lagoa?",
    loseTitle: "Baixo demais!",
    loseBody: "As bolinhas passaram da linha. Tenta de novo?",
    shots: "Tiros",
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
    winTitle: "Göl temizlendi!",
    winBody: "Bütün balonları patlattın. Yeni bir göle hazır mısın?",
    loseTitle: "Çok aşağıda!",
    loseBody: "Balonlar çizgiyi geçti. Bir daha dene?",
    shots: "Atış",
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
    winTitle: "Étang nettoyé !",
    winBody: "Toutes les bulles ont éclaté. Un nouvel étang ?",
    loseTitle: "Trop bas !",
    loseBody: "Les bulles ont franchi la ligne. On réessaie ?",
    shots: "Tirs",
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
    winTitle: "Teich geleert!",
    winBody: "Alle Blasen sind geplatzt. Noch ein Teich?",
    loseTitle: "Zu tief!",
    loseBody: "Die Blasen haben die Linie erreicht. Noch mal?",
    shots: "Schüsse",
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
    winTitle: "Stagno ripulito!",
    winBody: "Tutte le bolle sono scoppiate. Pronto per uno stagno nuovo?",
    loseTitle: "Troppo in basso!",
    loseBody: "Le bolle hanno superato la linea. Vuoi riprovare?",
    shots: "Colpi",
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
    winTitle: "Staw oczyszczony!",
    winBody: "Wszystkie bąbelki pękły. Czas na nowy staw?",
    loseTitle: "Za nisko!",
    loseBody: "Bąbelki przekroczyły linię. Spróbujesz jeszcze raz?",
    shots: "Strzały",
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
};
