import type { Locale } from "@/lib/i18n";

/**
 * Opening names for the line above the move list ("Italian Game · Giuoco Piano").
 * Each entry is a main line in standard notation; the deepest entry that the game
 * follows from move one gives the name, and it stays once the game leaves the book.
 */

type Names = Record<Locale, string>;

const IT: Record<string, string> = {
  "King's Pawn Opening": "Apertura di Pedone di Re",
  "King's Pawn Game": "Partita di Pedone di Re",
  "Queen's Pawn Opening": "Apertura di Pedone di Donna",
  "Queen's Pawn Game": "Partita di Pedone di Donna",
  "Scholar's Mate attempt": "Tentativo di Matto del Barbiere",
  "Scholar's Mate": "Matto del Barbiere",
  "Bishop's Opening": "Apertura dell'Alfiere",
  "Italian Game": "Partita Italiana",
  "Evans Gambit": "Gambetto Evans",
  "Two Knights Defense": "Difesa dei Due Cavalli",
  "Ruy Lopez": "Partita Spagnola",
  "Scotch Game": "Partita Scozzese",
  "Scotch Gambit": "Gambetto Scozzese",
  "Petrov's Defense": "Difesa Russa",
  "Philidor Defense": "Difesa Philidor",
  "Four Knights Game": "Partita dei Quattro Cavalli",
  "Vienna Game": "Partita Viennese",
  "King's Gambit": "Gambetto di Re",
  "Sicilian Defense": "Difesa Siciliana",
  "French Defense": "Difesa Francese",
  "Caro-Kann Defense": "Difesa Caro-Kann",
  "Pirc Defense": "Difesa Pirc",
  "Modern Defense": "Difesa Moderna",
  "Alekhine's Defense": "Difesa Alekhine",
  "Queen's Gambit": "Gambetto di Donna",
  "Queen's Gambit Declined": "Gambetto di Donna Rifiutato",
  "Slav Defense": "Difesa Slava",
  "London System": "Sistema Londra",
  "Catalan Opening": "Apertura Catalana",
  "Indian Defense": "Difesa Indiana",
  "King's Indian Defense": "Difesa Est-Indiana",
  "Grünfeld Defense": "Difesa Grünfeld",
  "Nimzo-Indian Defense": "Difesa Nimzo-Indiana",
  "Benoni Defense": "Difesa Benoni",
  "English Opening": "Apertura Inglese",
  "Réti Opening": "Apertura Réti",
  "Bird's Opening": "Apertura Bird",
  "Exchange Variation": "Variante di Cambio",
  "Classical Variation": "Variante Classica",
  "Advance Variation": "Variante d'Avanzata",
  "Closed Variation": "Variante Chiusa",
  "Open Variation": "Variante Aperta",
  "Four Pawns Attack": "Attacco dei Quattro Pedoni",
  "Giuoco Piano": "Giuoco Piano",
  "Giuoco Pianissimo": "Giuoco Pianissimo",
  "Hungarian Defense": "Difesa Ungherese",
  "Traxler Counterattack": "Controattacco Traxler",
  "Fried Liver Attack": "Attacco del Fegato Fritto",
  "Berlin Defense": "Difesa di Berlino",
  "Morphy Defense": "Difesa Morphy",
  "Marshall Attack": "Attacco Marshall",
  "Göring Gambit": "Gambetto Göring",
  "Ponziani Opening": "Apertura Ponziani",
  "Spanish Variation": "Variante Spagnola",
  "Stafford Gambit": "Gambetto Stafford",
  "Latvian Gambit": "Gambetto Lettone",
  "Vienna Gambit": "Gambetto Viennese",
  "King's Gambit Accepted": "Gambetto di Re Accettato",
  "King's Gambit Declined": "Gambetto di Re Rifiutato",
  "Falkbeer Countergambit": "Controgambetto Falkbeer",
  "Danish Gambit": "Gambetto Danese",
  "Najdorf Variation": "Variante Najdorf",
  "Dragon Variation": "Variante del Drago",
  "Scheveningen Variation": "Variante Scheveningen",
  "Sveshnikov Variation": "Variante Sveshnikov",
  "Accelerated Dragon": "Drago Accelerato",
  "Taimanov Variation": "Variante Taimanov",
  "Rossolimo Variation": "Variante Rossolimo",
  "Moscow Variation": "Variante di Mosca",
  "Alapin Variation": "Variante Alapin",
  "Grand Prix Attack": "Attacco Grand Prix",
  "Smith-Morra Gambit": "Gambetto Smith-Morra",
  "Winawer Variation": "Variante Winawer",
  "Tarrasch Variation": "Variante Tarrasch",
  "Panov-Botvinnik Attack": "Attacco Panov-Botvinnik",
  "Austrian Attack": "Attacco Austriaco",
  "Scandinavian Defense": "Difesa Scandinava",
  "Owen's Defense": "Difesa Owen",
  "Nimzowitsch Defense": "Difesa Nimzowitsch",
  "Queen's Gambit Accepted": "Gambetto di Donna Accettato",
  "Tarrasch Defense": "Difesa Tarrasch",
  "Albin Countergambit": "Controgambetto Albin",
  "Chigorin Defense": "Difesa Čigorin",
  "Semi-Slav Defense": "Difesa Semislava",
  "Colle System": "Sistema Colle",
  "Blackmar-Diemer Gambit": "Gambetto Blackmar-Diemer",
  "Trompowsky Attack": "Attacco Trompowsky",
  "Sämisch Variation": "Variante Sämisch",
  "Rubinstein Variation": "Variante Rubinstein",
  "Queen's Indian Defense": "Difesa Ovest-Indiana",
  "Bogo-Indian Defense": "Difesa Bogo-Indiana",
  "Modern Benoni": "Benoni Moderna",
  "Benko Gambit": "Gambetto Benko",
  "Budapest Gambit": "Gambetto Budapest",
  "Dutch Defense": "Difesa Olandese",
  "Englund Gambit": "Gambetto Englund",
  "Reversed Sicilian": "Siciliana Rovesciata",
  "Symmetrical Variation": "Variante Simmetrica",
  "Nimzo-Larsen Attack": "Attacco Nimzo-Larsen",
  "From's Gambit": "Gambetto From",
};

