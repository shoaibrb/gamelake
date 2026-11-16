import type { Locale } from "@/lib/i18n";

export type CatId = "home" | "trip" | "job" | "pet" | "ride" | "date";
export const CATS: CatId[] = ["home", "trip", "job", "pet", "ride", "date"];

export type MashStrings = {
  play: string;
  setupTitle: string;
  setupBody: string;
  whose: string;
  namePh: string;
  partnerTip: string;
  cats: Record<CatId, string>;
  /** Mansion, Apartment, Shack, House (the four homes of MASH). */
  homes: [string, string, string, string];
  ideas: Record<Exclude<CatId, "home">, string[]>;
  shuffle: (cat: string) => string;
  ready: string;
  spiralTitle: string;
  spiralBody: string;
  stop: string;
  magic: (n: number) => string;
  counting: (n: number) => string;
  skip: string;
  future: (name: string) => string;
  lines: (v: Record<CatId, string>) => string[];
  again: string;
  newOptions: string;
  swap: string;
  share: string;
  shareText: (name: string, v: Record<CatId, string>) => string;
  copied: string;
  you: string;
  hopsStart: string;
  hopsSpin: string;
  hopsDone: string;
};

const en: MashStrings = {
  play: "Fortune",
  setupTitle: "What does the future hold?",
  setupBody: "The classic paper fortune game. Fill in four options for each line (or keep our ideas), draw the spiral, and MASH counts its way to your future.",
  whose: "Whose future?",
  namePh: "Your name",
  partnerTip: "Playing as a couple? Write your partner's options, then hand them the phone to draw the spiral.",
  cats: { home: "Home", trip: "Honeymoon", job: "Job", pet: "Pet", ride: "Ride", date: "Date night" },
  homes: ["Mansion", "Apartment", "Shack", "House"],
  ideas: {
    trip: ["Paris", "Bali", "Iceland", "Tokyo", "A road trip", "The Maldives", "Rome", "A cruise"],
    job: ["Chef", "Astronaut", "Game designer", "Florist", "Pilot", "Rock star", "Detective", "Baker"],
    pet: ["Three cats", "A parrot", "A goldfish", "A husky", "A tortoise", "A llama", "A bunny", "A hamster"],
    ride: ["A Vespa", "A camper van", "A tandem bike", "An old convertible", "A hot-air balloon", "A sailboat", "A monster truck", "A pink scooter"],
    date: ["Picnic in the park", "Stargazing", "Karaoke", "Bowling", "A cooking class", "Midnight pizza", "Mini golf", "A drive-in movie"],
  },
  shuffle: (c) => `New ideas for ${c}`,
  ready: "Draw the spiral",
  spiralTitle: "Spin the spiral",
  spiralBody: "Tap Stop whenever you feel it. The number of rings is your magic number.",
  stop: "Stop!",
  magic: (n) => `Your magic number is ${n}`,
  counting: (n) => `Counting by ${n}…`,
  skip: "Skip to the end",
  future: (n) => (n ? `${n}'s future` : "Your future"),
  lines: (v) => [`You'll live in: ${v.home}.`, `Honeymoon: ${v.trip}.`, `You'll work as: ${v.job}.`, `At home with: ${v.pet}.`, `You'll get around on: ${v.ride}.`, `Favourite date night: ${v.date}.`],
  again: "Spin again",
  newOptions: "New options",
  swap: "Now do your partner's",
  share: "Share my future",
  shareText: (n, v) => `MASH says ${n || "I"} will live in: ${v.home}, honeymoon in ${v.trip} and work as ${v.job}. Find out yours on GameLake!`,
  copied: "Copied!",
  you: "You",
  hopsStart: "Fill it in, then let fate do the counting!",
  hopsSpin: "Round and round… say stop!",
  hopsDone: "The paper has spoken!",
};

