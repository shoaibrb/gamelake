/** Parole italiane per le parole crociate: «PAROLA|definizione» su ogni riga (senza accenti: CITTA, CAFFE). */
const bank = `
ACQUA|Liquido che disseta
ACQUARIO|Vasca per i pesci
ADDIO|Saluto di chi parte per sempre
AEREO|Vola portando i passeggeri
AGENDA|Quaderno degli appuntamenti
AGLIO|Bulbo dal sapore deciso
AGOSTO|Mese di Ferragosto
AGRUMI|Arance e limoni
AIUOLA|Spazio coi fiori in giardino
ALBA|Il sorgere del sole
ALBERO|Ha tronco, rami e foglie
ALLENARE|Preparare un atleta
ALLEGRO|Di buon umore
ALTALENA|Gioco del parco che dondola
AMICO|Compagno fedele
ANANAS|Frutto tropicale col ciuffo
ANATRA|Uccello che nuota e fa qua qua
ANELLO|Gioiello da infilare al dito
ANGURIA|Frutto rosso e dolce d'estate
ANNO|Dodici mesi
APPENDERE|Attaccare a un gancio
APRILE|Mese delle piogge primaverili
AQUILA|Rapace dalla vista acutissima
ARANCIA|Frutto da spremuta
ARANCIONE|Colore della carota
ARCOBALENO|Appare dopo la pioggia
ARIA|Ciò che respiriamo
ARMADIO|Mobile per i vestiti
ASCIUGAMANO|Telo per il bagno
ASCOLTARE|Prestare l'orecchio
ASINO|Animale testardo
ASSEGNO|Foglietto per pagare in banca
ASTUCCIO|Contiene penne e matite
ATLETA|Chi pratica sport
AUTOBUS|Mezzo pubblico in citta
AUTUNNO|Stagione della vendemmia
AVVOCATO|Difende in tribunale
AZZURRO|Colore del cielo sereno
BACIO|Gesto affettuoso con le labbra
BAGNO|Stanza con vasca o doccia
BALCONE|Sporge dalla facciata
BALENA|Enorme mammifero marino
BALLARE|Muoversi a ritmo di musica
BAMBINO|Piccolo d'uomo
BANANA|Frutto giallo da sbucciare
BANCA|Custodisce i risparmi
BANCO|Dove siede lo scolaro
BARCA|Piccola imbarcazione
BASKET|Palla a spicchi e canestro
BATTERIA|Strumento con rullante e piatti
BERE|Mandar giu un liquido
BICICLETTA|Due ruote a pedali
BICCHIERE|Vi si versa l'acqua
BIDELLO|Custodisce i corridoi della scuola
BIGLIA|Pallina di vetro colorata
BINARIO|Guida il treno
BIRRA|Bevanda dorata con schiuma
BIANCO|Colore della neve
BISCOTTO|Dolcetto secco da inzuppare
BLU|Colore del mare profondo
BOCCA|Serve per parlare e mangiare
BOSCO|Fitto di alberi
BOTTIGLIA|Contenitore con collo stretto
BRACCIO|Parte che va dalla spalla alla mano
BRAVO|Che si comporta bene
BRIOCHE|Dolce da colazione
BUSSOLA|Indica il nord
BURRO|Si ricava dalla panna
CACIO|Formaggio, in toscano
CALAMARO|Mollusco da fritto misto
CALCIO|Sport con undici giocatori
CALDO|Opposto di freddo
CALZINI|Si indossano sotto le scarpe
CAMBIARE|Rendere diverso
CAMERA|Stanza da letto
CAMICIA|Capo con colletto e bottoni
CAMINO|Vi arde la legna
CAMMELLO|Ha le gobbe nel deserto
CAMPANA|Suona dal campanile
CAMPO|Terreno coltivato
CANALE|Corso d'acqua artificiale
CANARINO|Uccellino giallo da gabbia
CANE|Il miglior amico dell'uomo
CANESTRO|Rete del basket
CANOA|Imbarcazione a pagaia
CANTARE|Emettere melodie con la voce
CANTANTE|Artista del microfono
CAPELLI|Coprono la testa
CAPRA|Dal latte nascono i caprini
CARAMELLA|Dolcetto da succhiare
CARNE|Alimento di origine animale
CAROTA|Radice arancione
CARTA|Il foglio su cui scrivi
CASA|Dimora della famiglia
CASCATA|Acqua che precipita
CASSETTO|Si apre nel comodino
CASTELLO|Dimora fortificata di re e dame
CAVALLO|Nitrisce e galoppa
CAVOLO|Ortaggio a foglie larghe
CENA|Pasto serale
CERVELLO|Sta dentro la testa
CESTINO|Raccoglie la carta straccia
CHIAVE|Apre la porta
CHITARRA|Strumento a sei corde
CIAO|Saluto informale
CIBO|Nutrimento
CIELO|Sopra le nostre teste
CIGNO|Uccello bianco dal lungo collo
CILIEGIA|Frutto rosso con nocciolo
CINEMA|Sala dei film
CINTURA|Tiene su i pantaloni
CIPOLLA|Fa lacrimare chi la taglia
CITTA|Grande centro abitato
CLASSE|Aula con gli scolari
COCCODRILLO|Rettile dalle fauci possenti
COLAZIONE|Primo pasto della giornata
COLLINA|Piccolo rilievo
COLLO|Sostiene la testa
COLORARE|Dare tinte al disegno
COMETA|Astro con la coda
COMPITO|Esercizio per casa
COMPUTER|Elaboratore elettronico
CONIGLIO|Orecchie lunghe e coda corta
CONTARE|Dire uno, due, tre
CONTADINO|Lavora la terra
CORAGGIO|Il contrario della paura
CORDA|Serve per saltare o legare
CORNO|Si trova sulla fronte del toro
CORPO|Insieme di testa, tronco e arti
CORRERE|Andare di gran lena
CORSA|Gara di velocita
COSCIA|Parte alta della gamba
COTONE|Fibra tessile bianca
CRAVATTA|Si annoda al collo
CREMA|Dolce per farcire
CUCCHIAIO|Posata per la minestra
CUCINA|Stanza dei fornelli
CUCINARE|Preparare i pasti
CUOCO|Lavora ai fornelli
CUORE|Organo che pompa il sangue
CUSCINO|Sostiene la testa a letto
DADO|Cubo con i puntini
DAMA|Gioco sulla scacchiera
DANZA|Arte del ballo
DECOLLARE|Staccarsi da terra, per l'aereo
DELFINO|Mammifero marino simpatico
DENTE|Serve per masticare
DENTISTA|Cura i sorrisi
DESERTO|Distesa di sabbia
DESTRA|Lato opposto alla sinistra
DICEMBRE|Ultimo mese dell'anno
DIPINGERE|Fare un quadro
DISEGNARE|Tracciare figure su un foglio
DIVANO|Si siede in salotto
DOCCIA|Getto per lavarsi
DOLCE|Zuccherato
DOMANI|Il giorno dopo oggi
DOMENICA|Giorno di festa
DONNA|Femmina adulta
DORMIRE|Riposare a letto
DOTTORE|Cura i malati
DRAGO|Mostro sputafuoco delle fiabe
EDICOLA|Vi si comprano i giornali
ELEFANTE|Ha la proboscide
ELICOTTERO|Vola con le pale
ESTATE|Stagione piu calda
FAGIOLO|Legume a forma di rene
FALEGNAME|Lavora il legno
FAMIGLIA|Genitori e figli
FARFALLA|Insetto dalle ali colorate
FARINA|Macinato di grano
FARMACIA|Vi si comprano le medicine
FATTORIA|Azienda agricola
FEBBRAIO|Mese piu corto
FELICE|Pieno di gioia
FERMATA|Dove sosta l'autobus
FERROVIA|Strada dei treni
FESTA|Occasione per divertirsi
FIAMMA|Lingua di fuoco
FIGLIO|Nato da genitori
FILM|Pellicola da vedere al cinema
FIORAIO|Vende rose e tulipani
FIORE|Ha petali profumati
FIUME|Corso d'acqua verso il mare
FOGLIA|Cresce sul ramo
FOGLIO|Pagina bianca
FONTANA|Zampillo in piazza
FORCHETTA|Posata a denti
FORESTA|Bosco molto esteso
FORMAGGIO|Si ricava dal latte
FORNO|Cuoce pane e pizze
FRAGOLA|Piccolo frutto rosso
FRATELLO|Figlio degli stessi genitori
FREDDO|Contrario di caldo
FRENO|Fa fermare la bici
FRIGORIFERO|Conserva il cibo al fresco
FRITTATA|Uova sbattute in padella
FRUTTA|Mele, pere e banane
FULMINE|Lampo che scende dal cielo
FUMO|Si leva dal camino
FUNGO|Cresce nel sottobosco
GABBIANO|Uccello marino
GALLETTO|Giovane maschio del pollaio
GALLINA|Fa le uova
GALLO|Canta all'alba
GAMBA|Serve per camminare
GARA|Competizione sportiva
GATTO|Fa le fusa
GELATO|Cono estivo
GEMELLO|Nato insieme a un altro
GENITORE|Papa o mamma
GENNAIO|Primo mese dell'anno
GHIACCIO|Acqua congelata
GIACCA|Capo d'abbigliamento sopra la camicia
GIALLO|Colore del limone
GIARDINO|Spazio verde con fiori
GINOCCHIO|Articolazione della gamba
GIOCARE|Divertirsi con un passatempo
GIOCATTOLO|Svago per bambini
GIOVEDI|Quarto giorno della settimana
GIORNALE|Quotidiano di notizie
GIORNO|Periodo di luce
GIRAFFA|Ha il collo lunghissimo
GOLA|Passaggio dietro la bocca
GOLF|Si gioca con mazze su prati
GOMMA|Cancella la matita
GONNA|Indumento femminile senza gambe
GRANDINE|Chicchi di ghiaccio dal cielo
GRANO|Cereale del pane
GRASSO|Corpulento
GRIGIO|Colore delle nuvole
GRILLO|Insetto che frinisce
GUANTO|Copre la mano
GUIDARE|Condurre un'auto
HOTEL|Albergo
IERI|Il giorno prima di oggi
IMPARARE|Apprendere
INCHIOSTRO|Liquido della penna
INFERMIERE|Assiste i malati
INGEGNERE|Progetta ponti e macchine
INSALATA|Contorno di foglie verdi
INVERNO|Stagione piu fredda
ISOLA|Terra circondata dal mare
LAGO|Specchio d'acqua dolce
LAMPADA|Fa luce sul tavolo
LAMPO|Bagliore del temporale
LANA|Pelo della pecora
LAPIS|Matita, in altre parole
LATTE|Bevanda bianca
LAVAGNA|Vi scrive il maestro col gesso
LAVARE|Pulire con acqua
LAVORARE|Svolgere il proprio mestiere
LEGGERE|Scorrere le righe di un libro
LEGNO|Materiale degli alberi
LENTO|Poco veloce
LEONE|Re della savana
LEPRE|Corre piu del coniglio
LETTERA|Si spedisce in busta
LETTO|Vi si dorme
LIBRO|Si sfoglia pagina dopo pagina
LIMONE|Agrume molto acido
LINGUA|Sta in bocca
LUGLIO|Mese caldo dell'estate
LUNA|Satellite della Terra
LUNEDI|Primo giorno lavorativo
LUPO|Ulula alla luna
MACCHINA|Automobile
MADRE|Mamma
MAESTRA|Insegna a scuola
MAGGIO|Mese delle rose
MAGLIA|Indumento di lana
LUMACA|Lascia una scia di bava
MANDARINO|Piccolo agrume dolce
MANGIARE|Nutrirsi
MANO|Ha cinque dita
MAPPA|Carta geografica
MARE|Distesa di acqua salata
MARINAIO|Lavora sulla nave
MARRONE|Colore del cioccolato
MARTEDI|Secondo giorno della settimana
MARZO|Mese che inizia la primavera
MASCHERA|Si indossa a Carnevale
MATITA|Scrive e si cancella
MATTINA|Parte iniziale del giorno
MECCANICO|Ripara le auto
MEDICO|Visita i pazienti
MELA|Frutto di Biancaneve
MELONE|Frutto estivo dolce
MENTA|Erba fresca e profumata
MERCATO|Vi si vende frutta e verdura
MERCOLEDI|Giorno di meta settimana
MESE|Trenta giorni circa
MESTIERE|Professione
MIELE|Lo producono le api
MINESTRA|Piatto caldo di verdure
MINUTO|Sessanta secondi
MOGLIE|Sposa
MONDO|Il pianeta Terra
MONETA|Spicciolo
MONTAGNA|Alta vetta
MORBIDO|Soffice al tatto
MOSCA|Insetto fastidioso
MOTO|Due ruote a motore
MUCCA|Da lei si ottiene il latte
MURO|Parete di mattoni
MUSICA|Arte dei suoni
NASO|Serve per annusare
NATALE|Festa del 25 dicembre
NAVE|Solca i mari
NEBBIA|Foschia fitta
NEGOZIO|Bottega
NERO|Colore del carbone
NEVE|Fiocchi bianchi d'inverno
NIDO|Casa degli uccellini
NIPOTE|Figlio del figlio
NODO|Si fa con la corda
NONNA|Mamma di mamma
NONNO|Papa di papa
NORD|Punto cardinale in alto
NOTA|Do, re, mi
NOTTE|Quando splendono le stelle
NOVEMBRE|Mese dei Santi
NUBE|Si carica di pioggia
NUOTARE|Muoversi in acqua
NUVOLA|Fiocco bianco nel cielo
OCCHIALI|Aiutano a vedere meglio
OCCHIO|Organo della vista
OCEANO|Mare immenso
OGGI|Il giorno presente
OLIO|Condimento d'oliva
OMBRELLO|Ripara dalla pioggia
OMBRA|Zona senza sole
ORA|Sessanta minuti
ORCHESTRA|Gruppo di suonatori
ORECCHIO|Organo dell'udito
OROLOGIO|Segna l'ora
ORSO|Va in letargo
ORTO|Terreno di insalate e pomodori
OSPEDALE|Dove si curano i malati
OTTOBRE|Mese della vendemmia
OVEST|Dove tramonta il sole
PADRE|Papa
PAESE|Piccolo centro abitato
PAGINA|Facciata di un foglio
PALESTRA|Luogo per allenarsi
PALLA|Rotola e rimbalza
PALLONE|Si calcia nel gioco del calcio
PANCIA|Ventre
PANE|Alimento sfornato
PANETTIERE|Sforna il pane
PANTALONI|Coprono le gambe
PAPERA|Femmina dell'oca
PARCO|Area verde in citta
PARETE|Muro di una stanza
PASTA|Spaghetti e penne
PASTICCERE|Prepara dolci
PATATA|Tubero da friggere
PAURA|Fa tremare
PECORA|Fa lana e belati
PENNA|Scrive con l'inchiostro
PENTOLA|Si mette sul fuoco
PERA|Frutto dalla forma a goccia
PESCA|Frutto vellutato
PESCE|Nuota sott'acqua
PESCATORE|Getta le reti
PIAZZA|Spazio aperto in centro
PIEDE|Sta in fondo alla gamba
PIGIAMA|Si indossa per dormire
PILOTA|Guida l'aereo
PINGUINO|Uccello che vive tra i ghiacci
PISCINA|Vasca per nuotare
PISELLO|Legume verde
PITTORE|Dipinge quadri
PIUMA|Leggera e dell'uccello
PIOGGIA|Cade dalle nuvole
PIZZA|Rotonda con pomodoro e mozzarella
POLLO|Carne da arrosto
POMERIGGIO|Dopo pranzo
POMODORO|Rosso nella salsa
PONTE|Scavalca il fiume
CERVO|Ha grandi corna ramificate
PORTA|Si apre per entrare
PORTO|Dove approdano le navi
POSTA|Servizio per le lettere
PRANZO|Pasto di mezzogiorno
PRATO|Distesa d'erba
PRIMAVERA|Stagione dei fiori
PROFESSORE|Insegna alle superiori
CIOCCOLATO|Dolce fatto col cacao
PULCINO|Piccolo della gallina
PUNTO|Segno a fine frase
QUADERNO|Vi si scrivono gli appunti
QUADRO|Dipinto appeso
RAGAZZA|Giovane donna
RAGAZZO|Giovane uomo
RAGNO|Tesse la tela
RAMO|Parte dell'albero
RANA|Gracida nello stagno
RAZZO|Vola verso lo spazio
REGALO|Dono impacchettato
REGINA|Sovrana
RETE|La si attraversa nel tennis
RICETTA|Istruzioni per cucinare
RIDERE|Mostrare allegria
RIPOSARE|Fermarsi a recuperare le forze
RISO|Cereale del risotto
RIVA|Bordo del fiume
ROSA|Fiore con le spine
ROSSO|Colore del pomodoro
RUBINETTO|Fa uscire l'acqua
RUOTA|Gira sull'asse
SABATO|Giorno prima di domenica
SABBIA|Granelli di spiaggia
SALE|Insaporisce i piatti
SALIRE|Andare in su
SALOTTO|Stanza dei divani
SALTARE|Staccarsi da terra con un balzo
SAPONE|Serve per lavarsi
SCALA|Si sale gradino per gradino
SCARPA|Calzatura
SCATOLA|Contenitore con coperchio
SCHERMO|Mostra le immagini
SCIARPA|Scalda il collo
SCIARE|Scivolare sulla neve
SCOIATTOLO|Roditore dalla coda folta
SCRIVANIA|Tavolo dello studio
SCRIVERE|Tracciare parole
SCUOLA|Dove si studia
SEDIA|Ci si siede
SEGNALE|Indicazione stradale
SELVA|Foresta fitta
SEMAFORO|Rosso, giallo e verde
SERA|Il finire del giorno
SETTEMBRE|Mese del ritorno a scuola
SETTIMANA|Sette giorni
SIGARO|Tabacco arrotolato
SINISTRA|Lato opposto alla destra
SOGNARE|Fantasticare dormendo
SOLE|Stella che ci illumina
SORELLA|Figlia degli stessi genitori
SORRISO|Espressione di allegria
SPAGHETTI|Pasta lunga
SPALLA|Collega il braccio al tronco
SPAZZOLINO|Pulisce i denti
SPECCHIO|Riflette l'immagine
SPIAGGIA|Riva sabbiosa
SPOSA|Donna il giorno delle nozze
SPORT|Attivita atletica
STAGIONE|Primavera, estate, autunno o inverno
STANZA|Locale della casa
STAZIONE|Dove partono i treni
STELLA|Puntino luminoso nel cielo
STIVALE|Calzatura alta
STRADA|Via percorsa dalle auto
STUDENTE|Chi frequenta la scuola
STUDIARE|Applicarsi sui libri
SUONARE|Produrre musica
SUD|Punto cardinale in basso
TARTARUGA|Rettile col guscio
TAVOLO|Mobile per mangiare
TAXI|Auto da noleggio con tassametro
TAZZA|Vi si versa il te
TEATRO|Dove si recitano le commedie
TELEFONO|Si usa per chiamare
TELEVISORE|Mostra programmi
TEMPERINO|Appuntisce la matita
TEMPESTA|Fortissima perturbazione
TEMPO|Passa con le lancette
TENDA|Copre la finestra
TENNIS|Sport con racchetta e rete
TERRA|Il nostro pianeta
TESTA|Sta sopra il collo
TETTO|Copre la casa
TIGRE|Felino a strisce
TOPO|Roditore che teme il gatto
TORTA|Dolce con le candeline
TOVAGLIA|Copre il tavolo
TRAM|Corre sui binari in citta
TRAMONTO|Il sole che scende
TRENO|Viaggia sui binari
TROMBA|Strumento a fiato
TUONO|Rimbombo del temporale
UCCELLO|Ha ali e becco
UFFICIO|Luogo di lavoro con scrivanie
UMBRELLA|Ombrello inglese
UOVO|Lo depone la gallina
UVA|Frutto del vino
VACANZA|Periodo di riposo
VALIGIA|Si riempie per partire
VALLE|Tra due montagne
VELA|Gonfia al vento sulla barca
VENERDI|Penultimo giorno della settimana
VENTO|Aria in movimento
VERDE|Colore dell'erba
VERDURA|Spinaci e zucchine
VESTITO|Abito
VETRO|Trasparente e fragile
VIAGGIO|Spostamento verso una meta
VICINO|Poco distante
VIGILE|Dirige il traffico
VILLAGGIO|Piccolo abitato
VINO|Si ricava dall'uva
VIOLINO|Strumento ad archetto
VOLARE|Librarsi in aria
VOLPE|Furba e dalla coda rossa
ZAINO|Si porta sulle spalle a scuola
ZEBRA|Cavallo a strisce
ZIA|Sorella di mamma o papa
ZIO|Fratello di mamma o papa
ZUCCA|Ortaggio di Halloween
ZUCCHERO|Addolcisce il caffe
ZUCCHINA|Ortaggio verde allungato
`;

export default bank;