const PL: Record<string, string> = {
  "King's Pawn Opening": "Debiut pionka królewskiego",
  "King's Pawn Game": "Partia pionka królewskiego",
  "Queen's Pawn Opening": "Debiut pionka hetmańskiego",
  "Queen's Pawn Game": "Partia pionka hetmańskiego",
  "Scholar's Mate attempt": "Próba mata szewskiego",
  "Scholar's Mate": "Mat szewski",
  "Bishop's Opening": "Debiut gońca",
  "Italian Game": "Debiut włoski",
  "Evans Gambit": "Gambit Evansa",
  "Two Knights Defense": "Obrona dwóch skoczków",
  "Ruy Lopez": "Partia hiszpańska",
  "Scotch Game": "Partia szkocka",
  "Scotch Gambit": "Gambit szkocki",
  "Petrov's Defense": "Obrona Petrowa",
  "Philidor Defense": "Obrona Philidora",
  "Four Knights Game": "Partia czterech skoczków",
  "Vienna Game": "Partia wiedeńska",
  "King's Gambit": "Gambit królewski",
  "Sicilian Defense": "Obrona sycylijska",
  "French Defense": "Obrona francuska",
  "Caro-Kann Defense": "Obrona Caro-Kann",
  "Pirc Defense": "Obrona Pirca",
  "Modern Defense": "Obrona nowoczesna",
  "Alekhine's Defense": "Obrona Alechina",
  "Queen's Gambit": "Gambit hetmański",
  "Queen's Gambit Declined": "Odrzucony gambit hetmański",
  "Slav Defense": "Obrona słowiańska",
  "London System": "System londyński",
  "Catalan Opening": "Debiut kataloński",
  "Indian Defense": "Obrona indyjska",
  "King's Indian Defense": "Obrona królewsko-indyjska",
  "Grünfeld Defense": "Obrona Grünfelda",
  "Nimzo-Indian Defense": "Obrona nimzowitscha",
  "Benoni Defense": "Obrona benoni",
  "English Opening": "Debiut angielski",
  "Réti Opening": "Debiut Rétiego",
  "Bird's Opening": "Debiut Birda",
  "Exchange Variation": "Wariant wymienny",
  "Classical Variation": "Wariant klasyczny",
  "Advance Variation": "Wariant natarcia",
  "Closed Variation": "Wariant zamknięty",
  "Open Variation": "Wariant otwarty",
  "Four Pawns Attack": "Atak czterech pionów",
  "Giuoco Piano": "Partia włoska (Giuoco Piano)",
  "Giuoco Pianissimo": "Giuoco Pianissimo",
  "Hungarian Defense": "Obrona węgierska",
  "Traxler Counterattack": "Kontratak Traxlera (Wariant Traxlera)",
  "Fried Liver Attack": "Atak smażonej wątróbki",
  "Berlin Defense": "Obrona berlińska",
  "Morphy Defense": "Obrona Morphy'ego",
  "Marshall Attack": "Atak Marshalla",
  "Göring Gambit": "Gambit Göringa",
  "Ponziani Opening": "Partia Ponzianiego",
  "Spanish Variation": "Wariant hiszpański",
  "Stafford Gambit": "Gambit Staffordа",
  "Latvian Gambit": "Gambit łotewski",
  "Vienna Gambit": "Gambit wiedeński",
  "King's Gambit Accepted": "Gambit króla przyjęty",
  "King's Gambit Declined": "Gambit króla odrzucony",
  "Falkbeer Countergambit": "Kontrgambit Falkbeera",
  "Danish Gambit": "Gambit duński",
  "Najdorf Variation": "Wariant Najdorfa",
  "Dragon Variation": "Wariant smoczy",
  "Scheveningen Variation": "Wariant Scheveningen",
  "Sveshnikov Variation": "Wariant Swieszników",
  "Accelerated Dragon": "Przyspieszony smok",
  "Taimanov Variation": "Wariant Taimanowa",
  "Rossolimo Variation": "Wariant Rossolimo",
  "Moscow Variation": "Wariant moskiewski",
  "Alapin Variation": "Wariant Alapina",
  "Grand Prix Attack": "Atak Grand Prix",
  "Smith-Morra Gambit": "Gambit Smitha-Morry",
  "Winawer Variation": "Wariant Winawera",
  "Tarrasch Variation": "Wariant Tarrascha",
  "Panov-Botvinnik Attack": "Atak Panowa-Botwinnika",
  "Austrian Attack": "Atak austriacki",
  "Scandinavian Defense": "Obrona skandynawska",
  "Owen's Defense": "Obrona Owena",
  "Nimzowitsch Defense": "Obrona Nimzowitscha",
  "Queen's Gambit Accepted": "Gambit hetmański przyjęty",
  "Tarrasch Defense": "Obrona Tarrascha",
  "Albin Countergambit": "Kontrgambit Albina",
  "Chigorin Defense": "Obrona Czigorina",
  "Semi-Slav Defense": "Obrona półsłowiańska",
  "Colle System": "System Colle'a",
  "Blackmar-Diemer Gambit": "Gambit Blackmara-Diemera",
  "Trompowsky Attack": "Atak Trompowskiego",
  "Sämisch Variation": "Wariant Sämischa",
  "Rubinstein Variation": "Wariant Rubinsteina",
  "Queen's Indian Defense": "Obrona wesztowoindyjska",
  "Bogo-Indian Defense": "Obrona bogoindyjska",
  "Modern Benoni": "Nowoczesna obrona Benoni",
  "Benko Gambit": "Gambit Benko",
  "Budapest Gambit": "Gambit budapesztański",
  "Dutch Defense": "Obrona holenderska",
  "Englund Gambit": "Gambit Englunda",
  "Reversed Sicilian": "Odwrócona obrona sycylijska",
  "Symmetrical Variation": "Wariant symetryczny",
  "Nimzo-Larsen Attack": "Atak Nimzowitscha-Larsena",
  "From's Gambit": "Gambit Froma",
};