const es: MashStrings = {
  play: "Futuro",
  setupTitle: "¿Qué te depara el futuro?",
  setupBody: "El clásico juego de papel para adivinar el futuro. Escribe cuatro opciones en cada línea (o deja nuestras ideas), dibuja la espiral y MASH cuenta hasta tu futuro.",
  whose: "¿El futuro de quién?",
  namePh: "Tu nombre",
  partnerTip: "¿Juegan en pareja? Escribe las opciones de tu pareja y pásale el móvil para que dibuje la espiral.",
  cats: { home: "Casa", trip: "Luna de miel", job: "Trabajo", pet: "Mascota", ride: "Vehículo", date: "Cita ideal" },
  homes: ["Mansión", "Piso", "Chabola", "Casa"],
  ideas: {
    trip: ["París", "Bali", "Islandia", "Tokio", "Un viaje en coche", "Maldivas", "Roma", "Un crucero"],
    job: ["Chef", "Astronauta", "Diseñador de juegos", "Florista", "Piloto", "Estrella del rock", "Detective", "Panadero"],
    pet: ["Tres gatos", "Un loro", "Un pez dorado", "Un husky", "Una tortuga", "Una llama", "Un conejito", "Un hámster"],
    ride: ["Una Vespa", "Una autocaravana", "Una bici tándem", "Un descapotable antiguo", "Un globo", "Un velero", "Un monster truck", "Un patinete rosa"],
    date: ["Pícnic en el parque", "Mirar estrellas", "Karaoke", "Bolos", "Clase de cocina", "Pizza a medianoche", "Minigolf", "Autocine"],
  },
  shuffle: (c) => `Nuevas ideas: ${c}`,
  ready: "Dibujar la espiral",
  spiralTitle: "Gira la espiral",
  spiralBody: "Pulsa Para cuando lo sientas. El número de vueltas es tu número mágico.",
  stop: "¡Para!",
  magic: (n) => `Tu número mágico es ${n}`,
  counting: (n) => `Contando de ${n} en ${n}…`,
  skip: "Ir al final",
  future: (n) => (n ? `El futuro de ${n}` : "Tu futuro"),
  lines: (v) => [`Vivirás en: ${v.home.toLowerCase()}.`, `Luna de miel: ${v.trip}.`, `Trabajarás de: ${v.job}.`, `En casa con: ${v.pet}.`, `Te moverás en: ${v.ride}.`, `Cita favorita: ${v.date}.`],
  again: "Girar otra vez",
  newOptions: "Nuevas opciones",
  swap: "Ahora el de tu pareja",
  share: "Compartir mi futuro",
  shareText: (n, v) => `MASH dice que ${n || "yo"} viviré en: ${v.home.toLowerCase()}, luna de miel en ${v.trip} y trabajo de ${v.job}. ¡Descubre el tuyo en GameLake!`,
  copied: "¡Copiado!",
  you: "Tú",
  hopsStart: "Rellénalo y deja que el destino cuente.",
  hopsSpin: "Vueltas y vueltas… ¡di para!",
  hopsDone: "¡El papel ha hablado!",
};

const pt: MashStrings = {
  play: "Futuro",
  setupTitle: "O que o futuro reserva?",
  setupBody: "O clássico jogo de papel que adivinha o futuro. Escreva quatro opções em cada linha (ou fique com nossas ideias), desenhe a espiral e o MASH conta até o seu futuro.",
  whose: "O futuro de quem?",
  namePh: "Seu nome",
  partnerTip: "Jogando em casal? Escreva as opções do seu par e passe o celular para ele desenhar a espiral.",
  cats: { home: "Casa", trip: "Lua de mel", job: "Trabalho", pet: "Bicho", ride: "Veículo", date: "Encontro ideal" },
  homes: ["Mansão", "Apartamento", "Barraco", "Casa"],
  ideas: {
    trip: ["Paris", "Bali", "Islândia", "Tóquio", "Uma viagem de carro", "Maldivas", "Roma", "Um cruzeiro"],
    job: ["Chef", "Astronauta", "Designer de games", "Florista", "Piloto", "Estrela do rock", "Detetive", "Padeiro"],
    pet: ["Três gatos", "Um papagaio", "Um peixinho dourado", "Um husky", "Um jabuti", "Uma lhama", "Um coelhinho", "Um hamster"],
    ride: ["Uma Vespa", "Um motorhome", "Uma bike dupla", "Um conversível antigo", "Um balão", "Um veleiro", "Um monster truck", "Um patinete rosa"],
    date: ["Piquenique no parque", "Ver estrelas", "Karaokê", "Boliche", "Aula de culinária", "Pizza à meia-noite", "Minigolfe", "Cinema drive-in"],
  },
  shuffle: (c) => `Novas ideias: ${c}`,
  ready: "Desenhar a espiral",
  spiralTitle: "Gire a espiral",
  spiralBody: "Toque em Parar quando sentir. O número de voltas é seu número mágico.",
  stop: "Parar!",
  magic: (n) => `Seu número mágico é ${n}`,
  counting: (n) => `Contando de ${n} em ${n}…`,
  skip: "Pular para o fim",
  future: (n) => (n ? `O futuro de ${n}` : "Seu futuro"),
  lines: (v) => [`Você vai morar em: ${v.home.toLowerCase()}.`, `Lua de mel: ${v.trip}.`, `Você vai trabalhar como: ${v.job}.`, `Em casa com: ${v.pet}.`, `Vai andar de: ${v.ride}.`, `Encontro favorito: ${v.date}.`],
  again: "Girar de novo",
  newOptions: "Novas opções",
  swap: "Agora o do seu par",
  share: "Compartilhar meu futuro",
  shareText: (n, v) => `O MASH diz que ${n || "eu"} vou morar em: ${v.home.toLowerCase()}, lua de mel em ${v.trip} e trabalhar como ${v.job}. Descubra o seu no GameLake!`,
  copied: "Copiado!",
  you: "Você",
  hopsStart: "Preencha e deixe o destino contar!",
  hopsSpin: "Gira e gira… diga parar!",
  hopsDone: "O papel falou!",
};

const tr: MashStrings = {
  play: "Fal",
  setupTitle: "Gelecek ne getirecek?",
  setupBody: "Klasik kağıt fal oyunu. Her satıra dört seçenek yaz (ya da bizim fikirlerimizi bırak), sarmalı çiz, MASH sayarak geleceğini bulsun.",
  whose: "Kimin geleceği?",
  namePh: "Adın",
  partnerTip: "Çift olarak mı oynuyorsunuz? Partnerinin seçeneklerini yaz, sonra sarmalı çizmesi için telefonu ona ver.",
  cats: { home: "Ev", trip: "Balayı", job: "Meslek", pet: "Evcil hayvan", ride: "Araç", date: "Buluşma" },
  homes: ["Malikâne", "Daire", "Kulübe", "Ev"],
  ideas: {
    trip: ["Paris", "Bali", "İzlanda", "Tokyo", "Bir yol gezisi", "Maldivler", "Roma", "Bir gemi turu"],
    job: ["Şef", "Astronot", "Oyun tasarımcısı", "Çiçekçi", "Pilot", "Rock yıldızı", "Dedektif", "Fırıncı"],
    pet: ["Üç kedi", "Bir papağan", "Bir japon balığı", "Bir husky", "Bir kaplumbağa", "Bir lama", "Bir tavşan", "Bir hamster"],
    ride: ["Bir Vespa", "Bir karavan", "İki kişilik bisiklet", "Eski bir üstü açık", "Bir sıcak hava balonu", "Bir yelkenli", "Bir canavar kamyon", "Pembe bir scooter"],
    date: ["Parkta piknik", "Yıldız izlemek", "Karaoke", "Bowling", "Yemek kursu", "Gece yarısı pizzası", "Mini golf", "Arabalı sinema"],
  },
  shuffle: (c) => `${c} için yeni fikirler`,
  ready: "Sarmalı çiz",
  spiralTitle: "Sarmalı döndür",
  spiralBody: "İçinden geldiğinde Dur'a bas. Halka sayısı senin sihirli sayın.",
  stop: "Dur!",
  magic: (n) => `Sihirli sayın ${n}`,
  counting: (n) => `${n}'er ${n}'er sayılıyor…`,
  skip: "Sona geç",
  future: (n) => (n ? `${n} için gelecek` : "Senin geleceğin"),
  lines: (v) => [`Yaşayacağın yer: ${v.home.toLowerCase()}.`, `Balayı: ${v.trip}.`, `Mesleğin: ${v.job}.`, `Evde seninle: ${v.pet}.`, `Aracın: ${v.ride}.`, `En sevdiğin buluşma: ${v.date}.`],
  again: "Tekrar döndür",
  newOptions: "Yeni seçenekler",
  swap: "Şimdi partnerininki",
  share: "Geleceğimi paylaş",
  shareText: (n, v) => `MASH'e göre ${n || "ben"}: ${v.home.toLowerCase()}, balayı ${v.trip}, meslek ${v.job}. Seninkini GameLake'te öğren!`,
  copied: "Kopyalandı!",
  you: "Sen",
  hopsStart: "Doldur, gerisini kader saysın!",
  hopsSpin: "Dönüyor, dönüyor… dur de!",
  hopsDone: "Kağıt konuştu!",
};