const n = (en: string, es: string, pt: string, tr: string, fr: string, de: string): Names => ({ en, es, pt, tr, fr, de, pl: PL[en] ?? en, it: IT[en] ?? en });

/** "Family · Variation" in every language, with the family written exactly as on its own. */
const sub = (family: Names, variation: Names): Names => ({
  en: `${family.en} · ${variation.en}`,
  es: `${family.es} · ${variation.es}`,
  pt: `${family.pt} · ${variation.pt}`,
  tr: `${family.tr} · ${variation.tr}`,
  fr: `${family.fr} · ${variation.fr}`,
  de: `${family.de} · ${variation.de}`,
  it: `${family.en} · ${variation.en}`,
  pl: `${family.pl} · ${variation.pl}`,
});

/* Families */
const kingsPawn = n("King's Pawn Opening", "Apertura de peón de rey", "Abertura do Peão do Rei", "Şah Piyonu Açılışı", "Ouverture du pion roi", "Königsbauerneröffnung");
const kingsPawnGame = n("King's Pawn Game", "Juego abierto", "Jogo Aberto", "Açık Oyun", "Partie ouverte", "Offenes Spiel");
const queensPawn = n("Queen's Pawn Opening", "Apertura de peón de dama", "Abertura do Peão da Dama", "Vezir Piyonu Açılışı", "Ouverture du pion dame", "Damenbauerneröffnung");
const queensPawnGame = n("Queen's Pawn Game", "Juego cerrado", "Jogo Fechado", "Kapalı Oyun", "Partie fermée", "Damenbauernspiel");
const scholarsTry = n("Scholar's Mate attempt", "Intento de mate del pastor", "Tentativa de Mate do Pastor", "Çoban Matı denemesi", "Tentative de coup du berger", "Schäfermatt-Versuch");
const scholarsMate = n("Scholar's Mate", "Mate del pastor", "Mate do Pastor", "Çoban Matı", "Coup du berger", "Schäfermatt");
const bishops = n("Bishop's Opening", "Apertura de alfil", "Abertura do Bispo", "Fil Açılışı", "Partie du fou", "Läuferspiel");
const italian = n("Italian Game", "Apertura italiana", "Abertura Italiana", "İtalyan Açılışı", "Partie italienne", "Italienische Partie");
const evans = n("Evans Gambit", "Gambito Evans", "Gambito Evans", "Evans Gambiti", "Gambit Evans", "Evans-Gambit");
const twoKnights = n("Two Knights Defense", "Defensa de los dos caballos", "Defesa dos Dois Cavalos", "İki At Savunması", "Défense des deux cavaliers", "Zweispringerspiel im Nachzuge");
const ruy = n("Ruy Lopez", "Apertura española", "Partida Espanhola", "İspanyol Açılışı", "Partie espagnole", "Spanische Partie");
const scotch = n("Scotch Game", "Apertura escocesa", "Abertura Escocesa", "İskoç Açılışı", "Partie écossaise", "Schottische Partie");
const scotchGambit = n("Scotch Gambit", "Gambito escocés", "Gambito Escocês", "İskoç Gambiti", "Gambit écossais", "Schottisches Gambit");
const petrov = n("Petrov's Defense", "Defensa Petrov", "Defesa Petrov", "Petrov Savunması", "Défense Petrov", "Russische Verteidigung");
const philidor = n("Philidor Defense", "Defensa Philidor", "Defesa Philidor", "Philidor Savunması", "Défense Philidor", "Philidor-Verteidigung");
const fourKnights = n("Four Knights Game", "Apertura de los cuatro caballos", "Abertura dos Quatro Cavalos", "Dört At Açılışı", "Partie des quatre cavaliers", "Vierspringerspiel");
const vienna = n("Vienna Game", "Apertura vienesa", "Abertura Vienense", "Viyana Açılışı", "Partie viennoise", "Wiener Partie");
const kingsGambit = n("King's Gambit", "Gambito de rey", "Gambito do Rei", "Şah Gambiti", "Gambit du roi", "Königsgambit");
const sicilian = n("Sicilian Defense", "Defensa siciliana", "Defesa Siciliana", "Sicilya Savunması", "Défense sicilienne", "Sizilianische Verteidigung");
const french = n("French Defense", "Defensa francesa", "Defesa Francesa", "Fransız Savunması", "Défense française", "Französische Verteidigung");
const caroKann = n("Caro-Kann Defense", "Defensa Caro-Kann", "Defesa Caro-Kann", "Caro-Kann Savunması", "Défense Caro-Kann", "Caro-Kann-Verteidigung");
const pirc = n("Pirc Defense", "Defensa Pirc", "Defesa Pirc", "Pirc Savunması", "Défense Pirc", "Pirc-Verteidigung");
const modern = n("Modern Defense", "Defensa moderna", "Defesa Moderna", "Modern Savunma", "Défense moderne", "Moderne Verteidigung");
const alekhine = n("Alekhine's Defense", "Defensa Alekhine", "Defesa Alekhine", "Alekhine Savunması", "Défense Alekhine", "Aljechin-Verteidigung");
const queensGambit = n("Queen's Gambit", "Gambito de dama", "Gambito da Dama", "Vezir Gambiti", "Gambit dame", "Damengambit");
const qgd = n("Queen's Gambit Declined", "Gambito de dama rehusado", "Gambito da Dama Recusado", "Reddedilmiş Vezir Gambiti", "Gambit dame refusé", "Abgelehntes Damengambit");
const slav = n("Slav Defense", "Defensa eslava", "Defesa Eslava", "Slav Savunması", "Défense slave", "Slawische Verteidigung");
const london = n("London System", "Sistema Londres", "Sistema Londres", "Londra Sistemi", "Système de Londres", "London-System");
const catalan = n("Catalan Opening", "Apertura catalana", "Abertura Catalã", "Katalan Açılışı", "Ouverture catalane", "Katalanische Eröffnung");
const indian = n("Indian Defense", "Defensa india", "Defesa Índia", "Hint Savunması", "Défense indienne", "Indische Verteidigung");
const kingsIndian = n("King's Indian Defense", "Defensa india de rey", "Defesa Índia do Rei", "Şah Hint Savunması", "Défense est-indienne", "Königsindische Verteidigung");
const grunfeld = n("Grünfeld Defense", "Defensa Grünfeld", "Defesa Grünfeld", "Grünfeld Savunması", "Défense Grünfeld", "Grünfeld-Indische Verteidigung");
const nimzoIndian = n("Nimzo-Indian Defense", "Defensa nimzoindia", "Defesa Nimzo-Índia", "Nimzo-Hint Savunması", "Défense nimzo-indienne", "Nimzowitsch-Indische Verteidigung");
const benoni = n("Benoni Defense", "Defensa Benoni", "Defesa Benoni", "Benoni Savunması", "Défense Benoni", "Benoni-Verteidigung");
const english = n("English Opening", "Apertura inglesa", "Abertura Inglesa", "İngiliz Açılışı", "Ouverture anglaise", "Englische Eröffnung");
const reti = n("Réti Opening", "Apertura Réti", "Abertura Réti", "Réti Açılışı", "Ouverture Réti", "Réti-Eröffnung");
const bird = n("Bird's Opening", "Apertura Bird", "Abertura Bird", "Bird Açılışı", "Ouverture Bird", "Bird-Eröffnung");