const fr: MashStrings = {
  play: "Avenir",
  setupTitle: "Que te réserve l'avenir ?",
  setupBody: "Le grand classique du jeu d'avenir sur papier. Remplis quatre choix par ligne (ou garde nos idées), dessine la spirale, et MASH compte jusqu'à ton avenir.",
  whose: "L'avenir de qui ?",
  namePh: "Ton prénom",
  partnerTip: "Vous jouez en couple ? Écris les choix de l'autre, puis passe-lui le téléphone pour dessiner la spirale.",
  cats: { home: "Maison", trip: "Lune de miel", job: "Métier", pet: "Animal", ride: "Véhicule", date: "Sortie idéale" },
  homes: ["Manoir", "Appart", "Cabane", "Maison"],
  ideas: {
    trip: ["Paris", "Bali", "L'Islande", "Tokyo", "Un road trip", "Les Maldives", "Rome", "Une croisière"],
    job: ["Chef", "Astronaute", "Créateur de jeux", "Fleuriste", "Pilote", "Rock star", "Détective", "Boulanger"],
    pet: ["Trois chats", "Un perroquet", "Un poisson rouge", "Un husky", "Une tortue", "Un lama", "Un lapin", "Un hamster"],
    ride: ["Une Vespa", "Un van aménagé", "Un tandem", "Un vieux cabriolet", "Une montgolfière", "Un voilier", "Un monster truck", "Une trottinette rose"],
    date: ["Pique-nique au parc", "Regarder les étoiles", "Karaoké", "Bowling", "Cours de cuisine", "Pizza à minuit", "Minigolf", "Ciné en plein air"],
  },
  shuffle: (c) => `Nouvelles idées : ${c}`,
  ready: "Dessiner la spirale",
  spiralTitle: "Fais tourner la spirale",
  spiralBody: "Appuie sur Stop quand tu le sens. Le nombre d'anneaux est ton chiffre magique.",
  stop: "Stop !",
  magic: (n) => `Ton chiffre magique : ${n}`,
  counting: (n) => `On compte de ${n} en ${n}…`,
  skip: "Aller à la fin",
  future: (n) => (n ? `L'avenir de ${n}` : "Ton avenir"),
  lines: (v) => [`Tu vivras dans : ${v.home.toLowerCase()}.`, `Lune de miel : ${v.trip}.`, `Ton métier : ${v.job}.`, `À la maison avec : ${v.pet}.`, `Tu rouleras en : ${v.ride}.`, `Sortie préférée : ${v.date}.`],
  again: "Relancer",
  newOptions: "Nouveaux choix",
  swap: "Maintenant celui de l'autre",
  share: "Partager mon avenir",
  shareText: (n, v) => `D'après MASH, ${n || "je"} vivrai dans : ${v.home.toLowerCase()}, lune de miel à ${v.trip}, métier : ${v.job}. Découvre le tien sur GameLake !`,
  copied: "Copié !",
  you: "Toi",
  hopsStart: "Remplis tout, et laisse le destin compter !",
  hopsSpin: "Ça tourne, ça tourne… dis stop !",
  hopsDone: "Le papier a parlé !",
};

const de: MashStrings = {
  play: "Zukunft",
  setupTitle: "Was bringt die Zukunft?",
  setupBody: "Das klassische Zukunftsspiel auf Papier. Trag vier Möglichkeiten pro Zeile ein (oder nimm unsere Ideen), zeichne die Spirale, und MASH zählt sich zu deiner Zukunft durch.",
  whose: "Wessen Zukunft?",
  namePh: "Dein Name",
  partnerTip: "Spielt ihr als Paar? Schreib die Möglichkeiten deines Schatzes und gib dann das Handy für die Spirale weiter.",
  cats: { home: "Zuhause", trip: "Flitterwochen", job: "Beruf", pet: "Haustier", ride: "Fahrzeug", date: "Date-Abend" },
  homes: ["Villa", "Wohnung", "Hütte", "Haus"],
  ideas: {
    trip: ["Paris", "Bali", "Island", "Tokio", "Ein Roadtrip", "Die Malediven", "Rom", "Eine Kreuzfahrt"],
    job: ["Koch", "Astronaut", "Spieleentwickler", "Florist", "Pilot", "Rockstar", "Detektiv", "Bäcker"],
    pet: ["Drei Katzen", "Ein Papagei", "Ein Goldfisch", "Ein Husky", "Eine Schildkröte", "Ein Lama", "Ein Häschen", "Ein Hamster"],
    ride: ["Eine Vespa", "Ein Campervan", "Ein Tandem", "Ein altes Cabrio", "Ein Heißluftballon", "Ein Segelboot", "Ein Monstertruck", "Ein pinker Roller"],
    date: ["Picknick im Park", "Sterne gucken", "Karaoke", "Bowling", "Ein Kochkurs", "Pizza um Mitternacht", "Minigolf", "Autokino"],
  },
  shuffle: (c) => `Neue Ideen: ${c}`,
  ready: "Spirale zeichnen",
  spiralTitle: "Dreh die Spirale",
  spiralBody: "Tippe auf Stopp, wann immer du willst. Die Zahl der Ringe ist deine Zauberzahl.",
  stop: "Stopp!",
  magic: (n) => `Deine Zauberzahl ist ${n}`,
  counting: (n) => `Es wird in ${n}er-Schritten gezählt …`,
  skip: "Zum Ende springen",
  future: (n) => (n ? `Die Zukunft von ${n}` : "Deine Zukunft"),
  lines: (v) => [`Du wohnst in: ${v.home}.`, `Flitterwochen: ${v.trip}.`, `Dein Beruf: ${v.job}.`, `Zu Hause mit: ${v.pet}.`, `Unterwegs mit: ${v.ride}.`, `Liebster Date-Abend: ${v.date}.`],
  again: "Nochmal drehen",
  newOptions: "Neue Möglichkeiten",
  swap: "Jetzt die deines Schatzes",
  share: "Meine Zukunft teilen",
  shareText: (n, v) => `Laut MASH wohne ${n || "ich"} in: ${v.home}, Flitterwochen in ${v.trip}, Beruf ${v.job}. Finde deine Zukunft auf GameLake!`,
  copied: "Kopiert!",
  you: "Du",
  hopsStart: "Füll alles aus, das Schicksal zählt den Rest!",
  hopsSpin: "Rundherum … sag Stopp!",
  hopsDone: "Das Papier hat gesprochen!",
};

const it: MashStrings = {
  play: "Futuro",
  setupTitle: "Cosa ti riserva il futuro?",
  setupBody: "Il classico gioco di carta che predice il futuro. Scrivi quattro opzioni per riga (o tieni le nostre idee), disegna la spirale e MASH conta fino al tuo futuro.",
  whose: "Il futuro di chi?",
  namePh: "Il tuo nome",
  partnerTip: "Giocate in coppia? Scrivi le opzioni del partner, poi passagli il telefono per disegnare la spirale.",
  cats: { home: "Casa", trip: "Luna di miele", job: "Lavoro", pet: "Animale", ride: "Mezzo", date: "Serata ideale" },
  homes: ["Villa", "Appartamento", "Baracca", "Casa"],
  ideas: {
    trip: ["Parigi", "Bali", "Islanda", "Tokyo", "Un viaggio on the road", "Le Maldive", "Roma", "Una crociera"],
    job: ["Chef", "Astronauta", "Game designer", "Fiorista", "Pilota", "Rockstar", "Detective", "Fornaio"],
    pet: ["Tre gatti", "Un pappagallo", "Un pesce rosso", "Un husky", "Una tartaruga", "Un lama", "Un coniglietto", "Un criceto"],
    ride: ["Una Vespa", "Un camper", "Un tandem", "Una vecchia decappottabile", "Una mongolfiera", "Una barca a vela", "Un monster truck", "Un monopattino rosa"],
    date: ["Picnic al parco", "Guardare le stelle", "Karaoke", "Bowling", "Corso di cucina", "Pizza a mezzanotte", "Minigolf", "Cinema all'aperto"],
  },
  shuffle: (c) => `Nuove idee: ${c}`,
  ready: "Disegna la spirale",
  spiralTitle: "Fai girare la spirale",
  spiralBody: "Premi Stop quando te la senti. Il numero di giri è il tuo numero magico.",
  stop: "Stop!",
  magic: (n) => `Il tuo numero magico è ${n}`,
  counting: (n) => `Si conta di ${n} in ${n}…`,
  skip: "Salta alla fine",
  future: (n) => (n ? `Il futuro di ${n}` : "Il tuo futuro"),
  lines: (v) => [`Vivrai in: ${v.home.toLowerCase()}.`, `Luna di miele: ${v.trip}.`, `Lavorerai come: ${v.job}.`, `A casa con: ${v.pet}.`, `Ti muoverai con: ${v.ride}.`, `Serata preferita: ${v.date}.`],
  again: "Gira ancora",
  newOptions: "Nuove opzioni",
  swap: "Ora quello del partner",
  share: "Condividi il mio futuro",
  shareText: (n, v) => `Secondo MASH ${n || "io"} vivrò in: ${v.home.toLowerCase()}, luna di miele a ${v.trip} e lavoro come ${v.job}. Scopri il tuo su GameLake!`,
  copied: "Copiato!",
  you: "Tu",
  hopsStart: "Compila tutto e lascia contare il destino!",
  hopsSpin: "Gira e rigira… di' stop!",
  hopsDone: "La carta ha parlato!",
};