/* Variation names used under more than one family */
const exchange = n("Exchange Variation", "Variante del cambio", "Variante das Trocas", "Değişim Varyantı", "Variante d'échange", "Abtauschvariante");
const classical = n("Classical Variation", "Variante clásica", "Variante Clássica", "Klasik Varyant", "Variante classique", "Klassische Variante");
const advance = n("Advance Variation", "Variante del avance", "Variante do Avanço", "İlerleme Varyantı", "Variante d'avance", "Vorstoßvariante");
const closed = n("Closed Variation", "Variante cerrada", "Variante Fechada", "Kapalı Varyant", "Variante fermée", "Geschlossene Variante");
const open = n("Open Variation", "Variante abierta", "Variante Aberta", "Açık Varyant", "Variante ouverte", "Offene Variante");
const fourPawns = n("Four Pawns Attack", "Ataque de los cuatro peones", "Ataque dos Quatro Peões", "Dört Piyon Saldırısı", "Attaque des quatre pions", "Vierbauernangriff");

const BOOK: [moves: string, names: Names][] = [
  /* 1.e4 */
  ["e4", kingsPawn],
  ["e4 e5", kingsPawnGame],
  ["e4 e5 Qh5", scholarsTry],
  ["e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7", scholarsMate],
  ["e4 e5 Bc4", bishops],
  ["e4 e5 Bc4 Nc6 Qh5", scholarsTry],
  ["e4 e5 Bc4 Nc6 Qf3", scholarsTry],
  ["e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7", scholarsMate],
  ["e4 e5 Bc4 Nc6 Qf3 Nd4 Qxf7", scholarsMate],
  ["e4 e5 Nf3 Nc6 Bc4", italian],
  ["e4 e5 Nf3 Nc6 Bc4 Bc5", sub(italian, n("Giuoco Piano", "Giuoco Piano", "Giuoco Piano", "Giuoco Piano", "Giuoco piano", "Giuoco Piano"))],
  ["e4 e5 Nf3 Nc6 Bc4 Bc5 d3", sub(italian, n("Giuoco Pianissimo", "Giuoco Pianissimo", "Giuoco Pianissimo", "Giuoco Pianissimo", "Giuoco pianissimo", "Giuoco Pianissimo"))],
  ["e4 e5 Nf3 Nc6 Bc4 Bc5 b4", evans],
  ["e4 e5 Nf3 Nc6 Bc4 Be7", sub(italian, n("Hungarian Defense", "Defensa húngara", "Defesa Húngara", "Macar Savunması", "Défense hongroise", "Ungarische Verteidigung"))],
  ["e4 e5 Nf3 Nc6 Bc4 Nf6", twoKnights],
  ["e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5", sub(twoKnights, n("Traxler Counterattack", "Contraataque Traxler", "Contra-ataque Traxler", "Traxler Karşı Saldırısı", "Contre-attaque Traxler", "Traxler-Gegenangriff"))],
  ["e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7", sub(twoKnights, n("Fried Liver Attack", "Ataque Fegatello", "Ataque Fígado Frito", "Kızarmış Ciğer Saldırısı", "Attaque Fegatello", "Fegatello-Angriff"))],
  ["e4 e5 Nf3 Nc6 Bb5", ruy],
  ["e4 e5 Nf3 Nc6 Bb5 Nf6", sub(ruy, n("Berlin Defense", "Defensa berlinesa", "Defesa Berlinense", "Berlin Savunması", "Défense berlinoise", "Berliner Verteidigung"))],
  ["e4 e5 Nf3 Nc6 Bb5 a6", sub(ruy, n("Morphy Defense", "Defensa Morphy", "Defesa Morphy", "Morphy Savunması", "Défense Morphy", "Morphy-Verteidigung"))],
  ["e4 e5 Nf3 Nc6 Bb5 a6 Bxc6", sub(ruy, exchange)],
  ["e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7", sub(ruy, closed)],
  ["e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4", sub(ruy, open)],
  ["e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5", sub(ruy, n("Marshall Attack", "Ataque Marshall", "Ataque Marshall", "Marshall Saldırısı", "Attaque Marshall", "Marshall-Angriff"))],
  ["e4 e5 Nf3 Nc6 d4", scotch],
  ["e4 e5 Nf3 Nc6 d4 exd4 Bc4", scotchGambit],
  ["e4 e5 Nf3 Nc6 d4 exd4 c3", sub(scotch, n("Göring Gambit", "Gambito Göring", "Gambito Göring", "Göring Gambiti", "Gambit Göring", "Göring-Gambit"))],
  ["e4 e5 Nf3 Nc6 c3", n("Ponziani Opening", "Apertura Ponziani", "Abertura Ponziani", "Ponziani Açılışı", "Ouverture Ponziani", "Ponziani-Eröffnung")],
  ["e4 e5 Nf3 Nc6 Nc3 Nf6", fourKnights],
  ["e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5", sub(fourKnights, n("Spanish Variation", "Variante española", "Variante Espanhola", "İspanyol Varyantı", "Variante espagnole", "Spanische Variante"))],
  ["e4 e5 Nf3 Nf6", petrov],
  ["e4 e5 Nf3 Nf6 Nxe5 Nc6", sub(petrov, n("Stafford Gambit", "Gambito Stafford", "Gambito Stafford", "Stafford Gambiti", "Gambit Stafford", "Stafford-Gambit"))],
  ["e4 e5 Nf3 d6", philidor],
  ["e4 e5 Nf3 f5", n("Latvian Gambit", "Gambito letón", "Gambito Letão", "Letonya Gambiti", "Gambit letton", "Lettisches Gambit")],
  ["e4 e5 Nc3", vienna],
  ["e4 e5 Nc3 Nf6 f4", sub(vienna, n("Vienna Gambit", "Gambito vienés", "Gambito Vienense", "Viyana Gambiti", "Gambit viennois", "Wiener Gambit"))],
  ["e4 e5 Nc3 Nc6 f4", sub(vienna, n("Vienna Gambit", "Gambito vienés", "Gambito Vienense", "Viyana Gambiti", "Gambit viennois", "Wiener Gambit"))],
  ["e4 e5 f4", kingsGambit],
  ["e4 e5 f4 exf4", n("King's Gambit Accepted", "Gambito de rey aceptado", "Gambito do Rei Aceito", "Kabul Edilmiş Şah Gambiti", "Gambit du roi accepté", "Angenommenes Königsgambit")],
  ["e4 e5 f4 Bc5", n("King's Gambit Declined", "Gambito de rey rehusado", "Gambito do Rei Recusado", "Reddedilmiş Şah Gambiti", "Gambit du roi refusé", "Abgelehntes Königsgambit")],
  ["e4 e5 f4 d5", n("Falkbeer Countergambit", "Contragambito Falkbeer", "Contragambito Falkbeer", "Falkbeer Karşı Gambiti", "Contre-gambit Falkbeer", "Falkbeer-Gegengambit")],
  ["e4 e5 d4 exd4 c3", n("Danish Gambit", "Gambito danés", "Gambito Dinamarquês", "Danimarka Gambiti", "Gambit danois", "Nordisches Gambit")],

  ["e4 c5", sicilian],
  ["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6", sub(sicilian, n("Najdorf Variation", "Variante Najdorf", "Variante Najdorf", "Najdorf Varyantı", "Variante Najdorf", "Najdorf-Variante"))],
  ["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6", sub(sicilian, n("Dragon Variation", "Variante del Dragón", "Variante do Dragão", "Ejderha Varyantı", "Variante du Dragon", "Drachenvariante"))],
  ["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6", sub(sicilian, n("Scheveningen Variation", "Variante Scheveningen", "Variante Scheveningen", "Scheveningen Varyantı", "Variante Scheveningue", "Scheveninger Variante"))],
  ["e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6", sub(sicilian, classical)],
  ["e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5", sub(sicilian, n("Sveshnikov Variation", "Variante Sveshnikov", "Variante Sveshnikov", "Sveshnikov Varyantı", "Variante Svechnikov", "Sweschnikow-Variante"))],
  ["e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6", sub(sicilian, n("Accelerated Dragon", "Dragón acelerado", "Dragão Acelerado", "Hızlandırılmış Ejderha", "Dragon accéléré", "Beschleunigter Drache"))],
  ["e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6", sub(sicilian, n("Taimanov Variation", "Variante Taimanov", "Variante Taimanov", "Taimanov Varyantı", "Variante Taïmanov", "Taimanow-Variante"))],
  ["e4 c5 Nf3 Nc6 Bb5", sub(sicilian, n("Rossolimo Variation", "Variante Rossolimo", "Variante Rossolimo", "Rossolimo Varyantı", "Variante Rossolimo", "Rossolimo-Variante"))],
  ["e4 c5 Nf3 d6 Bb5", sub(sicilian, n("Moscow Variation", "Variante Moscú", "Variante Moscou", "Moskova Varyantı", "Variante de Moscou", "Moskauer Variante"))],
  ["e4 c5 c3", sub(sicilian, n("Alapin Variation", "Variante Alapin", "Variante Alapin", "Alapin Varyantı", "Variante Alapine", "Alapin-Variante"))],
  ["e4 c5 Nc3", sub(sicilian, closed)],
  ["e4 c5 Nc3 Nc6 f4", sub(sicilian, n("Grand Prix Attack", "Ataque Grand Prix", "Ataque Grand Prix", "Grand Prix Saldırısı", "Attaque Grand Prix", "Grand-Prix-Angriff"))],
  ["e4 c5 d4 cxd4 c3", sub(sicilian, n("Smith-Morra Gambit", "Gambito Smith-Morra", "Gambito Smith-Morra", "Smith-Morra Gambiti", "Gambit Smith-Morra", "Smith-Morra-Gambit"))],

  ["e4 e6", french],
  ["e4 e6 d4 d5 e5", sub(french, advance)],
  ["e4 e6 d4 d5 exd5", sub(french, exchange)],
  ["e4 e6 d4 d5 Nc3 Bb4", sub(french, n("Winawer Variation", "Variante Winawer", "Variante Winawer", "Winawer Varyantı", "Variante Winawer", "Winawer-Variante"))],
  ["e4 e6 d4 d5 Nc3 Nf6", sub(french, classical)],
  ["e4 e6 d4 d5 Nd2", sub(french, n("Tarrasch Variation", "Variante Tarrasch", "Variante Tarrasch", "Tarrasch Varyantı", "Variante Tarrasch", "Tarrasch-Variante"))],

  ["e4 c6", caroKann],
  ["e4 c6 d4 d5 e5", sub(caroKann, advance)],
  ["e4 c6 d4 d5 exd5 cxd5", sub(caroKann, exchange)],
  ["e4 c6 d4 d5 exd5 cxd5 c4", sub(caroKann, n("Panov-Botvinnik Attack", "Ataque Panov-Botvinnik", "Ataque Panov-Botvinnik", "Panov-Botvinnik Saldırısı", "Attaque Panov-Botvinnik", "Panow-Botwinnik-Angriff"))],
  ["e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5", sub(caroKann, classical)],
  ["e4 c6 d4 d5 Nd2 dxe4 Nxe4 Bf5", sub(caroKann, classical)],

  ["e4 d6", pirc],
  ["e4 d6 d4 Nf6 Nc3 g6 f4", sub(pirc, n("Austrian Attack", "Ataque austriaco", "Ataque Austríaco", "Avusturya Saldırısı", "Attaque autrichienne", "Österreichischer Angriff"))],
  ["e4 g6", modern],
  ["e4 Nf6", alekhine],
  ["e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4", sub(alekhine, fourPawns)],
  ["e4 d5", n("Scandinavian Defense", "Defensa escandinava", "Defesa Escandinava", "İskandinav Savunması", "Défense scandinave", "Skandinavische Verteidigung")],
  ["e4 b6", n("Owen's Defense", "Defensa Owen", "Defesa Owen", "Owen Savunması", "Défense Owen", "Owen-Verteidigung")],
  ["e4 Nc6", n("Nimzowitsch Defense", "Defensa Nimzowitsch", "Defesa Nimzowitsch", "Nimzowitsch Savunması", "Défense Nimzowitsch", "Nimzowitsch-Verteidigung")],

  /* 1.d4 */
  ["d4", queensPawn],
  ["d4 d5", queensPawnGame],
  ["d4 d5 c4", queensGambit],
  ["d4 d5 c4 dxc4", n("Queen's Gambit Accepted", "Gambito de dama aceptado", "Gambito da Dama Aceito", "Kabul Edilmiş Vezir Gambiti", "Gambit dame accepté", "Angenommenes Damengambit")],
  ["d4 d5 c4 e6", qgd],
  ["d4 d5 c4 e6 Nc3 Nf6 cxd5", sub(qgd, exchange)],
  ["d4 d5 c4 e6 Nc3 c5", sub(qgd, n("Tarrasch Defense", "Defensa Tarrasch", "Defesa Tarrasch", "Tarrasch Savunması", "Défense Tarrasch", "Tarrasch-Verteidigung"))],
  ["d4 d5 c4 e6 Nf3 Nf6 g3", catalan],
  ["d4 d5 c4 e5", n("Albin Countergambit", "Contragambito Albin", "Contragambito Albin", "Albin Karşı Gambiti", "Contre-gambit Albin", "Albins Gegengambit")],
  ["d4 d5 c4 Nc6", n("Chigorin Defense", "Defensa Chigorin", "Defesa Chigorin", "Chigorin Savunması", "Défense Tchigorine", "Tschigorin-Verteidigung")],
  ["d4 d5 c4 c6", slav],
  ["d4 d5 c4 c6 cxd5 cxd5", sub(slav, exchange)],
  ["d4 d5 c4 c6 Nf3 Nf6 Nc3 e6", n("Semi-Slav Defense", "Defensa semieslava", "Defesa Semieslava", "Yarı Slav Savunması", "Défense semi-slave", "Halbslawische Verteidigung")],
  ["d4 d5 Bf4", london],
  ["d4 d5 Nf3 Nf6 Bf4", london],
  ["d4 Nf6 Bf4", london],
  ["d4 d5 Nf3 Nf6 e3", n("Colle System", "Sistema Colle", "Sistema Colle", "Colle Sistemi", "Système Colle", "Colle-System")],
  ["d4 d5 e4", n("Blackmar-Diemer Gambit", "Gambito Blackmar-Diemer", "Gambito Blackmar-Diemer", "Blackmar-Diemer Gambiti", "Gambit Blackmar-Diemer", "Blackmar-Diemer-Gambit")],
  ["d4 Nf6", indian],
  ["d4 Nf6 Bg5", n("Trompowsky Attack", "Ataque Trompowsky", "Ataque Trompowsky", "Trompowsky Saldırısı", "Attaque Trompowsky", "Trompowsky-Angriff")],
  ["d4 Nf6 c4 e6 g3", catalan],
  ["d4 Nf6 c4 g6 Nc3 Bg7", kingsIndian],
  ["d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5", sub(kingsIndian, classical)],
  ["d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3", sub(kingsIndian, n("Sämisch Variation", "Variante Sämisch", "Variante Sämisch", "Sämisch Varyantı", "Variante Sämisch", "Sämisch-Variante"))],
  ["d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4", sub(kingsIndian, fourPawns)],
  ["d4 Nf6 c4 g6 Nc3 d5", grunfeld],
  ["d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4", sub(grunfeld, exchange)],
  ["d4 Nf6 c4 e6 Nc3 Bb4", nimzoIndian],
  ["d4 Nf6 c4 e6 Nc3 Bb4 e3", sub(nimzoIndian, n("Rubinstein Variation", "Variante Rubinstein", "Variante Rubinstein", "Rubinstein Varyantı", "Variante Rubinstein", "Rubinstein-Variante"))],
  ["d4 Nf6 c4 e6 Nc3 Bb4 Qc2", sub(nimzoIndian, classical)],
  ["d4 Nf6 c4 e6 Nf3 b6", n("Queen's Indian Defense", "Defensa india de dama", "Defesa Índia da Dama", "Vezir Hint Savunması", "Défense ouest-indienne", "Damenindische Verteidigung")],
  ["d4 Nf6 c4 e6 Nf3 Bb4", n("Bogo-Indian Defense", "Defensa bogoindia", "Defesa Bogo-Índia", "Bogo-Hint Savunması", "Défense bogo-indienne", "Bogoljubow-Indische Verteidigung")],
  ["d4 Nf6 c4 c5 d5", benoni],
  ["d4 Nf6 c4 c5 d5 e6", n("Modern Benoni", "Benoni moderna", "Benoni Moderna", "Modern Benoni", "Benoni moderne", "Moderne Benoni")],
  ["d4 Nf6 c4 c5 d5 b5", n("Benko Gambit", "Gambito Benko", "Gambito Benko", "Benko Gambiti", "Gambit Benko", "Wolga-Gambit")],
  ["d4 Nf6 c4 e5", n("Budapest Gambit", "Gambito Budapest", "Gambito Budapeste", "Budapeşte Gambiti", "Gambit de Budapest", "Budapester Gambit")],
  ["d4 c5", benoni],
  ["d4 f5", n("Dutch Defense", "Defensa holandesa", "Defesa Holandesa", "Hollanda Savunması", "Défense hollandaise", "Holländische Verteidigung")],
  ["d4 g6", modern],
  ["d4 e5", n("Englund Gambit", "Gambito Englund", "Gambito Englund", "Englund Gambiti", "Gambit Englund", "Englund-Gambit")],

  /* Flank openings */
  ["c4", english],
  ["c4 e5", sub(english, n("Reversed Sicilian", "Siciliana invertida", "Siciliana Invertida", "Ters Sicilya", "Sicilienne inversée", "Sizilianisch im Anzuge"))],
  ["c4 c5", sub(english, n("Symmetrical Variation", "Variante simétrica", "Variante Simétrica", "Simetrik Varyant", "Variante symétrique", "Symmetrische Variante"))],
  ["Nf3", reti],
  ["b3", n("Nimzo-Larsen Attack", "Apertura Larsen", "Abertura Larsen", "Larsen Açılışı", "Ouverture Larsen", "Nimzowitsch-Larsen-Angriff")],
  ["f4", bird],
  ["f4 e5", sub(bird, n("From's Gambit", "Gambito From", "Gambito From", "From Gambiti", "Gambit From", "From-Gambit"))],
];