const pl: MashStrings = {
  play: "Wróżba",
  setupTitle: "Co przyniesie przyszłość?",
  setupBody: "Klasyczna papierowa wróżba. Wpisz cztery opcje w każdej linijce (albo zostaw nasze pomysły), narysuj spiralę, a MASH odliczy twoją przyszłość.",
  whose: "Czyja przyszłość?",
  namePh: "Twoje imię",
  partnerTip: "Gracie w parze? Wpisz opcje dla partnera, a potem daj mu telefon, żeby narysował spiralę.",
  cats: { home: "Dom", trip: "Miesiąc miodowy", job: "Praca", pet: "Zwierzak", ride: "Pojazd", date: "Randka" },
  homes: ["Rezydencja", "Mieszkanie", "Szałas", "Dom"],
  ideas: {
    trip: ["Paryż", "Bali", "Islandia", "Tokio", "Podróż autem", "Malediwy", "Rzym", "Rejs"],
    job: ["Kucharz", "Astronauta", "Projektant gier", "Florysta", "Pilot", "Gwiazda rocka", "Detektyw", "Piekarz"],
    pet: ["Trzy koty", "Papuga", "Złota rybka", "Husky", "Żółw", "Lama", "Króliczek", "Chomik"],
    ride: ["Vespa", "Kamper", "Rower tandem", "Stary kabriolet", "Balon", "Żaglówka", "Monster truck", "Różowa hulajnoga"],
    date: ["Piknik w parku", "Oglądanie gwiazd", "Karaoke", "Kręgle", "Kurs gotowania", "Pizza o północy", "Minigolf", "Kino samochodowe"],
  },
  shuffle: (c) => `Nowe pomysły: ${c}`,
  ready: "Narysuj spiralę",
  spiralTitle: "Kręć spiralą",
  spiralBody: "Naciśnij Stop, kiedy poczujesz. Liczba zwojów to twoja magiczna liczba.",
  stop: "Stop!",
  magic: (n) => `Twoja magiczna liczba to ${n}`,
  counting: (n) => `Liczymy co ${n}…`,
  skip: "Przejdź do końca",
  future: (n) => (n ? `Przyszłość: ${n}` : "Twoja przyszłość"),
  lines: (v) => [`Zamieszkasz w: ${v.home.toLowerCase()}.`, `Miesiąc miodowy: ${v.trip}.`, `Twoja praca: ${v.job}.`, `W domu z: ${v.pet}.`, `Będziesz jeździć: ${v.ride}.`, `Ulubiona randka: ${v.date}.`],
  again: "Kręć jeszcze raz",
  newOptions: "Nowe opcje",
  swap: "Teraz przyszłość partnera",
  share: "Udostępnij moją przyszłość",
  shareText: (n, v) => `MASH mówi, że ${n || "ja"}: ${v.home.toLowerCase()}, miesiąc miodowy ${v.trip}, praca ${v.job}. Sprawdź swoją na GameLake!`,
  copied: "Skopiowano!",
  you: "Ty",
  hopsStart: "Wypełnij wszystko, a los zrobi resztę!",
  hopsSpin: "Kręci się, kręci… powiedz stop!",
  hopsDone: "Kartka przemówiła!",
};

const ALL: Record<Locale, MashStrings> = { en, es, pt, tr, fr, de, it, pl };
export const mashStrings = (l: Locale) => ALL[l] ?? en;