const MAX_PLIES = 16;

const clean = (m: string) => m.replace(/[+#]+$/, "");

type Entry = { moves: string[]; names: Names };
let compiled: Entry[] | null = null;

function book(): Entry[] {
  if (!compiled) compiled = BOOK.map(([moves, names]) => ({ moves: moves.split(" ").map(clean), names }));
  return compiled;
}

/** The opening name for a game so far, from its moves in standard notation as the game writes them
 *  (e.g. ["e4", "e5", "Nf3", "Nc6", "Bc4"]), in the page's language; null before any book line matches. */
export function openingName(sans: string[], locale: Locale): string | null {
  const game = sans.slice(0, MAX_PLIES).map(clean);
  let best: Entry | null = null;
  for (const e of book()) {
    if (e.moves.length > game.length || (best && e.moves.length <= best.moves.length)) continue;
    if (e.moves.every((m, i) => m === game[i])) best = e;
  }
  return best ? best.names[locale] ?? best.names.en : null;
}

/** Whether every move so far is still on a known opening line (the game review counts those as book moves). */
export function inBook(sans: string[]): boolean {
  if (!sans.length || sans.length > MAX_PLIES) return false;
  const game = sans.map(clean);
  return book().some((e) => e.moves.length >= game.length && game.every((m, i) => m === e.moves[i]));
}
