import type { GuideSet } from "./types";
const it: GuideSet = {
  labels: { howToPlay: "Come si gioca", tips: "Consigli per vincere", faq: "Domande", controls: "Comandi", modes: "Modalità" },
  games: {
    starbattle: {
      intro:
        "Gioca a Star Battle gratis online: un gioco di logica in cui ogni riga, ogni colonna e ogni colore ha esattamente una stella, e nessuna stella ne tocca un'altra. Facile 6×6, Medio 8×8, Difficile 10×10 e un puzzle del giorno nuovo ogni giorno, tutti risolvibili con la sola logica.",
      howTo: [
        "Metti una stella in ogni riga, ogni colonna e ogni zona di colore.",
        "Le stelle non possono toccarsi, nemmeno in diagonale.",
        "Tocca una casella una volta per un punto (qui niente stella) e due per una stella; trascina per segnare una riga.",
        "Quando l'ultima stella è al suo posto senza infrangere regole, la vetrata si accende.",
      ],
      tips: [
        "Parti dalle zone più piccole: un colore con poche caselle limita dove va la sua stella.",
        "Ogni stella esclude riga, colonna, colore e le otto caselle intorno: segnale subito.",
        "Se due colori stanno solo nelle stesse due righe, nessun altro colore può mettere lì la sua stella.",
        "Bloccato? Tocca Hops per Insegnami: ti mostra il passo successivo e il perché.",
      ],
      faq: [
        ["Che cos'è Star Battle?", "È un gioco di logica su una griglia divisa in zone colorate. Metti le stelle in modo che ogni riga, colonna e zona ne abbia una e nessuna si tocchi."],
        ["È come il gioco delle regine?", "Segue le stesse regole dei famosi puzzle delle regine: una per riga, colonna e zona, senza toccarsi. Qui ha il suo nome originale, Star Battle."],
        ["Bisogna tirare a indovinare?", "No. Ogni puzzle ha una sola soluzione, verificata da un risolutore che usa solo la logica."],
        ["C'è un puzzle del giorno?", "Sì. Ogni giorno a mezzanotte arriva un nuovo 8×8, uguale per tutti."],
        ["A cosa servono i puntini?", "Un puntino segna una casella dove non può andare una stella. Segnare le caselle escluse è il modo più veloce per vedere dove va la prossima."],
      ],
    },
    wordhive: {
      intro:
        "Gioca ad Alveare di parole gratis: sette lettere in un alveare e devi formare più parole che puoi, usando sempre la lettera dorata al centro. Un alveare del giorno nuovo ogni giorno e quanti alveari di allenamento vuoi.",
      howTo: [
        "Tocca le lettere (o scrivile) per formare una parola di 4 lettere o più, poi premi Invio.",
        "Ogni parola usa la lettera dorata al centro; le altre si possono ripetere.",
        "Le parole di 4 lettere valgono 1 punto, quelle più lunghe un punto a lettera, e una parola con tutte e sette le lettere vale 7 punti in più.",
        "Sali da Appena arrivata a Regina dell'alveare. Con Ape operosa l'alveare è finito, e puoi continuare.",
      ],
      tips: [
        "Cerca finali frequenti come -ARE, -ERE, -ATO o -ENTE con le lettere dell'alveare.",
        "Mescola le lettere esterne: un nuovo ordine fa saltare fuori parole nascoste.",
        "Cerca presto la parola con tutte e sette le lettere: è quella che vale di più.",
        "Tocca Hops per Insegnami: ti dà le prime due lettere e la lunghezza di una parola mancante.",
      ],
      faq: [
        ["Come si gioca ad Alveare di parole?", "Forma parole con le sette lettere dell'alveare. Ogni parola ha almeno 4 lettere e contiene la lettera al centro."],
        ["È come lo Spelling Bee in italiano?", "Sì, segue la stessa idea dei famosi giochi di parole spelling bee: sette lettere, una lettera centrale obbligatoria e livelli in base al punteggio."],
        ["Quali parole valgono?", "Parole comuni del dizionario. Gli accenti non contano; nomi propri, sigle e parolacce sono esclusi."],
        ["È gratis?", "Sì. Gioca gratis nel browser con un alveare nuovo ogni giorno."],
        ["Cos'è un pangramma?", "Una parola che usa tutte e sette le lettere dell'alveare almeno una volta. Ogni alveare ne ha almeno uno e vale 7 punti extra."],
      ],
    },
    tangram: {
      intro:
        "Gioca al tangram online gratis: riempi ogni figura con i sette pezzi classici, due triangoli grandi, uno medio, due piccoli, un quadrato e un parallelogramma. Centinaia di figure, tre livelli e un tangram del giorno nuovo ogni giorno.",
      howTo: [
        "Trascina i sette pezzi dal vassoio dentro la figura scura.",
        "Tocca un pezzo per ruotarlo di un ottavo di giro; Capovolgi gira il parallelogramma.",
        "I pezzi si agganciano agli angoli quando sono vicini.",
        "La figura è risolta quando è tutta piena e niente sporge.",
      ],
      tips: [
        "Metti prima i due triangoli grandi: coprono metà di ogni figura.",
        "Guarda gli angoli di 45°: solo un triangolo o il parallelogramma li riempiono.",
        "Tieni il quadrato e i triangoli piccoli per gli ultimi spazi.",
        "In Facile le linee dentro la figura mostrano dove va ogni pezzo.",
      ],
      faq: [
        ["Quali sono i sette pezzi del tangram?", "Due triangoli grandi, un triangolo medio, due triangoli piccoli, un quadrato e un parallelogramma, tutti ricavati da un unico quadrato."],
        ["Bisogna usare tutti e sette i pezzi?", "Sì. Ogni figura usa tutti e sette i pezzi, senza sovrapporli."],
        ["C'è una sola soluzione?", "A volte più di una. Qualsiasi disposizione che riempie esattamente la figura vale."],
        ["Il tangram va bene per i bambini?", "Sì. Allena il senso delle forme e dello spazio, e in Facile si vedono le linee di aiuto."],
        ["Cos'è il tangram?", "Un rompicapo cinese: un quadrato tagliato in sette pezzi piatti da disporre, senza sovrapporli, per riempire una figura. GameLake ha più di 500 figure e un tangram del giorno uguale per tutti."],
        ["Cosa cambia tra Facile, Medio e Difficile?", "Facile mostra le giunture dentro la figura, Medio le nasconde e Difficile ruota anche i pezzi nel vassoio, così trovi tu l'angolo di ognuno."],
      ],
    },
    spotdiff: {
      intro:
        "Gioca gratis a Trova le differenze: due immagini sembrano uguali, ma qualcosa è cambiato. Tocca ogni differenza su una delle due per superare il livello. I livelli non si ripetono mai e si giocano nello stile che indossi: Pagine a fumetti, Atelier di acquerello o Diorama di plastilina.",
      howTo: [
        "Guarda da un'immagine all'altra. Qualcosa può mancare, cambiare colore o forma, essere più grande o più piccolo, spostato, girato dall'altra parte, o possono essercene di più o di meno.",
        "Tocca la differenza su una delle immagini. Un cerchio la segna su entrambe e i pallini sotto contano quelle che restano.",
        "Un tocco sbagliato aggiunge 5 secondi: guarda prima di toccare. Trovale tutte per finire il livello.",
        "Facile ha 5 differenze grandi, Normale 7 e Difficile 9 più piccole e sottili. La sfida del giorno è un'immagine Normale per tutti, un tentativo al giorno.",
      ],
      tips: [
        "Procedi a fasce: confronta la parte alta, poi il centro, poi il basso, un oggetto alla volta.",
        "Controlla prima i colori, poi conta (libri, fiori, candele), poi guarda da che parte sono girate le cose.",
        "In Difficile cerca piccoli cambiamenti: un colore simile, qualcosa un po' più piccolo, un libro in meno.",
        "Bloccato? Tocca Hops: cerchia la zona dove si nasconde una differenza. Quella partita resta fuori dalla classifica.",
      ],
      faq: [
        ["Come si gioca a trova le differenze?", "Confronta due immagini quasi identiche e tocca ogni punto in cui sono diverse. Trovale tutte per finire; un tocco sbagliato aggiunge 5 secondi."],
        ["Quante differenze ci sono?", "5 in Facile, 7 in Normale e 9 in Difficile. L'immagine del giorno ne ha 7."],
        ["I livelli si ripetono?", "No. Ogni livello ha la sua scena e le sue differenze: il livello 12 è uguale per tutti, ma mai uguale al 13."],
        ["Come sblocco gli altri stili?", "Pagine a fumetti è gratis. L'Atelier di acquerello si apre al livello 10 e il Diorama di plastilina al 20; sceglili sulla scheda iniziale o in Profilo › Premi."],
        ["Posso giocare con gli amici?", "Sì. Online da 2 a 4 giocatori condividono un'immagine: chi tocca per primo una differenza la prende, e un tocco sbagliato ti blocca per 2 secondi. Vince chi ne trova di più."],
      ],
    },
    hidden: {"intro": "Gioca gratis agli oggetti nascosti online: un'immagine piena di cose e una lista di quello che devi trovare. Ingrandisci, guarda sugli scaffali e sotto i tavoli e tocca ogni oggetto quando lo vedi. I livelli non si ripetono mai e si giocano in tre stili da sbloccare.", "howTo": ["Scegli la difficoltà: Facile nasconde 6 oggetti, Normale 8 e Difficile 10, più piccoli e nascosti.", "Guarda la lista e cerca nell'immagine. Pizzica o usa la rotellina per ingrandire e trascina per spostarti; la mini mappa mostra dove sei.", "Tocca un oggetto quando lo vedi. Viene spuntato dalla lista e cerchiato nell'immagine.", "Un tocco sbagliato aggiunge 5 secondi al tuo tempo. Trova tutto per finire il livello."], "tips": ["Percorri ogni scaffale, bancone e pavimento da sinistra a destra invece di guardare dappertutto insieme.", "Cerca la forma, non il colore: gli oggetti possono essere di qualsiasi colore.", "Un oggetto può stare dietro un altro: se è coperto a metà, di solito si vede la parte alta.", "Bloccato? Tocca Hops: cerchia la zona dove c'è un oggetto e il livello diventa allenamento."], "faq": [["Questo gioco di oggetti nascosti è gratis?", "Sì. Tutti i livelli, l'immagine del giorno e il gioco online sono gratis, senza download."], ["I livelli si ripetono?", "No. Ogni livello nasce in una di 30 scene, con altro disordine e altri oggetti da trovare."], ["Posso giocare con gli amici?", "Sì. Online da 2 a 4 persone cercano nella stessa immagine; chi tocca per primo un oggetto lo prende, e un errore ti blocca per 2 secondi."], ["Come sblocco gli altri stili?", "Il Mercato di adesivi è gratis; la Bottega delle curiosità si apre al livello 10 e i Disegni a matita al 20."]]},
    applegame: {
      intro:
        "Gioca gratis al Gioco delle Mele: trascina un riquadro su mele i cui numeri fanno esattamente 10 e usciranno dalla cassetta. Hai 2 minuti per raccoglierne il più possibile da una cassetta di 170.",
      howTo: [
        "Premi sulla cassetta e trascina per disegnare un riquadro. Conta ogni mela il cui centro è nel riquadro.",
        "Se i numeri nel riquadro fanno esattamente 10, le mele escono e ognuna vale un punto. Qualsiasi altra somma non fa niente.",
        "Un riquadro può contenere due mele o dieci: 1 + 9, 2 + 3 + 5 e 1 + 1 + 2 + 2 + 4 vanno bene. Gli spazi vuoti non contano.",
        "Classica dura 2 minuti. Relax non ha orologio e finisce quando nessun riquadro fa 10. La sfida del giorno è la stessa cassetta per tutti, con mele d'oro che valgono doppio.",
      ],
      tips: [
        "I riquadri grandi con tanti numeri piccoli valgono di più: prendili finché i numeri piccoli sono ancora vicini.",
        "Tieni per dopo le coppie facili (9 + 1, 8 + 2); raramente danno fastidio.",
        "Togliendo mele si aprono vuoti, e un riquadro può scavalcare un vuoto per unire mele lontane.",
        "Tocca Hops per Insegnami: disegna un riquadro che fa 10 e legge la somma.",
      ],
      faq: [
        ["Come si gioca al gioco delle mele?", "Trascina un riquadro sulle mele in modo che i numeri facciano esattamente 10. Quelle mele spariscono e ognuna vale un punto. Fanne più che puoi in 2 minuti."],
        ["Qual è un buon punteggio?", "60 mele valgono una stella, 90 due e 120 tre. Svuotare tutta la cassetta è rarissimo."],
        ["Un riquadro può passare sopra gli spazi vuoti?", "Sì. Si sommano solo le mele ancora dentro, quindi un riquadro può scavalcare i vuoti."],
        ["Posso giocare contro un amico?", "Sì. Sfida un amico online: avete la stessa cassetta e vince chi raccoglie più mele in 2 minuti."],
      ],
    },
    reaction: {
      intro:
        "Misura il tuo tempo di reazione gratis: aspetta che lo schermo passi dal rosso al verde, poi tocca più veloce che puoi. Dopo cinque prove vedi il tuo tempo di reazione medio in millisecondi. La maggior parte delle persone sta tra 200 e 300 ms.",
      howTo: [
        "Tocca per iniziare. Lo schermo diventa rosso: resta fermo e aspetta.",
        "Dopo un'attesa a caso diventa verde. Tocca (o premi un tasto) appena lo vedi.",
        "Se tocchi mentre è ancora rosso, la prova conta come troppo presto. Cinque prove fanno un test e la tua media è il risultato.",
        "Scegli il test all'inizio: Vista (dal rosso al verde), Suono (tocca quando senti un bip) o Mira (tocca un bersaglio che compare in un punto qualsiasi dello schermo).",
      ],
      tips: [
        "Guarda il centro dello schermo, non il dito, e tieni il dito appena sopra il vetro.",
        "Non cercare di indovinare il momento: l'attesa cambia ogni volta e toccare troppo presto ti costa la prova.",
        "Un computer con mouse o tastiera di solito è qualche millisecondo più veloce di un touchscreen.",
        "Per quasi tutti l'udito è più veloce della vista. Prova entrambi e confronta.",
      ],
      faq: [
        ["Qual è un buon tempo di reazione?", "Nel test Vista, sotto i 200 ms è velocissimo, da 200 a 250 ms è veloce e quasi tutti hanno una media tra 250 e 300 ms."],
        ["Perché il mio tempo cambia a ogni prova?", "Contano attenzione, stanchezza e dispositivo. Per questo il test usa la media di cinque prove e non la migliore."],
        ["Il telefono influisce sul risultato?", "Un po'. Schermi e pannelli touch aggiungono qualche millisecondo. Confronta i tempi sullo stesso dispositivo."],
        ["Posso sfidare un amico?", "Sì. Sfida un amico online: ricevete entrambi gli stessi cinque segnali nello stesso momento e vincono i tocchi più veloci."],
      ],
    },
    wordtiles: {
      intro:
        "Gioca gratis a Tessere di Parole: il classico gioco di parole da tavolo in cui formi parole incrociate con sette tessere. Metti le tessere su una sola riga collegata alle parole già sul tabellone, usa le caselle colorate per raddoppiare o triplicare una lettera o l'intera parola, e usa tutte e sette le tessere in un turno per 50 punti in più. Gioca contro Hops in Facile, Normale o Difficile, passa il telefono in due tenendo nascoste le tessere, oppure gioca online da 2 a 4 persone con un link. Ogni parola viene controllata nel dizionario della lingua della pagina, e il sacchetto si mescola una sola volta all'inizio, allo stesso modo per tutti.",
      howTo: [
        "Scegli il livello di Hops, 2 giocatori su un dispositivo o Online, e premi Gioca. Ricevi sette tessere; la prima parola passa sulla stella al centro.",
        "Trascina le tessere dal leggio al tabellone, oppure tocca una tessera e poi una casella. Tocca una tessera posata per riprenderla. Le tessere di un turno vanno su una riga o una colonna, senza spazi.",
        "Il pulsante Gioca mostra quanto vale la mossa. Premilo: ogni parola nuova viene controllata e contata, e il leggio si riempie dal sacchetto.",
        "Bloccato? Cambia qualche tessera (se nel sacchetto ce ne sono almeno sette) o passa. Quando il sacchetto è vuoto e qualcuno usa l'ultima tessera, la partita finisce e vince il punteggio più alto.",
      ],
      tips: [
        "L'azzurro raddoppia la lettera, il blu la triplica, il rosa chiaro raddoppia la parola e il fucsia la triplica. Metti la lettera più preziosa su una casella lettera che forma due parole.",
        "Le parole corte accostate a un'altra valgono doppio: ogni tessera forma anche una piccola parola incrociata.",
        "Tieni il leggio equilibrato: circa tre vocali e quattro consonanti. Cambia presto un leggio pieno di lettere doppie.",
        "Non aprire una casella parola tripla al giocatore dopo di te. Se la mossa ne lascia una a portata, cerca un posto più tranquillo.",
        "Usare tutte e sette le tessere vale 50 punti in più: tieni lettere comuni come A, E e I e punta a una parola di sette lettere.",
      ],
      faq: [
        ["Come si gioca a Tessere di Parole?", "A turno, forma parole su un tabellone di 15 × 15 con le sette tessere del tuo leggio. Le tessere vanno su una riga collegata alle parole già posate, la prima parola passa sulla stella e ogni parola deve essere nel dizionario. Le caselle colorate moltiplicano i punti, vince il punteggio più alto."],
        ["A cosa serve il jolly?", "Nel sacchetto ce ne sono due. Il jolly diventa la lettera che scegli quando lo posi, ma vale 0 punti."],
        ["Quando finisce la partita?", "Quando il sacchetto è vuoto e qualcuno usa l'ultima tessera: guadagna i punti rimasti sui leggii degli altri, che li perdono. Finisce anche dopo sei turni di fila senza punti."],
        ["Quali parole valgono?", "Quelle dell'elenco di parole della lingua della pagina: parole comuni e le loro forme abituali, di almeno due lettere. Niente nomi propri, abbreviazioni o parolacce."],
        ["Posso giocare online con gli amici?", "Sì. Premi Online sulla carta iniziale per creare un tavolo e condividere il link, oppure usa la partita rapida. Da 2 a 4 persone, 90 secondi a turno; se il tempo scade passi, e Hops occupa i posti vuoti."],
        ["È gratis?", "Sì, gratis su telefono e computer, senza account né download."],
      ],
    },
    wordchain: {
      intro:
        "Gioca gratis alla catena di parole: di' una parola che inizia con l'ultima lettera della precedente, senza ripetere e entro 15 secondi. Sfida Hops in Facile, Normale o Difficile, passa il telefono tra 2 e 4 giocatori o prova la sfida del giorno: la stessa parola iniziale per tutti e 60 secondi per la catena più lunga.",
      howTo: [
        "Scegli il livello di Hops, o il numero di giocatori sullo stesso dispositivo, e premi Gioca.",
        "Scrivi una parola che inizia con la lettera in rosso alla fine dell'ultima parola e premi Invio.",
        "Hops (o il giocatore successivo) risponde con una parola che inizia con la tua ultima lettera, e così via.",
        "Se finisce il tempo, ti arrendi o lasci l'altro senza parole, la catena finisce. Le parole lunghe valgono sigilli più grandi.",
      ],
      tips: [
        "Finisci su lettere con cui iniziano poche parole, come z o q. Anche Hops ha solo 15 secondi.",
        "Tieni pronte alcune parole sicure per le lettere comuni come a e o, così non resti mai bloccato.",
        "Le parole lunghe valgono di più, ma una corta che finisce con una lettera difficile può vincere la partita.",
        "In Difficile Hops può giocare parole trappola a cui non segue quasi nulla. Pensa a dove lo lascia la tua parola.",
      ],
      faq: [
        ["Quali parole valgono?", "Le parole del dizionario del gioco con almeno tre lettere. Nomi e ripetizioni non contano."],
        ["Contano gli accenti?", "No. à conta come a, quindi dopo «città» vale una parola che inizia con a."],
        ["Cos'è una parola trappola?", "Una parola a cui nessuna parola del dizionario può seguire. In Facile e Normale viene rifiutata perché il gioco resti giusto; in Difficile si può giocare."],
        ["C'è una sfida del giorno?", "Sì. Ogni giorno tutti hanno la stessa parola iniziale e tu concateni da solo per 60 secondi. I tuoi punti vanno nella classifica del giorno."],
        ["Posso giocare a catena di parole online con gli amici?", "Sì. Tocca Online sulla scheda iniziale per aprire un tavolo e mandare il link agli amici, oppure usa Partita veloce per giocare con qualcuno che gioca nella tua lingua. Da 2 a 4 persone giocano a turno; se finisci il tempo o ti arrendi sei fuori, e vince l’ultimo rimasto. Hops prende i posti liberi."],
      ],
    },
    arrowwords: {
      intro:
        "Gioca gratis alle parole a frecce online: le definizioni stanno dentro lo schema, e ogni casella di definizione indica con una freccia la parola che definisce, in orizzontale o in verticale. Scegli Facile, Medio o Difficile (schemi da 9, 11 e 13 caselle), gioca lo schema del giorno, uguale per tutti, o sfida un amico a riempire per primo lo stesso schema. Senza account e senza download, su telefono e computer.",
      howTo: [
        "Tocca una casella blu (una definizione) o una casella bianca per scegliere una parola. La freccia mostra dove inizia la parola e in che direzione va: → orizzontale, ↓ verticale.",
        "Scrivi la risposta con la tastiera. Le caselle della parola diventano gialle e il cursore avanza da solo dopo ogni lettera.",
        "Tocca di nuovo la stessa casella, o premi Spazio, per passare dalla parola orizzontale alla verticale che si incrociano lì. Tab passa alla parola successiva.",
        "Riempi tutte le caselle. Quando lo schema è pieno il gioco lo controlla: le lettere sbagliate sono barrate in rosso, e uno schema senza errori è risolto.",
      ],
      tips: [
        "Comincia dalle parole corte: le risposte di due o tre lettere danno lettere alle parole lunghe che le incrociano.",
        "Si scrive senza accenti: CITTÀ diventa CITTA.",
        "Al computer, Controlla barra le lettere sbagliate senza svelare niente.",
        "Ancora bloccato? Tocca il viso di Hops e scriverà una lettera giusta. Lo schema conta allora come allenamento.",
      ],
      faq: [
        ["Come si gioca alle parole a frecce?", "Scegli una definizione, segui la freccia e scrivi la parola nelle caselle che indica. Le parole si incrociano come in un cruciverba, quindi ogni risposta aiuta con le altre."],
        ["È gratis?", "Sì. Tutti gli schemi sono gratis, senza account e senza download, su telefono e computer."],
        ["C'è uno schema nuovo ogni giorno?", "Sì. Ogni giorno tutti ricevono lo stesso schema 9 × 9. Hai un tentativo, e finirlo tiene viva la tua serie."],
        ["Come funziona la sfida?", "Scegli Sfida, manda il link o usa la partita veloce. Ricevete lo stesso schema nello stesso momento e vince chi lo riempie per primo senza errori."],
      ],
    },
    guessfootballer: {
      intro:
        "Gioca gratis a Indovina il Calciatore: ogni giorno un giocatore misterioso aspetta in una scheda dell'osservatore e hai 8 tentativi per trovarlo. Ogni nome che provi dà cinque indizi: paese, campionato, club, ruolo e anno di nascita. Verde è uguale, arancione è vicino e le frecce dicono se è più giovane o più vecchio. Un giocatore nuovo ogni giorno per tutti, la modalità illimitata per continuare, e GIOCA UNA PARTITA ti mette contro un avversario che cerca lo stesso giocatore: vince chi usa meno tentativi.",
      howTo: [
        "Scrivi il nome di un calciatore e sceglilo dall'elenco. Ci sono solo giocatori dei club di Premier League, LaLiga, Serie A, Bundesliga e Ligue 1.",
        "Leggi le cinque caselle. Verde con ✓ è giusto. Arancione è vicino: stessa confederazione, nato entro 2 anni o un club in cui ha giocato.",
        "La casella dell'anno ha una freccia: in su è nato dopo, in giù prima.",
        "Hai 8 tentativi. Hops ti dà due indizi al giorno: prima il numero di maglia, poi l'iniziale del nome sulla maglia.",
      ],
      tips: [
        "Inizia con un giocatore famoso di un grande campionato: un tentativo può darti campionato, ruolo ed età.",
        "Quando il campionato è verde, prova giocatori di club diversi di quel campionato e guarda la casella del club: arancione vuol dire che ci ha giocato.",
        "Il ruolo è giusto o sbagliato: scegli tentativi che verifichino anche il ruolo in dubbio.",
        "In partita il tempo conta solo a parità di tentativi: pensa prima di ogni nome.",
      ],
      faq: [
        ["Come si gioca a Indovina il Calciatore?", "Scrivi un calciatore dei cinque grandi campionati europei e il gioco mostra quanto è vicino al misterioso: paese, campionato, club, ruolo e anno di nascita. Trovalo in 8 tentativi."],
        ["Da dove viene l'elenco dei giocatori?", "Da Wikidata, la base di conoscenza libera: oltre 2.000 giocatori con un club attuale nei cinque grandi campionati."],
        ["È gratis?", "Sì, su telefono e computer, senza download. GIOCA UNA PARTITA trova un avversario in pochi secondi."],
      ],
    },
    footballbingo: {
      intro:
        "Gioca gratis al Bingo del Calcio: ogni 7 secondi esce una figurina di un calciatore e tu la attacchi su una pagina d'album di 16 caselle. Ogni casella chiede qualcosa: una squadra in cui ha giocato, il suo paese, il campionato in cui gioca ora, il ruolo, il decennio di nascita o un trofeo come i Mondiali o la Champions. Completa la pagina prima di perdere le 3 vite. Ogni giorno c'è una pagina nuova per tutti, e GIOCA UNA PARTITA ti mette contro un avversario con la stessa pagina e lo stesso pacchetto.",
      howTo: [
        "Apri il pacchetto. Il tabellone LED mostra la figurina chiamata, il suo cronometro di 7 secondi e quante delle 24 figurine sono uscite.",
        "Trascina la figurina in una casella giusta o tocca la casella. Una squadra vale se ci gioca ora o ci ha giocato; il campionato è quello attuale.",
        "Una casella sbagliata strappa una delle 3 vite. Troppo lento e la figurina torna in fondo al pacchetto; la seconda volta sparisce.",
        "Due cambi rimandano subito indietro una figurina. Ogni figurina giusta di fila alza la serie fino a x5.",
      ],
      tips: [
        "Riempi prima le caselle difficili: una squadra piccola o un trofeo vanno bene per pochi giocatori.",
        "Ogni casella ha almeno un giocatore suo nel pacchetto.",
        "Una casella sbagliata non ferma il cronometro: nel dubbio, un cambio costa meno di una vita.",
      ],
      faq: [
        ["Come si gioca al bingo del calcio?", "Ogni 7 secondi esce un calciatore e lo attacchi in una casella giusta: squadra, paese, campionato, ruolo, decennio o trofeo. Riempi le 16 caselle prima di perdere 3 vite."],
        ["C'è un bingo nuovo ogni giorno?", "Sì. La pagina del giorno è uguale per tutti e hai un tentativo."],
      ],
    },
    goalkeeper: {
      intro:
        "Gioca gratis a Portiere online: sei tra i pali sotto i riflettori in una notte di pioggia e una fila di tiratori ti calcia contro, uno dopo l'altro. Ognuno prende la rincorsa a modo suo e la rincorsa è il tuo indizio migliore: una rincorsa lunga vuol dire potenza, una lenta un tiro piazzato o un cucchiaio, una rincorsa di sbieco fa girare il pallone verso l'esterno. Tuffati, blocca, raccogli un pallone rasoterra o devia sul palo un tiro all'incrocio. Tre gol e la tua partita finisce. GIOCA ti trova un avversario che difende la porta contro gli stessi identici tiri: vince chi para di più.",
      howTo: [
        "Sul telefono, tienilo in orizzontale e scorri dal portiere verso dove va il pallone: più lungo il gesto, più si allunga. Un tocco breve lo fa restare grande per un tiro centrale.",
        "Sul computer, premi le frecce o W A S D (due insieme per un angolo, per esempio su e sinistra), fai clic sul punto della porta da coprire o premi Spazio per farti grande.",
        "Puoi decidere prima del tiro: sceglie il lato e parte nel momento in cui il tiratore calcia. Se aspetti il tiro parte subito, un po' più veloce quando il pallone è già vicino, ma solo fino a un certo punto.",
        "Due guanti sul pallone lo trattengono: presa, presa in tuffo o pallone basso raccolto. Un guanto solo o la punta delle dita lo respingono. Deviare oltre il palo o sopra la traversa resta una parata.",
        "Ogni parata vale 100 punti; un pallone trattenuto ne aggiunge 30, una parata con la punta delle dita 50 e una all'incrocio 50. Le parate di fila alzano il moltiplicatore della serie fino a cinque volte.",
      ],
      tips: [
        "Guarda i fianchi del tiratore negli ultimi passi. Quasi sempre indicano dove va il pallone, ma quelli del Furbo mentono: contro di lui aspetta il tiro.",
        "I tiri rasoterra vicino al palo sono i più difficili da raggiungere. Contro il Bomber d'area scendi presto, non tardi.",
        "I tiri da lontano ballano e scendono alla fine. Non tuffarti appena vedi il pallone: dagli un attimo.",
        "Un pallone che non puoi trattenere è meglio respingerlo di lato che rimetterlo in mezzo. Mira il tuffo un po' all'esterno della traiettoria.",
        "La Parata del giorno ha quindici tiri, uguali per tutti. Hops può segnare dove ogni tiro supera la linea, ma allora la tua partita conta come allenamento.",
      ],
      faq: [
        ["Come si gioca al gioco del portiere?", "Scorri (sul telefono) o usa le frecce o un clic (sul computer) per tuffarti verso dove va il tiro, e tocca o premi Spazio per farti grande. Para quanti più tiri di fila puoi; tre gol chiudono la partita."],
        ["C'è una nuova sfida da portiere ogni giorno?", "Sì. La Parata del giorno dà a tutti gli stessi quindici tiri, una volta al giorno, e i tuoi punti vanno nella classifica del giorno."],
        ["Contro chi gioco?", "GIOCA ti trova un avversario che affronta esattamente gli stessi tiri; vince chi fa più parate e il risultato conta nella classifica online. Gioca con un amico ti dà un codice da mandare a qualcuno che conosci."],
        ["È gratis?", "Sì. Portiere è gratis su telefono e computer, senza download e senza registrazione per giocare."],
      ],
    },
    footballquiz: {
      intro:
        "Gioca gratis al Quiz Calcio: una serie di rigori in cui ogni tiro è una domanda sui calciatori. Le quattro risposte sono nei quattro angoli della porta; quella giusta è gol, una sbagliata la para il portiere. Le domande riguardano squadre, nazionali, campionati, ruoli, età, rose e vincitori dei Mondiali o della Champions. Tira i dieci rigori di oggi o gioca una partita: cinque tiri a testa, poi ad oltranza.",
      howTo: [
        "Leggi la domanda e tocca la risposta nell'angolo in cui vuoi tirare. Al computer puoi premere anche da 1 a 4.",
        "Hai 8 secondi a tiro. Giusta è gol, sbagliata o nessuna è parata.",
        "In partita tirate a turno. Sul tiro dell'avversario, rispondi giusto prima di lui e lo pari.",
        "Dopo cinque tiri vince chi segna di più; in parità, ad oltranza.",
      ],
      tips: [
        "Le domande sulle squadre contano tutte quelle in cui ha giocato.",
        "Il campionato è quello in cui gioca adesso.",
        "Sul tiro dell'avversario conta la velocità.",
      ],
      faq: [
        ["Come funzionano i rigori del quiz?", "Ogni rigore è una domanda con quattro risposte negli angoli. Giusta è gol, sbagliata è parata."],
        ["C'è un quiz nuovo ogni giorno?", "Sì, dieci rigori uguali per tutti, un tentativo al giorno."],
      ],
    },
    gkquiz: {
      intro:
        "Gioca gratis al quiz di cultura generale: dieci domande al giorno di scienza, storia, geografia, arte e libri, sport, natura, cibo e spazio. Ogni domanda ha quattro risposte e 15 secondi; una risposta giusta vale 100 punti e fino a 50 in più per la velocità, e dopo ognuna compare una curiosità. Il quiz di oggi è uguale per tutti e cambia a mezzanotte, i round di allenamento sono sempre aperti e GIOCA UNA PARTITA ti mette contro un avversario sulle stesse dieci domande.",
      howTo: [
        "Leggi la domanda e tocca una delle quattro risposte prima che scada il tempo. Al computer puoi anche premere da 1 a 4.",
        "Una risposta giusta vale 100 punti e fino a 50 in più per la velocità. Sbagliare o non rispondere non dà punti.",
        "Dopo ogni risposta, quella giusta diventa verde e compare una curiosità. Tocca Avanti per la domanda dopo.",
        "Una volta al giorno Hops può togliere due risposte sbagliate nel quiz di oggi o in un allenamento. Una risposta giusta con il suo aiuto vale la metà.",
      ],
      tips: [
        "Rispondi appena sei sicuro: il bonus velocità cala ogni secondo e su dieci domande si sente.",
        "Leggi tutte e quattro le risposte prima di toccare. Quelle sbagliate sembrano giuste, come un paese vicino o un pittore della stessa epoca.",
        "Tieni l'aiuto di Hops per un tema difficile: ce l'hai una sola volta al giorno.",
        "L'indice al computer (o la carta finale sul telefono) mostra in quali temi hai indovinato. Allenati su quelli sbagliati.",
      ],
      faq: [
        ["Come funziona il quiz di cultura generale?", "Ogni giorno ci sono dieci domande da otto temi, con quattro risposte e 15 secondi per scegliere. Una risposta giusta vale 100 punti più fino a 50 per la velocità, quindi il massimo è 1.500."],
        ["C'è un quiz nuovo ogni giorno?", "Sì. Le dieci domande di oggi sono uguali per tutti e cambiano a mezzanotte. Le 200 domande passano in un ordine nuovo a ogni giro, quindi non ne rivedrai una per settimane."],
        ["Posso giocare con un amico?", "Sì. Gioca con un amico ti dà un codice e un link; avrete le stesse dieci domande, anche in lingue diverse, e vince chi fa più punti."],
        ["Chi scrive le domande?", "Sono scritte per GameLake e controllate su opere di consultazione, con una curiosità per ogni risposta. Ogni domanda esiste in tutte le dodici lingue del sito."],
      ],
    },
    footballgrid: {
      intro:
        "Gioca gratis a Football Grid: un tris del calcio in cui ogni casella è una domanda. Ogni riga e ogni colonna è un paese, un club o un'impresa come vincere il Mondiale, e devi trovare un calciatore che vada bene per entrambe. Ogni giorno esce una griglia nuova per tutti, più le risposte sono rare più il punteggio è alto, e GIOCA UNA PARTITA ti mette contro un avversario in un 1 contro 1 dove vince chi fa tris.",
      howTo: [
        "Tocca una casella vuota. Gli stemmi in cima alla colonna e all'inizio della riga dicono cosa serve: un club nei colori della maglia, la bandiera di un paese o un trofeo.",
        "Scrivi un nome e sceglilo dalla lista. Vale se ha giocato nel club (in qualsiasi momento della carriera), rappresenta il paese o ha vinto il trofeo.",
        "La griglia del giorno dà dodici tentativi per nove caselle: un nome sbagliato costa un tentativo e ogni giocatore si usa una volta sola.",
        "GIOCA UNA PARTITA trova un avversario. Giocate a turno: tocca una casella libera e nomina un giocatore per prenderla. Un nome sbagliato o 20 secondi di silenzio passano il turno, e vince chi fa tris (o ha più caselle).",
      ],
      tips: [
        "Parti dalla casella che conosci meglio. Ogni casella riempita apre la griglia e ti lascia tentativi per quelle difficili.",
        "Pensa ai giocatori che hanno cambiato tante squadre: un attaccante giramondo può andare bene per due club insieme.",
        "La rarità è la quota di giocatori che ha scelto lo stesso nome. Un campione famoso è sicuro; uno dimenticato vale di più.",
        "In partita la casella centrale sta su quattro linee: prendila presto e blocca quella che serve all'avversario prima di cercare la tua.",
      ],
      faq: [
        ["Come si gioca al tris del calcio?", "Ogni casella sta dove si incrociano una riga e una colonna. Nomina un calciatore che vada bene per entrambe, per esempio un brasiliano che ha giocato nel Real Madrid. Nella griglia del giorno riempi le nove caselle; in partita due giocatori si alternano e vince il tris."],
        ["Da dove arriva la lista dei giocatori?", "Da Wikidata e dalle liste dei campioni del Mondiale e della Champions di Wikipedia: oltre 23.000 calciatori passati dai 48 club più grandi."],
        ["Cosa vuol dire la percentuale?", "Mostra quanti giocatori di oggi hanno scelto quel calciatore per quella casella. Il 5% o meno è raro, e la tua rarità somma tutte le caselle (100 per una mancata): più è bassa, meglio è."],
        ["È gratis, e chi è il mio avversario?", "È gratis su telefono e computer, senza download. GIOCA UNA PARTITA ti trova un avversario in pochi secondi e Gioca con un amico ti dà un codice da mandare."],
      ],
    },
    colorlines: {
      intro:
        "Gioca gratis a Linee di colori: sposta palline di vetro su un tabellone 9 × 9 e metti in fila cinque o più palline dello stesso colore in riga, colonna o diagonale per toglierle e fare punti. Ogni mossa che non toglie niente fa entrare tre palline nuove, e il tabellone si riempie piano piano. Scegli Facile, Normale o Difficile, gioca il tabellone del giorno o sfida un amico in 75 mosse con le stesse palline.",
      howTo: [
        "Tocca una pallina per sollevarla, poi una casella vuota. Ci arriva solo se c'è una strada di caselle vuote (su, giù, sinistra o destra).",
        "Metti in fila cinque o più palline dello stesso colore in riga, colonna o diagonale: spariscono e fanno punti.",
        "Se la mossa non toglie niente, le tre palline in arrivo cadono su caselle vuote a caso.",
        "La partita finisce quando il tabellone è pieno. Facile ha cinque colori, Normale sei e Difficile sette.",
      ],
      tips: [
        "Tieni libero il centro: le palline negli angoli si muovono male.",
        "Prepara due o tre linee insieme, a una o due palline dalla fine.",
        "Guarda le tre in arrivo prima di muovere e lascia spazio al colore che arriva.",
        "Bloccato? Tocca la faccia di Hops: ti mostra una buona mossa, ma la partita conta come allenamento.",
      ],
      faq: [
        ["Come si gioca a Linee di colori?", "A ogni turno sposti una pallina in una casella vuota che può raggiungere. Cinque o più dello stesso colore in linea spariscono e fanno punti. Se non togli niente entrano tre palline; la partita finisce col tabellone pieno."],
        ["Quanti punti vale una linea?", "Cinque palline valgono 10 punti, sei 12, sette 16, otto 22 e nove 30."],
        ["È gratis?", "Sì, gratis su telefono e computer, senza account e senza download."],
        ["Come funziona la sfida?", "Tu e un amico ricevete le stesse palline negli stessi posti. Ognuno gioca 75 mosse e vince chi fa più punti."],
      ],
    },
    colorbynumber: {
      intro:
        "Gioca gratis a colorare con i numeri: scegli un colore, colora ogni casella con il suo numero e guarda apparire il disegno. 25 disegni creati per GameLake in tre misure, un disegno nuovo ogni giorno e una modalità per colorare lo stesso disegno con un massimo di quattro amici.",
      howTo: [
        "Scegli una misura nella scheda iniziale (20, 32 o 48 caselle per lato) e un disegno dalla galleria, oppure premi Inizia a colorare.",
        "Tocca un colore. Le sue caselle si illuminano di una tinta tenue così le trovi subito.",
        "Tocca una casella con quel numero per colorarla, oppure trascina su tutta una zona. Prendono il colore solo le caselle con il numero giusto.",
        "Quando un colore è finito, viene scelto il successivo. Colora tutte le caselle per finire il disegno.",
      ],
      tips: [
        "Trascina lungo le righe: un solo gesto colora tutte le caselle giuste sotto il dito e salta le altre.",
        "Pizzica, usa la rotella o i tasti + e - per ingrandire i disegni grandi da 48 × 48; i tasti da 1 a 9 scelgono i colori.",
        "Ti mancano le ultime caselle? Tocca Hops: ti indica la più vicina e la porta in vista.",
        "I progressi restano salvati su ogni disegno, quindi puoi lasciarne uno a metà e tornarci dopo.",
      ],
      faq: [
        ["Come funziona colorare con i numeri?", "Ogni casella del disegno ha un numero e ogni numero è un colore della lista. Scegli un colore, colora tutte le sue caselle e il disegno appare man mano che i colori si riempiono."],
        ["È gratis?", "Sì. Tutti i disegni e tutte le misure sono gratuiti, senza account né download, su telefono o computer."],
        ["Posso colorare con gli amici?", "Sì. Scegli Colorare insieme, manda il link e fino a quattro persone colorano lo stesso disegno insieme, ognuna con il suo pennello e un cursore che gli altri vedono. Nei posti vuoti colora Hops."],
        ["C'è un disegno del giorno?", "Sì. Ogni giorno tutti ricevono lo stesso disegno in misura Normale. Finiscilo per tenere viva la tua serie giornaliera."],
      ],
    },
    stop: {
      intro:
        "Gioca a Nomi Cose Città online gratis: una lettera, otto categorie e una sfida a riempirle tutte. Scrivi un paese, una città, un animale e altro che iniziano con la lettera, poi premi STOP prima degli altri. Contro Hops in Facile, Normale o Difficile, con la lettera del giorno o online con 2-8 amici.",
      howTo: [
        "Scegli il livello di Hops e premi Gioca. Sulla tessera dorata compare una lettera.",
        "Scrivi una risposta per categoria che inizi con quella lettera. La spunta verde indica che l'inizio è giusto.",
        "Quando le hai tutte e otto, premi STOP. Gli altri hanno tre secondi per finire la parola.",
        "Poi si confrontano: una risposta che nessun altro ha vale 10, una uguale 5, una vuota o sbagliata 0. Una partita dura cinque lettere.",
      ],
      tips: [
        "Riempi prima le categorie facili (nomi, paesi, animali) e torna poi a quelle difficili.",
        "Le risposte originali valgono il doppio: Malta batte Messico se tutti scrivono Messico.",
        "Tieni d'occhio gli altri: se qualcuno sta per finire, meglio scrivere qualcosa in ogni riga che cercare la parola perfetta.",
        "Colori e cose di casa sono pochi per certe lettere. Le sfumature contano: magenta, malva, senape.",
      ],
      faq: [
        ["Come si gioca a Nomi Cose Città?", "Si estrae una lettera e ognuno scrive una parola per categoria che inizi con quella: nome, cosa, città, animale… Chi le riempie tutte per primo dice STOP, e le risposte uniche valgono di più."],
        ["Ci sono le categorie classiche?", "Ogni lettera usa otto categorie su dieci: paese, città, animale, frutta o verdura, nome, mestiere, cibo, vestito, cosa di casa e colore."],
        ["E se la mia risposta non viene accettata?", "Hops controlla le risposte nel suo taccuino. Se la tua esiste ma non c'è, tocca Vale: conta, e la partita diventa allenamento così la classifica resta giusta."],
        ["Si può giocare online con gli amici?", "Sì. Tocca Online nella schermata iniziale e manda il link. Da 2 a 8 persone ricevono la stessa lettera, nessuno vede le parole degli altri fino alla fine e chiunque può contestare una risposta. Hops occupa i posti liberi."],
        ["C'è una sfida del giorno?", "Sì. Ogni giorno tutti hanno la stessa lettera e le stesse categorie, con 90 secondi per riempirle. I tuoi punti vanno nella classifica del giorno."],
      ],
    },
    yutnori: {
      intro:
        "Gioca gratis a Yut Nori online, il gioco da tavolo coreano del Capodanno lunare (Seollal). Lancia quattro bastoncini di legno, muovi le tue quattro pedine sul tabellone da 29 caselle e portale tutte a casa prima degli altri. Sfida Hops in Facile, Normale o Difficile, gioca a turno in 2–4 sullo stesso dispositivo o con gli amici online.",
      howTo: [
        "Premi Lancia i bastoncini. Le facce piatte verso l'alto danno la mossa: Do 1, Gae 2, Geol 3, Yut 4 (tutte e quattro) e Mo 5 (nessuna). Se cade piatto solo il bastoncino segnato è Back-do: una casella indietro.",
        "Yut e Mo fanno rilanciare, quindi un turno può accumulare più lanci. Usali nell'ordine che vuoi: scegli il lancio, poi tocca la pedina. Sul telefono il primo tocco mostra dove arriva, il secondo la muove.",
        "Finisci su una pedina avversaria per rimandarla alla partenza e rilancia. Finisci su una tua per impilarle: da lì si muovono insieme.",
        "Fermati esattamente su un angolo e quella pedina prenderà la scorciatoia dal centro. Supera l'angolo di partenza e la pedina è a casa. Vince chi porta a casa per primo le quattro pedine.",
      ],
      tips: [
        "Fermarsi sul primo angolo (5 caselle) è il lancio migliore: la diagonale dal centro accorcia il giro da 20 caselle a 11.",
        "Le pile sono veloci ma rischiose: una cattura rimanda indietro tutte le pedine della pila.",
        "Tieni Back-do per una pedina appena oltre la partenza: una casella indietro la mette sull'angolo di partenza, a un passo da casa.",
        "Con più lanci accumulati, usa quello grande per arrivare a un angolo e quelli piccoli per catturare.",
      ],
      faq: [
        ["Quante pedine ha ogni giocatore?", "Quattro. Aspettano accanto al tabellone finché un lancio non le fa entrare."],
        ["Cos'è Back-do?", "Quando cade piatto solo il bastoncino segnato: una pedina torna indietro di una casella. Senza pedine sul tabellone non succede nulla."],
        ["Posso giocare con gli amici?", "Sì. Fino a quattro giocatori a turno su un dispositivo, oppure online: invita gli amici o usa la partita veloce, e Hops occupa i posti liberi."],
        ["È giusto?", "Ogni lancio è casuale. Online i bastoncini li lancia il tavolo, quindi nessuno può scegliere il proprio lancio."],
      ],
    },
    shogi: {
      intro:
        "Gioca gratis a shogi online, gli scacchi giapponesi. Ogni giocatore ha un re, due ori, due argenti, due cavalli, due lance, una torre, un alfiere e nove pedoni su una scacchiera 9 per 9. La differenza: i pezzi catturati cambiano schieramento e si possono paracadutare di nuovo. Gioca contro Hops a Facile, Normale o Difficile, in due su un dispositivo o online con un amico.",
      howTo: [
        "Scegli il livello di Hops e premi Gioca. Sei sente (▲) e muovi per primo dal basso.",
        "Tocca un tuo pezzo: le case verdi mostrano dove può andare. Toccane una per muovere.",
        "I pezzi catturati vanno sul tuo supporto (komadai). Al tuo turno toccane uno e poi una casa vuota per paracadutarlo.",
        "Quando un pezzo entra, si muove o esce dalle ultime tre righe può promuovere: la scacchiera te lo chiede. Pedoni, lance e cavalli che resterebbero senza mosse devono promuovere.",
        "Dai scacco matto al re per vincere. Non puoi lasciare il re sotto scacco, avere due pedoni non promossi sulla stessa colonna né dare matto paracadutando un pedone.",
      ],
      tips: [
        "Costruisci un castello: porta il re su un lato dietro ori e argenti prima di attaccare.",
        "Torre e alfiere sono i pezzi più forti; promossi diventano drago e cavallo drago, che muovono anche di una casa in ogni direzione.",
        "Un pezzo in mano spesso vale più di uno sulla scacchiera: lo paracaduti proprio dove fa male.",
        "Usa il Suggerimento mentre impari: Hops mostra una buona mossa e spiega perché. Annulla toglie la tua ultima mossa.",
      ],
      faq: [
        ["In cosa lo shogi è diverso dagli scacchi?", "I pezzi catturati tornano come tuoi, quasi tutti promuovono nelle ultime tre righe e non c'è arrocco né stallo: chi non ha mosse legali perde."],
        ["A cosa serve la promozione?", "Pedone, lancia, cavallo e argento promossi si muovono come l'oro. La torre aggiunge un passo in diagonale (drago), l'alfiere un passo dritto (cavallo drago). Oro e re non promuovono."],
        ["Che cos'è il nifu?", "Non puoi avere due tuoi pedoni non promossi sulla stessa colonna, quindi non puoi paracadutare un pedone dove ne hai già uno."],
        ["E se la posizione si ripete?", "Quattro volte la stessa posizione è sennichite, patta, salvo che un giocatore abbia dato scacco a ogni mossa: allora perde lui."],
      ],
    },
    go: {
      intro:
        "Gioca gratis a Go online, l'antico gioco del territorio. Due giocatori posano a turno pietre nere e bianche sulle intersezioni; le pietre non si muovono mai, ma un gruppo senza punti vuoti accanto viene catturato. Vince chi circonda più goban. Gioca su 9×9, 13×13 o 19×19 contro Hops a livello Facile, Normale o Difficile, in due su un dispositivo o con un amico online.",
      howTo: [
        "Scegli la dimensione del goban e il livello di Hops, poi premi Gioca. Hai il Nero e inizi tu.",
        "Tocca un'intersezione per posare una pietra (sul telefono il primo tocco la mostra e il secondo la posa).",
        "I punti vuoti accanto a un gruppo sono le sue libertà. Occupa l'ultima e il gruppo è catturato: le pietre vanno nella tua ciotola come prigionieri.",
        "Non puoi giocare una pietra senza libertà a meno che non catturi, né ricatturare subito una pietra singola (ko): gioca prima altrove.",
        "Quando non resta niente di grande, passa. Due passaggi di fila chiudono la partita: contano territorio e prigionieri, e il Bianco riceve 6,5 punti di komi perché gioca per secondo.",
      ],
      tips: [
        "Inizia dagli angoli, poi dai bordi: lì le pietre fanno territorio con meno fatica.",
        "Tieni uniti i tuoi gruppi e lascia a ciascuno spazio per due occhi separati: un gruppo con due occhi non può mai essere catturato.",
        "Prima di attaccare, conta le libertà. Chi ne ha di più di solito vince la corsa alla cattura.",
        "Usa il Suggerimento mentre impari: Hops segna un buon punto e ti dice perché. Annulla toglie la tua ultima mossa. Comincia dal 9×9.",
      ],
      faq: [
        ["Come si vince a Go?", "Con più punti alla fine: i punti vuoti circondati dalle tue pietre (territorio) più le pietre catturate. Il Bianco aggiunge 6,5 di komi, quindi non ci sono pareggi."],
        ["Cos'è il ko?", "Quando una pietra singola ne cattura una sola e potrebbe essere ricatturata subito, l'avversario deve prima giocare altrove. Così la partita non si ripete all'infinito."],
        ["Con quale goban comincio?", "Il 9×9 dura una decina di minuti e insegna le regole in fretta. Il 13×13 è il passo successivo e il 19×19 è il goban intero dei tornei."],
        ["Come si contano le pietre morte?", "Quando entrambi passano, GameLake conta il goban per te: le pietre che non possono scappare vengono tolte come prigionieri e i loro punti contano come territorio. La schermata finale mostra il territorio di ciascuno."],
      ],
    },
    janggi: {
      intro:
        "Gioca gratis a Janggi online, gli scacchi coreani. Ogni schieramento ha un generale in un palazzo, due guardie, due elefanti, due cavalli, due carri, due cannoni e cinque soldati su una scacchiera di 9 per 10 punti. Intrappola il generale avversario prima che cada il tuo. Sfida Hops in Facile, Normale o Difficile, gioca in due sullo stesso dispositivo o con un amico online.",
      howTo: [
        "Scegli il livello di Hops e il tuo schieramento (da che lato partono cavalli ed elefanti), poi premi Gioca. Inizia il verde (Cho).",
        "Tocca un tuo pezzo: i punti mostrano dove può andare e un anello segna cosa puoi catturare. Tocca un punto per muovere.",
        "Generale e guardie restano nel palazzo e si muovono di un punto lungo le sue linee, diagonali comprese. Il carro va in linea retta quanto vuole. Il cannone deve saltare esattamente un pezzo, mai un altro cannone.",
        "Il cavallo fa un passo dritto e uno in diagonale; l'elefante uno dritto e due in diagonale. Un pezzo lungo la strada li blocca. I soldati vanno avanti o di lato.",
        "Vince lo scacco matto. Se non sei sotto scacco puoi passare. Se i generali si guardano su una colonna libera, la mossa seguente deve romperlo, altrimenti si decide ai punti.",
      ],
      tips: [
        "I carri sono i tuoi pezzi più forti: apri presto le loro colonne e portali al centro.",
        "Il cannone ha bisogno di uno schermo. Tieni un pezzo davanti per attaccare e togli lo schermo quando un cannone avversario ti punta.",
        "Guarda le diagonali del palazzo: carri, cannoni e soldati entrano da lì.",
        "Scambia pezzi quando sei avanti ai punti; il rosso (Han) parte con 1,5 punti in più perché muove per secondo.",
      ],
      faq: [
        ["Il Janggi è come gli scacchi cinesi?", "Hanno un antenato comune e quasi gli stessi pezzi, ma nel Janggi non c'è il fiume, il cannone salta sempre per muoversi, gli elefanti vanno più lontano e il generale parte al centro del palazzo."],
        ["Quanto valgono i pezzi?", "Carro 13, cannone 7, cavallo 5, elefante 3, guardia 3, soldato 2. Il rosso aggiunge 1,5 perché muove per secondo, quindi non ci sono pareggi."],
        ["Posso passare il turno?", "Sì, se non sei sotto scacco. Se entrambi passano di seguito, si decide ai punti."],
        ["Cos'è il bikjang?", "Quando i due generali si fronteggiano su una colonna senza niente in mezzo. L'altro schieramento deve romperlo alla mossa seguente; se no, si decide ai punti."],
      ],
    },
    lanternnight: {
      intro:
        "Gioca gratis a Lantern Night: un gioco idle clicker di reazioni a catena, in una città di canali in 3D in una notte di festa. La città comincia al buio, con qualche lanterna di carta su un filo e una lanterna su palo sulla banchina. Tocca una lanterna e il suo bagliore accende tutte le lanterne a portata; queste accendono quelle vicine e la fiamma corre. Ogni lanterna accesa dà luce, e ognuna della catena dà un po' più della precedente, quindi un tocco ben scelto vale più di cento tocchi veloci. Spendi la luce in lanterne, portata e lampionai che continuano mentre sei via. Le catene lunghe mandano lanterne in cielo e, quando il cielo è pieno, la festa passa in un'altra città. Niente da scaricare.",
      howTo: [
        "Premi Gioca e tocca una lanterna. Il suo bagliore accende quelle vicine, che accendono le successive: la lunghezza della catena appare sopra la città.",
        "Apri la scheda Lanterne in basso e compra lanterne di carta. Ognuna va sui fili accanto alle altre, così le catene si allungano. Lanterne su palo, luci del ponte, lanterne sul fiume, lanterne aquilone e la grande lanterna si aprono raccogliendo luce.",
        "Una lanterna accesa brucia qualche secondo, si spegne e si può riaccendere. Una lanterna ancora accesa passa la fiamma ma non dà nulla.",
        "La scheda Città migliora tutte le lanterne: Bagliore lungo arriva più lontano, Carta più chiara moltiplica la luce, Fiamma lenta le tiene accese e Tamburo della festa fa rendere di più le catene lunghe.",
        "La scheda Aiutanti assume lampionai. Accendono una lanterna ogni pochi secondi e continuano a metà velocità fino a otto ore mentre sei via.",
        "Le catene di 40 lanterne o più mandano una lanterna in cielo e rendono un quarto in più. Quando il cielo è pieno, tocca Prossima festa e scegli la città successiva.",
      ],
      tips: [
        "Se due gruppi di lanterne non si collegano, un livello di Bagliore lungo spesso li unisce in un'unica grande catena.",
        "Aspetta che le lanterne si spengano prima di toccare di nuovo: un gruppo acceso non rende nulla.",
        "Assumi presto un lampionaio: anche uno solo tiene viva la città.",
        "Le lanterne aquilone arrivano tre volte più lontano e portano la catena sull'altra riva.",
        "Bloccato? Tocca Hops: Teach me cerchia la lanterna che fa partire la catena più lunga o l'acquisto che si ripaga prima.",
      ],
      faq: [
        ["Cos'è un gioco idle clicker?", "Un gioco in cui cominci toccando e poi spendi ciò che guadagni in cose che continuano a guadagnare da sole, così va avanti anche se non ci sei. In Lantern Night la moneta è la luce."],
        ["Come funzionano le catene?", "Ogni lanterna ha una portata. Una lanterna accesa accende tutte quelle spente a portata, una dopo l'altra, e ognuna rende un po' più della precedente."],
        ["Cosa tengo quando la festa cambia città?", "Un bonus del 50% di luce per ogni festa completata, il libro delle lanterne e i tuoi record. Luce, lanterne e potenziamenti ripartono in una città con un'altra pianta."],
        ["Cos'è il libro delle lanterne?", "Le catene di 20 lanterne o più a volte trovano un disegno. Ce ne sono 30, e ognuno aggiunge il 3% di luce per sempre."],
        ["Continua se chiudo il gioco?", "Sì, se hai lampionai: accendono lanterne a metà velocità fino a otto ore (di più con Notte lunga)."],
        ["Posso giocare contro un amico?", "Sì. Sfida un amico vi dà la stessa città per tre minuti; vince chi raccoglie più luce."],
      ],
    },
    candycounter: {
      intro:
        "Gioca gratis a Candy Counter: un gioco idle clicker in un negozio di dolci. Parti con un banchetto d'angolo e un bancone vuoto. Tocca il bancone per tirare zucchero, spendilo in macchine per dolci che fanno zucchero da sole e fai crescere il banchetto fino a negozietto, negozio di caramelle, pasticceria e infine emporio. Ogni macchina ha il suo gusto, e due macchine vicine fanno una miscela: fragola accanto a limone è limonata rosa, cioccolato accanto a menta è cioccolato alla menta. Trascina le macchine lungo il bancone per trovare tutte le 21 miscele, servi gli ordini, avvia l'ora di punta e poi apri un negozio in una città più grande con stelle di zucchero che restano per sempre. Niente da scaricare, e le macchine continuano a lavorare mentre sei via.",
      howTo: [
        "Premi Gioca e tocca il bancone: ogni tocco tira zucchero. Spazio o Invio sulla tastiera fanno lo stesso.",
        "Apri la scheda Macchine in basso e compra il gancio delle mou. Fa zucchero ogni secondo. Comprarlo di nuovo ne alza il livello; ogni 25 livelli raddoppia.",
        "Ogni fase del negozio ha posto per più macchine: due al banchetto, quattro al negozietto, cinque al negozio di caramelle e sette in pasticceria.",
        "Due macchine vicine fanno una miscela ed entrambe producono di più. Trascina una macchina a sinistra o a destra per cambiare le vicine. Le etichette sul bancone mostrano ogni miscela e quanto moltiplica.",
        "La prima volta che due gusti stanno vicini, la miscela entra nel ricettario: +4% di zucchero per sempre, in tutti i negozi che apri.",
        "Ogni tanto un cliente chiede una miscela. Metti vicini quei due gusti e tocca Servi prima che la barra finisca.",
        "L'ora di punta si carica mentre giochi. Avviala per cinque volte lo zucchero per 30 secondi. All'emporio puoi aprire un negozio in una città più grande e ottenere stelle di zucchero (+50% di zucchero ciascuna, per sempre).",
      ],
      tips: [
        "Metti la tua macchina più grande tra i due gusti che si sposano meglio con lei: ogni macchina conta le miscele su entrambi i lati.",
        "Arancia al cioccolato e cioccolato alla menta sono le miscele più forti. La vaniglia sta bene con quasi tutto.",
        "Prova presto coppie nuove. Ogni miscela del ricettario dà +4% di zucchero per sempre, anche se poi separi le macchine.",
        "Tieni l'ora di punta per subito dopo un grosso acquisto, quando le macchine producono di più.",
        "Gli ordini pagano bene: quando ne arriva uno, sposta una macchina, servi e rimettila a posto se vuoi.",
        "Bloccato? Tocca Hops: Teach me ti mostra quale macchina spostare e dove, quale ordine servire o l'acquisto che si ripaga prima.",
      ],
      faq: [
        ["Che cos'è un gioco idle clicker?", "Un gioco in cui inizi toccando e poi spendi ciò che guadagni in cose che continuano a guadagnare da sole, così va avanti anche quando non ci sei. In Candy Counter la moneta è lo zucchero e quello che costruisci è un negozio di dolci."],
        ["Come funzionano le miscele?", "Ogni macchina ha un gusto. Due macchine vicine sul bancone fanno una miscela ed entrambe producono di più: da ×1,25 per una miscela leggera fino a ×2 per arancia al cioccolato o cioccolato alla menta. Una macchina in mezzo conta le miscele su entrambi i lati."],
        ["Quante miscele ci sono?", "21: tutte le coppie dei sette gusti (fragola, limone, arancia, mirtillo, vaniglia, cioccolato e menta). Il ricettario mostra quelle che hai trovato."],
        ["Che cosa tengo quando apro un nuovo negozio?", "Le stelle di zucchero, il ricettario e i miglioramenti del negozio. Zucchero e macchine ripartono da zero, e il nuovo negozio cresce più in fretta."],
        ["Il gioco va avanti se lo chiudo?", "Sì. Quando torni, le macchine hanno fatto zucchero a metà velocità fino a otto ore (di più con i Sacchi di zucchero)."],
        ["Dove vengono salvati i miei progressi?", "In questo browser ogni pochi secondi, e sul tuo account GameLake se ne hai uno, così puoi continuare da un altro dispositivo."],
        ["Il gioco è uguale per tutti?", "Sì. Prezzi, ordini e ora di punta seguono regole fisse; niente cambia in base a quanto o quanto spesso giochi."],
      ],
    },
    starseed: {
      intro:
        "Gioca gratis a Starseed: un gioco idle clicker in un sistema stellare in 3D dall'aspetto reale. Parti come una piccola nana rossa. Tocca dove vuoi e la tua stella attira polvere di stelle; spendila in mondi che la estraggono da soli e guarda la tua stella crescere fino a stella gialla, stella bianca e gigante blu. Trascina le orbite dei mondi in risonanza perché si moltiplichino a vicenda, tocca la stella quando si allineano per un brillamento ×10, prendi le comete per i bonus e diventa supernova per ripartire da una stella più grande con semi di stella che restano per sempre. I pianeti hanno le vere mappe di Marte, Terra, Saturno, Giove e Nettuno. Niente download, e i tuoi mondi continuano a lavorare mentre non ci sei.",
      howTo: [
        "Premi Gioca e tocca dove vuoi nel sistema: ogni tocco attira polvere di stelle verso la tua stella. Spazio o Invio sulla tastiera fanno lo stesso.",
        "Apri la scheda Mondi nella barra in basso e compra un mondo roccioso. Estrae polvere di stelle ogni secondo. Mondi di ghiaccio, con anelli, lontani, oceano e giganti gassosi si aprono man mano che la stella cresce. Una luna raddoppia il mondo attorno a cui gira.",
        "Trascina un mondo verso l'interno o l'esterno. Quando due orbite vicine si bloccano su 2 : 1 o 3 : 2, l'orbita diventa dorata e tutto ciò che produci si moltiplica. Il pannello Risonanza mostra ogni coppia.",
        "I mondi accordati si allineano ogni 90 secondi. Tocca la stella proprio in quel momento per un brillamento ×10 (×3 se sei un po' in anticipo o in ritardo).",
        "Tocca le comete quando attraversano il sistema: ognuna dà un bel po' di polvere di stelle e a volte un bonus.",
        "La scheda Stella potenzia la stella stessa: tocchi più forti, una corona che tocca al posto tuo, più comete, risonanza più forte e più tempo lontano.",
        "A 500B di massa la tua gigante blu può diventare supernova. Ottieni semi di stella (+50% di polvere ciascuno, per sempre) e riparti da un sistema nuovo e più veloce.",
      ],
      tips: [
        "Accorda presto. Già due mondi a 2 : 1 rendono tutto 1,5 volte più forte, e ogni nuova coppia moltiplica ancora.",
        "Non tutte le coppie stanno a 2 : 1: lo spazio è limitato. Mescolando 2 : 1 e 3 : 2 ci stanno tutti e sei i mondi accordati.",
        "Tieni d'occhio l'orologio dell'allineamento in alto a destra e il dito pronto: un brillamento perfetto moltiplica tutto per dieci per 15 secondi.",
        "Le lune costano poco per quello che fanno. Comprane una appena un mondo diventa una grossa parte della tua produzione.",
        "Tieni i bonus per il momento giusto: un Brillamento subito dopo un grosso acquisto, Orbite bloccate mentre risistemi i mondi.",
        "Aspettare un po' oltre 500B dà più semi. Più semi rendono il sistema successivo molto più veloce.",
        "Non sai cosa fare? Tocca Hops: Insegnami indica la cometa da prendere, l'orbita da trascinare o l'acquisto che si ripaga prima.",
      ],
      faq: [
        ["Che cos'è un gioco idle clicker?", "Un gioco in cui inizi toccando e poi spendi ciò che guadagni in cose che continuano a guadagnare da sole, così va avanti anche quando non ci sei. In Starseed la moneta è la polvere di stelle e ciò che costruisci è un sistema stellare."],
        ["Che cos'è la risonanza orbitale?", "Nei sistemi reali i pianeti vicini girano spesso in rapporti semplici, come Nettuno e Plutone a 3 : 2. In Starseed due mondi con orbite bloccate su 2 : 1 o 3 : 2 moltiplicano tutta la tua polvere di stelle."],
        ["Cosa tengo dopo una supernova?", "I tuoi semi di stella, la vita scoperta dai mondi oceano, i bonus e i potenziamenti della stella. Mondi e polvere ripartono da zero e il nuovo sistema cresce più in fretta."],
        ["Il gioco va avanti se lo chiudo?", "Sì. Quando torni, i tuoi mondi hanno estratto a metà velocità per fino a otto ore (di più con Notte lunga)."],
        ["I pianeti sono veri?", "La Terra sì: usa le mappe Blue Marble e Black Marble della NASA, illuminate dalla tua stella. Gli altri mondi sono stati creati per GameLake, ispirati a Marte, Saturno, Giove, Nettuno, un pianeta nano ghiacciato e la Luna."],
        ["Dove vengono salvati i miei progressi?", "In questo browser ogni pochi secondi, e sul tuo account GameLake se ne hai uno, così puoi continuare da un altro dispositivo."],
        ["Il gioco è uguale per tutti?", "Sì. Prezzi, comete e allineamenti seguono regole fisse; nulla cambia in base a quanto o quanto spesso giochi."],
      ],
    },
    puddle: {
      intro:
        "Gioca gratis a Dalla Pozzanghera al Mare: un gioco idle clicker in una valle 3D realistica. Tocca la nuvola per far piovere su una piccola pozzanghera, spendi le gocce in pioggerella, ruscelli, fiumi e cascate che piovono da soli e guarda l'acqua diventare stagno, lago, grande lago e infine mare. Ogni goccia resta nella valle, quindi spendere non riduce mai l'acqua, e la telecamera si allontana ogni volta che cresce. Niente download, e la valle continua a piovere mentre sei via.",
      howTo: [
        "Premi Gioca e tocca la nuvola (o un punto qualsiasi della valle). Ogni tocco fa piovere gocce; sulla tastiera, Spazio o Invio fanno lo stesso.",
        "Nella scheda Pioggia compra pioggia che cade da sola: prima pioggerella e rugiada, poi ruscelli, sorgenti, fiumi, cascate, ghiacciai, monsoni e maree man mano che l'acqua cresce.",
        "Fai crescere anche la nuvola: ogni livello rende ogni tocco più forte.",
        "Nella scheda Valle compra cose per la valle: pietre, canne, un pontile, anatre, una barca e altro. Ognuna compare nella valle e rafforza tutta la pioggia.",
        "Quando il temporale è carico, premilo (o S) per 30 secondi di pioggia cinque volte più forte.",
        "La scala a sinistra mostra pozzanghera, stagno, lago, grande lago e mare. Zooma con + e −, la rotella o due dita.",
      ],
      tips: [
        "Compra presto e spesso: la pioggia che cade da sola fa crescere l'acqua anche quando non tocchi.",
        "Le cose della valle moltiplicano tutto e spesso valgono più di un altro livello di pioggia.",
        "Tocca tanto nei primi minuti: all'inizio quasi tutta la pioggia viene dai tuoi tocchi.",
        "Usa il temporale subito dopo un grosso acquisto di pioggia: moltiplica tutto.",
        "Tocca spesso per riempire il quaderno: ogni scoperta aggiunge il 3% a tutta la pioggia.",
        "Non sai cosa comprare? Tocca Hops: Insegnami illumina l'acquisto che si ripaga prima.",
        "Torna più tardi: mentre sei via, la valle piove a metà velocità fino a otto ore.",
      ],
      faq: [
        ["Che cos'è un gioco idle clicker?", "Un gioco in cui inizi toccando e poi spendi quello che guadagni in cose che continuano a guadagnare da sole, così va avanti anche senza di te. Qui i soldi sono gocce di pioggia e costruisci un lago."],
        ["Spendere gocce rimpicciolisce il lago?", "No. L'acqua cresce con tutte le gocce raccolte; quelle che hai servono solo a comprare."],
        ["Va avanti se chiudo il gioco?", "Sì. Quando torni, la valle ha piovuto a metà velocità fino a otto ore."],
        ["Che cos'è il quaderno della valle?", "Una raccolta di 28 scoperte: uccelli, pesci, piante, animali e oggetti curiosi. Compaiono mentre tocchi e ognuna rende la pioggia più forte del 3%."],
      ],
    },
    maze: {
      intro:
        "Gioca gratis a un labirinto online: porta la lanterna in un labirinto di siepi di notte, dalla lanterna di pietra in un angolo fino alla porta della luna nell'altro. Ogni labirinto ha una sola uscita. Scegli Facile, Normale o Difficile (una notte buia in cui solo la tua lanterna fa luce), prova il labirinto del giorno o sfida un amico nello stesso labirinto.",
      howTo: [
        "Scegli una dimensione nella scheda iniziale e premi Gioca.",
        "Trascina il dito o il mouse lungo i sentieri. La lanterna segue il sentiero sotto il dito e non passa mai attraverso una siepe. Con la tastiera, una freccia ti porta fino al bivio successivo.",
        "Trova la porta della luna nell'angolo opposto. Il tempo parte alla prima mossa e si ferma alla porta.",
        "In alcuni vicoli ciechi ci sono lucciole. Prendine metà per la seconda stella e tutte per la terza.",
      ],
      tips: [
        "Guarda prima di muoverti: segui un sentiero con gli occhi e controlla che arrivi alla porta prima di percorrerlo.",
        "In un vicolo cieco, torna all'ultimo bivio. La scia di luce si accorcia quando torni indietro, così vedi sempre da dove sei venuto.",
        "In Difficile la notte è buia. Muoviti a piccoli passi e guarda il bordo della luce della lanterna per trovare le aperture.",
        "Bloccato? Insegnami illumina i prossimi passi verso l'uscita, ma quella partita non va in classifica.",
      ],
      faq: [
        ["C'è sempre un'uscita?", "Sì. Ogni labirinto è fatto in modo che tra due punti ci sia un solo percorso, quindi c'è sempre una strada dall'inizio alla porta."],
        ["Il labirinto del giorno è uguale per tutti?", "Sì. Ogni giorno tutti ricevono lo stesso labirinto Normale, con un solo tentativo. Il tuo tempo va nella classifica del giorno."],
        ["A cosa servono le lucciole?", "Sono facoltative. Uscire vale una stella, metà delle lucciole un'altra e tutte la terza. Le classifiche contano solo il tuo tempo."],
        ["Posso giocare contro un amico?", "Sì. Sfida un amico online: ricevete lo stesso labirinto nello stesso momento e vince chi arriva prima alla porta della luna."],
      ],
    },
    typing: {
      intro:
        "Esercitati a scrivere gratis: scrivi la riga sul foglio più veloce e preciso che puoi e guarda la tua velocità in parole al minuto e la precisione. Scegli posizione dei tasti, parole comuni, frasi brevi o testi lunghi, e prova la sfida del giorno: cinque frasi, uguali per tutti.",
      howTo: [
        "Scegli un tipo di esercizio nella scheda iniziale e premi Gioca.",
        "Scrivi la riga del foglio nella casella sotto. Il tempo parte dal primo tasto.",
        "Le lettere giuste diventano verdi, quelle sbagliate rosse. Puoi correggere con Backspace, ma l'errore conta nella precisione.",
        "Finita una riga arriva la successiva. Alla fine vedi velocità, precisione, tempo e le lettere più sbagliate.",
      ],
      tips: [
        "Appoggia gli indici sulla F e sulla J; i piccoli rilievi su quei tasti ti aiutano a trovarli senza guardare.",
        "Guarda lo schermo, non la tastiera. Al computer, la mappa sotto il foglio illumina il tasto successivo e il dito giusto.",
        "Rallenta finché non sbagli quasi più. La precisione crea le abitudini che ti rendono veloce.",
        "Se guardi la tastiera mentre scrivi, comincia da Posizione dei tasti.",
      ],
      faq: [
        ["Qual è una buona velocità di scrittura?", "Circa 40 parole al minuto è la media. 60 o più è veloce, e molti professionisti arrivano a 70-90."],
        ["Come si conta la velocità?", "Conta ogni battuta giusta, e 5 battute fanno una parola. Gli errori lasciati in una riga non contano per la velocità."],
        ["Funziona sul telefono?", "Sì. La tastiera del telefono scrive nella casella. La mappa della tastiera appare solo al computer, e Posizione dei tasti richiede una tastiera vera."],
        ["Posso sfidare un amico?", "Sì. Sfida un amico online: scrivete le stesse tre frasi e vince chi finisce per primo."],
      ],
    },
    fruitmerge: {
      intro:
        "Gioca al gioco dell'anguria gratis online: lascia cadere la frutta nella cassetta e, quando due frutti uguali si toccano, diventano uno più grande, dalla ciliegia fino all'anguria. Tieni la frutta sotto la linea rossa il più a lungo possibile.",
      howTo: [
        "Spostati sopra la cassetta e tocca (o premi Spazio) per lasciar cadere il frutto.",
        "Due frutti uguali che si toccano diventano il frutto successivo.",
        "I frutti grandi valgono più punti; l'anguria è il più grande.",
        "La partita finisce quando la frutta resta sopra la linea rossa.",
      ],
      tips: [
        "Tieni i frutti grandi in basso e ai lati, quelli piccoli al centro.",
        "Guarda il prossimo frutto (nel cestino) prima di lasciare.",
        "Lascia i frutti piccoli accanto al loro gemello così si uniscono subito.",
        "Tocca Hops per Insegnami: ti mostra un buon punto per il frutto in mano.",
      ],
      faq: [
        ["Come si fa un'anguria?", "Unendo due meloni. Ogni frutto si unisce al suo gemello nel successivo: ciliegia, fragola, uva, limone, arancia, mela, pera, pesca, ananas, melone, anguria."],
        ["È il gioco dell'anguria?", "Sì, si gioca come il famoso gioco di fusione della frutta: lascia cadere, unisci e arriva all'anguria."],
        ["Quando finisce la partita?", "Quando un frutto resta due secondi sopra la linea rossa."],
        ["C'è una partita del giorno?", "Sì. La cassetta del giorno dà a tutti la stessa frutta nello stesso ordine, con un tentativo al giorno."],
        ["Cosa vuol dire suika?", "Suika in giapponese vuol dire anguria: per questo il gioco originale di fusione della frutta si chiama Suika Game. Il Gioco dell'Anguria funziona allo stesso modo: fondi fino all'anguria."],
        ["Il gioco sceglie la frutta per farmi perdere?", "No. La frutta arriva in un ordine casuale fisso che non guarda mai la tua cassetta: una buona partita dipende da dove la lasci cadere."],
      ],
    },
    lingle: {
      intro: "Gioca gratis a Endless Lingle: indovina una parola di cinque lettere in sei tentativi, poi la prossima e la prossima, finché non ne sbagli una. Se indovini presto, i tentativi avanzati passano alla parola dopo. Creato da Bastiaan Burghardt.",
      howTo: [
        "Scrivi una vera parola di cinque lettere e premi Invio. Verde: lettera al posto giusto. Oro (con un punto): c'è, ma altrove. Grigio: non c'è.",
        "Indovina in sei tentativi e la parola successiva compare subito sotto. Il tabellone tiene tutte quelle risolte.",
        "Se avanzano tentativi, fino a tre passano alla parola dopo. Si vedono come righe tratteggiate e come +1, +2 o +3 nel contatore.",
        "La partita finisce alla prima parola che non trovi. Il punteggio è quante ne hai indovinate di fila.",
      ],
      tips: [
        "Indovinare in tre o quattro tentativi rende due volte: segni prima e metti da parte tentativi per una parola difficile.",
        "Inizia con una parola di cinque lettere diverse e comuni, poi prova cinque lettere nuove al secondo tentativo.",
        "Bloccato? «Insegnami» mostra una parola che rispetta tutti gli indizi; la partita vale come allenamento.",
      ],
      faq: [
        ["Endless Lingle è gratis?", "Sì. Gioca gratis nel browser di telefono, tablet o computer, senza scaricare nulla."],
        ["Chi ha creato Endless Lingle?", "Bastiaan Burghardt, un creatore indipendente olandese. L'originale è su endlesslingle.com."],
        ["Come funzionano i tentativi bonus?", "Se indovini prima del sesto tentativo, quelli non usati passano alla parola dopo, fino a tre."],
      ],
    },
    wordguess: {
      intro:
        "Gioca a Indovina la parola online gratis: trova la parola nascosta di 5 lettere in 6 tentativi, con indizi a colori dopo ogni tentativo. Ogni giorno una nuova parola del giorno, più partite di allenamento illimitate da Facile a Difficile.",
      howTo: [
        "Scrivi una parola vera di 5 lettere con la tastiera sullo schermo (o con quella del computer) e premi Invio.",
        "Ogni tessera cambia colore: verde vuol dire che la lettera è al posto giusto, oro (con un puntino) che è nella parola ma in un’altra posizione, grigio che non c’è proprio.",
        "Usa questi indizi per il tentativo successivo. Hai 6 tentativi per trovare la parola.",
        "Le lettere doppie si contano separatamente: se la parola ha una sola E e tu ne inserisci due, si illumina solo una E.",
        "La parola del giorno è uguale per tutti e cambia ogni giorno. Facile, Medio e Difficile sono partite di allenamento che puoi rigiocare quante volte vuoi. In Difficile devi riutilizzare tutti gli indizi che hai trovato.",
      ],
      tips: [
        "Parti con una parola che ha cinque lettere comuni e diverse tra loro, come AMORE, SALTO o RISMA.",
        "Al secondo tentativo prova cinque lettere nuove, invece di riusare quelle diventate scure.",
        "Ricorda che le lettere possono ripetersi. Se sei bloccato, una parola come PAPPA o ERRORE potrebbe essere la risposta.",
        "Non sai come andare avanti? Tocca Insegnami (Facile e Medio) e Hops ti spiega cosa sai già e ti suggerisce una parola che rispetta tutti gli indizi.",
      ],
      faq: [
        ["Indovina la parola è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["Quando cambia la parola del giorno?", "A mezzanotte, ora locale. Tutti quelli che giocano nella stessa lingua hanno la stessa parola del giorno, così puoi confrontare i risultati con gli amici con il pulsante Condividi."],
        ["Cosa significano i colori?", "Verde: lettera giusta al posto giusto. Oro con un puntino: la lettera è nella parola ma in un’altra posizione. Grigio: la lettera non c’è nella parola."],
        ["Qual è la migliore parola di partenza?", "Una parola con cinque lettere comuni e diverse, come AMORE, SALTO o RISMA, ti dà più informazioni. Evita di ripetere una lettera al primo tentativo."],
        ["Posso giocare più di una parola al giorno?", "Sì. La parola del giorno è una sola, ma Facile, Medio e Difficile ti danno una nuova parola di allenamento ogni volta che vuoi."],
      ],
    },
    battleship: {
      intro:
        "Gioca a Battaglia navale online gratis contro Hops la tartaruga: nascondi le tue barchette di legno sulla carta nautica, poi sparate a turno finché una flotta non è affondata. Il classico gioco di navi e coordinate, pensato per il telefono. Puoi anche giocare a Battaglia navale online con un amico: mandagli un link e si unisce da qualsiasi telefono o computer.",
      howTo: [
        "Tu e Hops nascondete cinque barche su una carta nautica di 10×10: lunghe 5, 4, 3, 3 e 2. Le barche non si toccano mai.",
        "Rimescola le tue barche finché la disposizione non ti convince, poi premi Inizia la battaglia.",
        "Tocca una casella del mare di Hops per sparare. Un segno arancione vuol dire colpito, un anello bianco vuol dire acqua.",
        "Se colpisci (o affondi una barca) hai un altro colpo. Dopo un colpo a vuoto tocca a Hops sparare sul tuo mare.",
        "Affonda tutte le barche di Hops prima che lui affondi le tue e vinci. Facile, Medio e Difficile stabiliscono quanto Hops mira bene.",
      ],
      tips: [
        "Parti con uno schema a scacchiera: ogni barca è lunga almeno due caselle, quindi ti basta colpire una casella sì e una no per trovarle.",
        "Dopo un colpo a segno, spara alle quattro caselle intorno, poi segui la linea quando trovi un secondo colpo.",
        "Le barche non si toccano mai, quindi le caselle tutto intorno a una barca affondata sono vuote. Non sprecare colpi lì.",
        "A fine partita pensa a dove può stare la barca più grande ancora a galla e mira lì.",
        "Per giocare online con un amico, apri la scheda Online, scegli Sfida un amico e manda il link. La partita parte appena lo apre: sistemate le barche nello stesso momento e premete Pronto!, poi ogni colpo ha 30 secondi di tempo. Partita veloce ti abbina alla prossima persona in cerca di sfidanti; se nessuno arriva entro 20 secondi, prende il suo posto Hops.",
      ],
      faq: [
        ["Battaglia navale è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["Quanto è furbo Hops?", "In Facile Hops spara a caso ma finisce le barche che colpisce. In Medio cerca seguendo uno schema. In Difficile calcola dove è più probabile che siano le tue barche."],
        ["È lo stesso gioco di Battaglia navale?", "È il classico gioco di navi e coordinate che tutti conoscono come Battaglia navale, giocato su una carta nautica con barchette giocattolo."],
        ["Posso giocare a Battaglia navale online con un amico?", "Sì. Scegli Online, poi Sfida un amico, e manda il link con un messaggio o in chat. Il tuo amico lo tocca e la partita parte sul suo telefono o computer. Partita veloce invece ti trova un avversario a caso, e le tue vittorie contro altre persone finiscono nella classifica Online."],
        ["Serve un account per giocare online?", "No. È gratis e non devi registrarti: GameLake dà a ogni giocatore un nome ospite in automatico. Non c’è una chat libera, solo qualche simpatica emote. Puoi creare un account più tardi per tenere i tuoi progressi su un altro dispositivo."],
      ],
    },
    "2048": {
      intro:
        "Gioca a 2048 online gratis: fai scorrere le tessere, unisci i numeri uguali e arriva fino alla tessera d’oro 2048. Si impara in un attimo, è difficile smettere e funziona alla grande con lo swipe sul telefono.",
      howTo: [
        "Scorri verso l’alto, il basso, sinistra o destra (o usa le frecce della tastiera) per far scivolare tutte le tessere della griglia il più lontano possibile.",
        "Quando due tessere con lo stesso numero si toccano, si uniscono in una sola dal valore doppio: 2 e 2 fanno 4, 4 e 4 fanno 8, e così via.",
        "Dopo ogni mossa compare un nuovo 2 (a volte un 4) in una casella vuota.",
        "Arriva alla tessera 2048 per vincere, poi continua se vuoi fare più punti. La partita finisce quando la griglia è piena e non si può più unire nulla.",
        "Facile usa una griglia 5×5 più spaziosa, Medio quella classica 4×4. In entrambe puoi annullare l’ultima mossa. Difficile e la sfida del giorno sono 4×4 senza annulla.",
      ],
      tips: [
        "Scegli un angolo e tieni lì la tessera più grande. Quasi tutte le buone partite si costruiscono attorno a un angolo.",
        "Usa soprattutto due direzioni (per esempio giù e sinistra) e ricorri a una terza solo quando serve.",
        "Tieni piena e in ordine la riga accanto alla tessera grande, così le unioni a catena arrivano fino all’angolo.",
        "Non inseguire le piccole unioni in mezzo alla griglia: sparpagliano le tessere e riempiono lo spazio.",
      ],
      faq: [
        ["2048 è gratis?", "Sì. Gioca a 2048 gratis nel browser, da telefono, tablet o computer, senza scaricare nulla e senza registrarti."],
        ["Cosa succede dopo aver raggiunto 2048?", "Hai vinto! Puoi continuare per arrivare a 4096 e oltre e alzare il punteggio."],
        ["Esiste un 2048 del giorno?", "Sì. Nella sfida del giorno tutti ricevono le stesse nuove tessere negli stessi punti, quindi la classifica giornaliera è una gara alla pari."],
        ["Posso annullare una mossa?", "In Facile e Medio puoi annullare l’ultima mossa. In Difficile e nella sfida del giorno non si può."],
      ],
    },
    nonograms: {
      intro:
        "Gioca ai Nonogrammi online gratis: usa i numeri come indizi per capire quali caselle riempire e dipingi un disegno nascosto, dalla piccola rana al faro. Ogni schema si risolve solo con la logica, senza tirare a indovinare, con Facile, Medio, Difficile e un disegno del giorno.",
      howTo: [
        "I numeri accanto a ogni riga e sopra ogni colonna indicano i blocchi di caselle piene in quella linea, in ordine. «3 1» significa un blocco da 3, almeno uno spazio vuoto, poi un blocco da 1.",
        "Tocca una casella per riempirla, oppure trascina lungo una riga o una colonna per riempirne più di una insieme.",
        "Passa alla ✕ (o tieni premuto) per segnare le caselle che sai essere vuote. Le croci ti aiutano a vedere dove possono ancora stare i blocchi.",
        "Quando ogni riga e ogni colonna corrisponde ai suoi numeri, il disegno nascosto appare a colori.",
        "Facile (da 5×5 a 8×8) e Medio (10×10) mostrano subito gli errori; Medio e la sfida del giorno ti danno tre vite. Difficile (15×15) non controlla nulla finché il disegno non è giusto.",
      ],
      tips: [
        "Parti dai numeri grandi. In una riga da 10, un 7 copre di sicuro le 4 caselle centrali ovunque cominci: conta da entrambi i lati e riempi la parte in comune.",
        "Cerca le linee già completamente definite: in 10 caselle, «4 5» più uno spazio fa 10, quindi tutta la riga è nota.",
        "Quando tutti i blocchi di una linea sono disegnati, metti la croce sul resto. La ✕ automatica può farlo per te.",
        "Metti la croce sulle caselle che nessun blocco può raggiungere e sulle caselle ai due lati di un blocco già completo.",
        "Alterna righe e colonne: ogni casella che riempi o segni con la croce ti dà nuove informazioni per l’altra direzione.",
        "Sei bloccato? Tocca Insegnami e Hops ti mostra la prossima casella che puoi dedurre e ti dice quale trucco usare.",
      ],
      faq: [
        ["Cos’è un nonogramma?", "Un nonogramma è un rompicapo di logica che nasconde un disegno. Gli indizi numerici su ogni riga e colonna dicono quante caselle consecutive sono piene e, risolvendoli tutti, compare un’immagine in pixel. Si chiamano anche paint by numbers, hanjie, griddlers o picross."],
        ["Come si risolve un nonogramma?", "Parti dagli indizi più grandi e riempi le caselle che devono essere coperte ovunque stia il blocco (la parte in comune). Metti la croce sulle caselle che non possono essere piene, poi alterna righe e colonne usando ciò che hai scoperto per riempirne altre."],
        ["Nei nonogrammi bisogna tirare a indovinare?", "Qui no. Ogni nonogramma di GameLake è stato controllato da un risolutore: ha una sola soluzione, raggiungibile una linea alla volta, quindi non devi mai tirare a indovinare."],
        ["Cosa significa uno 0 in un nonogramma?", "Uno 0 significa che quella linea non ha nessuna casella piena, quindi puoi mettere la croce su tutte le sue caselle."],
        ["I Nonogrammi sono gratis?", "Sì. Gioca gratis nel browser, da telefono, tablet o computer, senza scaricare nulla e senza account. Ogni giorno c’è un nuovo disegno del giorno."],
      ],
    },
    blockpuzzle: {
      intro:
        "Gioca a Blocchi (Block Puzzle) online gratis: trascina i blocchi di vetro colorato su una vetrata 9×9, completa righe, colonne e quadrati 3×3 per farli sparire e concatena le combo per un record altissimo. Senza scaricare nulla, pensato per il telefono, con un nuovo Enigma del giorno ogni giorno.",
      howTo: [
        "Ricevi tre pezzi alla volta. Trascinane uno sulla griglia e rilascialo dove l'ombra ti mostra che si posizionerà.",
        "Riempi un'intera riga, un'intera colonna o uno dei nove quadrati 3×3: quei blocchi spariscono e si libera di nuovo spazio.",
        "Elimina più linee con un solo pezzo per fare una combo e continua a eliminarne mossa dopo mossa per il bonus serie.",
        "Quando hai posizionato tutti e tre i pezzi, ne arrivano tre nuovi. I pezzi non si possono ruotare.",
        "La partita finisce quando nessuno dei tuoi pezzi entra da nessuna parte. Facile dà pezzi più piccoli e un solo annulla; Difficile dà forme più scomode. Nell'enigma del giorno tutti ricevono gli stessi pezzi.",
      ],
      tips: [
        "Tieni libero il centro della griglia: i pezzi grandi, come la barra da 5 e l'angolo grande, hanno bisogno di spazio.",
        "Prima di posizionare, guarda tutti e tre i pezzi e gioca per primo il più grande finché entra ancora.",
        "Costruisci lungo i bordi e negli angoli ed evita di lasciare caselle vuote isolate che potrebbe riempire solo un pezzo da 1 blocco.",
        "Prepara due linee che si completano insieme per ottenere una combo, invece di eliminarne una alla volta.",
        "Non sai che mossa fare? Tocca Insegnami e Hops ti mostra un buon punto e ti spiega perché.",
      ],
      faq: [
        ["Blocchi (Block Puzzle) è gratis?", "Sì. Gioca a Blocchi gratis nel browser, da telefono, tablet o computer, senza scaricare nulla e senza registrarti."],
        ["Come si fanno i punti a Blocchi?", "Ogni blocco che posizioni vale un punto. Eliminare una linea ne vale 20, due insieme 50, tre insieme 90, e una serie di mosse che eliminano linee moltiplica i tuoi punti fino a quattro volte."],
        ["Quando finisce la partita?", "Quando nessuno dei tre pezzi che hai a disposizione entra da nessuna parte sulla griglia. Lasciare spazio ai pezzi grandi è la chiave per partite lunghe."],
        ["Si possono ruotare i blocchi?", "No. Come nel classico gioco di blocchi, i pezzi mantengono la loro forma, quindi devi pianificare dove entrerà ognuno."],
        ["Esiste un Blocchi giornaliero?", "Sì. Nell'enigma del giorno tutti ricevono gli stessi pezzi nello stesso ordine, così puoi confrontare i punteggi in modo equo. Raggiungi il punteggio da battere per mantenere la tua serie giornaliera."],
        ["Il gioco dà pezzi cattivi apposta?", "No. I pezzi vengono solo dal seme e dal mix fisso della difficoltà, uguali per tutti. Il gioco non guarda mai come giochi per renderti la vita difficile; controlla la griglia solo per non darti mai una serie in cui non entra niente. Conta solo la tua abilità."],
      ],
    },
    mahjong: {
      intro:
        "Mahjong Solitario gratis, il puzzle in cui si abbinano le tessere, nello stile Porcellana e Peonia di GameLake: i classici caratteri, cerchi e bambù dipinti come porcellana bianca e blu, in una tranquilla casa da tè. Ogni schema è costruito in modo da poter essere sempre completato.",
      howTo: [
        "Svuota la tavola abbinando coppie di tessere identiche.",
        "Puoi scegliere solo una tessera libera: senza nulla sopra e con il lato sinistro o destro scoperto.",
        "Tocca una tessera libera, poi la sua gemella, e spariscono entrambe. Un fiore qualsiasi si abbina a qualsiasi altro fiore, e una stagione qualsiasi a qualsiasi altra stagione.",
        "Facile ha 72 tessere e oscura quelle che non puoi ancora scegliere. Medio ha 108 tessere e Difficile 144, senza oscuramento.",
        "Sei bloccato e non ci sono più coppie? Mescola rimescola le tessere rimaste in uno schema che si può ancora completare.",
      ],
      tips: [
        "Parti dall'alto e dalle file più lunghe: le tessere al centro di una fila restano bloccate più a lungo.",
        "Se vedi libere tre o quattro tessere uguali, pensaci prima di scegliere: prendi la coppia che libera più tessere nuove.",
        "Non eliminare troppo presto le coppie facili ai bordi se non stanno bloccando nulla.",
        "Abbinare coppie in fretta, una dopo l'altra, crea una combo che dà punti extra.",
      ],
      faq: [
        ["Ogni schema di Mahjong si può completare?", "Sì. Ogni schema nasce da una partita completa giocata al contrario, quindi esiste sempre un modo per risolverlo. Anche Mescola mantiene questa garanzia."],
        ["Quali tessere posso abbinare?", "Quelle identiche, per esempio due 5 di cerchi. I quattro fiori si abbinano tutti tra loro, e così le quattro stagioni."],
        ["Questo Mahjong è gratis?", "Sì. Gioca gratis nel browser, da telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["Esiste un Mahjong giornaliero?", "Sì. Lo schema dell'enigma del giorno è uguale per tutti i giocatori di quel giorno e ha la sua classifica."],
        ["Che differenza c'è tra Mahjong e Mahjong solitario?", "Il Mahjong classico si gioca in quattro: si pescano e scartano tessere per formare mani. Il Mahjong solitario usa le stesse tessere per un rompicapo da soli: abbinare coppie di tessere libere finché il tavolo è vuoto."],
        ["Il Mahjong è difficile da imparare?", "Il Mahjong solitario si impara in un minuto: tocca due tessere uguali libere (niente sopra, un lato aperto). I fiori vanno con i fiori, le stagioni con le stagioni, e in Facile le tessere bloccate sono scurite."],
      ],
    },
    solitaire: {
      intro:
        "Gioca a solitario online gratis, il classico Klondike con le carte, pensato per telefono e computer. Ogni mazzo su GameLake è stato controllato da un risolutore, quindi ogni partita che inizi si può vincere.",
      howTo: [
        "Porta tutte le 52 carte nelle quattro pile di base in alto, costruendo ogni seme dall'asso al re.",
        "Sulle sette colonne si costruisce in ordine decrescente alternando i colori: un 9 rosso va su un 10 nero. Puoi spostare insieme una sequenza intera di carte scoperte.",
        "Solo un re (o una sequenza che parte da un re) può andare in una colonna vuota.",
        "Tocca il mazzo per girare le carte. In Facile e nell'Enigma del giorno peschi una carta alla volta; in Medio e Difficile ne peschi tre.",
        "Tocca una carta per mandarla subito nel posto migliore, oppure trascinala dove vuoi. Annulla è sempre a portata di mano, e con Insegnami Hops ti mostra una buona mossa e ti spiega il perché.",
      ],
      tips: [
        "Gira le carte coperte appena puoi: di solito sono loro a bloccare la partita.",
        "Non svuotare una colonna se non hai un re pronto da metterci.",
        "Quando puoi scegliere, gioca le carte delle colonne prima di pescare dal mazzo.",
        "Non mandare in fretta le carte basse alle pile di base se ti servono ancora per sostenere una sequenza dell'altro colore.",
      ],
      faq: [
        ["Si può vincere ogni partita a solitario?", "Su GameLake sì. Ogni mazzo viene risolto da un computer prima di essere proposto, quindi una strada per vincere c'è sempre."],
        ["Qual è la differenza tra pescare 1 e pescare 3 carte?", "Pescando 1 giri una carta alla volta dal mazzo ed è più facile. Pescando 3 ne giri tre e puoi giocare solo quella in cima, quindi pianificare è più difficile."],
        ["Il solitario è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["C'è un solitario del giorno?", "Sì. Il mazzo del giorno è uguale per tutti per quella giornata e ha una sua classifica."],
      ],
    },
    spider: {
      intro:
        "Gioca a solitario Spider gratis con 1, 2 o 4 semi. Due mazzi, dieci colonne e un bel clic soddisfacente ogni volta che una sequenza completa lascia il tavolo.",
      howTo: [
        "Libera il tavolo costruendo otto sequenze complete dal re all'asso, tutte dello stesso seme.",
        "Puoi mettere qualsiasi carta su una carta di valore immediatamente superiore, qualunque sia il seme. Ma si spostano insieme solo le sequenze dello stesso seme.",
        "Quando una sequenza completa dal re all'asso di un seme è pronta, lascia il tavolo da sola.",
        "Tocca il mazzo per distribuire una carta nuova su ogni colonna. Non puoi distribuire se c'è una colonna vuota.",
        "Facile usa 1 seme, Medio 2 semi e Difficile tutti e 4. L'Enigma del giorno usa 2 semi.",
      ],
      tips: [
        "Costruisci sullo stesso seme ogni volta che puoi: le sequenze con semi misti non si possono spostare in blocco.",
        "Le colonne vuote valgono oro. Usale per sbrogliare le sequenze invece di riempirle subito.",
        "Gira le carte coperte prima di distribuire una nuova fila, perché ogni distribuzione seppellisce le colonne.",
        "Con 2 e 4 semi, Annulla è un alleato: prova una strada e torna indietro se non porta da nessuna parte.",
      ],
      faq: [
        ["Con quanti semi dovrei giocare?", "Parti con 1 seme (Facile) per imparare il gioco, passa a 2 semi (Medio) e prova i 4 semi (Difficile) quando vuoi una vera sfida."],
        ["Perché non posso distribuire nuove carte?", "Ogni colonna deve avere almeno una carta prima di distribuire una nuova fila. Sposta prima una carta nella colonna vuota."],
        ["Il solitario Spider è gratis?", "Sì, si gioca gratis nel browser su qualsiasi dispositivo, senza scaricare nulla."],
        ["Cos'è il Solitario Spider?", "Un solitario con due mazzi e dieci colonne. Costruisci scale dal Re all'Asso, e ogni scala completa di un solo seme lascia il tavolo."],
        ["C'è un Solitario Spider del giorno?", "Sì. La partita del giorno usa due semi, è uguale per tutti quel giorno e ha la sua classifica."],
      ],
    },
    freecell: {
      intro:
        "Gioca a FreeCell online gratis con le classiche partite numerate. Tutte le carte sono scoperte fin dall'inizio, quindi conta solo la strategia, e quasi ogni partita si può risolvere.",
      howTo: [
        "Porta tutte le carte nelle quattro pile di base, costruendo ogni seme dall'asso al re.",
        "Sulle otto colonne si costruisce in ordine decrescente alternando i colori, per esempio un 7 nero su un 8 rosso.",
        "Usa le quattro celle libere in alto per parcheggiare le singole carte mentre riorganizzi.",
        "Puoi spostare più carte insieme se hai abbastanza celle libere e colonne vuote per farlo una alla volta.",
        "Tocca una carta per spostarla nel posto migliore, oppure trascinala. Le carte che non servono più vanno alle pile di base da sole.",
      ],
      tips: [
        "Le celle libere si riempiono in fretta. Usale solo quando una mossa ti avvicina chiaramente a liberare un asso o una carta bassa.",
        "Una colonna vuota vale più di una cella libera: ti permette di spostare sequenze più lunghe.",
        "Libera prima gli assi e i due: sono le carte basse sepolte a bloccare la maggior parte delle partite.",
        "Guarda qualche mossa avanti prima di cominciare. Tutte le carte sono visibili, quindi non ci sono sorprese.",
      ],
      faq: [
        ["Si può vincere ogni partita a FreeCell?", "Quasi. Tra le classiche partite numerate, solo una (la n. 11982) è nota come irrisolvibile, e qui non viene usata."],
        ["Cosa significano i numeri delle partite?", "Sono i numeri delle classiche partite di FreeCell, così puoi confrontare la stessa partita con gli amici."],
        ["FreeCell è gratis?", "Sì. Gioca gratis nel browser da telefono o computer, senza scaricare nulla."],
        ["Cos'è FreeCell?", "Un solitario con un mazzo in cui tutte le 52 carte sono scoperte in otto colonne, con quattro celle libere dove appoggiarle. Niente è nascosto e non c'è il tallone: si vince pianificando, non per fortuna."],
        ["C'è un FreeCell del giorno?", "Sì. La partita del giorno è uguale per tutti quel giorno e ha la sua classifica."],
      ],
    },
    minesweeper: {
      intro:
        "Il classico Campo minato, rifatto per il telefono: sgombra il campo senza dissotterrare le mine nascoste sotto le caselle. Ogni campo si risolve solo con la logica, quindi non devi mai tirare a indovinare.",
      howTo: [
        "Tocca una casella qualsiasi per scavare. Il primo tocco è sempre sicuro e di solito apre un bel pezzo di campo.",
        "Un numero indica quante mine toccano quella casella, diagonali comprese.",
        "Quando sei sicuro che una casella nasconde una mina, tienila premuta (o passa alla modalità Bandiera) per piantare una bandiera.",
        "Apri tutte le caselle sicure per sgombrare il campo. Dissotterrare una mina chiude la partita.",
        "Scegli Facile (9×9, 10 mine), Medio (14×10, 21) o Difficile (18×12, 36), oppure gioca il campo Ogni giorno, uguale per tutti.",
      ],
      tips: [
        "Parti dai bordi della zona scoperta: un 1 che tocca una sola casella chiusa vuol dire che quella casella è una mina.",
        "Se un numero ha già tutte le sue mine segnate, ogni altra casella intorno è sicura.",
        "Cerca gli schemi 1-2-1 e 1-2-2-1 lungo i bordi: si risolvono sempre allo stesso modo.",
        "Bloccato? Tocca Insegnami: Hops evidenzia i numeri da leggere e le caselle che decidono, spiega il perché, e il quadrifoglio ti salva una volta per partita.",
      ],
      faq: [
        ["Questo Campo minato è gratis?", "Sì. Il Campo minato di GameLake è gratis nel browser su telefono, tablet e computer, senza download e senza registrazione."],
        ["Devo mai tirare a indovinare?", "No. Ogni campo è generato per essere risolto con la logica fin dal primo tocco."],
        ["Come metto una bandiera sul telefono?", "Tieni premuta una casella, oppure passa il pulsante della modalità su Bandiera e tocca."],
        ["Cos'è il campo Ogni giorno?", "Un campo al giorno, uguale per tutti i giocatori. Il tuo tempo e il tuo punteggio finiscono nella classifica di oggi, e risolverlo ogni giorno allunga la tua serie."],
        ["Cosa significano i numeri del Campo minato?", "Ogni numero dice quante mine toccano quella casella, contando tutte le otto vicine, diagonali comprese. Un 1 accanto a una sola casella chiusa vuol dire che lì c'è una mina."],
        ["Come si gioca a Campo minato?", "Tocca una casella per scavare; la prima è sempre sicura. Usa i numeri per capire dove sono le mine, segnale con le bandiere e apri tutte le caselle sicure per vincere."],
      ],
    },
    sudoku: {
      intro:
        "Gioca a sudoku online gratis, con un nuovo schema ogni giorno e tre livelli di difficoltà. Ogni schema ha una sola soluzione ed è classificato in base alle tecniche che servono, quindi Facile è davvero facile e Difficile è davvero difficile.",
      howTo: [
        "Riempi la griglia 9×9 in modo che ogni riga, ogni colonna e ogni riquadro 3×3 contenga i numeri da 1 a 9 una volta sola.",
        "Tocca una casella, poi tocca un numero per inserirlo. Dal computer puoi usare le frecce e i tasti da 1 a 9.",
        "Attiva Note per segnare a matita i candidati mentre ragioni.",
        "Un numero sbagliato ti costa una vita, e ne hai tre. Sei bloccato? Tocca Insegnami: Hops cerchia i numeri da guardare, illumina la casella da riempire e ti spiega perché, così impari il trucco invece di avere solo la risposta.",
      ],
      tips: [
        "Per prima cosa passa in rassegna ogni numero da 1 a 9 nei riquadri: questi «singoli nascosti» risolvono la maggior parte degli schemi Facili.",
        "Usa le note a livello Medio e Difficile. Quando due caselle di una riga possono contenere solo gli stessi due numeri, togli quei numeri dal resto della riga.",
        "Lavora sulla riga, colonna o riquadro più pieno: è quello con meno possibilità.",
        "Se hai un dubbio, lascia la casella vuota. Un tentativo che ti costa una vita è peggio di una pausa.",
      ],
      faq: [
        ["Quanti schemi di sudoku ci sono?", "Infiniti. Ogni volta che premi Nuova partita viene generato uno schema nuovo, più un enigma del giorno uguale per tutti."],
        ["Che differenza c’è tra i livelli?", "Facile si risolve trovando i singoli, Medio richiede le coppie e Difficile richiede tecniche più avanzate con coppie e riquadri-riga."],
        ["Posso continuare uno schema più tardi?", "Sì. La partita viene salvata sul tuo dispositivo e riparte da dove eri rimasto."],
        ["Come si gioca a sudoku?", "Riempi la griglia 9×9 in modo che ogni riga, ogni colonna e ogni riquadro 3×3 contenga i numeri da 1 a 9 una sola volta. Parti dalle righe e dai riquadri più pieni: hanno meno possibilità."],
        ["Il sudoku fa bene al cervello?", "È un buon esercizio quotidiano di logica, concentrazione e memoria di lavoro, soprattutto se lo risolvi ragionando invece di tirare a indovinare. È un passatempo piacevole, non una cura."],
      ],
    },
    wordsearch: {
      intro:
        "Gioca a cerca parole online gratis, con schemi a tema in otto lingue. Trova tutte le parole nascoste nella griglia di lettere, dalle tranquille 8×8 alle griglie 12×12 più toste, dove le parole corrono in ogni direzione. Puoi anche sfidare un amico online: avete lo stesso schema e vince chi trova per primo tutte le parole.",
      howTo: [
        "Guarda l’elenco delle parole e trova ognuna nascosta nella griglia.",
        "Trascina il dito o il mouse sulla parola, oppure tocca la prima lettera e poi l’ultima.",
        "Le parole trovate vengono cerchiate e cancellate dall’elenco. Trovale tutte per finire.",
        "Facile nasconde 6 parole in orizzontale e in verticale; Medio aggiunge le diagonali; Difficile usa una griglia 12×12 con parole in tutte e otto le direzioni, anche al contrario.",
      ],
      tips: [
        "Cerca prima le lettere rare, come Q, Z, X o J. Si notano subito e restringono i posti dove può nascondersi una parola.",
        "Cerca insieme le prime due lettere di una parola, invece della sola prima lettera.",
        "A livello Difficile ricorda che le parole possono andare da destra a sinistra e dal basso verso l’alto.",
        "Per sfidare qualcuno, apri la scheda Gara. Sfida un amico ti dà un link da mandargli; Partita veloce trova il prossimo giocatore che usa la tua lingua e, se nessuno arriva entro 20 secondi, giochi contro Hops. Avete la stessa griglia e vince chi trova per primo tutte le parole.",
      ],
      faq: [
        ["Il cerca parole è gratis?", "Sì, è gratis nel browser, senza scaricare nulla. Ogni partita ha uno schema nuovo, e c’è anche l’enigma del giorno."],
        ["Che temi ci sono?", "Gli schemi sono a tema, per esempio vita sul lago, animali, frutta, meteo e sport, con parole nella tua lingua."],
        ["Posso giocare dal telefono?", "Sì. È pensato per il touch: trascina sulla parola oppure tocca la prima e l’ultima lettera."],
        ["C’è un cerca parole multigiocatore?", "Sì. Scegli Gara, poi Sfida un amico per mandare un link, oppure Partita veloce per sfidare qualcuno che cerca una partita nella tua lingua. Avete lo stesso schema e vince chi finisce per primo. È gratis e non serve nessun account."],
      ],
    },
    scramble: {
      intro:
        "Gioca ad Anagrammi gratis online: rimetti in ordine le lettere per formare ogni parola, con un tema come indizio. Otto parole a partita, da Facile a Difficile, un nuovo anagramma del giorno ogni giorno e sfide contro un amico.",
      howTo: [
        "Ogni partita ha un tema, come Frutta o Sott'acqua, e una serie di parole da ricomporre.",
        "Tocca le lettere che fluttuano nell'ordine giusto per formare la parola, oppure scrivile con la tastiera. Tocca una lettera già messa per toglierla.",
        "Quando tutte le caselle sono piene, la parola viene controllata. Vale anche un'altra parola vera fatta con le stesse lettere.",
        "Mescola rimescola le lettere, Salta ti porta a un'altra parola e un Suggerimento mette a posto la prossima lettera giusta (tre a partita).",
        "Facile ha parole corte con la prima lettera già data; Medio ha parole da 4 a 8 lettere; Difficile da 6 a 10. L'anagramma del giorno è uguale per tutti.",
      ],
      tips: [
        "Trova prima la lettera iniziale. Una volta al suo posto, il resto della parola si vede molto meglio.",
        "Cerca le coppie di lettere che stanno spesso insieme, come CH, GL, SC, ZIONE o MENTE.",
        "Sfrutta il tema: pensa a qualche parola che c'entra, poi controlla quale ha proprio queste lettere.",
        "Sei bloccato? Mescola. Vedere le lettere in un altro ordine fa spesso saltare fuori la parola.",
      ],
      faq: [
        ["Come si risolvono gli anagrammi?", "Parti dal tema e dalla prima lettera, cerca le coppie di lettere più comuni, poi prova con quelle che restano. Mescolare le lettere ti aiuta a vedere la parola da un'altra angolazione."],
        ["Anagrammi è gratis?", "Sì. È gratis nel browser, su telefono, tablet o computer, senza scaricare niente e senza account."],
        ["C'è un anagramma del giorno?", "Sì. L'anagramma del giorno ha lo stesso tema e le stesse parole per tutti e conta per la tua serie giornaliera."],
        ["Posso giocare ad Anagrammi con un amico?", "Sì. Scegli Sfida, poi Sfida un amico per mandare un link. Avete le stesse lettere e vince chi ricompone per primo tutte le parole."],
      ],
    },
    memory: {
      intro:
        "Gioca a Memory gratis online: gira due carte alla volta e trova tutte le coppie uguali. Scegli un tavolo da 6 a 18 coppie con tesori del bazar (le carte Cartoline cosmiche ed Esploratore delle isole si sbloccano salendo di livello), batti il tuo record in Solo, sfida Hops in Facile, Medio o Difficile, gioca con gli amici sullo stesso dispositivo o online e prova il tavolo del giorno, uguale per tutti.",
      howTo: [
        "All'inizio tutte le carte sono coperte. Tocca una carta per girarla, poi tocca una seconda carta.",
        "Se le due immagini sono uguali, la coppia è tua e giochi ancora. Se sono diverse, le carte si rigirano: ricorda dove erano!",
        "In Solo, libera il tavolo con meno turni possibile. Meno turni significano più stelle, e il tuo record per ogni dimensione del tavolo viene salvato.",
        "Contro Hops o gli amici si gioca a turno. Vince chi ha più coppie quando viene trovata l'ultima.",
        "Il tavolo del giorno ha le stesse 12 coppie per tutti, così puoi confrontare i turni con gli amici.",
      ],
      tips: [
        "Parti da un angolo e procedi in ordine sul tavolo: le carte in fila si ricordano meglio di quelle sparse a caso.",
        "Dai un nome alle immagini mentre escono (airone, in alto a sinistra; anatra, al centro) per ricordarle meglio.",
        "Se la gemella della tua prima carta non è ancora uscita, gira una carta che nessuno ha visto: impari qualcosa comunque.",
        "Guarda anche i turni di Hops: ogni carta che gira è un'informazione gratis per te.",
        "Sei bloccato? Tocca Insegnami e Hops ti indica una coppia che hai già visto, o ti dice quale carta provare.",
      ],
      faq: [
        ["Come si gioca a Memory?", "Metti tutte le carte coperte. A ogni turno gira due carte. Se sono uguali la coppia è tua e giochi ancora; se sono diverse si rigirano. Quando tutte le coppie sono state trovate, vince chi ne ha di più."],
        ["Quante carte ci sono in un Memory?", "Qui scegli tu: 12 carte (6 coppie), 16 (8 coppie), 20 (10 coppie), 24 (12 coppie) o 36 carte (18 coppie). I tavoli piccoli vanno bene per i bambini; con 36 carte la memoria si allena sul serio."],
        ["Memory è un gioco adatto ai bambini?", "Sì. Trovare le coppie allena la memoria a breve termine, la concentrazione e l'attenzione, e le immagini dello stagno non richiedono di saper leggere. Parti da 6 coppie e passa a tavoli più grandi quando diventa facile."],
        ["Qual è la migliore strategia a Memory?", "Gira carte nuove quando non conosci nessuna coppia e prendi per prime le coppie che hai già visto. Ricorda anche le carte che girano gli avversari."],
        ["Posso giocare a Memory con gli amici?", "Sì. Scegli Amici per giocare in 2-4 a turno sullo stesso dispositivo, oppure Online per sfidare gli amici ovunque con un link o un codice, o con una partita veloce."],
      ],
    },
    drawtogether: {
      intro:
        "Gioca gratis a Disegnare insieme: due persone disegnano lo stesso quadro nello stesso momento, ognuna sul proprio telefono o computer, e vedono comparire dal vivo i tratti dell'altra. Strumenti semplici e veloci (penna, pennarello trasparente, pastello a cera, arcobaleno, timbri e riempimento) che restano fluidi anche quando il disegno diventa molto dettagliato, e un link di invito gratis senza registrazione. Puoi anche disegnare da solo su questo dispositivo e salvare l'immagine.",
      howTo: [
        "Scegli Online, crea un tavolo e manda il link al partner. Quando lo apre siete sulla stessa tela.",
        "Scegli uno strumento sotto la tela: Penna, Pennarello, Pastello a cera, Arcobaleno, Timbri, Gomma o Riempi. Poi tocca un colore, o l'ultimo per mescolare il tuo.",
        "Dipingi con il dito, il mouse o una penna. I tratti del partner compaiono mentre li disegna, con il suo nome accanto al pennello.",
        "Annulla toglie solo le tue linee. Con il pulsante del menu cambi la carta o inizi una tela nuova (online dovete dire sì tutti e due).",
        "Tocca Salva per tenere il quadro finito sul tuo dispositivo. Non viene caricato niente.",
      ],
      tips: [
        "Colora prima le aree grandi con il Pennarello trasparente, poi disegna i contorni sopra con la Penna.",
        "Disegna una forma chiusa con la Penna e riempila con un tocco. I Timbri spargono cuori, stelle o fiori lungo una linea.",
        "Ingrandisci con due dita per i dettagli piccoli e tocca la percentuale per rivedere tutto il disegno.",
        "Niente idee? Tocca Un'idea? e Hops vi suggerisce qualcosa da dipingere insieme.",
        "Dividetevi il lavoro: uno dipinge lo sfondo, l'altro il soggetto. È un modo divertente di parlarsi senza parole.",
      ],
      faq: [
        ["Due persone possono disegnare sulla stessa tela online?", "Sì. Scegli **Online**, crea un tavolo e manda il link. Ognuno dipinge sul proprio dispositivo e vedete i tratti dell'altro mentre vengono disegnati, senza account e senza app."],
        ["Disegnare insieme è gratis?", "Sì, è gratis nel browser su telefono, tablet e computer. Niente acquisti, niente da installare."],
        ["Il mio partner può annullare le mie linee?", "No. Annulla toglie solo le tue linee, mai quelle dell'altra persona. Tutti e due potete usare la gomma ovunque sul disegno, come sulla carta."],
        ["Come salvo il nostro disegno?", "Tocca **Salva**. L'immagine viene creata sul tuo dispositivo, con la carta scelta, e da lì la salvi o la condividi. Non viene caricata da nessuna parte."],
        ["Cosa succede se il partner esce?", "Il quadro resta. Puoi continuare a dipingere da solo o invitarlo di nuovo, e il nuovo tavolo parte con lo stesso quadro."],
      ],
    },
    lovetester: {
      intro:
        "Gioca gratis al Love Tester: una macchina dell'amore da sala giochi rétro per due. Invece di indovinare dai vostri nomi, misura qualcosa di vero: se riuscite a toccare a tempo insieme. Ognuno ha il suo pulsante; più i vostri tocchi cadono vicini, più si scalda il misuratore, da Gelido ad Anime gemelle. Su un telefono o una tastiera, o su due telefoni con un link.",
      howTo: [
        "Scrivete i vostri nomi, scegliete un ritmo (Lento, Cotta pop o Speed date) e premete Accendi la macchina.",
        "Dopo il conto alla rovescia, gli anelli volano verso il cuore. Tocca il tuo pulsante quando un anello lo raggiunge. Da tastiera, il pulsante sinistro è A e il destro L.",
        "Ogni battito misura quanto i vostri tocchi erano vicini tra loro e al tempo. I tocchi insieme riempiono il misuratore più in fretta.",
        "Dopo 30 secondi la macchina dà il verdetto: livello d'amore, quanto spesso eravate a tempo, serie migliore e chi tende ad anticipare o ritardare.",
      ],
      tips: [
        "Guardate lo stesso anello, non il pollice dell'altro.",
        "Iniziate con Lento, poi provate un ritmo più veloce quando avete trovato il tempo.",
        "Contate il tempo ad alta voce insieme. Funziona meglio di quanto pensiate.",
      ],
      faq: [
        ["Come funziona il Love Tester?", "Misura il tempo, non i nomi. A ogni battito toccate entrambi, e più i tocchi sono vicini tra loro e al tempo, più alto è il punteggio d'amore."],
        ["Possiamo giocare su due telefoni?", "Sì. Scegliete Online e manda il link al partner. Premete entrambi Pronto e la macchina vi dà l'attacco nello stesso momento."],
        ["Come fare 100% al test dell'amore?", "Tocca insieme al tuo partner, esattamente a tempo, per tutta la manche. Più i vostri tocchi cadono vicini, più il misuratore si scalda; restate a tempo fino alla fine e la macchina dice Anime gemelle."],
      ],
    },
    escaperoom: {
      intro:
        "Gioca gratis a un escape room online per due nel browser: La casa dell'orologiaio. Tu sei chiuso nello studio, il tuo amico nel laboratorio accanto, e ogni stanza ha gli indizi per i lucchetti dell'altra. Leggigli i tuoi orologi, fatti leggere i suoi barattoli, passatevi un ingranaggio e una chiave dallo sportello e girate le maniglie insieme per uscire. Circa 20 minuti, senza download, ogni stanza in vero 3D. Quattro casi da risolvere: La casa dell'orologiaio, Il vagone letto (due scompartimenti di un treno notturno), Suite 214 (due suite di un grand hotel anni Venti) e quello difficile, La Galleria di notte: un museo dopo la chiusura, tre stanze e quattordici lucchetti.",
      howTo: [
        "Scegli un caso, premi Gioca con un amico e manda il link d'invito. Ognuno ha una delle sue due stanze.",
        "Trascina per guardarti intorno nella stanza e tocca ciò che ti incuriosisce per vederlo da vicino. I lucchetti si aprono dai primi piani.",
        "I tuoi indizi aprono i suoi lucchetti e i suoi i tuoi, quindi parlate: scrivete nel tubo acustico, mandate un messaggio veloce o chiamatevi.",
        "Passatevi oggetti dallo sportello nella parete. Quando le due porte sono aperte, girate le maniglie nello stesso momento per fuggire.",
      ],
      tips: [
        "Descrivi esattamente ciò che vedi: misure, colori, simboli e ordine delle cose contano.",
        "Bloccati? Ogni lucchetto ha tre aiuti, dalla spintarella alla soluzione. Ogni tre aiuti si perde una stella.",
        "Giocate su un computer e un telefono, o su due telefoni sullo stesso divano: ognuno ha bisogno del suo schermo.",
      ],
      faq: [
        ["Come si gioca a un escape room online per due?", "Ogni giocatore apre la sua stanza sul proprio dispositivo. Gli indizi per i lucchetti di una stanza sono nell'altra: vi descrivete cosa vedete e vi passate oggetti da uno sportello finché entrambe le porte sono aperte."],
        ["Questo escape room online è gratis?", "Sì. È gratis, funziona nel browser su telefono e computer e non serve né download né account."],
        ["Posso giocare all'escape room da solo?", "Sì. Premi Gioca da solo su qualsiasi caso e giochi tu entrambe le stanze: tocca il pulsante della stanza in alto per cambiare, e ciò che metti nello sportello arriva subito nell'altra stanza. Una serratura che vuole tutti e due ti lascia 15 secondi per andare da una porta all'altra. Le fughe da solo contano nella stessa classifica di quelle in coppia."],
        ["Quanto dura?", "La maggior parte delle coppie esce dalla casa dell'orologiaio in 15-30 minuti. Finite sotto i 18 minuti con pochi aiuti per tre stelle."],
        ["Quanti casi ci sono?", "Quattro: La casa dell'orologiaio, Il vagone letto, Suite 214 e La Galleria di notte. Ognuno ha le sue stanze, i suoi enigmi e il suo modo di passarsi gli oggetti: uno sportello, la fessura sotto una porta, un montavivande o la fessura degli oggetti smarriti."],
        ["Perché La Galleria di notte è difficile?", "Ogni indizio è diviso tra le due stanze, quindi nessuno apre un lucchetto da solo. Tre codici sbagliati di fila bloccano quel lucchetto per 20 secondi, gli aiuti si aprono dopo tre minuti e ognuno aggiunge due minuti al vostro tempo. Alla fine vi ritrovate nel caveau e tirate le due leve entro due secondi."],
      ],
    },
    twotruths: {
      intro:
        "Gioca gratis online a Due verità e una bugia: il classico per conoscersi meglio, in coppia, con gli amici o a una festa. Scrivi tre cose su di te, due vere e una bugia, e gli altri provano a scoprire la bugia. Ti mancano idee? Tocca Dammi un'idea per inizi di frase da cinque pacchetti, da Tra amici a Festa. Passatevi un solo telefono o giocate ognuno sul suo con un link d'invito.",
      howTo: [
        "Aggiungi i nomi (da 2 a 8), scegli un pacchetto e quanti turni a testa, poi tocca Apri il fascicolo.",
        "Chi racconta scrive tre frasi su di sé, segna la bugia e conferma. Gli altri non guardano.",
        "Passa il telefono: ognuno sceglie la frase che pensa sia la bugia. Prima puoi fare una domanda a chi racconta.",
        "La bugia viene timbrata: 10 punti a chi l'ha scoperta e 10 a chi racconta per ogni giocatore fregato. Poi racconta la storia di una delle verità.",
      ],
      tips: [
        "Le bugie migliori sono noiose: un piccolo dettaglio credibile batte una storia assurda.",
        "Fai sembrare una verità così improbabile da sembrare la bugia.",
        "Online tutti scrivono insieme, così un giro è veloce anche in otto.",
      ],
      faq: [
        ["Come si gioca a Due verità e una bugia?", "Ogni giocatore dice tre frasi su di sé: due vere e una bugia. Gli altri indovinano quale è la bugia. Scoprirla dà punti a chi indovina; fregare gli altri dà punti a chi racconta."],
        ["Quali sono buone idee per due verità e una bugia?", "Funzionano meglio i fatti piccoli e precisi: il tuo primo lavoro, un cibo che odi, un posto dove sei stato. Tocca Dammi un'idea nel gioco per inizi di frase su infanzia, viaggi, la coppia e altro."],
        ["Si può giocare a Due verità e una bugia online?", "Sì. Scegli Online, invita amici o partner con un link e ognuno gioca sul proprio telefono. È gratis e non serve scaricare nulla."],
      ],
    },
    minddial: {
      intro:
        "Gioca gratis a Mind Dial: un gioco di indizi da 2 a 8 giocatori. Ogni carta è una scala tra due opposti, come Freddo e Caldo. Un giocatore vede in segreto dove si trova il bersaglio e dà un indizio; gli altri girano l'ago per trovarlo. Si fanno punti in squadra, perfetto per coppie, amici e famiglia. Passatevi un telefono o giocate su più telefoni con un link.",
      howTo: [
        "Aggiungi i nomi (da 2 a 8), scegli 6 o 10 carte e premi Inizia.",
        "Chi dà l'indizio prende il telefono, guarda il bersaglio segreto e pensa a un indizio adatto a quel punto della scala. Lo dice ad alta voce o lo scrive.",
        "Passa il telefono: gli altri leggono l'indizio, trascinano l'ago dove pensano sia il bersaglio e confermano.",
        "Compare il bersaglio: 4 punti al centro, 3 vicino, 2 quasi. Chi dà l'indizio cambia a ogni carta. Alla fine si sommano i punti della squadra.",
      ],
      tips: [
        "Un buon indizio sta a metà strada: tra Freddo e Caldo, \"minestra\" punta più caldo di \"gelato\".",
        "Parlatene prima di confermare. Discutere sull'ago è metà del divertimento.",
        "Su più telefoni ognuno sistema il proprio ago e la squadra prende la media.",
      ],
      faq: [
        ["Come si gioca a Mind Dial?", "Un giocatore vede un punto nascosto su una scala tra due opposti e dà un indizio. Gli altri girano l'ago dove pensano che sia. Più ci si avvicina, più punti fa tutta la squadra."],
        ["Quanti possono giocare?", "Da 2 a 8, su un telefono condiviso o ognuno sul proprio con un link d'invito."],
        ["È gratis?", "Sì, gratis e nel browser, senza download né account."],
      ],
    },
    mash: {
      intro:
        "Gioca a MASH online gratis: il classico gioco di carta delle medie per predire il futuro, su un foglio di quaderno. MASH sono le iniziali inglesi delle quattro case: Mansion, Apartment, Shack, House (villa, appartamento, baracca, casa). Scrivi quattro opzioni per luna di miele, lavoro, animale, mezzo e serata ideale (o tieni le nostre idee), disegna la spirale e MASH conta fino al tuo futuro. In coppia? Scrivete le opzioni dell'altro e ridete di gusto.",
      howTo: [
        "Scrivi di chi è il futuro e riempi quattro opzioni per riga, oppure tocca il dado per nuove idee.",
        "Premi Disegna la spirale e tocca Stop quando vuoi. Il numero di giri è il tuo numero magico.",
        "MASH conta tra tutte le opzioni e cancella quella su cui cade, saltando le righe che ne hanno già una sola.",
        "Quando ogni riga ha una sola opzione, quello è il tuo futuro. Condividilo, gira ancora o fai quello del partner.",
      ],
      tips: [
        "Mescola opzioni da sogno e opzioni assurde: i futuri buffi sono i più belli da condividere.",
        "In coppia: scrivi in segreto le opzioni del partner e lascia disegnare a lui la spirale.",
      ],
      faq: [
        ["Cosa vuol dire MASH?", "Le iniziali inglesi di Mansion, Apartment, Shack e House: i quattro posti dove potresti vivere. Le altre righe le scegli tu."],
        ["Come funziona il conteggio?", "Il tuo numero magico conta tra tutte le opzioni rimaste e cancella quella su cui cade, finché ogni riga ne ha una sola."],
        ["Cos'è il gioco MASH?", "Un gioco di divinazione su carta dei tempi della scuola: scrivi opzioni per casa, lavoro, animale e altro, disegni una spirale per avere un numero magico e conti fino a un solo futuro. È solo per ridere."],
        ["Come si gioca a MASH su carta?", "Scrivi MASH in alto, quattro opzioni per ogni lista e disegna una spirale finché qualcuno dice stop; conta i giri. Conta le opzioni con quel numero cancellando quella su cui cadi, finché in ogni lista ne resta una."],
      ],
    },
    fortune: {
      intro:
        "Gioca gratis a inferno e paradiso di carta: il classico della scuola, fatto per due. Uno muove la carta, l'altro sceglie un colore e due numeri, e l'ultima linguetta svela una previsione. Quattro mazzi (Amore, Il nostro futuro, Sfide per due e Idee per uscire), oppure scrivi le tue otto previsioni e manda il link al tuo partner.",
      howTo: [
        "Scegli un mazzo. Il tuo partner sceglie uno dei quattro colori.",
        "L'indovino si apre una volta per ogni lettera del colore, in larghezza e in altezza a turno. Il tuo partner sceglie uno dei numeri che si vedono.",
        "Si apre altrettante volte. Il tuo partner sceglie un ultimo numero e quella linguetta si alza con la previsione.",
        "Chiedi ancora con lo stesso o piegane uno nuovo con otto previsioni nuove.",
      ],
      tips: [
        "A turno: uno muove la carta, l'altro sceglie, poi vi scambiate.",
        "Sfide per due e Idee per uscire sono da fare davvero: provatene una stasera.",
        "Crea il tuo: scrivi otto frasi dolci e manda il link, così il tuo partner apre l'indovino che hai piegato.",
      ],
      faq: [
        ["Come funziona il gioco inferno e paradiso?", "Scegli un colore e si apre una volta per lettera, scegli un numero e si apre altrettante volte, poi scegli un ultimo numero e alzi la sua linguetta per leggere la previsione."],
        ["Posso scrivere le mie previsioni?", "Sì. Scegli Crea il tuo, scrivi otto previsioni e gioca con quelle o manda il link al tuo partner."],
        ["È gratis?", "Sì. È gratis nel browser, su telefono o computer, senza download."],
        ["Come si fa inferno e paradiso di carta?", "Prendi un foglio quadrato, piega i quattro angoli al centro, giralo e piega di nuovo gli angoli al centro. Piegalo a metà nei due sensi e infila le dita nelle quattro tasche. Scrivi colori fuori, numeri dentro e un messaggio sotto ogni linguetta."],
        ["Cosa scrivere in inferno e paradiso?", "Colori sulle quattro facce esterne, otto numeri sulle facce interne e otto messaggi sotto le linguette: domande, penitenze o idee. Qui puoi scegliere un pacchetto o scrivere i tuoi otto messaggi."],
      ],
    },
    coupleshow: {
      intro:
        "Gioca gratis a Quiz di coppia: un quiz televisivo rétro per due, nello spirito dei classici quiz per sposini, su un solo telefono. A ogni domanda, la persona di cui si parla sceglie in segreto la propria risposta, passa il telefono e il partner indovina. Se coincide, punti: 10 nella manche 1, 20 nella 2 e 30 nella finale. Tre manche, dodici domande, due podi e un grande pulsante rosso.",
      howTo: [
        "Scrivete i vostri nomi e toccate Inizia lo show.",
        "La scheda dice di chi parla la domanda. Quella persona sceglie la risposta mentre l'altra non guarda.",
        "Passate il telefono. Il partner indovina; se coincide, prende i punti della manche.",
        "Premete il pulsante per la domanda successiva. Dopo tre manche, la finale mostra quante ne avete indovinate.",
      ],
      tips: [
        "Non pensateci troppo: il primo istinto di solito è giusto.",
        "Parlate di ogni errore. Le sorprese sono la parte migliore.",
        "La manche 3 parla di voi due e vale il triplo, quindi tutto può cambiare.",
      ],
      faq: [
        ["Come si gioca a un quiz di coppia in casa?", "Uno risponde in segreto a una domanda su di sé, l'altro indovina e, se coincide, fa punti. Lo show delle coppie gestisce domande, turni e punteggi su un solo telefono."],
        ["Facciamo punti tutti e due?", "Sì. Chi indovina prende i punti, quindi segnate entrambi."],
        ["È gratis?", "Sì. È gratis nel browser, senza download e senza registrazione."],
        ["Come si gioca a un quiz di coppia a casa?", "Uno risponde in segreto a una domanda su di sé e l'altro prova a indovinare; se coincide, prende punti. Il Quiz di coppia gestisce domande, turni e punti su un solo telefono."],
        ["Quante domande ci sono?", "Ogni show ha tre manche da quattro domande, scelte da un gruppo più grande, così il successivo chiede altre cose."],
      ],
    },
    duet: {
      intro:
        "Ritmo in Duo è un gioco ritmico gratuito per due nel browser. Uno suona la melodia sulla keytar, l'altro la batteria, e le note scendono su due piste a tempo di musica. Le note dorate del duetto scendono su entrambe le piste insieme: prendetele insieme per riempire l'Armonia e attivare la modalità Duetto con punti doppi. 24 brani originali, dal valzer alla disco, tre difficoltà e una band di tartarughe. Giocate su una tastiera, su un telefono con tre tasti a testa o online su due telefoni con un link d'invito.",
      howTo: [
        "Il giocatore 1 (rosa, la melodia) suona con A, S e D. Il giocatore 2 (blu, la batteria) con J, K e L o le frecce. Sul telefono ognuno ha tre tasti in basso.",
        "Premi il tasto della corsia proprio quando la nota tocca la linea in fondo. Perfetto, Ottimo e Buono danno punti; una nota che scappa è Mancata.",
        "Le note dorate scendono su entrambe le piste insieme. Prendetele insieme e l'Armonia sale; anche i colpi perfetti la riempiono, gli errori la svuotano.",
        "Con l'Armonia piena parte la modalità Duetto: per otto battiti ogni punto vale doppio. Finite il brano per un voto da S a D; ogni brano sblocca il successivo.",
      ],
      tips: [
        "Ascoltate oltre a guardare: le note della melodia seguono il motivo, quelle della batteria seguono cassa, rullante e charleston.",
        "Contate insieme prima delle note dorate, anche ad alta voce. Prenderle insieme vale molto più di una lunga combo da soli.",
        "Iniziate da Facile: meno note, niente charleston e cadono più lente.",
      ],
      faq: [
        ["Possiamo giocare su due telefoni?", "Sì. Scegli Online, crea un tavolo e manda il link al tuo partner: ognuno suona la sua parte sul proprio telefono e il brano parte insieme su entrambi."],
        ["Posso giocare da solo?", "No, Ritmo in Duo è fatto per due: uno suona la melodia e l'altro la batteria. Online puoi giocare con qualcuno che non ti è accanto."],
        ["Come si prende una S?", "Prendete circa il 94% delle note in due. I perfetti contano di più, e tenere piena l'Armonia raddoppia il punteggio."],
      ],
    },
    armory: {
      intro:
        "Gioca gratis ad Armory Range: uno sparatutto in prima persona in cui costruisci un'armeria e ripulisci un poligono di tiro dai nemici. Compra armi, rilascia un'arma sulla sua gemella per potenziarla e passa da una piccola pistola a fucili con mirino, una mitragliatrice a nastro e una minigun: 16 modelli in tre serie, poi stelle all'infinito. Sul poligono l'arma spara da sola finché il mirino è su un bersaglio: conta dove miri e quando ricarichi. I colpi alla testa rendono il doppio, le serie moltiplicano le monete e la cassa dei rifornimenti regala un'arma ogni pochi minuti. Senza download, su computer o telefono.",
      howTo: [
        "Premi Gioca per iniziare la missione successiva. I nemici entrano dalle porte e si riparano dietro casse e barili.",
        "Mira con il mouse o trascinando il dito sul telefono. L'arma spara da sola finché il mirino è su qualcuno; anche un clic o il tasto tenuto premuto sparano.",
        "L'anello di ogni nemico si riempie prima che ti spari. Abbatti prima chi ha l'anello quasi pieno e non lasciare che la barra della vita arrivi a zero.",
        "Premi R (o Ricarica sul telefono) per ricaricare. Premi di nuovo quando la barra è nel segno dorato per una ricarica perfetta: caricatore pieno all'istante e più danni finché non si svuota.",
        "Apri l'Armeria (il pulsante in alto o E) per comprare armi. Rilascia un'arma sulla sua gemella per salire di livello e tocca un'arma per impugnarla. Ogni arma nella rastrelliera fa guadagnare monete.",
        "La scheda Munizioni vende proiettili pesanti, caricatori estesi, mani rapide e punte cave. Completa le missioni per monete e fino a tre stelle, e rigioca quelle già superate.",
      ],
      tips: [
        "Mira alla testa: un colpo alla testa fa il doppio dei danni e un'uccisione alla testa rende il doppio.",
        "Tieni viva la serie: ogni tre uccisioni senza essere colpito il moltiplicatore di monete sale, fino a ×2,5.",
        "Unisci una coppia prima di comprare ancora: i prezzi salgono a ogni arma comprata, unire è gratis.",
        "Apri la cassa dei rifornimenti appena trema: dà un'arma gratis, a volte di un livello più alto.",
        "Gli scudi fermano i colpi al corpo: aspetta la testa o usa un fucile di precisione.",
        "Con un fucile di precisione, un colpo mortale alla testa avvicina la vista, e un colpo solo rallenta il tempo per un attimo.",
        "Ricarica tra un'ondata e l'altra, non in pieno scontro, e cerca sempre il segno dorato.",
      ],
      faq: [
        ["Armory Range è gratis?", "Sì. Si gioca nel browser su gamelake.com, senza download né registrazione, su computer, tablet o telefono."],
        ["Come potenzio un'arma?", "Rilascia un'arma su un'altra dello stesso livello in armeria. La coppia diventa un'arma del livello successivo, con più danni e più monete al secondo."],
        ["Quante armi ci sono?", "Sedici modelli, dalla pistola Pip alla minigun Spinner, in tre serie: Field, Mk II con anello dorato e Mk III con anello ciano. Oltre il livello 48 le armi guadagnano stelle."],
        ["Tengo le monete se fallisco una missione?", "Sì. Ogni uccisione paga subito e resta tua, che tu vinca o perda. Completare la missione aggiunge un bonus e fino a tre stelle."],
        ["Guadagno mentre non gioco?", "Sì. La rastrelliera continua a guadagnare a metà velocità fino a due ore con il gioco chiuso."],
        ["Devo cliccare per sparare?", "No. L'arma spara da sola finché il mirino è su un bersaglio, così puoi concentrarti su mira, testa e ricarica."],
        ["Posso giocare contro un amico?", "Sì. Sfida un amico dà a entrambi gli stessi nemici e la stessa arma in prestito per due minuti; vincono abbattimenti, colpi alla testa e una fine rapida con tanta vita."],
      ],
    },
    riftpatrol: {
      intro:
        "Gioca gratis a Rift Patrol: uno sparatutto su binari in cui i mostri escono da fratture aperte lungo tutta una strada della città. La telecamera ti porta su per la strada, una tappa alla volta, e si gira verso il punto da cui arrivano: una frattura sull'asfalto, uno strappo vicino a un garage, il cancello di un cortile buio o un buco nel cielo che ti fa cadere davanti un diavoletto. Tu miri e spari. Quando un mostro sta per colpire, un mirino si stringe su di lui, verde, giallo e rosso: sparagli prima che si blocchi. Ripulisci una tappa e la sua frattura si chiude. I colpi alla testa riempiono la Furia, che rallenta il tempo. La mappa 1 finisce con il Re Bruto.",
      howTo: [
        "Premi Gioca: la telecamera sale per la Quarta Strada fino alla prima frattura.",
        "Mira e fai clic per sparare, o tocca sul telefono. Sei colpi: R, clic destro o il pulsante Ricarica.",
        "Quando un mostro sta per colpire, un mirino si stringe su di lui dal verde al rosso. Spara prima che si blocchi o perdi una vita.",
        "Ripulisci ogni tappa e la telecamera si gira verso la prossima. Alla fine spara agli occhi del Re Bruto quando alza la mazza.",
      ],
      tips: [
        "Mira alla testa: danno doppio, punti doppi e la Furia si riempie.",
        "Spara prima al mirino più rosso, non al mostro più vicino.",
        "Se si apre una frattura nel cielo, un diavoletto sta per caderti davanti.",
        "Ricarica mentre la telecamera si muove, non quando un mirino è rosso.",
      ],
      faq: [
        ["Rift Patrol è gratis?", "Sì. Si gioca nel browser, senza download né registrazione, su computer o telefono."],
        ["Cosa vuol dire il mirino su un mostro?", "Che sta per colpire. Parte largo e verde, si stringe sul giallo e diventa rosso appena prima del colpo."],
        ["Come batto il Re Bruto?", "Spara agli occhi luminosi quando alza la mazza: due colpi lo stordiscono. Abbatti i diavoletti che chiama."],
      ],
    },
    hardest: {
      intro:
        "Gioca gratis a Il Gioco Più Difficile: un gioco di schivate visto dall'alto in cui guidi un cubo rosso dalla zona verde di partenza al traguardo dorato mentre sfere blu spazzano il pavimento su percorsi fissi. Prendi tutte le monete, riposati sulle zone verdi e conta i tuoi errori in 40 livelli divisi in quattro mondi. Niente download, su computer e su telefono.",
      howTo: [
        "Scegli un mondo e un livello nella schermata iniziale e premi Gioca. Ogni livello superato apre il successivo.",
        "Muoviti con le frecce o WASD. Sul telefono appoggia il dito dove vuoi e trascinalo nella direzione in cui vuoi andare; il cubo si muove finché tieni premuto e si ferma quando lasci.",
        "Toccare una sfera blu è un errore: torni all'ultima zona verde raggiunta e le monete prese da allora tornano al loro posto. Un cubo rosso fantasma segna il punto.",
        "Prendi tutte le monete d'oro e raggiungi il traguardo dorato per superare il livello. Premi R o il pulsante di riavvio nella barra per ricominciare il livello quando vuoi.",
      ],
      tips: [
        "Guarda prima di muoverti. Ogni sfera ripete lo stesso percorso alla stessa velocità: un varco che si apre una volta si riaprirà.",
        "Resta su una zona verde finché le sfere non sono dove vuoi, poi parti in un'unica corsa.",
        "Prendi una moneta e torna subito su una zona sicura: la moneta conta solo quando arrivi con lei su una zona verde.",
        "Segui una sfera lungo la sua corsia invece di andarle incontro. Subito dietro una sfera è il posto più sicuro.",
        "Usa i cubi fantasma. Dove si accumulano, lì il tuo tempismo sbaglia.",
        "In diagonale non vai più veloce che in linea retta: taglia gli angoli solo se il percorso è davvero più corto.",
        "Bloccato? Insegnami manda il fantasma di Hops nel livello accanto a te. Seguilo una volta e poi prova da solo; quella partita non conta in classifica.",
      ],
      faq: [
        ["Il gioco è giusto?", "Sì. Le sfere seguono percorsi fissi che dipendono solo dal tempo, mai da dove ti trovi. Ogni livello è stato superato da un giocatore di prova che può essere un po' in anticipo o in ritardo a ogni mossa: tutti si battono con l'abilità."],
        ["Gli errori costano qualcosa?", "No. Gli errori si contano, non si puniscono. Senza errori ottieni tre stelle, con al massimo tre errori due, altrimenti una."],
        ["Quanti livelli ci sono?", "Quaranta livelli in quattro mondi da dieci: Pattuglia, Ingranaggi, Labirinto e Tempesta."],
        ["Posso giocare sul telefono?", "Sì. Tieni il telefono in verticale e il livello ruota in modo che la partenza sia in basso; trascina in un punto qualsiasi dello schermo per muoverti."],
        ["Cosa conta la classifica?", "Le stelle che hai vinto in tutti i livelli superati: meno errori in più livelli ti fanno salire."],
      ],
    },
    streetfootball: {
      intro:
        "Calcio di strada è un gioco di calcio in 3D gratis nel browser: un uno contro uno su un campo dentro un vecchio magazzino. Corri, salta, colpisci di testa, calcia al volo, entra in scivolata e riempi la barra Super per un tiro infuocato che butta giù l'avversario. Premi Gioca e trovi un avversario in pochi secondi, oppure manda a un amico il link della schermata iniziale e giocate online. Una partita dura 90 secondi; in parità vince il prossimo gol. Niente download, niente registrazione.",
      howTo: [
        "Muoviti con A e D (o le frecce) e salta con W. La porta che attacchi è dall'altra parte; la tua è dietro di te.",
        "Premi Spazio per calciare. A terra è un tiro in porta, in aria un tiro al volo. Tieni verso la porta per un tiro forte e rasoterra, o all'indietro per un pallonetto.",
        "Premi E per saltare e colpire di testa. Un colpo di testa in cima al salto manda la palla verso la porta.",
        "Premi S per la scivolata. Se arrivi prima sulla palla, parte via; se butti giù solo il giocatore, è fallo. Il secondo fallo è un cartellino giallo, il terzo un rosso, che regala un gol agli altri.",
        "Con la palla dietro di te, premi Spazio: dall'altezza del ginocchio in su fai una rovesciata, a terra una giravolta che finisce in tiro. Correndo all'indietro su una palla che rotola, giri con lei da solo.",
        "Ogni buon tocco riempie la barra Super. Quando è piena, il prossimo tiro o colpo di testa è un Super: la palla prende fuoco e butta giù chi colpisce.",
      ],
      tips: [
        "Non inseguire la palla fino alla tua porta: superala e lascia che la giravolta la porti fuori.",
        "Tieni il Super per una palla davanti alla porta. Se colpisce l'avversario lo butta giù, ma la palla rimbalza.",
        "Entra in scivolata solo se arrivi prima sulla palla. Dopo due falli sei a una scivolata dal regalare un gol.",
        "I colpi di testa vincono le palle alte. Salta presto quando la palla scende verso di te.",
      ],
      faq: [
        ["Posso giocare con un amico?", "Sì. La schermata iniziale ha un link pronto per il tuo amico: mandaglielo e la partita parte su entrambi gli schermi quando lo apre."],
        ["Posso giocare sul telefono?", "Sì. Gira il telefono in orizzontale; i pulsanti sullo schermo servono per muoverti, saltare, colpire di testa, scivolare e tirare."],
        ["Perché la palla ferma sopra la porta non è stata gol?", "Il gol vale solo se la palla entra sotto la traversa. La parte alta di ogni porta è chiusa da una rete e la palla torna in gioco."],
        ["Il gioco è finito?", "È una versione di prova: nuova e ancora in messa a punto. Se qualcosa non va, diccelo con Segnala un problema sotto il gioco."],
      ],
    },
    penalty: {
      intro:
        "Calci di rigore è un gioco di rigori in 3D gratis nel browser. Cinque rigori a testa contro Hops, poi ad oltranza: tiri e pari. Scorri attraverso il pallone per piazzare il tiro, curva il gesto per metterla a giro sotto l'incrocio, oppure fai il cucchiaio a un portiere che parte troppo presto. In porta leggi la rincorsa del tiratore e tuffati al tiro. Gioca contro Hops a Facile, Normale o Difficile, oppure online contro un amico con un link. Niente download, niente registrazione e niente soldi: solo calcio.",
      howTo: [
        "Per tirare, scorri dal pallone verso il punto della porta che vuoi. Più scorri veloce, più il tiro è forte; conta solo l'ultimo gesto, quindi lascia mentre il dito si muove ancora.",
        "Curva il gesto per l'effetto: se piega a sinistra, il pallone va a sinistra; se piega a destra, a destra. Un gesto dritto va dritto.",
        "Premi Cucchiaio (o tieni premuto Maiusc al computer) per un pallonetto che scende sotto la traversa, perfetto contro un portiere che parte presto.",
        "In porta, scorri dove vuoi tuffarti. Parti al tiro: se parti prima, un buon tiratore se ne accorge e cambia angolo.",
        "Ognuno tira cinque rigori. In caso di parità si va ad oltranza: un tiro a testa finché uno segna e l'altro sbaglia.",
      ],
      tips: [
        "Rasoterra e forte nell'angolo batte il portiere più spesso di un tiro debole sotto l'incrocio. Tieni l'incrocio per quando tiri davvero forte.",
        "Cambia angolo. A Normale e Difficile Hops ricorda dove tiri e comincia a indovinare.",
        "Guarda la rincorsa: una rincorsa larga da un lato di solito incrocia il tiro. Tocca la faccia di Hops per un suggerimento.",
      ],
      faq: [
        ["Posso tirare rigori contro un amico?", "Sì. Scegli Gioca online e mandagli il link. Scegliete insieme, tiro e tuffo, poi il rigore si gioca su entrambi gli schermi."],
        ["È un gioco d'azzardo?", "No. Calci di rigore è un gioco di calcio gratuito, senza soldi, senza scommesse e senza premi. Giochi per il punteggio e il tuo posto in classifica."],
        ["Posso giocare sul telefono?", "Sì. Tieni il telefono in verticale e scorri con il pollice. Al computer si gioca con il mouse."],
        ["Come do l'effetto al pallone?", "Fai un gesto curvo. Più si piega, più il pallone gira, come mostra l'indicatore dell'effetto mentre scorri."],
      ],
    },
    pool: {
      intro:
        "Biliardo è un gioco di biliardo americano a 8 palle, gratis, direttamente nel browser. Spacca il triangolo, scegli tra piene e rigate, ripulisci il tuo gruppo e imbuca l'8 nella buca che hai dichiarato. Il tavolo si comporta come uno vero: la bianca prende effetto a seguire, retro e laterale, le biglie si trasmettono il movimento negli urti e rimbalzano in modo realistico sulle sponde. Sfida Hops in modalità Facile, Media o Difficile, oppure passa lo stesso telefono a un amico per una partita in due. Nessun download, nessuna registrazione.",
      howTo: [
        "Trascina in un punto qualsiasi del tavolo per far ruotare la stecca attorno alla bianca. Il dito non fa scattare la stecca: la direzione cambia in base a quanto ti sposti. Tocca una biglia per mirare dritto su di lei e usa la barra sotto il tavolo per le regolazioni di precisione.",
        "Tira giù la barra della potenza a destra e rilascia per tirare: più la porti in basso, più il colpo sarà forte. Nella vista dall'alto puoi anche afferrare la stecca dietro la bianca e tirarla indietro.",
        "Tocca la bianca nell'angolo per dare effetto: colpisci in basso per il retro (la bianca torna indietro), in alto per l'effetto a seguire, a sinistra o a destra per l'effetto laterale.",
        "La prima biglia che imbuchi dopo la spaccata decide il tuo gruppo: piene (1–7) o rigate (9–15). Imbuca tutte e sette, poi l'8. Prima del colpo decisivo scegli la buca: se l'8 finisce in un'altra, perdi la partita.",
        "I falli regalano all'avversario la bilia in mano: bianca in buca, prima biglia toccata del gruppo sbagliato, bianca che non tocca nulla, oppure nessuna biglia che raggiunge una sponda dopo il contatto.",
      ],
      tips: [
        "Pensa sempre al tiro successivo: dopo aver imbucato, dove si fermerà la bianca? Un po' di retro o di seguire ti lascia una buca facile.",
        "Alla spaccata colpisci la biglia in testa al triangolo in pieno e con forza. Una spaccata debole lascia il triangolo compatto e regala il tavolo aperto all'avversario.",
        "Se non hai un tiro buono, gioca di sicurezza: porta la bianca dietro le tue biglie in modo che l'avversario non abbia un tiro pulito.",
      ],
      faq: [
        ["Posso giocare a biliardo con un amico?", "Sì. Scegli Passa e gioca e passa il telefono dopo ogni turno, oppure giocate sullo stesso computer."],
        ["Cosa succede se imbuco l'8 in anticipo?", "Perdi la partita, come nel vero 8-ball. L'unica eccezione è l'8 imbucato alla spaccata: in quel caso viene rimesso sul punto di partenza."],
        ["Come do l'effetto alla bianca?", "Tocca la bianca nell'angolo e trascina il puntino rosso: in basso per il retro, in alto per l'effetto a seguire, a sinistra o a destra per l'effetto laterale. Il puntale della stecca si sposta di conseguenza."],
        ["Posso giocare dal telefono?", "Sì. Biliardo si gioca in verticale sullo smartphone, con il tavolo che si sviluppa lungo lo schermo e i comandi a portata di pollice."],
      ],
    },
    seesaw: {
      intro:
        "Altalena è un gioco cooperativo di equilibrio per due, gratis nel browser. Due amici condividono un'asse su un perno: salta su un'estremità e l'altra lancia in aria il tuo compagno. Usa questi lanci per raccogliere tutte le leccornie sullo schermo. Gioca su una tastiera, su un telefono con i comandi per ciascuno, o online su due telefoni con un link. 36 livelli in tre mondi, con pinguini, coniglietti o sale e pepe.",
      howTo: [
        "Il giocatore 1 si muove con A e D, salta con W e fa il pestone con S. Il giocatore 2 usa le frecce. Sul telefono ognuno usa un lato dello schermo.",
        "Mettiti su un'estremità dell'altalena. Quando il tuo compagno atterra sull'altra, la tua si alza e ti lancia in aria.",
        "Più forte è l'atterraggio, più alto è il lancio: lasciati cadere da un blocco alto o premi giù in aria per un pestone sull'asse.",
        "In volo, spostati a sinistra o a destra per prendere una leccornia o un bordo. Raccogli tutte le leccornie per superare il livello; sii veloce per tre stelle.",
      ],
      tips: [
        "Prima di un lancio controlla che chi deve volare sia proprio in punta all'asse: lì il lancio è più alto.",
        "Mancato? L'asse resta inclinata dalla tua parte, al tuo compagno basta risaltare sopra.",
        "Lontani? Scegli Online e manda il link: ognuno gioca sul suo telefono.",
      ],
      faq: [
        ["Possiamo giocare su due telefoni?", "Sì. Scegli Online, crea un tavolo e manda il link al tuo compagno: ognuno gioca sul suo telefono."],
        ["Si può giocare in due su un telefono?", "Sì. In Due giocatori ognuno ha i pulsanti dal proprio lato dello schermo: sinistra, destra, salto e pestone."],
        ["Come ottengo tre stelle?", "Raccogli tutte le leccornie in fretta. Ogni livello ha un tempo da battere: battilo per tre stelle, un po' di più per due."],
      ],
    },
    threelegged: {
      intro:
        "Corsa a tre gambe è un gioco gratuito di corsa a tre gambe in coppia, direttamente nel browser. Tu e il tuo compagno avete le gambe interne legate con un nastro rosso, e correte bene solo se vi muovete come uno solo: toccate tutti e due Passo a ogni battito della musica e Salta insieme davanti a ogni ostacolo. Sfidate le squadre di Hops nella Coppa della Festa dello Sport, in tre corse, su una tastiera (una o due coppie), su un telefono in orizzontale oppure online fino a quattro coppie, ognuno sul proprio dispositivo. Senza download.",
      howTo: [
        "Tocca Passo a ogni battito. I battiti si alternano: con LEGA avanzano le gambe legate, con FUORI quelle esterne. Segui le caselle sulla pista dei passi e tocca quando ognuna arriva alla linea gialla.",
        "Toccate tutti e due a ogni battito. A tempo e insieme fate un passo pieno; un po' fuori tempo barcollate e rallentate; un battito saltato (o due tocchi) è un inciampo, e due di fila vi fanno cadere entrambi.",
        "Quando compare «Saltate insieme!», toccate Salta tutti e due entro un quarto di secondo, subito prima dell'ostacolo. In ritardo, ci finite contro e cadete.",
        "Su una tastiera il giocatore 1 fa il passo con A e salta con W, il giocatore 2 fa il passo con L e salta con I; una seconda coppia usa V e F, N e J. Su un telefono in orizzontale ognuno ha un grande pulsante Passo e uno Salta nel suo angolo.",
        "Una coppa è fatta di tre corse: Riscaldamento, Ostacoli e La finale, ogni volta un po' più veloci. Ogni corsa dà 4, 3, 2 o 1 punti in base al posto, e vince la coppa la coppia con più punti.",
      ],
      tips: [
        "Tocca a tempo, non il più veloce possibile: un tocco in più conta come inciampo.",
        "Contate ad alta voce, «lega, fuori, lega, fuori». Le coppie che parlano restano al passo.",
        "Una lunga serie di passi a tempo vi rende ogni volta un po' più veloci: una corsa pulita batte una corsa frenetica.",
      ],
      faq: [
        ["Quante persone possono giocare?", "Due giocatori formano una coppia. Giocate una coppia su un telefono, una o due su una tastiera, oppure da 2 a 8 persone online, due per coppia. Hops corre nelle corsie vuote e fa coppia con chi arriva da solo."],
        ["Come si vince una corsa a tre gambe?", "Restando al passo: muovete insieme le gambe legate, poi insieme quelle esterne, con un conteggio regolare. Passi corti e uguali battono quelli lunghi e frettolosi, e parlarsi («lega, fuori») vi tiene uniti."],
        ["È gratis?", "Sì. È gratis nel browser su telefono e computer, senza download né registrazione."],
        ["Posso giocare online con gli amici?", "Sì. Scegli Online e invita gli amici con un link o un codice, oppure usa la partita rapida. Ognuno guida una gamba di una coppia dal proprio dispositivo."],
      ],
    },
    dominorush: {
      intro:
        "Domino Rush è un gioco io gratis per 16 giocatori, nel browser, e ognuno gioca per sé. Corri su una grande pista di carta e a ogni passo lasci dietro di te una tessera del domino in piedi: la tua fila. I pacchi a terra ti riempiono la mano. Abbatti la tua fila e un'onda la percorre dal capo più vicino a te; ogni tessera che cade è un punto per te. Una tessera che cade abbatte anche ogni tessera in piedi lì vicino, anche quelle degli altri, e quei punti sono tuoi: attraversa la fila di un rivale prima di abbattere. Ma se un'onda partita da un altro risale tutta la tua fila mentre sei al suo capo, vieni abbattuto. Gioca subito ed entri in una pista già in corso, oppure apri una stanza festa e invita gli amici. Niente timer, niente download, niente registrazione.",
      howTo: [
        "Dirigi con il mouse, le frecce o WASD. Sul telefono trascina in un punto qualsiasi della pista e corri in quella direzione.",
        "Passa sopra i pacchi per riempire la mano. Ogni pacco dà cinque tessere e, finché ne hai, ne lasci una in piedi a ogni passo.",
        "Abbatti con Spazio, un clic o il grande pulsante Abbatti sul telefono. Un'onda percorre la tua fila dal capo più vicino e ogni tessera che cade vale un punto. La tessera successiva inizia una fila nuova.",
        "Una tessera che cade abbatte ogni tessera in piedi accanto a lei, di chiunque sia. Attraversa la fila di un rivale, poi abbatti: la tua onda salta nella sua fila e ogni sua tessera che cade è un punto tuo.",
        "Tieni d'occhio la tua fila. Quando il tuo corridore lampeggia di rosso, un'onda che non hai avviato tu la sta risalendo. Abbatti subito: la tua onda dal tuo capo ti protegge.",
        "Se l'onda di un altro raggiunge la tessera più nuova della tua fila mentre le sei accanto, vieni abbattuto e vedi la scheda finale: punti, caduta più grande, miglior posto e tempo.",
      ],
      tips: [
        "Abbatti spesso quando ci sono altri corridori vicino. Una fila lunga vale tanto, ma è anche una lunga miccia.",
        "I punti migliori arrivano dalle file degli altri. Cerca una fila lunga vicina, attraversala e abbatti.",
        "Tieni la mano piena. Senza tessere non lasci una fila e non hai niente da abbattere.",
        "Le file che si incrociano cadono insieme. Prima di attraversare una fila lunga, pensa a quale onda potrebbe arrivarci prima.",
        "Un anello rosso intorno al tuo corridore è pericolo. Abbattere subito è quasi sempre la risposta.",
      ],
      faq: [
        ["Che cos'è Domino Rush?", "Domino Rush è un gioco io da browser per 16 giocatori. Lasci una fila di domino correndo e la abbatti per fare punti, e un'onda può saltare dalla tua fila a quelle degli altri."],
        ["Si gioca a squadre?", "No. Ognuno gioca per sé. Hops occupa i posti liberi con nomi normali, così la pista è sempre piena."],
        ["Come vengo eliminato?", "Solo da un'onda partita da un altro. Se risale la tua fila fino alla tessera più nuova mentre le sei accanto, vieni abbattuto. Abbattere prima la tua fila ti protegge."],
        ["Perdo i punti se vengo abbattuto?", "No. Ogni tessera caduta per te resta nel tuo punteggio. La partita finisce e la scheda finale mostra il totale."],
        ["Come gioco con gli amici?", "Scegli Stanza festa, invita con il link o il codice e scegli quanti posti sono per persone. Tutti correte sulla stessa pista e Hops gioca i posti liberi."],
        ["Domino Rush è gratis?", "Sì. È gratis nel browser su telefono, tablet e computer, senza download né registrazione. Accedi per entrare in classifica."],
      ],
    },
    shadowtag: {
      intro:
        "Shadow Tag è un gioco io di acchiapparella gratis per 16 giocatori, direttamente nel browser, e ognuno gioca per sé. Il sole attraversa il cielo sopra il cortile di una scuola e ogni giocatore proietta un'ombra dalla parte opposta: lunga al mattino e al tramonto, corta a mezzogiorno e più lunga se sei più grande. Metti la tua ombra su un rivale e il suo splendore passa a te. Tieni un giocatore più piccolo tutto dentro la tua ombra per un momento e viene preso, e metà del suo splendore è tua. L'ombra degli alberi è sicura e di notte nessuno può essere preso. Gioca subito ed entri in un cortile già in movimento, oppure apri una stanza della festa e invita gli amici. Niente timer, niente download, niente registrazione.",
      howTo: [
        "Guida con il mouse, le frecce o WASD. Sul telefono trascina in un punto qualsiasi del cortile e corri in quella direzione.",
        "Passa sopra le scintille di sole sparse nel cortile per raccoglierle. Ognuna aggiunge splendore, e più splendore ti fa crescere.",
        "Guarda il sole in cima allo schermo. Le ombre puntano dalla parte opposta: a ovest al mattino, a nord a mezzogiorno, a est al tramonto, e sono più lunghe all'inizio e alla fine della giornata.",
        "Mettiti in modo che la tua ombra cada su un altro giocatore e il suo splendore passa nel tuo. Se un giocatore più piccolo resta tutto nella tua ombra per un momento, è preso e tu prendi metà del suo splendore.",
        "Stai lontano dall'ombra dei più grandi. Mentre una ti copre del tutto si riempie un anello intorno a te: scatta via prima che si chiuda, oppure corri all'ombra di un albero, dove niente ti ruba né ti prende.",
        "Scatta con Spazio, un clic o il pulsante tondo Scatto sul telefono. Dura poco e serve un momento per ricaricarsi: usalo per scappare o per raggiungere.",
        "Se vieni preso vedi la scheda finale: il tuo splendore massimo, quanti hai preso, il tuo miglior posto e il tuo tempo al sole.",
      ],
      tips: [
        "Caccia all'alba e al tramonto. Le ombre lunghe arrivano lontano: è il momento in cui i grandi prendono i piccoli, e in cui devi nasconderti se sei piccolo.",
        "A mezzogiorno puoi raccogliere scintille all'aperto senza troppi rischi: le ombre sono corte ed è difficile prendere qualcuno.",
        "Solo uno più grande può prenderti, ma l'ombra di chiunque può rubarti splendore. Non stare fermo vicino agli altri.",
        "L'ombra degli alberi si sposta col sole. Guarda dove cade prima di correrci.",
        "Uno splendore molto grande ti cade dietro piano piano in scintille. Continua a muoverti e a prendere per restare in cima.",
      ],
      faq: [
        ["Che cos'è Shadow Tag?", "Shadow Tag è un gioco io da browser per 16 giocatori in cui sono le ombre a prendere. La tua ombra ruba splendore a chi ci sta sotto, e l'ombra di un giocatore più grande può prendere uno più piccolo."],
        ["Si gioca a squadre?", "No. Ogni giocatore gioca per sé. Hops occupa i posti liberi con nomi normali, così il cortile è sempre pieno."],
        ["Perché non riesco a prendere chi è più grande di me?", "Per prendere qualcuno deve stare tutto dentro la tua ombra, e un'ombra è solo poco più larga di chi la proietta. Puoi comunque rubare splendore a uno più grande."],
        ["Cosa succede di notte?", "Alla fine di ogni giornata il sole tramonta per qualche secondo. Di notte non ci sono ombre, quindi nessuno ruba né prende, poi comincia un nuovo mattino."],
        ["Come gioco con gli amici?", "Scegli Stanza della festa, invita gli amici con il link o il codice e scegli quanti posti sono per le persone. Correte tutti nello stesso cortile e Hops gioca nei posti liberi."],
        ["Shadow Tag è gratis?", "Sì. È gratis nel browser su telefono, tablet e computer, senza download e senza registrazione. Accedi per mettere il tuo splendore massimo in classifica."],
      ],
    },
    fireflychoir: {
      intro:
        "Firefly Choir è un gioco io a ritmo gratuito per 16 giocatori, direttamente nel browser. Guidi un coro di lucciole in un giardino cintato a mezzanotte, e tutto il giardino segue un solo ritmo. Lampeggia sul battito e il tuo coro canta: si allarga un anello di luce e tutte le lucciole selvatiche al suo interno si uniscono a te. Continua a lampeggiare a tempo per fare una serie, perché più è lunga più il tuo canto è forte, e un canto più forte vicino a un altro coro gli porta via delle lucciole. Se lampeggi fuori tempo la serie perde un passo e resti in silenzio per un attimo: vince il tempismo, non la velocità. Gioca ed entri in un giardino già avviato, oppure apri una sala festa e invita gli amici. Senza timer, senza download e senza registrazione.",
      howTo: [
        "Guida la tua lucciola con il mouse, le frecce o WASD. Sul telefono trascina in qualsiasi punto del giardino e il tuo coro gira da quella parte.",
        "Ascolta il ritmo o guarda l'anello tratteggiato attorno al coro: a ogni battito si chiude su di te, e i punti in basso contano i battiti di ogni frase.",
        "Lampeggia sul battito con Spazio, un clic o il pulsante rotondo Lampeggia sul telefono. Il tuo coro canta e tutte le lucciole selvatiche nell'anello di luce si uniscono.",
        "Lampeggia battito dopo battito per fare una serie. Ogni lampo a tempo suona una nota più alta, l'anello arriva più lontano e il canto diventa più forte.",
        "Canta vicino a un altro coro con un canto più forte e alcune sue lucciole passano a te. Un lampo fuori tempo ti toglie un passo della serie e ti zittisce per un attimo, e un coro che smette di cantare si disperde piano piano.",
        "Se ti superano quando il coro è quasi vuoto, si disperde e vedi il riepilogo: il tuo coro più grande, quanto giardino hai illuminato, la serie migliore e il tempo.",
      ],
      tips: [
        "Conta a tempo: uno, due, tre, quattro. Un lampo regolare su ogni battito vale molto più che premere in fretta, che ti zittisce soltanto.",
        "Attacca un altro coro solo quando la tua serie è più lunga della sua. Controlla prima di avvicinarti.",
        "I cori molto grandi volano più piano e si raggiungono facilmente. Un piccolo coro con una serie lunga può prendere lucciole a un gigante.",
        "Continua a lampeggiare anche senza niente vicino. La serie resta pronta per la prossima sfida e il coro non si disperde.",
        "Attiva l'audio: il ritmo ticchetta piano e le note che canti salgono con la serie, così senti quando sei a tempo.",
      ],
      faq: [
        ["Che cos'è Firefly Choir?", "Firefly Choir è un gioco io per browser che si gioca a ritmo. Ogni giocatore guida un coro di lucciole, e lampeggiare a tempo è il modo per raccoglierne di più e prenderle agli altri cori."],
        ["Premere in fretta aiuta?", "No. Un lampo fuori tempo ti toglie un passo della serie e ti zittisce per un attimo, quindi un ritmo costante vince sempre."],
        ["Quante persone giocano in un giardino?", "Sedici cori. Le persone entrano quando vogliono e Hops guida ogni coro libero, quindi il giardino è sempre pieno."],
        ["Come gioco con gli amici?", "Scegli Sala festa, invita gli amici con il link o il codice e scegli quanti posti sono per le persone. Ognuno guida il proprio coro."],
        ["Firefly Choir è gratis?", "Sì. È gratis nel browser su telefono, tablet e computer, senza download e senza registrazione. Accedi per mettere il tuo coro più grande in classifica."],
      ],
    },
    kitefight: {
      intro:
        "Kite Fight è un gioco io gratuito di combattimento tra aquiloni per 16 giocatori in squadre da due, direttamente nel browser. Il tuo aquilone vola sopra un mare dorato di nuvole e si lascia dietro il filo. Raccogli i rocchetti per allungare il filo, poi taglia gli aquiloni rivali passando sui loro fili. La parte dorata di ogni filo, proprio accanto al suo aquilone, è il collo: incrociala e quell'aquilone vola via per sempre. Incrocia un filo più indietro e cade solo la sua vecchia estremità, in rocchetti che chiunque può raccogliere. Gioca subito in un cielo già in volo, oppure apri una stanza e invita gli amici. Niente timer, niente download, niente registrazione.",
      howTo: [
        "Guida con il mouse, le frecce o WASD. Sul telefono trascina in un punto qualsiasi del cielo e l'aquilone gira da quella parte.",
        "Il tuo aquilone non si ferma mai. Ovunque voli lascia il suo filo, e il filo è lungo quanto il numero in alto sullo schermo.",
        "Passa sui rocchetti sulle nuvole per raccoglierli: ognuno aggiunge un metro di filo. I rocchetti dorati vengono dai fili tagliati e spariscono dopo mezzo minuto.",
        "Passa sul filo di un altro aquilone per tagliarlo. Sul collo dorato e scintillante accanto all'aquilone, quello vola via; più indietro tagli la vecchia estremità, che cade in rocchetti.",
        "Tieni premuto Tira (Spazio, il tasto sinistro del mouse o il pulsante rotondo sul telefono) per volare più veloce. Tira consuma filo: usalo per scappare e attaccare.",
        "Il filo del tuo compagno è sempre al sicuro da te, e il tuo da lui. Quando ti tagliano il collo vedi la scheda finale: il filo più lungo, gli aquiloni tagliati, il tempo in cielo e il miglior posto.",
      ],
      tips: [
        "Guarda dove vanno gli aquiloni rivali, non solo dove sono. Se uno punta al tuo collo dorato, vira forte o tira.",
        "Un filo lungo vale molto ma è anche un bersaglio lungo. Tienilo arrotolato vicino al tuo compagno.",
        "Taglia le vecchie estremità dei rivali quando sono vicini: i rocchetti ti cadono proprio davanti.",
        "Attacca un collo di lato, non di fronte, così il tuo collo resta dietro di te.",
        "Usa Tira a brevi scatti. Due secondi al momento giusto valgono più di dieci secondi di filo sprecato.",
      ],
      faq: [
        ["Che cos'è Kite Fight?", "Kite Fight è un gioco io per browser ispirato alle antiche sfide tra aquiloni, in cui ognuno cerca di tagliare il filo degli altri. Qui il filo di ogni aquilone è la strada che ha percorso, e incrociarlo con il tuo aquilone lo taglia."],
        ["Cos'è la parte dorata del filo?", "È il collo: gli ultimi 15 metri di filo accanto a ogni aquilone. Incrocia il collo di un rivale e il suo aquilone vola via; tieni il tuo lontano dagli altri."],
        ["Quante persone giocano in un cielo?", "Sedici aquiloni, in otto squadre da due. Le persone entrano quando vogliono e Hops fa volare ogni posto libero, così il cielo è sempre pieno."],
        ["Come gioco con gli amici?", "Scegli Stanza con gli amici, invitali con il link o il codice e scegli quanti posti sono per le persone. Gli amici in posti vicini volano nella stessa squadra."],
        ["Kite Fight è gratis?", "Sì. È gratis nel browser su telefono, tablet e computer, senza download e senza registrazione. Accedi per mettere il tuo filo più lungo in classifica."],
      ],
    },
    goosquad: {
      intro:
        "Goo Squad è un gioco io gratis per 16 giocatori in squadre da due, direttamente nel browser. Ogni blob è una goccia lucida di slime su un tappetino da taglio verde: esci dal territorio della tua squadra, traccia una linea e torna per conquistare tutto ciò che racchiude. Spiaccica i rivali toccando le loro linee, rianima il compagno quando lo spiaccicano e cucite i vostri giri per conquiste enormi. Giocando entri in una stanza già in corso, oppure apri una stanza con amici e invitali. Niente timer, niente download, nessuna registrazione.",
      howTo: [
        "Guida con il mouse, le frecce o WASD. Sul telefono trascina in un punto qualsiasi del tappetino e il blob andrà in quella direzione.",
        "Nel territorio della tua squadra sei al sicuro. Appena ne esci, il blob lascia dietro di sé una linea di slime.",
        "Torna nel tuo territorio: la linea, e tutto ciò che separa dal bordo del tappetino, diventa slime della tua squadra. L'area a righe mostra cosa conquisteresti tornando adesso.",
        "Tocca la linea di un'altra squadra per spiaccicare quel blob. Se qualcuno tocca la tua linea, o incroci la tua, lo spiaccicato sei tu.",
        "Quando la linea del compagno tocca la tua, conquistate entrambi in un colpo: una cucitura. Un blob spiaccicato lascia un fantasma per 5 secondi; il compagno lo rianima toccandolo, un avversario lo fa scoppiare. Si può rianimare solo una volta ogni 45 secondi.",
        "Quando il fantasma sparisce compare la tua scheda: la tua quota più grande del tappetino, i tuoi spiaccicati e quanto hai resistito. Gioca ancora ti rimette accanto al compagno.",
      ],
      tips: [
        "Inizia con giri corti che escono e rientrano vicini: tante piccole conquiste sicure si sommano in fretta.",
        "Guarda chi si avvicina alla tua linea, non solo dove vai. Torna a casa appena un rivale si gira verso di te.",
        "Organizzate i giri in coppia: uno traccia un lato, l'altro l'altro lato, e vi incontrate al centro per cucire.",
        "I rivali sono più esposti lontano dal loro territorio, con una linea lunga alle spalle. È il momento di tagliarla.",
        "Resta abbastanza vicino al compagno da poterlo rianimare; un blob rianimato tiene il territorio e uno scudo di 3 secondi.",
      ],
      faq: [
        ["Cos'è un gioco io?", "Un gioco io è un gioco multigiocatore veloce nel browser, in cui molti giocatori condividono una mappa e puoi entrare in qualsiasi momento. Goo Squad è un gioco io di territorio: cresci tracciando giri e perdi se qualcuno taglia la tua linea."],
        ["Quante persone giocano in una stanza?", "Sedici: otto squadre da due. In una stanza con amici i tuoi amici prendono i posti e Hops occupa quelli vuoti, così la stanza è sempre piena."],
        ["Come gioco con gli amici?", "Scegli Stanza con amici, invitali con il link o il codice e decidi quanti posti sono per persone. Gli amici seduti vicini giocano nella stessa squadra."],
        ["Il gioco ha un timer?", "Mentre giochi non c'è un orologio, ma la stanza gioca a round. Quando gran parte del tappetino è presa non compaiono più basi nuove: se ti spiaccicano sei fuori, a meno che il compagno non ti rianimi, e vince il round l'ultima squadra in gioco (o la più grande dopo tre minuti). Poi tutti ripartono su un tappetino pulito."],
        ["Goo Squad è gratis?", "Sì. È gratis nel browser su telefono, tablet e computer, senza download né registrazione. Accedi per mettere il tuo territorio più grande in classifica."],
      ],
    },
    huddleup: {
      intro:
        "Huddle Up è un gioco di gruppo online gratis per 2-8 amici, direttamente nel browser. Ognuno gioca con un amichetto tondo di argilla, e un livello finisce solo quando siete passati tutti dalla porta. Le casse pesanti vogliono più amici che spingono insieme, le sporgenze alte si raggiungono salendo sulla testa di qualcuno e le piastre tengono aperti i cancelli solo finché qualcuno ci aspetta sopra. Giocate fino a quattro su una tastiera, in due su un telefono in orizzontale o da 2 a 8 online, ognuno sul suo dispositivo. Dieci livelli fatti a mano sulle Colline del Tramonto, senza download.",
      howTo: [
        "Muoviti a destra e a sinistra e salta. Su una tastiera il giocatore 1 usa A, D e W, il 2 le frecce, il 3 J, L e I e il 4 F, H e T. Su un telefono in orizzontale ogni amico ha i tasti dalla sua parte.",
        "Prendi la chiave e portala alla porta. Quando si apre, tutti devono entrare: il livello finisce quando passa l'ultimo amico.",
        "Ogni cassa dice quanti amici devono spingerla insieme (mai più di quanti giocano). In una buca diventa un ponte, contro una sporgenza un gradino.",
        "Se una sporgenza è troppo alta, un amico sta fermo e un altro gli salta sulla testa e poi su.",
        "Le piastre tengono aperto il loro cancello, o al suo posto il loro ponte, solo finché sopra ci sono abbastanza amici o una cassa. Le punte rimandano all'inizio chi le tocca.",
      ],
      tips: [
        "Parlatevi prima di muovervi: quasi ogni livello vuole qualcuno che aspetti su una piastra o faccia da gradino agli altri.",
        "Non salire su un amico che sta per saltare: il tuo peso gli blocca il salto.",
        "Tre stelle: tutti dentro, nessuno cade e battete il tempo del livello.",
      ],
      faq: [
        ["In quanti si può giocare a Huddle Up?", "Da 2 a 8. Fino a quattro su una tastiera, due su un telefono o da 2 a 8 online, ognuno sul suo dispositivo."],
        ["Come si gioca online?", "Scegli Online e invita gli amici con un link o un codice, oppure usa la partita veloce per trovare un gruppo. Ognuno guida il suo amico."],
        ["Huddle Up è gratis?", "Sì. È gratis nel browser su telefono e computer, senza download e senza registrazione."],
        ["Che succede se qualcuno esce a metà livello?", "Il livello continua con chi resta, e casse e piastre chiedono meno amici."],
      ],
    },
    cindercove: {
      intro:
        "Cinder Cove è un gioco di fuoco e acqua gratis per due, direttamente nel browser. Wick è fatto di fuoco e Drip di acqua: Wick cammina nella lava, Drip nel mare, e ogni isola si supera solo aiutandosi. Giocate su una tastiera (WASD e frecce), su un telefono in orizzontale con un comando a testa, oppure online su due dispositivi, con il link di un amico o una partita veloce. Dieci livelli fatti a mano sulle Isole del Faro, senza download.",
      howTo: [
        "Wick si muove con A e D e salta con W. Drip usa le frecce. Sul telefono in orizzontale, i tasti di Wick sono a sinistra e quelli di Drip a destra.",
        "La lava non fa male a Wick e il mare non fa male a Drip. Se uno entra nella pozza dell'altro, ricominciate tutti e due. Il catrame viola rimanda indietro chiunque.",
        "Wick raccoglie le scintille arancioni, Drip le perle blu.",
        "Sali su una pedana per aprire il suo cancello o accendere il suo ponte di luce. Spesso uno tiene la pedana mentre l'altro passa.",
        "Quando Wick sta su uno sfiato, il vapore sale e porta su Drip. Finite con ognuno davanti alla sua porta: quella col sole per Wick, quella con le onde per Drip.",
      ],
      tips: [
        "Parlatevi: quasi ogni livello chiede che uno aspetti su una pedana o uno sfiato mentre l'altro si muove.",
        "La pozza dell'altro non è mai più larga di un salto: prendete la rincorsa.",
        "Tre stelle: arrivare a casa, raccogliere tutte le scintille e le perle e battere il tempo del livello.",
      ],
      faq: [
        ["Cinder Cove è un gioco fuoco e acqua?", "Sì. È un gioco cooperativo originale di fuoco e acqua fatto per GameLake: uno è il fuoco, l'altro l'acqua, e ognuno attraversa solo le sue pozze."],
        ["Possiamo giocare su due dispositivi?", "Sì. Scegli Online e manda il link al tuo amico, oppure usa la partita veloce per giocare con qualcuno di nuovo. Ognuno guida il suo personaggio sul suo dispositivo."],
        ["Si può giocare in due su un telefono?", "Sì. Girate il telefono in orizzontale: i tasti di Wick sono a sinistra, quelli di Drip a destra."],
        ["Cinder Cove è simile a Fireboy and Watergirl?", "Se ti piacciono i rompicapi di fuoco e acqua come Fireboy and Watergirl, Cinder Cove ha lo stesso spirito: due amici, uno di fuoco e uno d'acqua, ognuno con le sue pozze, gemme e porta. È un gioco originale, con personaggi e livelli propri, e non fa parte di quella serie."],
      ],
    },
    heartstring: {
      intro:
        "Heartstring è un platform cooperativo gratis per due, direttamente nel browser. Rosa e Blu, due piccoli spiriti lanterna, sono legati da un filo luminoso, e ogni tetto si supera solo quando arrivate entrambi alla porta della lanterna. Giocate su una tastiera (WASD e frecce), su un telefono con i pulsanti per ognuno o online su due telefoni con un link. 48 livelli fatti a mano in quattro mondi (Tetti delle lanterne, Torre dell'orologio, Passo innevato e Notte di festa), senza download.",
      howTo: [
        "Rosa si muove con A e D, salta con W e tira con S. Blu usa le frecce. Sul telefono ognuno usa un lato dello schermo.",
        "Il filo è corto: quando è teso vi trattiene, e chi sta su un terreno solido regge chi è in aria.",
        "I blocchi rosa reggono solo Rosa e quelli blu solo Blu. La pietra regge entrambi. I muri rosa fermano Rosa e lasciano passare Blu, quelli blu il contrario.",
        "Sali su una piastra per aprire il suo cancello o accendere un ponte di luce. Le punte vi rimandano entrambi all'inizio del livello.",
        "Resta su un terreno solido e tieni Tira per riportare l'altro da te, anche su per un muro troppo alto da saltare. Entrate entrambi nella porta per finire e raccogliete le tre stelle lungo la strada.",
      ],
      tips: [
        "Parlatevi: quasi ogni livello chiede che uno aspetti, tenga una piastra o faccia da ancora mentre l'altro si muove.",
        "Una sporgenza troppo alta? Sale prima chi può arrampicarsi, poi tira su l'altro.",
        "Appeso al filo? Premi sinistra o destra per dondolarti verso una stella.",
      ],
      faq: [
        ["Possiamo giocare su due telefoni?", "Sì. Scegli Online, crea un tavolo e manda il link al tuo compagno: ognuno gioca sul suo telefono."],
        ["Si può giocare in due su un telefono?", "Sì. In Due giocatori ognuno ha i suoi pulsanti sul proprio lato dello schermo: muovi, salta e tira."],
        ["Come prendo tre stelle?", "Raccogliete le tre stelle del livello prima di entrare entrambi nella porta. Alcune le raggiunge solo Rosa o solo Blu."],
        ["Cosa c'è di nuovo in Notte di festa?", "Palloncini che ti lanciano in alto (tieni premuto Salta quando atterri per rimbalzare più in alto), lanterne di carta che accendono i ponti per qualche secondo e ganci: tieni premuto Tira in aria per appenderti, così il partner può oscillare sotto di te."],
      ],
    },
    thisorthat: {
      intro:
        "Gioca a Meglio questo o quello? online gratis con il tuo partner: scegli la carta che ti piace di più, poi indovina quale ha scelto l’altro. È un modo leggero per scoprire quanto vi conoscete davvero. Gioca sullo stesso telefono, online insieme con un link, oppure prova i 5 del giorno: ogni giorno le stesse cinque domande per tutti. 100 domande in cinque pacchetti: Quotidiano, Serata romantica, Viaggi, Cibo e Sogni.",
      howTo: [
        "Scegli un pacchetto di domande (o Mix) e quanti round giocare, poi premi Inizia. Sullo stesso telefono vi alternate passandovelo; online ognuno usa il proprio.",
        "A ogni round, tocca la carta che ti piace di più e confermala. La tua scelta resta segreta fino alla rivelazione.",
        "Poi indovina quale carta ha scelto il tuo partner. Ogni risposta giusta vale un punto per te.",
        "La rivelazione mostra le scelte di entrambi. Se coincidono è un momento dolcissimo; se sono diverse, c’è qualcosa di nuovo da chiedersi.",
        "Alla fine Hops ti dice quanto siete stati in sintonia e ti suggerisce un argomento di cui vale la pena parlare. Tocca Continuate a scoprirvi per un nuovo set di domande.",
      ],
      tips: [
        "Non esistono risposte sbagliate. Una scelta diversa non è un errore: è una storia che ancora non conoscevi.",
        "Chiedi perché. Il bello del gioco è la conversazione che nasce dopo ogni rivelazione.",
        "Prova un pacchetto che di solito non sceglieresti: Sogni fa uscire risposte grandi e Serata romantica va benissimo per un primo appuntamento.",
        "Giocate insieme i 5 del giorno ogni sera: cinque domande richiedono circa tre minuti e cambiano ogni giorno.",
        "Siete a distanza? Crea un tavolo online e manda il link. Vedete le risposte dell’altro nello stesso momento.",
      ],
      faq: [
        ["Come si gioca a Meglio questo o quello? in coppia?", "A ogni round compaiono due carte. Entrambi scegliete in segreto quella che vi piace di più, poi ognuno indovina la scelta dell’altro. Dopo la rivelazione vedete le coincidenze, le sorprese e chi ha indovinato."],
        ["Possiamo giocare a Meglio questo o quello? online in coppia?", "Sì. Scegli **Online**, crea un tavolo e manda il link al tuo partner. Ognuno gioca sul proprio telefono e le risposte di entrambi vengono rivelate nello stesso momento."],
        ["Esiste una versione giornaliera?", "Sì. I 5 del giorno sono cinque nuove domande ogni giorno, uguali per tutti, e contano per la tua serie giornaliera. Giocateli insieme sullo stesso telefono."],
        ["Quante domande ci sono?", "Ci sono 100 domande in cinque pacchetti: Quotidiano, Serata romantica, Viaggi, Cibo e Sogni. Una partita ne usa 8 o 12, e il gioco evita quelle che hai visto da poco, così resta sempre fresco."],
        ["E se scegliamo spesso cose diverse?", "È un buon segno, non uno cattivo. Le scelte diverse sono la parte più interessante: ognuna è una piccola cosa che avete appena scoperto l’uno dell’altra."],
      ],
    },
    bingo: {
      intro:
        "Gioca a tombola online gratis: la tombola classica con 90 numeri e cartelle di tre righe, oppure il bingo americano a 75 numeri. Hops estrae i numeri, tu li segni e gridi per primo ogni premio: cinquina, doppia cinquina e tombola. Gioca contro Hops e i suoi amici, online con fino a 8 persone, o usa il tabellone per la tombola di Natale in famiglia con le cartelle da stampare. Senza soldi e senza registrazione.",
      howTo: [
        "Scegli 90 o 75 numeri, una o due cartelle e la velocità, poi inizia.",
        "Hops estrae un numero ogni pochi secondi. Se è sulla tua cartella, toccalo per segnarlo (o attiva Segna da solo).",
        "Il premio in palio è illuminato: cinquina, doppia cinquina e tombola. Completalo e tocca il pulsante grande prima degli altri.",
        "Il Tabellone serve per la tombola in casa: estrai i numeri, mostra il tabellone sulla TV, falli leggere ad alta voce e stampa sei cartelle.",
      ],
      tips: [
        "Passa a due cartelle quando segni in fretta.",
        "Insegnami illumina i numeri che ti sono sfuggiti e ti dice cosa manca.",
        "Tieni d'occhio la riga con meno numeri mancanti: è la tua cinquina più vicina.",
        "Gli amici di Hops gridano un attimo dopo aver vinto: se sei veloce, il premio è tuo.",
      ],
      faq: [
        ["Come si gioca a tombola?", "Ognuno ha una cartella con 15 numeri su tre righe. Si estraggono i numeri da 1 a 90 uno alla volta e ognuno segna i suoi. Chi completa per primo una riga fa cinquina; chi completa tutta la cartella fa tombola."],
        ["Che differenza c'è tra tombola e bingo?", "La tombola usa 90 numeri e cartelle di 3 righe e 9 colonne, con premi come cinquina e tombola. Il bingo americano usa 75 numeri e una cartella 5 × 5 con le lettere B I N G O e la casella libera al centro."],
        ["Si può giocare a tombola online con gli amici?", "Sì. Scegli Online e Sfida un amico, poi manda il link. Giocate fino a 8; il tavolo estrae i numeri e controlla ogni premio."],
        ["Posso usarlo come tabellone per la tombola di Natale?", "Sì. Il Tabellone estrae i numeri, li mostra tutti, li legge ad alta voce e stampa le cartelle per la tombola in famiglia."],
        ["Si gioca con soldi veri?", "No. È solo per divertirsi: gratis, senza soldi, senza scommesse e senza registrazione."],
      ],
    },
    xmasquiz: {
      intro:
        "Gioca gratis al Quiz di Natale: 130 domande di Natale in cinque temi (tradizioni di Natale, film di Natale, canzoni di Natale, indovinelli e un quiz con le emoji), con quattro risposte e un timer che dà punti bonus. Gioca da solo, passa il telefono intorno alla tavola in modalità Festa, fai le cinque domande del giorno ogni giorno o gioca online con fino a 8 amici che rispondono insieme. Ogni risposta ha una curiosità, senza registrazione né download.",
      howTo: [
        "Scegli un tema: quiz di Natale, film, canzoni, indovinelli, emoji o misto, e 10, 15 o 20 domande.",
        "Leggi la domanda e tocca una delle quattro risposte prima che finisca la barra del tempo. La risposta giusta vale 100 punti, più fino a 100 per la velocità.",
        "Dopo ogni domanda vedi la risposta giusta e una curiosità. Tocca Prossima domanda per continuare.",
        "Modalità Festa: da 2 a 6 persone a turno su un telefono, ognuna con le sue domande. Online: tutti rispondono alla stessa domanda nello stesso momento, e le prime risposte giuste prendono punti extra.",
      ],
      tips: [
        "Leggi tutte e quattro le risposte prima di toccare: quelle sbagliate spesso si somigliano.",
        "Nel quiz con le emoji, leggile ad alta voce: di solito formano il titolo in ordine.",
        "Gli indovinelli descrivono qualcosa che si vede a Natale: immagina il salotto la mattina del 25.",
        "Bloccato? Insegnami mostra la risposta e la sua storia (il quiz del giorno lo fai da solo).",
      ],
      faq: [
        ["Quali sono belle domande per un quiz di Natale?", "Un buon quiz di Natale mescola tradizioni (dove è nato l'albero di Natale: in Germania), film (dove vola la famiglia in Mamma, ho perso l'aereo: Parigi), canzoni e indovinelli. Qui ce ne sono 130 in cinque temi, ognuna con una curiosità."],
        ["Come si gioca in famiglia?", "Scegli Festa, da 2 a 6 giocatori, e passatevi il telefono. Ognuno risponde alla sua domanda e vince chi fa più punti. Oppure giocate Online, ognuno dal suo telefono."],
        ["Si può giocare online insieme?", "Sì. Scegli Online e Sfida un amico, manda il link: possono entrare fino a 8 persone. Tutti ricevono la stessa domanda insieme, ognuno nella sua lingua."],
        ["C'è un nuovo quiz di Natale ogni giorno?", "Sì. Il quiz del giorno ha cinque nuove domande ogni giorno, uguali per tutti, così potete confrontare i punteggi."],
        ["È gratis?", "Sì. È gratis nel browser su telefono, tablet e computer, senza account né download."],
      ],
    },
    hopsketch: {
      intro:
        "Gioca gratis a Hopsketch, un gioco di disegni da indovinare per 2-8 giocatori: a ogni turno una persona sceglie una parola e la disegna, e gli altri fanno a gara a scriverla. Le lettere che azzecchi al posto giusto riempiono le tue caselle, e chi scrive per primo la parola intera vince il turno. Online gli amici entrano con un link dal proprio telefono o computer; su un solo dispositivo ve lo passate. Timer, indizi a lettere e premi finali: un gioco da festa perfetto, senza registrazione né download.",
      howTo: [
        "Scegli Online e Sfida un amico, imposta giocatori, turni e secondi, e manda il link. Chi ha creato il tavolo avvia quando ci sono tutti (oppure giocate sullo Stesso dispositivo passandolo).",
        "Al tuo turno scegli una di tre parole: facile, media o difficile. Le difficili valgono più punti.",
        "Disegnala prima che scada il tempo. Niente lettere né numeri! Hai penna, pennarello, riempimento, gomma, colori e tre misure.",
        "Gli altri scrivono le risposte. Le lettere al posto giusto riempiono le tue caselle e valgono qualche punto; chi scrive per primo la parola intera vince il turno. Le risposte sbagliate le vedono tutti, e Hops ti dice in privato quando ci sei vicino.",
        "Le caselle mostrano quante lettere ha la parola, e a metà tempo e quando ne resta un quarto compaiono lettere per tutti. Quando tutti hanno disegnato, vince il punteggio più alto.",
      ],
      tips: [
        "Disegna prima la forma grande, poi un dettaglio che la tradisce: orecchie e baffi trasformano un cerchio in un gatto.",
        "Per le parole difficili disegna le parti: 'castello di sabbia' è un secchiello di sabbia e un castello.",
        "Chi indovina: continua a scrivere. Ogni lettera al posto giusto riempie le tue caselle, e sbagliare non costa niente.",
        "Guarda i trattini: il numero di lettere e spazi restringe molto le possibilità.",
      ],
      faq: [
        ["Come si gioca a disegna e indovina?", "Un giocatore riceve una parola segreta e la disegna senza lettere né numeri; gli altri scrivono le risposte. Le lettere al posto giusto si riempiono, e chi scrive per primo la parola intera vince il turno e più punti. Tutti disegnano a turno."],
        ["Quante persone possono giocare?", "Da 2 a 8 giocatori. Online ognuno gioca sul proprio dispositivo con un link di invito. Su un solo dispositivo chi disegna disegna e gli altri, a turno, ci scrivono le loro risposte."],
        ["Come si fanno i punti?", "Scrivere la parola vince il turno: fino a 150 punti, meno man mano che passa il tempo. Prima, ogni lettera azzeccata al posto giusto vale 5. Le parole difficili moltiplicano i punti, e chi disegna prende metà dei punti del vincitore."],
        ["Hopsketch è gratis?", "Sì. È gratis nel browser su telefono, tablet e computer, senza account, senza download e senza pubblicità nel gioco."],
        ["Posso giocare a disegna e indovina online con gli amici?", "Sì. Scegli Online, poi Sfida un amico, e manda il link o il codice. Fino a 8 persone possono sedersi a un tavolo."],
      ],
    },
    hangman: {
      intro:
        "Gioca a impiccato online gratis: indovina la parola nascosta una lettera alla volta, prima che l’omino sulla forca sia completo. Ogni parola ha una categoria come indizio, per esempio Frutta o Uccelli. Facile ti dà 10 errori, Normale 7 e Difficile 5, con una nuova parola del giorno ogni giorno, 2 giocatori sullo stesso dispositivo e tavoli online da 2 a 6 amici.",
      howTo: [
        "Accanto alla forca ti aspetta una parola nascosta, con una tessera per ogni lettera. La categoria sopra ti dice che tipo di parola è.",
        "Tocca una lettera sulla tastiera oppure scrivila. Se è nella parola, compare in ogni casella in cui si trova.",
        "Se non c’è, si disegna un pezzo in più: la testa, il corpo, le braccia e le gambe dell’omino (a Facile prima si costruisce la forca).",
        "Trova tutta la parola prima di finire gli errori. Un aiuto per partita ti scopre una lettera, e le sagome tratteggiate mostrano quanti tentativi restano.",
        "Meno errori fai, più stelle ottieni. La parola del giorno è la stessa per tutti; con 2 giocatori uno scrive una parola segreta e l’altro la deve indovinare.",
      ],
      tips: [
        "Comincia dalle vocali: E e A sono nella maggior parte delle parole e ti mostrano subito la forma della parola.",
        "Poi prova le consonanti più comuni, come R, T, N, S e L, prima di quelle rare come Q, Z e H.",
        "Sfrutta la categoria: quando sono visibili alcune lettere, pensa alle parole di quel gruppo che stanno negli spazi vuoti.",
        "Sei bloccato? Tocca Insegnami e Hops ti suggerisce la lettera presente nel maggior numero di parole ancora possibili.",
      ],
      faq: [
        ["Come si gioca a impiccato?", "Un giocatore pensa a una parola e disegna una casella per ogni lettera; l’altro prova a indovinare le lettere. Una lettera giusta riempie le sue caselle, una sbagliata aggiunge un tratto al disegno. Indovina la parola prima che il disegno sia completo per vincere."],
        ["Qual è la prima lettera migliore all’impiccato?", "In italiano le lettere più frequenti sono le vocali, soprattutto E, A, I e O, seguite da R e N. Partire dalle vocali ti mostra più in fretta la forma della parola."],
        ["Quanti errori hai a disposizione?", "Qui hai 10 errori a Facile (si disegna anche la forca), 7 a Normale e nella parola del giorno, e 5 a Difficile, dove braccia e gambe arrivano in coppia."],
        ["Posso giocare a impiccato con un amico?", "Sì. Scegli 2 giocatori per scrivere a turno una parola segreta sullo stesso dispositivo, oppure Online e poi Sfida un amico, per giocare in 2-6 persone: uno scrive una parola segreta, gli altri indovinano le lettere a turno, e il compito di scegliere la parola passa a ogni round a un giocatore diverso."],
      ],
    },
    wordladder: {
      intro:
        "Gioca gratis online alla scala di parole: trasforma la parola di partenza in quella di arrivo cambiando una lettera alla volta, e ogni passaggio deve essere una parola vera, come ROSA, ROSE, ROSO, RUSO, MUSO. Facile ha parole di 3 lettere, Medio di 4 e Difficile di 5, con una nuova scala del giorno ogni giorno e sfide contro un amico.",
      howTo: [
        "Parti dal fondo della scala con la parola di partenza. La parola di arrivo ti aspetta in cima.",
        "Tocca una lettera della tua parola, poi tocca la nuova lettera sulla tastiera. Se la nuova parola esiste, diventa il gradino successivo. Puoi anche scrivere una parola intera e premere Invio.",
        "Cambia esattamente una lettera per passaggio e lascia le altre al loro posto. Una parola che non è nella lista, o un cambio di più di una lettera, viene rifiutato.",
        "Il par è il numero minimo di passaggi con cui si può salire la scala. Arriva in cima in par per tre stelle; Annulla ti fa tornare indietro di un passaggio quando vuoi.",
        "Svela un passaggio gioca per te il gradino successivo ma ti costa una stella. La scala del giorno è di 4 lettere ed è uguale per tutti quel giorno.",
      ],
      tips: [
        "Guarda prima la parola di arrivo e conta le lettere che coincidono già. Cambia quelle diverse, una per volta.",
        "Le vocali sono le lettere più difficili da sostituire. Pianifica presto il passaggio che cambia una vocale, finché hai ancora margine.",
        "Se sei bloccato, cambia per un passaggio una lettera che è già giusta: una deviazione di un gradino spesso apre la strada.",
        "Tieni d'occhio Hops: ti dice se un passaggio ti ha avvicinato, ti ha lasciato a pari livello o ti ha allontanato.",
      ],
      faq: [
        ["Come funziona la scala di parole?", "Cambi una lettera alla volta per andare dalla parola di partenza a quella di arrivo, e ogni parola intermedia deve essere una parola vera. Da CANE a LUNA si va così: CANE, CANA, CUNA, LUNA."],
        ["Chi ha inventato la scala di parole?", "Lewis Carroll, l'autore di Alice nel Paese delle Meraviglie, che le pubblicò nel 1879 con il nome di «Doublets». Trasformò HEAD in TAIL e APE in MAN."],
        ["La scala di parole è gratis?", "Sì. È gratis nel tuo browser su telefono, tablet o computer, senza download e senza account."],
        ["Posso giocare alla scala di parole con un amico?", "Sì. Scegli Sfida, poi Sfida un amico per mandare un link. Avete la stessa scala, e vince chi arriva per primo alla parola di arrivo."],
      ],
    },
    groups: {
      intro:
        "Gruppi di parole è un gioco di connessioni tra parole gratis: sedici parole nascondono quattro gruppi da quattro, e tu scopri cosa le lega. Alcune parole stanno in due gruppi, quindi pensaci bene prima di confermare. Quattro errori e il round è finito. Gioca da Facile a Difficile, con una nuova griglia del giorno ogni giorno, oppure sfida un amico.",
      howTo: [
        "Guarda le sedici parole e individua quattro parole che hanno qualcosa in comune: un tipo di cosa, una parola che completa uno spazio vuoto o uno schema nascosto.",
        "Tocca le quattro parole, poi Conferma. Se hai indovinato, diventano una barra colorata con il nome del gruppo.",
        "Un tentativo sbagliato ti costa una delle tue quattro puntine rosse. Se tre parole su quattro erano giuste, Hops ti dice che ti manca solo una parola.",
        "I gruppi hanno quattro livelli, colorati di giallo (il più facile), verde, blu e rosa (giochi di parole). Le griglie Facili usano i primi due; Medio ne ha uno per colore; Difficile punta sui più insidiosi.",
        "Mescola rimescola le parole, e spesso ti fa vedere un legame che ti era sfuggito. Insegnami fa dire a Hops qual è il gruppo più facile rimasto e ti regala una delle sue parole.",
      ],
      tips: [
        "Cerca prima una parola che può stare in un solo gruppo, poi costruisci quel gruppo attorno a lei.",
        "Fai attenzione alle false piste: se cinque parole sembrano stare in un gruppo, una di loro appartiene a un altro.",
        "Pronuncia le parole con uno spazio vuoto davanti o dietro, come ___PESCE o FUOCO___. I gruppi con parole da completare all'inizio sono difficili da vedere.",
        "Cerca dentro le parole lunghe animali, numeri o altre parole nascoste. Il gruppo rosa di solito è un gioco di parole.",
      ],
      faq: [
        ["Come si gioca a un gioco di connessioni tra parole?", "Trova quattro gruppi da quattro parole che hanno qualcosa in comune. Scegli quattro parole e conferma; puoi fare quattro errori prima che il round finisca."],
        ["Gruppi di parole è come gli altri giochi di connessioni tra parole?", "Sì. Se ti piace Connections del New York Times, l'idea ti sarà familiare. Gruppi di parole ha le sue griglie, scritte in otto lingue, un pulsante Insegnami e sfide contro un amico."],
        ["C'è un gioco di Gruppi di parole del giorno?", "Sì. La griglia del giorno è la stessa per tutti quel giorno, e puoi condividere il risultato come quadratini colorati senza svelare le risposte."],
        ["È gratis?", "Sì. Gioca gratis nel tuo browser su telefono, tablet o computer, senza download e senza account."],
      ],
    },
    crossword: {
      intro:
        "Un cruciverba gratis ogni giorno su uno schema 9×9 pieno, e nuovi schemi quando vuoi, in Facile, Medio e Difficile. Lo schema è sempre pieno: il livello cambia solo quanto sono difficili parole e definizioni. Risolvilo da solo, sfida un amico sullo stesso schema o riempitene uno insieme.",
      howTo: [
        "Scegli Facile, Medio o Difficile e tocca Gioca. Ogni livello ha lo stesso schema 9×9 pieno; quelli più difficili usano parole più rare e definizioni più furbe.",
        "Tocca una casella e scrivi con la tastiera sullo schermo o con la tua. Tocca di nuovo la stessa casella per passare da orizzontale a verticale.",
        "La definizione della parola in cui sei compare sopra lo schema (di fianco sul computer). Con le frecce, o Tab e Invio, passi alla successiva.",
        "Controlla segna in rosso le lettere sbagliate, Rivela riempie la casella in cui sei e Matita scrive in grigio quando non sei sicuro. Tocca l'orologio per la pausa: lo schema resta nascosto finché non torni.",
        "Riempi bene tutte le caselle per finire. Gioca con un amico ti dà un codice: in Sfida ognuno risolve lo stesso schema e vince il più veloce, in Insieme ne riempite uno fianco a fianco.",
      ],
      tips: [
        "Parti dalle definizioni di cui sei sicuro: le lettere che si incrociano rendono tutto il resto molto più facile.",
        "Le parole corte con lettere comuni (vocali, S, T, R) sono il punto di partenza migliore.",
        "Usa Controlla prima di Rivela: ti dice quali lettere sono sbagliate senza svelarti la risposta.",
      ],
      faq: [
        ["C'è un nuovo cruciverba ogni giorno?", "Sì. Il cruciverba del giorno cambia a mezzanotte ed è uguale per tutti i giocatori, con una classifica tutta sua."],
        ["Il cruciverba online è gratis?", "Sì, è completamente gratis nel browser, senza scaricare nulla e senza bisogno di un account."],
        ["In quali lingue sono le definizioni?", "In otto lingue, tra cui l'italiano. Ogni versione ha le sue parole e le sue definizioni, non sono traduzioni."],
        ["Come iniziare un cruciverba?", "Leggi tutte le definizioni una volta e riempi prima quelle di cui sei sicuro, partendo dalle parole corte. Ogni risposta dà lettere alle parole che la incrociano, e il resto diventa più facile."],
        ["Come migliorare con i cruciverba?", "Gioca un po' ogni giorno: il cruciverba del giorno dura pochi minuti. Usa Controlla prima di Rivela per trovare la risposta da solo, e passa da Facile a Difficile quando Facile diventa veloce."],
      ],
    },
    bubbleshooter: {
      intro:
        "Gioca a bubble shooter online gratis: mira con il lanciatore luminoso, fai rimbalzare i tiri sulle pareti e abbina tre bolle dello stesso colore per farle scoppiare. Livelli infiniti su un campo notturno e rilassante, ognuno con il suo obiettivo e un numero limitato di colpi: svuotare il campo, liberare le lanterne intrappolate, far cadere bolle o arrivare a un punteggio. Bolle speciali, potenziamenti che guadagni giocando e fino a tre stelle per livello. Senza scaricare nulla, pensato per il telefono.",
      howTo: [
        "Trascina in un punto qualsiasi sopra il lanciatore per mirare e rilascia per sparare. Sul touch screen puoi anche scorrere di lato sulla striscia in basso (dove ci sono le buche) e rilasciare lì, così il pollice non copre mai la linea di mira. Al computer miri con le frecce e spari con la barra spaziatrice.",
        "La bolla si attacca dove tocca un'altra bolla o il soffitto. Unisci tre o più bolle dello stesso colore e scoppiano. Le bolle che restano senza niente a cui reggersi cadono nelle cinque buche dei punti in basso, che valgono 100, 250, 500, 250 e 100 punti.",
        "Ogni livello mostra in alto l'obiettivo e i colpi rimasti: svuotare il campo, liberare le lanterne intrappolate (facendo cadere le loro bolle), far cadere un certo numero di bolle o arrivare a un punteggio. I colpi che ti avanzano quando vinci danno un bonus.",
        "Tocca il lanciatore (o premi S) per scambiare con la bolla successiva. Escono solo i colori ancora presenti nel campo.",
        "Le bolle speciali arrivano un po' alla volta: bomba, arcobaleno, stella, ghiaccio e incatenata. I tuoi potenziamenti (Palla di fuoco, Bomba, Arcobaleno e Mira lunga) sono sotto il campo: toccane uno, o premi da 1 a 4, per caricarlo.",
        "Nei livelli più avanzati il soffitto scende di una fila ogni pochi colpi (in Difficile fin dal primo livello). Se una bolla supera la linea in basso, o finisci i colpi prima dell'obiettivo, riprova il livello.",
      ],
      tips: [
        "Taglia, non limitarti a far scoppiare: se fai scoppiare le poche bolle a cui è appeso un grosso grappolo, cade tutto, e ogni bolla che cade vale più di una che scoppia.",
        "Fai cadere i grappoli al centro: le bolle cadono più o meno sotto il punto in cui erano appese, e la buca centrale vale 500.",
        "Tieni vivo il combo. Ogni colpo di fila che fa scoppiare qualcosa alza il moltiplicatore fino al doppio dei punti, quindi un colpo che non fa scoppiare niente costa più di quanto pensi.",
        "Usa le pareti. Un tiro di sponda porta la bolla dietro gli ostacoli e nei buchi che non raggiungi di dritto.",
        "Sciogli le bolle di ghiaccio e libera quelle incatenate facendo scoppiare qualcosa proprio accanto, prima di contarci.",
        "Tieni i potenziamenti per i livelli che ne hanno bisogno: una Palla di fuoco nel mezzo di un livello Boss vale molto più che su un campo facile.",
        "Ogni colore ha il suo simbolo (cuore, stella, foglia, goccia, luna e fiore), quindi puoi abbinare anche per forma. Bloccato? Tocca Insegnami e Hops ti mostra il colpo migliore.",
      ],
      faq: [
        ["Come si vince a Bubble Shooter?", "Raggiungi l'obiettivo del livello prima di finire i colpi e prima che una bolla superi la linea in basso. Svuotare tutto il campo fa sempre vincere, qualunque sia l'obiettivo. Mira alle bolle che reggono i gruppi grandi: tutto quello che c'è appeso sotto cade insieme."],
        ["Quanti livelli ci sono?", "Non finiscono mai. Facile, Medio e Difficile sono ognuno un percorso di livelli 1, 2, 3 e così via, e progressi e stelle vengono salvati separatamente per ciascuno. Ogni livello nasce da una forma (file, cuore, rombo, arco, colonne, zigzag, imbuto, anelli o ali) ed è uguale per tutti i giocatori. La difficoltà sale passo dopo passo e ogni 10° livello è un livello Boss più duro."],
        ["Come libero le lanterne?", "Le lanterne sono intrappolate in bolle che non si abbinano a nessun colore. Per liberarne una, fai cadere la sua bolla: fai scoppiare o taglia le bolle che la collegano al soffitto e si stacca. Guarda cosa regge la lanterna, non la lanterna."],
        ["Cosa fanno le bolle speciali?", "La bomba fa esplodere due anelli di bolle intorno a sé quando il tuo tiro la tocca o quando scoppia qualcosa accanto a lei. L'arcobaleno si unisce a qualsiasi gruppo di colore. La stella fa scoppiare tutte le bolle del colore con cui la colpisci. Il ghiaccio non si abbina finché una bolla accanto non scoppia e lo scioglie. L'incatenata resta attaccata anche quando tutto intorno si stacca, finché non scoppia una bolla accanto a lei."],
        ["Come ottengo i potenziamenti?", "Ne hai alcuni all'inizio e ne guadagni altri giocando, mai pagando: finendo un livello con 3 stelle per la prima volta, finendo ogni 5° livello e vincendo la sfida del giorno. La Palla di fuoco brucia tutte le bolle sulla sua strada rimbalzando sulle pareti; la Bomba esplode dove atterra; l'Arcobaleno fa scoppiare ogni gruppo di colore che tocca; la Mira lunga mostra per 4 colpi la linea di mira completa e il punto di arrivo."],
        ["Come funzionano le stelle?", "Vincere un livello dà una stella. La barra delle stelle in alto mostra i punti per la seconda e la terza. Grandi cadute, la buca centrale, i combo e i colpi avanzati (ognuno dà un bonus) sono il modo per prenderne tre."],
        ["Che differenza c'è tra Facile, Medio e Difficile?", "Facile parte con meno colori, mostra la linea di mira completa e fa scendere il soffitto solo molto più avanti. Medio e Difficile partono con più colori e più file e mostrano una linea di mira più corta, e in Difficile il soffitto scende ogni pochi colpi fin dal primo livello."],
        ["C'è un livello giornaliero di Bubble Shooter?", "Sì. La sfida del giorno è un livello speciale al giorno, uguale per tutti i giocatori, con la sua classifica. Vincerla ti dà anche dei potenziamenti."],
        ["Bubble Shooter è gratis?", "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza scaricare nulla, senza account e senza niente da comprare."],
        ["Chi è daltonico può giocare?", "Sì. Ogni colore delle bolle ha anche il suo simbolo, quindi puoi abbinare le bolle per forma."],
      ],
    },
    watersort: {
      intro:
        "Gioca a Water Sort online gratis: versa l’acqua colorata tra i barattoli di vetro finché ogni barattolo contiene un solo colore. Un rilassante puzzle di smistamento con centinaia di livelli, un enigma del giorno, un barattolo in più quando ti serve e un pulsante Insegnami che ti mostra il prossimo travaso. Senza scaricare nulla, pensato per il telefono.",
      howTo: [
        "Tocca un barattolo per sollevarlo, poi tocca un altro barattolo per versarci dentro.",
        "L’acqua si versa solo sullo stesso colore o in un barattolo vuoto. Tutti gli strati del colore in cima passano insieme, finché c’è posto.",
        "Ogni barattolo contiene 4 strati. Un barattolo pieno di un solo colore riceve un tappo dorato ed è completato.",
        "Smista ogni colore nel suo barattolo per vincere. Meno travasi fai, più stelle ottieni: raggiungi il miglior percorso di Hops (par) per averne tre.",
        "Facile ha da 4 a 5 colori, Medio 7 o 8 e Difficile da 10 a 12. Puoi annullare qualche travaso o, in Facile e Medio, aggiungere un barattolo vuoto in più per livello. L’enigma del giorno è lo stesso per tutti.",
      ],
      tips: [
        "Tieni libero almeno un barattolo vuoto il più a lungo possibile. Un barattolo vuoto è lo strumento più utile per liberare un colore finito in fondo.",
        "Completa un barattolo appena puoi: un barattolo pieno non ti intralcia più e ti lascia la testa libera per il resto.",
        "Prima di versare in un barattolo vuoto, guarda quale colore scopri sotto e controlla che abbia un posto dove andare.",
        "Non dividere un colore in due barattoli se non è necessario. Riunirlo in un posto solo costa travasi extra più avanti.",
        "Sei bloccato? Tocca Insegnami: Hops trova un percorso vincente e ti spiega il prossimo travaso con parole semplici.",
      ],
      faq: [
        ["Come si gioca a Water Sort?", "Tocca un barattolo, poi un altro, per versare l’acqua dal primo nel secondo. L’acqua può andare solo sullo stesso colore o in un barattolo vuoto. Vinci quando ogni colore è nel suo barattolo."],
        ["Ogni livello di Water Sort si può risolvere?", "Sì. Ogni livello viene controllato da un risolutore prima che tu lo giochi, e i livelli troppo facili vengono scartati. Il par è il numero di travasi del miglior percorso del risolutore."],
        ["Cosa faccio se sono bloccato in Water Sort?", "Annulla qualche travaso, aggiungi il barattolo in più in Facile e Medio, oppure ricomincia il livello. Insegnami ti mostra sempre un travaso che porta ancora alla vittoria, oppure ti dice se da dove sei non esiste un percorso vincente."],
        ["Water Sort è gratis?", "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["Anche chi non distingue i colori può giocare a Water Sort?", "Sì. Ogni colore ha anche un suo simbolo (cuore, stella, goccia, foglia, luna e altri) su ogni strato, così puoi smistare in base alla forma."],
      ],
    },
    rivercrossing: {
      intro:
        "Gioca ad Attraversa il fiume online gratis: porta volpi e galline dall’altra parte del fiume con una piccola barca, senza che nessuno venga mangiato. Un rilassante puzzle di logica con sette livelli, dal contadino con la volpe fino a sei coppie, stelle in base al numero minimo di traversate, un fiume del giorno e un pulsante Insegnami che ti mostra la prossima traversata. Senza scaricare nulla, pensato per il telefono.",
      howTo: [
        "Tutti partono dalla riva di partenza (a sinistra sul computer, in basso sul telefono). Tocca un animale per metterlo sulla barca, oppure toccalo di nuovo sulla barca per farlo scendere.",
        "Premi Attraversa il fiume. La barca naviga fino all’altra riva e gli animali scendono.",
        "Non lasciare mai su una riva più volpi che galline, altrimenti le galline vengono mangiate. Hops ti avvisa e la traversata non conta.",
        "La barca porta solo pochi animali (c’è scritto quanti) e non può partire se non c’è nessuno a bordo. Nel primo livello rema il contadino, quindi la barca può partire vuota e la volpe non deve mai restare sola con la gallina, né la gallina con il grano.",
        "Porta tutti sulla riva sicura a destra. Meno traversate fai, più stelle ottieni: raggiungi il numero minimo possibile (par) per averne tre. Finisci un livello con una stella per sbloccare il successivo.",
      ],
      tips: [
        "Controlla entrambe le rive dopo ogni traversata, non solo la barca: il pericolo c’è sulla riva che hai appena lasciato e su quella appena raggiunta.",
        "Spostare prima le volpi spesso è sicuro, perché su una riva senza galline può stare un numero qualsiasi di volpi.",
        "Riportare indietro un animale non è un errore. Quasi ogni soluzione rema indietro qualcuno almeno una volta per tenere al sicuro entrambe le rive.",
        "Sei bloccato? Premi Annulla per rimediare a una traversata, oppure Insegnami: Hops carica sulla barca i prossimi animali di una soluzione più breve e ti spiega perché.",
        "Il livello 4, Tre e tre, è il puzzle classico. Il minimo possibile è 11 traversate, e la nostra guida le mostra tutte.",
      ],
      faq: [
        ["Come si gioca ad Attraversa il fiume?", "Tocca gli animali per caricare la barca, premi Attraversa il fiume e porta tutti sull’altra riva. Se su una riva ci sono più volpi che galline, le galline vengono mangiate, quindi scegli con cura chi parte."],
        ["Attraversa il fiume è il rompicapo dei missionari e dei cannibali?", "Sì. Il livello 4 è proprio quel puzzle classico, con le galline al posto dei missionari e le volpi al posto dei cannibali. Gli altri livelli sono il rompicapo della volpe, della gallina e del grano e versioni più grandi con barche più grandi."],
        ["Ogni livello si può risolvere?", "Sì. Ogni livello viene controllato da un risolutore prima che tu lo giochi, e il par è il numero di traversate della sua soluzione più breve. Insegnami ti mostra sempre una traversata che porta ancora alla vittoria, oppure ti dice se la posizione è senza uscita."],
        ["Come funziona il fiume del giorno?", "Ogni giorno c’è un nuovo fiume, uguale per tutti i giocatori, con la sua classifica. Cambia a mezzanotte e non si ripete per settimane."],
        ["Attraversa il fiume è gratis?", "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza scaricare nulla e senza account."],
      ],
    },
    snake: {
      intro:
        "Il classico gioco del serpente su un prato da giardino. Guida il serpente, mangia mele, bacche e pere dorate e diventa il più lungo possibile, senza morderti la coda.",
      howTo: [
        "Scorri sul campo, usa le frecce o WASD, oppure tocca i tasti a schermo per girare.",
        "Mele e bacche valgono 10 punti e ti allungano di uno. Una pera dorata vale 50 e ti allunga di tre.",
        "Mangia in fretta uno dopo l’altro per far salire il moltiplicatore combo fino a ×5.",
        "In Facile e Medio puoi passare da un lato all’altro del campo. In Difficile i bordi sono muri e il serpente è velocissimo.",
        "La partita finisce quando il serpente si morde (o sbatte contro un muro in Difficile). Arriva a lunghezza 10 per contarla come vittoria.",
      ],
      tips: [
        "Quando sei lungo, resta ai bordi del campo e lascia libero il centro.",
        "Pianifica la curva prima del cibo, non quando ci sei sopra: una svolta secca ad alta velocità è il modo in cui finiscono quasi tutte le partite.",
        "I pere dorate durano poco. Vai a prenderli quando la strada è libera, non attraverso un passaggio stretto.",
      ],
      faq: [
        ["Posso giocare a Serpente sul telefono?", "Sì. Scorri ovunque sul campo per girare, oppure usa i tasti freccia a schermo."],
        ["Serpente è gratis?", "Sì. Gioca gratis nel browser, senza scaricare niente. Il tuo record viene salvato per ogni velocità."],
        ["Che differenza c’è tra le velocità?", "Facile è lento e con bordi che si attraversano, Medio è più veloce, Difficile è velocissimo, con muri solidi e punti più alti."],
        ["Come si vince a Serpente?", "Il serpente non ha un ultimo livello: si gioca per il record, e arrivare a lunghezza 10 conta come vittoria. Per andare lontano resta lungo i bordi quando sei lungo e gira prima del cibo, non sopra."],
        ["Come funziona la combo?", "Mangia il cibo successivo poco dopo il precedente e il moltiplicatore sale fino a ×5. Se aspetti troppo torna a ×1."],
      ],
    },
    tictactoe: {
      intro:
        "Tris su una tavola di argilla morbida: sfida Hops la tartaruga in tre livelli, oppure passa il telefono e gioca con un amico sullo stesso schermo. Puoi anche giocare a Tris online con un amico: manda un link e si collega da qualsiasi telefono o computer.",
      howTo: [
        "Tu sei la X di gesso bianco e Hops gioca con la O di gesso giallo. A turno, metti un segno in una casella vuota.",
        "Metti tre tuoi segni in fila (in orizzontale, in verticale o in diagonale) per vincere.",
        "Se tutte e nove le caselle si riempiono senza nessun tris, la partita è patta.",
        "Scegli Facile, Medio o Difficile contro Hops, oppure 2 giocatori per sfidare un amico su un solo dispositivo.",
      ],
      tips: [
        "Se puoi, prendi il centro alla prima mossa: fa parte di quattro linee possibili.",
        "Se non puoi avere il centro, prendi un angolo, non un lato.",
        "Controlla sempre se Hops sta per fare tris prima di andare a caccia della tua linea.",
        "Crea una forchetta: due linee a cui manca un solo segno. Hops ne può bloccare soltanto una.",
        "Per giocare online con un amico, apri la scheda Online, scegli Sfida un amico e manda il link. La partita inizia appena lo apre e ogni mossa ha un timer di 30 secondi. Partita veloce ti abbina alla prossima persona in cerca di sfidanti; se nessuno arriva entro 20 secondi, al suo posto gioca Hops.",
      ],
      faq: [
        ["Si può battere Hops in Difficile?", "In Difficile Hops gioca in modo perfetto, quindi il massimo che puoi ottenere è un pareggio. In Facile e Medio fa errori che puoi sfruttare."],
        ["Posso giocare con un amico?", "Sì. Scegli 2 giocatori e giocate a turno sullo stesso telefono o computer."],
        ["Tris è gratis?", "Sì, è gratis nel browser e senza scaricare niente."],
        ["Posso giocare a Tris online con un amico?", "Sì. Scegli Online, poi Sfida un amico, e manda il link con un messaggio o in chat. Il tuo amico lo tocca e la partita inizia sul suo telefono o computer. Partita veloce invece ti trova un avversario a caso, e le tue vittorie contro altre persone vanno nella classifica Online."],
        ["Serve un account per giocare online?", "No. È gratis e non devi registrarti: GameLake dà a ogni giocatore un nome ospite in automatico. Non c’è una chat libera, solo qualche simpatica emote. Puoi creare un account più avanti per tenere i tuoi progressi su un altro dispositivo."],
      ],
    },
    karuta: {
      intro:
        "Gioca gratis al karuta dello Hyakunin Isshu, il gioco di carte giapponese basato su una raccolta di 100 poesie classiche. Il lettore legge una poesia e devi toccare prima di Hops la carta con la sua seconda metà. Con il rōmaji puoi giocare anche senza leggere il giapponese.",
      howTo: [
        "Ogni lato dispone le sue carte (8, 12 o 15 secondo la difficoltà). Una carta mostra solo la seconda metà di una poesia, in kana.",
        "Il lettore legge una poesia: prima la prima metà, poi la seconda. Alcune poesie sono di carte che non sono sul tavolo: sono carte morte.",
        "Tocca la carta giusta prima di Hops. Se è dal tuo lato esce dal tavolo; se la prendi dal lato di Hops, gli mandi una delle tue.",
        "Toccare la carta sbagliata, o qualsiasi carta mentre si legge una morta, è fallo: Hops ti manda una delle sue carte e quella poesia non puoi più prenderla.",
        "Vince chi svuota per primo il proprio lato.",
      ],
      tips: [
        "Ogni poesia è decisa dopo i primi suoni, le sillabe decisive (kimariji). Attiva l'opzione per impararle.",
        "Sette poesie si decidono al primo suono: mu, su, me, fu, sa, ho, se. Impara prima queste.",
        "In Facile puoi aspettare la seconda metà; in Difficile Hops tocca subito dopo le sillabe decisive.",
      ],
      faq: [
        ["Che cos'è lo Hyakunin Isshu?", "Una raccolta di 100 poesie di 100 poeti riunita nel XIII secolo. Il suo gioco di carte, il karuta, è molto amato in Giappone, soprattutto a Capodanno."],
        ["Devo saper leggere il giapponese?", "No. Attiva il rōmaji e il lettore e le carte mostrano le poesie in lettere latine."],
        ["Che cosa sono le carte morte?", "Poesie la cui carta non è sul tavolo. Vengono lette anche loro: non toccare niente finché non esce una poesia che vedi."],
      ],
    },
    daifugo: {
      intro:
        "Gioca gratis a Presidente, il gioco di carte che in Giappone si chiama Daifugō (大富豪). Liberati delle carte prima degli altri battendo ogni giocata, pulisci il tavolo con un 8 e ribalta l'ordine con una rivoluzione. Sfida tre avversari a livello Facile, Medio o Difficile, su 3 o 5 partite.",
      howTo: [
        "Si distribuiscono 53 carte a quattro giocatori: le 52 e un jolly. Inizia la prima partita chi ha il 3 di quadri.",
        "Chi apre può giocare una carta, un gruppo dello stesso valore (da 2 a 4) o una scala di 3 o più carte dello stesso seme. I successivi devono giocare la stessa forma più alta, o passare.",
        "Il 3 è la carta più bassa e il 2 la più alta; il jolly vale qualsiasi carta. Quando tutti gli altri passano, il tavolo si pulisce e riapre chi ha giocato per ultimo.",
        "Ogni giocata con un 8 pulisce subito il tavolo. Un poker scatena una rivoluzione: fino alla prossima, le carte basse battono quelle alte.",
        "Il primo a finire diventa Presidente, poi Vicepresidente, Povero e Mendicante. Nella partita dopo il Mendicante dà le sue 2 carte migliori al Presidente e ne riceve 2; il Povero e il Vicepresidente ne scambiano 1.",
      ],
      tips: [
        "Liberati presto delle carte basse singole, finché gli altri giocano ancora basso.",
        "Tieni un 2 o il jolly per riprendere il tavolo quando ti serve.",
        "Conta jolly e 2 già usciti: quando sono finiti, i tuoi assi comandano.",
      ],
      faq: [
        ["Presidente è come il Daifugō?", "Sì. Daifugō (大富豪) è il nome giapponese; altrove si chiama Presidente."],
        ["A cosa serve l'8?", "Ogni giocata con un 8 chiude subito il giro e riapri tu."],
        ["Che cos'è la rivoluzione?", "Giocare un poker inverte l'ordine: il 3 diventa la carta più forte e il 2 la più debole, fino a un'altra rivoluzione."],
      ],
    },
    tarot: {
      intro:
        "Gioca gratis ai tarocchi francesi, il gioco di carte dei caffè di Francia, non i tarocchi divinatori. Con 78 carte (quattro semi con il cavallo, 21 trionfi e la Scusa), un giocatore prende un contratto e gioca contro gli altri per fare i punti che chiedono i suoi oudler. In 3, 4 o 5 contro Hops o online con gli amici.",
      howTo: [
        "Ognuno riceve le stesse carte (24 in 3, 18 in 4, 15 in 5) e alcune restano coperte al centro: il cane.",
        "A turno si dichiara Piccola, Guardia, Guardia senza o Guardia contro, sempre più alto, oppure si passa. Il più alto gioca da solo contro gli altri (in 5 chiama un re e chi lo ha gioca con lui).",
        "Con Piccola o Guardia il dichiarante scopre il cane, lo prende in mano e scarta lo stesso numero di carte: niente re né oudler.",
        "Bisogna rispondere al seme. Senza, devi tagliare, e più alto se puoi; senza trionfi, giochi una carta qualsiasi. La Scusa si gioca quando vuoi.",
        "Alla fine il dichiarante conta i punti. Gli oudler (l'1 e il 21 di trionfo e la Scusa) fissano l'obiettivo: 56 punti senza, 51 con uno, 41 con due, 36 con tre.",
      ],
      tips: [
        "Dichiara su trionfi e oudler: una decina di trionfi con uno o due oudler è una buona Guardia in 4.",
        "In difesa, carica di punti le prese della tua squadra.",
        "Proteggi l'1 di trionfo: se cade dall'altra parte, il dichiarante perde un oudler.",
      ],
      faq: [
        ["Sono i tarocchi divinatori?", "No. I tarocchi francesi sono un gioco di prese con un mazzo da 78 carte; qui nessuno legge il futuro."],
        ["Come si contano i punti?", "Oudler e re valgono 4,5, regine 3,5, cavalli 2,5, fanti 1,5 e le altre 0,5: 91 in tutto. La mano vale 25 più lo scarto, per il contratto."],
        ["Cos'è una manciata?", "Con molti trionfi puoi mostrarli giocando la prima carta: 20, 30 o 40 punti a chi vince la mano."],
        ["Come si gioca in 5?", "Ognuno ha 15 carte e il cane 3. Il dichiarante chiama un re e chi lo ha gioca con lui in segreto."],
      ],
    },
    koikoi: {
      intro:
        "Gioca gratis a Koi-Koi, il classico per due dell'hanafuda (le carte dei fiori giapponesi). Abbina carte dello stesso mese, raccogli combinazioni chiamate yaku e, quando ne fai una, decidi: fermarti e segnare, o dire koi-koi e continuare per di più. Sfida Hops a livello Facile, Medio o Difficile per 3, 6 o 12 mesi.",
      howTo: [
        "Le 48 carte mostrano i fiori di 12 mesi, quattro carte per mese. Ogni giocatore riceve 8 carte e altre 8 sono scoperte sul tavolo.",
        "Nel tuo turno gioca una carta. Se sul tavolo c'è lo stesso fiore (mese), prendi entrambe; se ne corrispondono due, ne scegli una; se ne corrispondono tre, le prendi tutte e quattro. Altrimenti la tua carta resta sul tavolo.",
        "Poi si gira la prima carta del mazzo, che fa lo stesso.",
        "Le carte prese formano combinazioni (yaku): Tre luci, Lespedeza-cervo-farfalle, i nastri rossi con poesia, i nastri blu, 5 animali, 5 nastri, 10 semplici e altre.",
        "Quando fai una combinazione nuova scegli: Fermati per segnare ora, o Koi-koi per continuare. Se dopo il tuo koi-koi Hops segna prima, resti a zero. Da 7 punti in su valgono doppio.",
      ],
      tips: [
        "Le luci e la coppa di sake valgono di più: prendile appena puoi.",
        "Guarda le carte di Hops: se gli manca una carta per una combinazione, prendila o non lasciarla sul tavolo.",
        "Di' koi-koi presto se hai pochi punti; fermati quando Hops è vicino a una combinazione o hai poche carte in mano.",
      ],
      faq: [
        ["Come si gioca a Koi-Koi?", "Gioca una carta per prendere una carta dello stesso mese dal tavolo, poi gira il mazzo e fai lo stesso. Raccogli yaku e, quando ne fai uno, fermati o di' koi-koi."],
        ["Che cosa vuol dire koi-koi?", "Vuol dire «vieni, vieni»: continui per segnare di più. Se l'avversario segna prima, quel mese resti a zero."],
        ["Quali sono gli yaku migliori?", "Cinque luci (10 punti), Quattro luci (8), Quattro luci con pioggia (7), poi Tre luci, Lespedeza-cervo-farfalle e i nastri (5 ciascuno)."],
        ["Si gioca a soldi?", "No. Qui Koi-Koi si gioca solo a punti contro Hops. Non si scommette né si compra nulla."],
      ],
    },
    gomoku: {
      intro:
        "Gioca a gomoku gratis online, il gioco giapponese del cinque in fila (五目並べ). A turno posate pietre su un tavoliere 15×15: vince chi allinea per primo cinque pietre. Sfida Hops a livello Facile, Medio o Difficile, un amico sullo stesso dispositivo o qualcuno online con un link.",
      howTo: [
        "Il tavoliere ha 15 × 15 punti. Un giocatore usa il nero, l'altro il bianco, e il nero inizia.",
        "A turno posa una pietra su un punto libero. Le pietre non si spostano e non si catturano mai.",
        "Vince chi mette per primo cinque pietre in fila senza buchi: in orizzontale, verticale o diagonale. Qui vincono anche sei o più (regole libere).",
        "Se il tavoliere si riempie senza un cinque, la partita è patta.",
        "Sul telefono il primo tocco mostra la pietra e il secondo la posa, così un dito che scivola non ti costa la partita. Col mouse basta un clic.",
      ],
      tips: [
        "Inizia vicino al centro: una pietra lì può diventare un cinque in ogni direzione.",
        "Attento al tre aperto avversario (tre in fila con entrambi gli estremi liberi). Chiudi subito un estremo, o diventerà un quattro aperto impossibile da fermare.",
        "Un quattro aperto vince: ci sono due punti per completarlo e se ne può bloccare solo uno.",
        "L'attacco più forte è la doppia minaccia, come un quattro e un tre aperto fatti con una sola pietra. Cerca i punti dove si incrociano due tue linee.",
        "Bloccato? Tocca Insegnami: Hops mostra un buon punto e spiega perché, come bloccare un tre o fare un quattro.",
      ],
      faq: [
        ["Come si vince a gomoku?", "Mettendo per primo cinque pietre in fila senza buchi, in orizzontale, verticale o diagonale. Qui vincono anche sei o più."],
        ["Chi inizia a gomoku?", "Inizia sempre il nero. Contro Hops i colori si scambiano dopo ogni partita, così la prima mossa tocca a turno."],
        ["Che cos'è un tre aperto?", "Tre tue pietre in fila con entrambi gli estremi liberi. Una pietra in più fa un quattro aperto, che non si può bloccare: bisogna rispondere subito."],
        ["Il gomoku è uguale al cinque in fila?", "Sì. Gomoku in giapponese significa cinque pezzi in fila. Si chiama anche gobang o renju (il renju aggiunge regole per il nero)."],
        ["Posso giocare a gomoku con un amico?", "Sì. Scegli 2 giocatori per giocare sullo stesso telefono o computer, oppure Online per mandare un link a un amico."],
      ],
    },
    connect4: {
      intro:
        "Gioca a Forza 4 online gratis contro Hops la tartaruga o contro un amico. Fai cadere i tuoi dischi, blocca l’avversario e allinea quattro dischi per primo. È il classico gioco che molti conoscono anche come Connect 4. Puoi anche giocare a Forza 4 online con un amico: mandagli un link e si unisce da qualsiasi telefono o computer.",
      howTo: [
        "Tocca una colonna per far cadere un disco. Scende fino alla casella libera più in basso.",
        "Tu giochi con i dischi rossi, Hops con quelli gialli. Fate un turno a testa, un disco alla volta.",
        "Allinea quattro dei tuoi dischi in orizzontale, in verticale o in diagonale per vincere.",
        "Se la griglia si riempie senza nessun poker di dischi allineati, è pareggio. Scegli Facile, Medio o Difficile, oppure 2 giocatori sullo stesso dispositivo.",
      ],
      tips: [
        "Gioca presto nella colonna centrale: fa parte del maggior numero di linee possibili.",
        "Prima di ogni mossa controlla se Hops può vincere al turno dopo e bloccalo.",
        "Cerca minacce una sopra l’altra: se ti serve due volte la stessa colonna, l’avversario potrebbe essere costretto a regalarti la seconda casella.",
        "Evita di far cadere un disco proprio sotto la casella che serve all’avversario.",
        "Per giocare online con un amico, apri la scheda Online, scegli Sfida un amico e manda il link. La partita inizia appena lo apre e ogni mossa ha un timer di 45 secondi. La partita veloce ti abbina alla prossima persona in cerca di sfidanti; se nessuno arriva in 20 secondi, prende il suo posto Hops.",
      ],
      faq: [
        ["Quanto è forte Hops?", "In Facile guarda un paio di mosse avanti, in Medio quattro e in Difficile sei, una vera sfida."],
        ["Posso giocare a Forza 4 in due?", "Sì. Scegli 2 giocatori e passatevi il dispositivo a ogni turno."],
        ["Forza 4 è gratis?", "Sì. Gioca gratis nel browser, da telefono o computer, senza scaricare nulla."],
        ["Posso giocare a Forza 4 online con un amico?", "Sì. Scegli Online, poi Sfida un amico, e manda il link con un messaggio o in chat. Il tuo amico lo tocca e la partita parte sul suo telefono o computer. La partita veloce invece ti trova un avversario a caso e le tue vittorie contro altre persone finiscono nella classifica Online."],
        ["Serve un account per giocare online?", "No. È gratis e non devi registrarti: GameLake dà a ogni giocatore un nome ospite in automatico. Non c’è una chat libera, solo qualche emote simpatica. Se vuoi, puoi creare un account più tardi per ritrovare i tuoi progressi su un altro dispositivo."],
      ],
    },
    towerdefense: {
      intro:
        "Gioca gratis a Tower Defense online in 3D. Gli scheletri escono da porte in rovina e seguono le strade di un'isola di esagoni fino al tuo castello. Costruisci arcieri, catapulte, maghi e cavalieri sulle caselle d'erba accanto alla strada, migliorali con l'oro che arriva e difendi il castello fino all'ultima ondata. Dodici mappe fatte a mano si aprono una dopo l'altra, ognuna con i suoi fiumi, ponti, colline e boschi, a livello Facile, Normale o Difficile. Conserva le vite per tre stelle o difendi una mappa insieme a un amico online.",
      howTo: [
        "Scegli una mappa e la difficoltà. Facile dà 20 vite e più oro, Normale è il gioco classico, Difficile dà 10 vite e ondate più dure.",
        "Tocca una casella d'erba o di collina accanto alla strada e scegli una torre: Arcieri (colpi rapidi su uno scheletro), Catapulta (pietre lente sulla folla), Mago (magia che passa gli scudi e rallenta) o Cavalieri (scendono in strada, sbarrano il passo e combattono).",
        "Premi Inizia la prima ondata quando sei pronto. Ogni scheletro caduto dà oro; ognuno che raggiunge il castello costa una vita, e il Signore delle Ossa ne costa cinque.",
        "Tocca una torre per migliorarla due volte o venderla al 70% del suo costo. L'ondata successiva arriva da sola dopo una pausa, oppure mandala prima per oro extra.",
        "Resisti a tutte le ondate per vincere la mappa. Perdi al massimo un decimo delle vite per tre stelle; la mappa successiva si apre appena vinci.",
      ],
      tips: [
        "Costruisci dove la strada curva. Una torre all'interno di una curva vede gli stessi scheletri il doppio del tempo.",
        "Mescola le torri. I portascudo reggono frecce e pietre, quindi uno o due maghi ripagano dalla prima ondata con i negromanti.",
        "Metti i cavalieri proprio davanti ai tuoi tiratori migliori: ogni secondo in cui uno scheletro si ferma a combattere è un secondo di colpi delle torri.",
        "Le colline danno il 20% di portata in più, e l'anello dorato del suggerimento di Hops mostra la casella che copre più strada.",
        "Migliora prima di allargarti. Un arciere di livello 3 fa più di due nuovi e non occupa spazio accanto alla strada.",
      ],
      faq: [
        ["Questo Tower Defense è gratis?", "Sì. Funziona nel browser di telefono, tablet e computer, senza download, senza registrazione e senza acquisti."],
        ["Cosa fa ogni torre?", "Gli arcieri tirano veloci su uno scheletro, la catapulta lancia pietre lente che colpiscono tutto dove cadono, la magia del mago passa gli scudi e rallenta, e i cavalieri sbarrano la strada e combattono. La magia colpisce il doppio i negromanti."],
        ["Chi sono i negromanti?", "Scheletri maghi con il cappello rosso che ogni pochi secondi rialzano gli scheletri caduti vicino a loro. Abbattili per primi, meglio con una torre del mago."],
        ["Come ottengo tre stelle?", "Vinci la mappa perdendo al massimo un decimo delle vite: due a Facile o Normale, una a Difficile. Ogni mappa tiene le stelle migliori per ogni difficoltà."],
        ["Posso giocare a Tower Defense con un amico?", "Sì. Scegli Difendete insieme nella scheda iniziale e manda il link. Costruite sulla stessa isola con l'oro in comune e chiunque dei due può mandare l'ondata successiva."],
        ["Le mappe sono tutte uguali?", "No. Le dodici mappe stanno in tre mondi da quattro. Nei Prati Verdi le torri sulle colline arrivano più lontano del 20%; sulle strade ghiacciate del Passo Gelato gli scheletri vanno più veloci dell'8%, ma parti con più oro; negli Altopiani d'Autunno le torri sulle colline arrivano più lontano del 40%, quindi il terreno alto vale molto."],
      ],
    },
    dirtflip: {
      intro:
        "Gioca a Dirt Flip, un gioco di moto gratis in 3D. Guida una moto da cross su una pista di rampe di legno, fossi, casse, tronchi e barili, dalla partenza all'arco d'arrivo. Inclinati indietro e avanti per atterrare su due ruote, fai salti mortali in aria per togliere tempo al cronometro e conquista fino a tre stelle in ognuno dei 20 livelli di due mondi: Cresta dei Pini al sole del mattino e Ora Dorata al tramonto. Ogni giorno c'è una nuova pista del giorno e una Sfida per correre contro un amico sullo stesso livello.",
      howTo: [
        "Tieni il gas per andare: il tasto corallo GAS sul telefono, ↑ o W sulla tastiera. Frena con l'altro tasto, ↓ o S.",
        "Inclinati indietro con ← o A e avanti con → o D. In aria gira tutta la moto; a terra inclinati indietro tenendo il gas per impennare e saltare tronchi e casse.",
        "Atterra su due ruote. Se la testa o la schiena del pilota toccano qualcosa cadi e riparti dall'ultima bandiera gialla.",
        "Ogni giro completo in aria con un buon atterraggio toglie 1,5 secondi. Passa sotto l'arco d'arrivo per finire il livello.",
      ],
      tips: [
        "Tieni il gas sulle rampe: un decollo lento finisce corto, nel fosso.",
        "Segui l'angolo della rampa d'arrivo: abbassa un po' il muso se scende.",
        "Fai salti mortali solo sui salti grandi: un giro richiede quasi un secondo in aria.",
        "Bloccato? Tocca Hops: il suo fantasma corre accanto a te e mostra quando inclinarsi (il giro conta come allenamento).",
      ],
      faq: [
        ["Dirt Flip è gratis?", "Sì. Funziona nel browser di telefono, tablet e computer, senza download, registrazione o acquisti."],
        ["Come si fa un salto mortale?", "Tieni premuta l'inclinazione in aria. La moto gira finché tieni premuto; lascia poco prima dell'atterraggio."],
        ["Cosa succede se cado?", "Riparti dall'ultima bandiera dopo un secondo. Il cronometro continua: una caduta costa tempo, mai il livello."],
        ["Si gioca sul telefono?", "Sì, in orizzontale: gas e freno sotto il pollice destro, le inclinazioni sotto il sinistro."],
        ["Posso sfidare un amico?", "Sì. Scegli Sfida e manda il link: correte lo stesso livello insieme e vince chi arriva prima."],
      ],
    },
    goose: {
      intro:
        "Gioca gratis al Gioco dell'Oca online e in 3D. Sessantatré caselle salgono a spirale su un'isola fino al castello. Tira due dadi, sali lungo la strada e sfida Hops e i suoi amici fino alla casella 63. Le oche ti fanno volare, mentre il ponte, l'osteria, il pozzo, il labirinto, la torre e la tempesta cambiano la tua strada. Gioca contro 1-3 avversari, in 2-4 sullo stesso telefono o online con un link.",
      howTo: [
        "Premi Tira i dadi. I dadi cadono sulla strada e la tua pedina avanza della somma, casella per casella.",
        "Le oche sono sulle caselle 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 e 59: ci finisci e voli di nuovo dello stesso numero.",
        "La 6 è il ponte: passi subito alla 12. La 19 è l'osteria: stai fermo un turno. La 31 è il pozzo: resti bloccato finché non ci cade un altro, o per tre turni.",
        "La 42 è il labirinto e ti rimanda alla 30. La 52 è la torre: due turni chiuso dentro. La 58 è la tempesta, che ti riporta alla 46.",
        "Se finisci su un'altra pedina, quella torna alla casella da cui sei partito.",
        "Raggiungi o supera la 63 per vincere. Un primo tiro di 6 e 3 salta alla 26, 5 e 4 alla 53.",
      ],
      tips: [
        "Non ci sono scelte: decidono i dadi, ed è giusto per tutti.",
        "In tanti il pozzo fa meno paura: se ci cade un altro, sei libero.",
        "Alla fine ogni tiro conta: raggiungere o superare la 63 vince, ma la 58 nasconde una tempesta.",
        "Gioca online: scegli Online, Gioca con un amico e condividi il link. Fino a quattro giocatori.",
      ],
      faq: [
        ["Quali sono le regole del Gioco dell'Oca?", "Si tirano due dadi e si avanza. Le oche fanno volare dello stesso numero, il ponte porta alla 12, l'osteria fa stare fermi un turno, il pozzo trattiene, il labirinto rimanda alla 30, la torre blocca due turni e la tempesta riporta alla 46. Vince chi arriva per primo alla 63."],
        ["Come si vince al Gioco dell'Oca?", "Arrivando per primi alla casella 63. Qui vale anche superarla, così la partita finisce sempre; le regole classiche chiedono di arrivarci esatti."],
        ["Si può giocare online con gli amici?", "Sì: scegli Online, Gioca con un amico e invia il link. Da 2 a 4 giocatori, e il tavolo tira i dadi per tutti."],
      ],
    },
    isolation: {
      intro:
        "Gioca gratis a Isolamento online, il gioco da tavolo che in Turchia si chiama Abluka. Ogni turno ha due passi: muovi la tua pedina di una casella in una delle otto direzioni, poi blocca una casella vuota per il resto della partita. Il tabellone si restringe a ogni turno e perde chi non può muoversi quando tocca a lui. Sfida Hops in Facile, Normale o Difficile, gioca con un amico sullo stesso schermo oppure online con un link. Una partita può essere di un set o al meglio dei tre o dei cinque.",
      howTo: [
        "Il tabellone ha 7 × 7 piastrelle bianche in un vassoio di pietra. La tua pedina giallo girasole parte dal centro della riga in basso, quella verde petrolio dal centro della riga in alto.",
        "Al tuo turno tocca uno degli anelli turchesi per muovere la pedina di una casella: in orizzontale, in verticale o in diagonale, su una casella libera senza l'altra pedina.",
        "Poi tocca una casella vuota qualsiasi per bloccarla. La piastrella sprofonda in un buco scuro e nessuno potrà più andarci.",
        "Se chi deve muovere non ha più caselle libere accanto alla pedina, è bloccato e perde il set. Vinci abbastanza set per prenderti la partita.",
      ],
      tips: [
        "All'inizio resta vicino al centro. In campo aperto hai fino a otto uscite; sul bordo cinque, in un angolo solo tre.",
        "Blocca dove fa male: la casella migliore di solito è accanto all'altra pedina, una che le servirebbe per scappare.",
        "Conta le uscite di entrambi. Prima di muovere, guarda quante ne tieni e quante ne restano all'avversario dopo il tuo blocco.",
        "Attento ai muri. Quando i buchi dividono il tabellone in due, di solito vince chi resta nella zona più grande.",
      ],
      faq: [
        ["Che cos'è l'Abluka?", "Abluka è il nome turco di questo gioco, venduto per anni come gioco da tavolo in legno: due pedine su un tabellone piccolo, un passo e un blocco a turno, finché qualcuno resta circondato. È noto anche come Isolation."],
        ["Le pedine si muovono come una regina?", "No. Qui ogni pedina si muove di una sola casella a turno in una delle otto direzioni, come nell'Abluka."],
        ["La partita può finire in parità?", "No. Ogni turno toglie una casella, quindi alla fine qualcuno resta sempre bloccato. Se una mossa blocca entrambe le pedine, vince chi l'ha fatta."],
        ["Quanto è forte Hops?", "In Facile si muove e blocca senza un vero piano, in Normale guarda un turno avanti, in Difficile calcola più turni. Premi Insegnami per la sua mossa migliore; la partita conta allora come allenamento."],
        ["Posso giocare online con un amico?", "Sì. Scegli Online, poi Gioca con un amico, e manda il link. Partita rapida trova qualcun altro in attesa. La tua pedina è sempre in basso sul tuo schermo."],
      ],
    },
    reversi: {
      intro:
        "Gioca a Othello (Reversi) online gratis contro la tartaruga Hops o contro un amico sullo stesso schermo. Piazza le tue pedine nere per intrappolare quelle bianche di Hops, girale dalla tua parte e chiudi la partita con più pedine sulla scacchiera. Facile, Medio e Difficile, con un pulsante Insegnami che ti mostra una buona mossa e ti spiega perché. Puoi anche giocare a Othello online con un amico: mandagli un link e si unisce da qualsiasi telefono o computer.",
      howTo: [
        "La scacchiera è un panno verde di 8×8 caselle e parte con quattro pedine al centro, due per colore. Tu giochi con il nero e muovi per primo; Hops gioca con il bianco.",
        "Tocca uno dei puntini per piazzare una pedina. I puntini mostrano tutte le mosse valide: ogni mossa deve intrappolare almeno una linea di pedine di Hops tra la tua nuova pedina e una che hai già, in orizzontale, in verticale o in diagonale.",
        "Ogni pedina intrappolata si gira e diventa del tuo colore, in tutte le direzioni insieme. Con una sola mossa puoi girare più linee.",
        "Se non hai nessuna mossa valida, passi e tocca di nuovo a Hops. La partita finisce quando nessuno dei due può muovere, di solito a scacchiera piena.",
        "Vince chi ha più pedine alla fine. Scegli Facile, Medio o Difficile, oppure 2 giocatori sullo stesso dispositivo, e premi Insegnami ogni volta che vuoi un suggerimento.",
      ],
      tips: [
        "Prendi gli angoli. Una pedina in un angolo non può più essere girata e ti aiuta a tenere i bordi vicini.",
        "Evita le caselle subito accanto a un angolo ancora vuoto, soprattutto quella in diagonale. Giocare lì di solito regala l’angolo all’avversario.",
        "All’inizio non girare più pedine possibile. Avere meno pedine spesso lascia meno mosse all’avversario, e restare senza buone mosse è il modo in cui si perde.",
        "Prima di muovere, conta le risposte dell’avversario: una mossa che gli lascia solo una o due scelte è di solito una mossa forte.",
        "Gioca i bordi con attenzione. Una pedina sicura sul bordo è un buon punto, ma una che può essere intrappolata da entrambi i lati è un regalo.",
        "Per giocare online con un amico, apri la scheda Online, scegli Sfida un amico e mandagli il link. La partita parte appena lo apre e ogni mossa ha un timer di 45 secondi. Partita veloce ti abbina alla prossima persona in cerca di avversari; se nessuno arriva entro 20 secondi, Hops prende il posto.",
      ],
      faq: [
        ["Quali sono le regole di Othello (Reversi)?", "Due giocatori piazzano a turno una pedina su una scacchiera 8×8 che parte con quattro pedine al centro. Ogni mossa deve intrappolare almeno una linea retta di pedine avversarie tra la nuova pedina e un’altra tua; le pedine intrappolate diventano del tuo colore. Se non puoi muovere, passi; quando nessuno può muovere, vince chi ha più pedine."],
        ["Come si vince a Othello?", "Conquista gli angoli, stai lontano dalle caselle accanto agli angoli vuoti e lascia l’avversario senza buone mosse. Avere tante pedine a metà partita conta molto meno che avere gli angoli e le ultime mosse buone."],
        ["Othello e Reversi sono lo stesso gioco?", "Othello è un marchio registrato dello stesso gioco. Qui le regole sono quelle standard: la stessa scacchiera 8×8, la stessa partenza con quattro pedine e la stessa regola per girare le pedine."],
        ["Cosa succede se non puoi muovere a Othello?", "Passi e l’avversario gioca di nuovo. Se nessuno dei due può muovere, la partita finisce e si contano le pedine."],
        ["Quanto è forte Hops?", "Facile sbaglia parecchio e spesso regala gli angoli, Medio guarda due mosse avanti, Difficile ne guarda cinque e gioca in modo perfetto le ultime dieci caselle."],
        ["Othello è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["Posso giocare a Othello online con un amico?", "Sì. Scegli Online, poi Sfida un amico, e manda il link con un messaggio o in chat. Il tuo amico lo tocca e la partita parte sul suo telefono o computer. Partita veloce ti trova invece un avversario a caso, e le tue vittorie contro altre persone finiscono nella classifica Online."],
        ["Serve un account per giocare online?", "No. È gratis e non ti devi registrare: GameLake dà a ogni giocatore un nome ospite in automatico. Non c’è una chat libera, solo qualche emote simpatica. Puoi creare un account più tardi per tenere i tuoi progressi su un altro dispositivo."],
      ],
    },
    chess: {
      intro:
        "Gioca a scacchi online gratis contro Hops, a tre livelli di difficoltà, oppure contro un amico sullo stesso schermo. Ci sono tutte le regole, compresi arrocco, presa al varco e promozione. Puoi anche giocare a scacchi online con un amico: gli mandi un link e lui entra da qualsiasi telefono o computer.",
      howTo: [
        "Giochi con il Bianco e muovi per primo. Tocca un pezzo per vedere le mosse legali, poi tocca una casella evidenziata, oppure trascina il pezzo.",
        "Ogni pezzo si muove a modo suo: i pedoni in avanti, i cavalli a L, gli alfieri in diagonale, le torri in linea retta, la donna in qualsiasi direzione e il re di una casella.",
        "Per vincere, metti il re avversario sotto scacco senza via di scampo (scacco matto).",
        "La partita è patta per stallo, per triplice ripetizione, per la regola delle 50 mosse o se non c’è materiale sufficiente per dare matto.",
        "Quando un pedone arriva dall’altra parte, scegli in quale pezzo trasformarlo. Annulla è disponibile nei livelli Facile e Medio.",
      ],
      tips: [
        "Controlla il centro con i pedoni e sviluppa presto cavalli e alfieri.",
        "Arrocca entro le prime dieci mosse per mettere al sicuro il re.",
        "Prima di ogni mossa, chiediti cosa minaccia l’ultima mossa del tuo avversario.",
        "Nell’apertura non muovere due volte lo stesso pezzo senza un buon motivo.",
        "A fine partita tocca Analisi della partita: Hops dà un voto a ogni mossa, dalla migliore alla svista, mostra la precisione di entrambi i giocatori e disegna con una freccia una mossa migliore.",
        "Per giocare online con un amico, apri la scheda Online, scegli Sfida un amico e manda il link. La partita parte appena lui lo apre. Prima di inviarlo scegli il tempo: 1, 3 + 2, 5, 10, 10 + 5 o 30 minuti, e il tuo amico lo vede prima della prima mossa. I colori si scambiano a ogni partita, e la partita veloce si gioca a 10 minuti più 5 secondi a mossa. Puoi proporre la patta o abbandonare. La partita veloce ti abbina alla prossima persona in cerca di una sfida; se nessuno arriva entro 20 secondi, al suo posto gioca Hops.",
      ],
      faq: [
        ["Posso giocare a scacchi contro il computer?", "Sì. Hops gioca a livello Facile, Medio e Difficile. Il livello Difficile calcola più a fondo e non ti lascia annullare le mosse."],
        ["Possiamo giocare in due sullo stesso dispositivo?", "Sì. Scegli 2 giocatori e la scacchiera è condivisa sullo stesso schermo. Prima della prima mossa tocca il pulsante dell’orologio per aggiungere un tempo (3 + 2, 5 o 10 minuti)."],
        ["Questo gioco di scacchi è gratis?", "Sì. È gratis nel browser, senza download e senza account."],
        ["Posso giocare a scacchi online con un amico?", "Sì. Scegli Online, poi Sfida un amico, e manda il link con un messaggio o in chat. Il tuo amico lo tocca e la partita parte sul suo telefono o computer. La partita veloce invece ti trova un avversario a caso, e le tue vittorie contro altre persone finiscono nella classifica Online."],
        ["Serve un account per giocare online?", "No. È gratis e non devi registrarti: GameLake assegna a ogni giocatore un nome ospite in automatico. Non c’è una chat aperta, solo qualche emote simpatica. Puoi creare un account in seguito per tenere i tuoi progressi su un altro dispositivo."],
      ],
    },
    checkers: {
      intro:
        "Gioca a dama online gratis contro Hops la tartaruga, in tre livelli, oppure contro un amico sullo stesso schermo. È la dama classica 8×8 all’americana (English draughts), con presa obbligatoria, prese multiple e dame, pensata per il telefono. Puoi anche giocare a dama online con un amico: mandagli un link e si collega da qualsiasi telefono o computer.",
      howTo: [
        "Tu giochi con le pedine nere in basso e muovi per primo; Hops gioca con quelle avorio. Le pedine stanno sempre e solo sulle caselle rosso scuro.",
        "Tocca una pedina, poi una delle caselle luminose, oppure trascinala. Una pedina normale si muove di una casella in diagonale in avanti.",
        "Salta in diagonale sopra una pedina avversaria, fino alla casella vuota dietro di lei, per catturarla. Se puoi catturare, devi farlo, e continui a saltare finché puoi. Le pedine che devono saltare hanno un anello arancione tratteggiato.",
        "Se arrivi all’ultima riga, la tua pedina diventa dama. Le dame si muovono e saltano in diagonale, avanti e indietro, di una casella alla volta.",
        "Vinci catturando tutte le pedine di Hops o lasciandolo senza mosse valide. 40 mosse a testa senza nessuna cattura, o la stessa posizione per tre volte, è patta.",
      ],
      tips: [
        "Tieni occupata il più a lungo possibile la tua ultima riga: finché quelle caselle sono presidiate, Hops non riesce a fare dama.",
        "Le pedine sui bordi laterali non si possono saltare, quindi sono appoggi sicuri.",
        "Prima di muovere, controlla se la tua pedina si troverà con una pedina avversaria in diagonale davanti e una casella vuota dietro.",
        "Sfrutta la presa obbligatoria: offri una pedina così Hops è costretto a saltare, e preparati a rispondere con una doppia presa.",
        "Quando sei in vantaggio, cambia le pedine una a una. Con meno pezzi sulla scacchiera, il tuo vantaggio pesa di più.",
        "Sei bloccato? Premi Insegnami e Hops ti evidenzia una buona mossa spiegandoti perché.",
        "Per giocare online con un amico, apri la scheda Online, scegli Sfida un amico e manda il link. La partita parte appena lo apre, e ogni mossa ha un timer di 45 secondi. Partita rapida ti abbina alla prossima persona in cerca di avversari; se nessuno arriva entro 20 secondi, Hops prende il posto.",
      ],
      faq: [
        ["Quali sono le regole della dama?", "Ogni giocatore parte con 12 pedine sulle caselle scure di una scacchiera 8×8. Le pedine si muovono di una casella in diagonale in avanti e catturano saltando sopra una pedina avversaria. La presa è obbligatoria, le prese multiple sono permesse e una pedina che arriva all’ultima riga diventa dama e può muoversi anche all’indietro. Vinci quando l’avversario non ha più pedine o non ha mosse valide."],
        ["Nella dama si è obbligati a prendere?", "Sì. Nella dama all’americana, se puoi catturare devi farlo. Se ci sono più prese possibili puoi scegliere quale, ma devi completare tutti i salti della sequenza."],
        ["Una pedina normale può catturare all’indietro?", "No. Con le regole classiche 8×8 che usiamo qui, le pedine si muovono e catturano solo in avanti. Solo le dame si muovono e catturano anche all’indietro."],
        ["Come si vince a dama?", "Cattura tutte le pedine dell’avversario oppure bloccale in modo che non possano muoversi. Difendi la tua ultima riga, evita di lasciare buchi che permettano doppie prese e fai dama presto."],
        ["Posso giocare a dama contro il computer?", "Sì. Hops gioca nei livelli Facile, Medio e Difficile. Facile è ottimo per imparare, mentre Difficile calcola molte mosse in anticipo."],
        ["Si può giocare in due sullo stesso dispositivo?", "Sì. Scegli 2 giocatori e fate a turno sullo stesso telefono, tablet o computer."],
        ["Questo gioco della dama è gratis?", "Sì. È gratis nel browser, senza download e senza account."],
        ["Posso giocare a dama online con un amico?", "Sì. Scegli Online, poi Sfida un amico, e manda il link con un messaggio o in chat. Il tuo amico lo tocca e la partita parte sul suo telefono o computer. Partita rapida ti trova invece un avversario a caso, e le tue vittorie contro altre persone vanno nella classifica Online."],
        ["Serve un account per giocare online?", "No. È gratis e non devi registrarti: GameLake dà a ogni giocatore un nome ospite in automatico. Non c’è una chat aperta, solo qualche emote simpatica. Puoi creare un account più tardi per tenere i tuoi progressi su un altro dispositivo."],
      ],
    },
    jigsaw: {
      intro:
        "Gioca ai puzzle online gratis: veri pezzi a incastro, ritagliati da 16 scene illustrate piene di dettagli: volpi, panda, pulcinelle di mare, una barriera corallina, un porticciolo e tanto altro. Trascina i pezzi sulla tavola, senti il clic quando si incastrano e scegli da 12 a 63 pezzi. Niente da scaricare, pensato per il telefono.",
      howTo: [
        "Scegli una modalità: Facile ha 12 pezzi, Medio 35 e Difficile 63. L’enigma del giorno ha la stessa immagine e lo stesso taglio per tutti.",
        "I pezzi sciolti ti aspettano nel vassoio sotto la tavola (accanto, sugli schermi grandi). Scorri il vassoio di lato per vederne altri.",
        "Trascina un pezzo sulla tavola. Quando è vicino al suo posto, scatta al suo posto e ci resta.",
        "Due pezzi sciolti che stanno insieme si uniscono quando ne lasci uno accanto all’altro, e poi si muovono come uno solo.",
        "Sei bloccato? Fantasma mostra una copia sbiadita dell’immagine sulla tavola, Bordi mostra solo i pezzi con un lato dritto e Insegnami evidenzia un pezzo e il punto in cui va.",
      ],
      tips: [
        "Parti dai quattro angoli, poi dal resto del bordo: i pezzi con un lato dritto vanno sempre sulla cornice.",
        "Dividi i pezzi per colore. Quelli del cielo vanno in alto, acqua ed erba in basso.",
        "Costruisci a partire da ciò che hai già sulla tavola: i pezzi accanto a una zona completata sono i più facili da trovare.",
        "Guarda anche la forma. Un pezzo con sporgenze su entrambi i lati va tra due pezzi con gli incavi.",
        "Unisci piccoli gruppi di pezzi sciolti fuori dalla tavola, poi sistema l’intero gruppo al suo posto.",
      ],
      faq: [
        ["I puzzle online sono gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["Quanti pezzi ci sono?", "Facile ha 12 pezzi, Medio 35, Difficile 63 e l’enigma del giorno 30."],
        ["Posso scegliere l’immagine?", "Sì. In Facile, Medio e Difficile tocca Immagine per scegliere una qualsiasi delle 16 scene. L’enigma del giorno sceglie l’immagine per te."],
        ["Cos’è l’immagine fantasma?", "Una copia sbiadita dell’immagine completa sulla tavola, così vedi dove va ogni pezzo. È attiva in Facile, puoi attivarla in Medio e nell’enigma del giorno, mentre in Difficile non c’è."],
        ["C’è un puzzle del giorno?", "Sì. Ogni giorno c’è un nuovo enigma del giorno: stessa immagine e stesso taglio per tutti i giocatori, con una classifica tutta sua."],
        ["Come si gioca a puzzle sul telefono?", "La tavola si adatta allo schermo e i pezzi ti aspettano in un vassoio sotto. Scorri il vassoio di lato per guardarli tutti e trascina un pezzo sulla tavola."],
      ],
    },
    ludo: {
      intro:
        "Gioca a Non t’arrabbiare online gratis contro Hops la tartaruga e i suoi amici, oppure passa il telefono e gioca in 2-4 giocatori. Tira il dado, fai saltare le tue quattro pedine lungo il tabellone e portale a casa prima degli altri. Puoi anche giocare a Non t’arrabbiare online con gli amici, da 2 a 4 giocatori: mandi un link e loro entrano da qualsiasi telefono o computer.",
      howTo: [
        "Scegli Facile, Medio o Difficile per giocare contro 1-3 bot, oppure Amici per giocare in 2-4 persone sullo stesso dispositivo. Scegli quanti giocatori siete e premi Start.",
        "Tocca il dado per tirarlo. Ti serve un 6 per far uscire una pedina dalla tua base e portarla sulla casella di partenza.",
        "Tocca una pedina che brilla per farla avanzare del numero uscito. Se c’è una sola mossa possibile, la pedina si muove da sola.",
        "Con un 6 tiri di nuovo, ma tre 6 di fila ti fanno perdere il turno. Se arrivi sulla pedina di un avversario, la rimandi alla sua base. Le caselle con la stella e quelle di partenza sono sicure.",
        "Fai un giro completo del tabellone, poi sali lungo il corridoio colorato fino a casa. Per entrare ti serve il numero esatto. Vince chi per primo porta a casa tutte e quattro le pedine.",
      ],
      tips: [
        "Usa un 6 per far uscire presto una nuova pedina: più pedine in gioco significano più scelte a ogni tiro.",
        "Non fermarti da una a sei caselle davanti a un avversario: è proprio lì che può mangiarti. Le stelle e le caselle di partenza sono posti sicuri.",
        "Mangiare una pedina che ha fatto tanta strada è il colpo che fa più male all’avversario.",
        "Una pedina nel corridoio di casa non la tocca più nessuno: affretta quelle in pericolo e lascia aspettare quelle al sicuro.",
        "Attiva Insegnami e Hops ti indica una buona mossa a ogni turno e ti spiega perché.",
        "Per giocare online con un amico, apri la scheda Online, scegli Sfida un amico, scegli 2, 3 o 4 giocatori e manda il link. Quando un amico è entrato puoi premere Inizia subito con Hops, e Hops occupa i posti rimasti vuoti. Partita veloce ti abbina alla prossima persona in cerca di una partita, e se in 20 secondi non arriva nessuno, Hops prende il posto. Ogni turno ha un limite di 20 secondi.",
      ],
      faq: [
        ["Come si fa uscire una pedina a Non t’arrabbiare?", "Devi fare 6. La pedina va sulla tua casella di partenza e, siccome hai fatto 6, tiri ancora."],
        ["Cosa succede se fai tre 6 di fila?", "Il turno finisce subito e il terzo 6 non si gioca. Tira il giocatore successivo."],
        ["Si può mangiare una pedina su una stella?", "No. Le stelle e le caselle di partenza colorate sono sicure: le pedine che ci sono sopra non possono essere rimandate a casa e colori diversi possono condividerle."],
        ["Serve il numero esatto per finire?", "Sì. Una pedina entra nel triangolo di casa solo con il numero esatto. Se il tiro è troppo alto, muovi un’altra pedina."],
        ["In quanti si può giocare?", "Da due a quattro. Gioca contro 1, 2 o 3 bot (Hops, Pip l’anatra e Shelly la lumaca), oppure scegli Amici e passatevi il dispositivo in 2-4 giocatori."],
        ["Quanto sono furbi i bot?", "Quello Facile si muove quasi a caso, quello Medio gioca con buon senso ma sbaglia ogni tanto, e quello Difficile cerca sempre le mangiate, le caselle sicure e la strada più rapida verso casa."],
        ["Non t’arrabbiare è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account. La partita viene salvata se esci a metà."],
        ["Posso giocare a Non t’arrabbiare online con gli amici?", "Sì. Scegli Online, poi Sfida un amico, e manda il link con un messaggio o in chat. Il tuo amico lo tocca e la partita parte sul suo telefono o computer. Al tavolo possono sedersi fino a quattro persone. Partita veloce ti trova invece un avversario a caso, e le tue vittorie contro altre persone finiscono nella classifica Online."],
        ["Serve un account per giocare online?", "No. È gratis e non c’è niente a cui iscriversi: GameLake dà a ogni giocatore un nome ospite in automatico. Non c’è una chat libera, solo qualche simpatica emote. Più avanti puoi creare un account per tenere i tuoi progressi su un altro dispositivo."],
      ],
    },
    dominoes: {
      intro:
        "Gioca a domino online gratis contro Hops la tartaruga. Il classico domino con pesca e set doppio sei: abbina le estremità, svuota per primo la mano e corri verso i 100 punti, a livello Facile, Medio o Difficile. Non ti piace pescare? Passa al domino a blocco. Pensato per il telefono, senza scaricare nulla. Puoi anche giocare a domino online con un amico: invia un link e si unisce da qualsiasi telefono o computer.",
      howTo: [
        "Tu e Hops ricevete 7 tessere ciascuno da un set doppio sei di 28 tessere. Le altre restano coperte nel tallone.",
        "Chi ha il doppio più alto (6-6, poi 5-5…) lo gioca per primo. Se nessuno ha un doppio, comincia la tessera più pesante.",
        "Al tuo turno, gioca una tessera con un numero uguale a una delle due estremità libere della fila. Le tessere giocabili si sollevano: toccane una, oppure trascinala su un'estremità. Se si adatta a entrambe, tocca l'estremità che preferisci.",
        "Nessuna tessera va bene? Tocca il tallone e pesca finché ne trovi una giusta. Quando il tallone è vuoto, passi. Con le regole a blocco non si pesca: passi e basta.",
        "Svuota la mano per vincere la mano di gioco e ottenere i punti delle tessere rimaste a Hops. Se nessuno può giocare, la partita è bloccata e vince chi ha la mano più leggera. Vince la partita chi arriva per primo a 100 punti (50 a livello Facile).",
      ],
      tips: [
        "Scarica presto le tessere pesanti come 6-6 e 6-5. Se Hops finisce per primo, tutti i punti che hai in mano vanno a lui.",
        "Gioca presto anche i doppi: un doppio si abbina a un solo numero, quindi è la tessera che rischia di più di restare bloccata.",
        "Tieni in mano numeri diversi, così puoi rispondere a qualsiasi estremità lasci Hops.",
        "Se hai più tessere con lo stesso numero, fai di quel numero un'estremità libera: potrai continuare a rispondere.",
        "Osserva quando Hops pesca o passa: in quel momento non ha nessuno dei numeri sulle estremità. Lascia aperti quei numeri per costringerlo a pescare ancora.",
        "Sei bloccato? Premi Insegnami: Hops evidenzia una buona tessera e ti spiega perché.",
        "Per sfidare un amico online, apri la scheda Online, scegli Sfida un amico e invia il link. La partita comincia appena lo apre e ogni mossa ha un timer di 45 secondi. La partita veloce ti abbina alla prossima persona in cerca di una sfida; se nessuno arriva entro 20 secondi, Hops prende il suo posto.",
      ],
      faq: [
        ["Come si gioca a domino?", "Ogni giocatore pesca 7 tessere. Comincia chi ha il doppio più alto, poi si gioca a turno una tessera con un numero uguale a un'estremità libera della fila. Se non puoi giocare, peschi dal tallone (o passi quando è vuoto). Il primo che gioca tutte le sue tessere vince la mano e ottiene i punti delle tessere rimaste all'avversario."],
        ["Come si calcolano i punti a domino?", "In questo classico domino con pesca, chi vince la mano ottiene il totale dei punti (i pallini) rimasti nella mano dell'altro giocatore. Se la partita è bloccata, vince chi ha meno punti e ottiene quelli dell'altra mano. La partita arriva a 100 punti, o a 50 a livello Facile."],
        ["Cosa succede quando nessuno può giocare?", "La partita è bloccata. Si contano i punti di entrambe le mani e vince la mano chi ha il totale più basso. Se i totali sono uguali, nessuno segna."],
        ["Qual è la differenza tra domino con pesca e domino a blocco?", "Nel domino con pesca prendi le tessere dal tallone quando non puoi giocare. Nel domino a blocco non c'è nessun tallone da cui pescare, quindi passi e basta: per questo bloccare l'avversario diventa ancora più importante."],
        ["Quante tessere ci sono in un set doppio sei?", "28 tessere: ogni coppia di numeri da 0 a 6 compare una sola volta, compresi i sette doppi da 0-0 a 6-6. L'intero set contiene 168 punti."],
        ["Qual è la migliore strategia a domino?", "Scarica presto le tessere pesanti e i doppi, tieni un mix di numeri, gioca verso i numeri di cui hai più tessere e ricorda su quali numeri l'avversario non ha potuto giocare."],
        ["Questo gioco di domino è gratis?", "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["Posso giocare a domino online con un amico?", "Sì. Scegli Online, poi Sfida un amico, e invia il link con un messaggio o in chat. Il tuo amico lo tocca e la partita comincia sul suo telefono o computer. La partita veloce invece ti trova un avversario a caso, e le tue vittorie contro altre persone finiscono nella classifica Online."],
        ["Serve un account per giocare online?", "No. È gratis e non devi registrarti: GameLake assegna automaticamente a ogni giocatore un nome ospite. Non c'è una chat libera, solo qualche emote simpatica. Puoi creare un account più avanti per conservare i tuoi progressi su un altro dispositivo."],
      ],
    },
    spacerocks: {
      intro:
        "Gioca ad Asteroidi, lo sparatutto spaziale gratis nel browser: guida una navicella al neon in un cielo stellato dello spazio profondo e frantuma le rocce spaziali prima che ti colpiscano. Le rocce grandi si spezzano in medie, le medie in piccole, e arrivano anche i dischi volanti che ti sparano addosso. Gioca da telefono o da computer, affronta l’ondata del giorno oppure sfida un amico online.",
      howTo: [
        "Gira con le frecce sinistra e destra (oppure A e D), accelera con la freccia su (oppure W) e spara con la barra spaziatrice. Da telefono scegli Mira (tocca il cielo dove vuoi sparare e la tua navicella si gira e spara da sola) oppure Pad (pulsanti per girare e volare a sinistra, Spara a destra).",
        "La navicella continua a scivolare anche quando lasci Vola, come nello spazio. Per rallentare, girati e vola nella direzione opposta.",
        "Lo schermo non ha bordi: esci da un lato e rientri dall’altro. Lo stesso vale per rocce e proiettili.",
        "Le rocce grandi valgono 20 punti e si dividono in due, quelle medie 50, quelle piccole 100. Un disco volante grande vale 200 punti, uno piccolo 1.000.",
        "Distruggi tutte le rocce per finire l’ondata: la prossima ne ha di più e più veloci. Ottieni una navicella extra ogni 10.000 punti (ogni 5.000 in Facile). Quando perdi l’ultima navicella, la partita è finita.",
      ],
      tips: [
        "Resta vicino al centro e lascia che le rocce vengano da te: quasi tutte le navicelle si perdono lanciandosi a tutta velocità in mezzo alla folla.",
        "Rompi le rocce grandi una alla volta. Se distruggi tutto insieme, il cielo si riempie di frammenti piccoli e veloci.",
        "Spara ai dischi volanti appena compaiono. Rispondono al fuoco, e quello piccolo ti prende di mira.",
        "Anche i tuoi proiettili rientrano dai bordi, quindi puoi colpire una roccia dall’altra parte del cielo.",
        "Sei bloccato? Attiva Insegnami: Hops cerchia la roccia da tenere d’occhio e traccia una linea tratteggiata verso dove deve andare il tuo colpo. Le partite con aiuto sono allenamento e non fanno record.",
        "Per sfidare qualcuno online, apri la scheda Sfida. Giocate entrambi con le stesse rocce per 3 minuti e vince il punteggio migliore.",
      ],
      faq: [
        ["Come si gioca ad Asteroidi da telefono?", "Scegli Mira o Pad sotto il cielo. Con Mira tocca dove vuoi sparare e la navicella si gira e spara da sola; tieni premuto Vola per muoverti. Con Pad hai i pulsanti per girare e volare a sinistra e il pulsante Spara a destra."],
        ["Asteroidi è gratis?", "Sì. È gratis nel browser, da telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["È il gioco arcade originale?", "No. Asteroidi è un gioco di GameLake ispirato al classico arcade del 1979, con le stesse regole di base: inerzia, schermo senza bordi, rocce che si spezzano, dischi volanti e navicelle extra."],
        ["Quanti punti vale ogni roccia?", "Le rocce grandi 20, quelle medie 50 e quelle piccole 100. I dischi volanti valgono 200 (grandi) o 1.000 (piccoli)."],
        ["Che differenza c’è tra Facile, Medio e Difficile?", "In Facile hai 5 navicelle, rocce più lente, dischi volanti tranquilli e un’area di impatto più piccola. Medio si gioca come in sala giochi. In Difficile si parte con più rocce, più veloci, e dall’ondata 2 arrivano dischi piccoli con una mira precisissima."],
        ["Cos’è l’ondata del giorno?", "Ogni giorno tutti ricevono la stessa partita in modalità Medio, con le stesse rocce in ogni ondata. Giocala per mantenere la tua serie giornaliera e confrontare i punteggi."],
      ],
    },
    minigolf: {
      intro:
        "Gioca gratis a Minigolf online in 3D su quattro percorsi da 9 buche: i prati da giardino e i labirinti di siepi del Parco delle Siepi, i labirinti di Città Neon sopra una città di notte, i rompicapo di roccia rossa degli Altopiani del Canyon e i campi innevati di Picco Gelato. Trova la strada nei labirinti, lasciati cadere dai gradini, scegli il momento giusto tra mulini, tosaerba, barre laser, palle di neve e pupazzi di neve che camminano, e raccogli oggetti dalle scatole ?. La Sfida del giorno sono sei buche uguali per tutti. Gioca online con fino a 8 amici sulla stessa buca o una festa contro Hops. Niente download, pensato per i telefoni.",
      howTo: [
        "Trascina all'indietro dalla tua pallina, come una fionda: più tiri indietro, più forte è il colpo. Lascia per tirare. Al computer le frecce mirano e regolano la forza, e Spazio tira.",
        "Trascina in qualsiasi altro punto per girare la telecamera, e pizzica o usa la rotellina per lo zoom. 🔭 guarda avanti, verso la buca successiva, e ⟲ riporta la telecamera sulla tua pallina. Ogni buca si apre con una vista intera, così puoi pianificare la linea.",
        "Manda la pallina in buca con meno colpi possibile. Ogni buca ha un par, i colpi che servono a un buon giocatore; le 9 buche del Parco delle Siepi sono par 29. Chiudi al par o sotto per tre stelle.",
        "Un varco nel cordolo di un gradino fa cadere la pallina al livello di sotto, senza penalità. Le buche nel terreno costano un colpo e rimettono la pallina dove hai tirato. Aiuole, sabbia e cumuli di neve la frenano molto, il ghiaccio la fa scivolare, gli acceleratori la spingono, i respingenti la fanno rimbalzare, e girandole, mulini e tutto ciò che si muove la tolgono dalla sua linea. In Facile e Medio la pallina viene raccolta dopo 8 colpi, in Difficile dopo 6.",
        "Passa in una scatola ? per vincere un oggetto (la borsa ne tiene tre): la Pallina fantasma attraversa respingenti, mulini e ostacoli che si muovono, la Buca calamita attira la pallina da più lontano, la Pallina appiccicosa si ferma prima e il Mulligan ti fa ripetere l'ultimo tiro. Tocca un oggetto per attivarlo per il prossimo tiro.",
      ],
      tips: [
        "Prima la velocità. Una pallina che rotola piano cade in buca; una veloce tocca il bordo e tira dritto. Cerca di fermarti poco oltre la buca.",
        "Usa le sponde. La pallina esce dalla sponda più o meno con lo stesso angolo con cui arriva, quindi puoi farla girare nelle curve e superare gli ostacoli.",
        "Cerca i varchi nei cordoli prima di tirare. Scendere al livello di sotto è spesso la scorciatoia, ma pensa a dove la pallina cadrà e rotolerà.",
        "Guarda un mulino fare un giro, poi tira in modo che la pallina arrivi al passaggio quando le pale sono alzate. Ci mette un attimo ad arrivare, quindi tira appena prima che il passaggio si apra.",
        "Tieni la Pallina fantasma per Porta del mulino e Corsia dei tosaerba, e la Pallina appiccicosa per le buche ghiacciate dove la pallina scivolerebbe oltre. Tieni un Mulligan per il tiro che finisce in una buca nel terreno.",
        "Bloccato? Premi Insegnami: Hops prepara un tiro con la vera fisica, disegna la linea sul percorso e te lo spiega. Tocca Usa il tiro di Hops per giocarlo. Un giro in cui Insegnami ti ha aiutato conta come allenamento.",
      ],
      faq: [
        ["Come si gioca a minigolf?", "Manda la pallina dalla partenza alla buca con meno colpi possibile, giocandola da dove si ferma. Ogni buca ha un par, il punteggio che ci si aspetta da un bravo giocatore. Alla fine di tutte le buche vince il totale più basso."],
        ["Cosa significa par nel minigolf?", "Il par è il numero di colpi che dovrebbe servire a un buon giocatore per una buca, di solito da 2 a 4 nel minigolf. Uno sotto il par è un birdie, due sotto un eagle, uno sopra un bogey. Nel Parco delle Siepi le 9 buche sono par 29."],
        ["Cosa succede se la pallina finisce in acqua?", "Prendi un colpo di penalità e rigiochi dal punto da cui avevi tirato. Quindi un tuffo costa due colpi in tutto: il tiro e la penalità."],
        ["A cosa servono le casse ??", "Passaci dentro per vincere un oggetto. La borsa ne tiene tre: una Pallina fantasma (per un tiro attraversa respingenti, mulini e ostacoli che si muovono), una Buca calamita (la buca attira la pallina da più lontano), una Pallina appiccicosa (si ferma prima) e un Mulligan (ripeti l'ultimo tiro)."],
        ["Posso giocare a minigolf con gli amici?", "Sì. Scegli Online e condividi il link: fino a 8 giocatori tirano sulla stessa buca insieme su qualsiasi percorso, con un tempo per ogni buca, e Hops occupa i posti liberi. Le palline si urtano, e le scatole ? danno anche oggetti di sabotaggio: Gelo, Raffica, Nebbia, Scambio, Fango e Buca mini. Festa contro Hops è lo stesso gioco offline contro tre Hops."],
        ["Che differenza c'è tra Facile, Medio e Difficile?", "Tutte e tre si giocano su tutte le 9 buche. Facile mostra dei puntini dove rotolerà la pallina, rimbalzi compresi, e le buche attirano la pallina da più lontano. Medio ha solo la freccia di mira (verde piano, gialla media, rossa forte). Difficile ha una semplice freccia bianca, mulini e ostacoli mobili più veloci, e la pallina viene raccolta dopo 6 colpi invece di 8."],
        ["Ci sono altri percorsi di minigolf?", "Sì, quattro percorsi da 9 buche, da scegliere sulla mappa dei percorsi che si apre prima di ogni partita (e con il pulsante Menu): il Parco delle Siepi, prati da giardino con labirinti di siepi, tosaerba, irrigatori, mulini e aiuole; Città Neon, labirinti sospesi sopra una città di notte con barre che girano, barre laser scorrevoli, acceleratori, salti nel vuoto e una gelatina viola che frena; gli Altopiani del Canyon, buche rompicapo che scendono da altopiani di roccia rossa con salti nel vuoto, trampolini, buche nel terreno, ponti di assi, girandole, carrelli e massi che rotolano; e Picco Gelato, buche invernali che salgono e scendono per pendii innevati, con palle di neve che rotolano, pupazzi di neve che camminano, respingenti, piste di ghiaccio e cumuli di neve. Ogni percorso tiene il suo giro e i suoi record, e i tavoli online possono scegliere qualsiasi percorso. La Sfida del giorno è nel Parco delle Siepi."],
        ["Come funzionano i trampolini e i burroni degli Altopiani del Canyon?", "Un trampolino fa volare una pallina veloce sopra un burrone o un muro; una pallina lenta ci passa sopra rotolando. I burroni non hanno sponde: una pallina che ci rotola dentro o ci atterra cade, costa un colpo e torna dove avevi tirato, come in acqua. Attraversa sui ponti di corda o tenta il salto."],
        ["Posso guardare tutta una buca grande?", "Sì. Trascina il percorso per girare la telecamera, avvicina le dita o usa la rotellina per allontanarti e vedere tutta la buca, e scorri con due dita (o trascina col tasto destro o con Maiusc) per muoverti sul percorso. Il pulsante ⟲ riporta la telecamera sulla tua pallina."],
        ["C'è un percorso di minigolf del giorno?", "Sì. La Sfida del giorno sono sei buche del Parco delle Siepi, uguali per tutti i giocatori quel giorno, così puoi confrontare i punteggi con gli amici."],
        ["Questo minigolf è gratis?", "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza download e senza account."],
      ],
    },
    brickbreaker: {
      intro:
        "Gioca a Rompi mattoni online gratis: muovi la vassoio di legno, fai rimbalzare la palla color crema e rompi tutti i mattoni in un accogliente caffè d’angolo. Livelli infiniti in Facile, Medio e Difficile con un boss ogni 10 livelli, otto potenziamenti, catene di TNT, combo fino a ×5, un nuovo livello del giorno ogni giorno e sfide a punteggio online con gli amici. Senza download, pensato per il telefono.",
      howTo: [
        "Trascina il dito ovunque per far scorrere la racchetta a sinistra e a destra. Sul telefono puoi anche far scorrere il pollice nella striscia sotto il campo, così non copri mai la palla. Sul computer, muovi il mouse o usa le frecce o A e D.",
        "Tocca, clicca o premi Spazio per lanciare la palla. Il punto in cui colpisce la racchetta decide l’angolo: al centro va dritta verso l’alto, ai bordi parte di lato.",
        "Raggiungi l’obiettivo del livello: ripulire il campo, liberare i gattini, raccogliere le monete, battere il boss o arrivare a un punteggio. I mattoni colorati si rompono con un colpo, quelli d’acciaio con due e quelli di cristallo con tre. I muri non si rompono mai, quindi mira intorno a loro.",
        "Prendi le capsule che cadono dai mattoni rotti: Racchetta larga, Tre palle, Palla lenta, Racchetta appiccicosa, Laser, Palla di fuoco, Scudo e Calamita. Schiva le due cattive: Rimpicciolisci e Palla veloce.",
        "Se la palla cade in fondo perdi una vita: ne hai 5 per livello in Facile e 3 in Medio e Difficile. Completa un livello per guadagnare da 1 a 3 stelle e aprire il successivo. Premi P o Esc per mettere in pausa.",
      ],
      tips: [
        "Mira con i bordi della racchetta. Colpire la palla vicino a un bordo la manda via con un angolo stretto: è così che raggiungi i lati e gli spazi tra i muri.",
        "Porta la palla sopra i mattoni. Quando rimbalza tra il muro in alto e il retro dei mattoni, ne rompe un sacco senza fatica e costruisce una combo enorme.",
        "Le combo crescono finché la palla continua a rompere mattoni senza toccare la racchetta: ×2 dal 4° mattone, ×3 dal 7°, fino a ×5. Combo lunghe e vite rimaste ti danno più stelle.",
        "Colpisci la TNT quando è vicina a mattoni duri o ad altra TNT: una sola esplosione può far partire un’intera catena.",
        "Non rincorrere ogni capsula. Tieni prima d’occhio la palla, prendi quelle buone quando la palla è in alto e lascia cadere Rimpicciolisci e Palla veloce.",
        "Ogni 10 livelli arriva un boss: una grossa creatura di mattoni che scivola in alto e incassa tanti colpi. Schiva quello che lascia cadere; con Palla di fuoco o Laser lo batti molto prima.",
        "Stai imparando? Premi Insegnami: Hops ti mostra dove scenderà la palla, dove mettere la racchetta e quale mattone colpirà.",
      ],
      faq: [
        ["Come si gioca a Rompi mattoni?", "Muovi la racchetta sotto la palla in modo che rimbalzi di nuovo verso l’alto e rompi i mattoni fino a raggiungere l’obiettivo del livello. Il punto in cui la palla cade sulla racchetta decide l’angolo. Se cade in fondo perdi una vita."],
        ["Come si mira a Rompi mattoni?", "Usa la parte della racchetta su cui cade la palla. Il centro la manda quasi dritta verso l’alto; più ti avvicini a un bordo, più si inclina da quel lato. Con la Racchetta appiccicosa puoi tenere ferma la palla e mirare prima di rilanciarla."],
        ["Cosa fanno i potenziamenti?", "Racchetta larga allarga la racchetta, Tre palle ti dà tre palle, Palla lenta la rallenta, Racchetta appiccicosa la ferma così puoi mirare, Laser spara ai mattoni sopra, Palla di fuoco passa dritta attraverso i mattoni, Scudo mette sotto la racchetta una linea che salva una palla e Calamita attira le capsule verso di te. Rimpicciolisci e Palla veloce sono cattive: schivale."],
        ["Quanti livelli ci sono?", "Non finiscono mai. Facile, Medio e Difficile partono con 5 livelli fatti a mano, poi arrivano livelli sempre nuovi e sempre più difficili. Il livello 25 è uguale per tutti, ogni 10 livelli c’è un boss e dalla mappa dei livelli puoi rigiocare qualsiasi livello che hai raggiunto."],
        ["Rompi mattoni è gratis?", "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza download e senza account."],
        ["C’è un livello del giorno di Rompi mattoni?", "Sì. Ogni giorno a mezzanotte arriva un nuovo livello del giorno. È uguale per tutti i giocatori, quindi puoi confrontare i punteggi con gli amici e in classifica."],
        ["Posso giocare a Rompi mattoni contro un amico?", "Sì. Scegli Sfida, poi Sfida un amico e manda il link. Avete gli stessi livelli e gli stessi potenziamenti per due minuti e mezzo, e quando scade il tempo vince il punteggio migliore."],
      ],
    },
    pinball: {
      intro:
        "Gioca a flipper online gratis, direttamente nel browser: un flipper sotto un cielo stellato, pensato per telefono e computer. Spara la pallina lungo la corsia del Telescopio e nell'orbita di sinistra, dentro la Baia della Cometa e nel Vortice Stellare, blocca tre palline per il multiball, porta a termine sei missioni e insegui il record. Tre livelli di difficoltà, un tavolo Ogni giorno uguale per tutti e una sfida online a punti di 3 minuti.",
      howTo: [
        "Lancia la pallina con la molla: trascina verso il basso sul tavolo e lascia andare (oppure tieni premuta la barra spaziatrice e rilascia). Più tiri, più forte parte.",
        "Tocca la metà sinistra o destra del tavolo per alzare quella paletta; tieni premuto per tenerla alzata. Con la tastiera usa ← e → (oppure Z e M).",
        "Fai punti colpendo i paraurti, i bersagli, le orbite e la Baia della Cometa. Passa in tutte e quattro le corsie S-T-A-R in alto per aumentare il moltiplicatore del punteggio, fino a ×5.",
        "Abbatti i tre bersagli a scomparsa per accendere il blocco del Vortice Stellare, poi manda una pallina nel Vortice Stellare per bloccarla. Bloccane tre e parte il multiball: si aggiungono altre due palline e il Vortice Stellare paga un jackpot.",
        "Se la pallina cade tra le palette o in una corsia laterale di uscita, è persa. Hai 3 palline (5 in modalità Facile): la partita finisce quando perdi l'ultima.",
      ],
      tips: [
        "Prima volta al flipper? Premi Insegnami: Hops cerchia il prossimo tiro da fare, mette un puntino dorato sulla paletta e ti avvisa quando colpire. Le partite con l'aiuto sono solo allenamento e non contano per i record.",
        "Tieni alzata una paletta per fermare la pallina e bloccarla. Così puoi mirare con calma invece di agitarti a vuoto.",
        "Il punto della paletta in cui sta la pallina decide il tiro: vicino alla base va quasi dritta verso l'alto, vicino alla punta attraversa il tavolo.",
        "Le corsie laterali si colpiscono incrociando: paletta sinistra per la corsia del Telescopio, paletta destra per l'orbita di sinistra, colpendo vicino alla punta. Basta arrivare alla piastra tratteggiata in basso: la buca spara la pallina su per la corsia.",
        "Tieni d'occhio la barra delle missioni sopra il tavolo: ogni missione ti indica i prossimi tiri che valgono la pena e paga un bel bonus quando la completi.",
        "Non azionare entrambe le palette insieme per abitudine: lasci un varco al centro e la pallina diventa più difficile da controllare.",
        "Lancia con la trazione giusta per far passare la pallina nella corsia lampeggiante in alto: è un tiro di abilità da 5.000 punti.",
        "Azionando le palette le corsie accese in alto si spostano a sinistra o a destra. Usalo per portare la corsia spenta sotto la pallina.",
        "Forma la parola M-O-O-N con i quattro bersagli sulla destra per accendere entrambi i respingenti, che salvano una pallina in uscita da una corsia laterale.",
      ],
      faq: [
        ["Come si gioca a flipper?", "Lancia la pallina con la molla, poi tienila in gioco con le due palette in basso. Ogni paraurti, bersaglio e corsia che la pallina tocca fa punti. Se la pallina cade oltre le palette è persa e, quando perdi l'ultima, la partita finisce. L'obiettivo è fare il punteggio più alto."],
        ["Come si usano le palette dal telefono?", "Tieni premuta la metà sinistra del tavolo per la paletta sinistra e la metà destra per quella destra. Puoi usare tutti e due i pollici insieme. Per lanciare, trascina verso il basso in un punto qualsiasi del tavolo e lascia andare, oppure tocca la corsia di lancio sulla destra."],
        ["Che cos'è il multiball?", "Abbatti i tre bersagli a scomparsa al centro per accendere il blocco del Vortice Stellare, poi manda la pallina nel Vortice Stellare per bloccarla. Blocca tre palline e ne partono altre due. Finché hai più di una pallina in gioco, il Vortice Stellare paga un jackpot da 7.500 punti (moltiplicato per il tuo moltiplicatore), e un'orbita o un tiro nella Baia della Cometa lo riaccende."],
        ["Che cos'è un tiro di abilità?", "Mentre la pallina è sulla molla, una corsia in alto lampeggia. Lancia con la trazione giusta in modo che la pallina passi da quella corsia e ti porti un bonus da 5.000 punti."],
        ["In questo flipper c'è il tilt?", "No. Qui non ci sono spinte né tilt, quindi non puoi perdere una pallina scuotendo il tavolo. In modalità Facile c'è anche un respingente sempre attivo e un salvataggio della pallina più lungo."],
        ["Questo flipper è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account. Il tuo record viene salvato per ogni livello."],
        ["Posso giocare a flipper online contro qualcuno?", "Sì. Scegli Sfida per una gara a punti di 3 minuti: avete lo stesso tavolo e la stessa fortuna, e vince chi ha il punteggio più alto quando scade il tempo. Manda un link per sfidare un amico."],
      ],
    },
    whackamole: {
      intro:
        "Acchiappa la talpa è il classico gioco in cui tocchi le talpe: siamo in un baraccone del luna park, di sera: le talpe sbucano dalle buche del bancone e tu le colpisci con un morbido martello di peluche prima che si rintanino. Le talpe dorate valgono di più, la talpina addormentata fa perdere punti e ogni round dura 60 secondi. Gioca gratis online sul telefono o sul computer, prova il round del giorno o sfida un amico.",
      howTo: [
        "Tocca una talpa (o cliccaci sopra) mentre è fuori dalla buca. Sul computer puoi usare anche i tasti Q W E, A S D e Z X C, uno per ogni buca, disposti come le buche.",
        "Una talpa marrone vale 10 punti, una talpa dorata con la corona ne vale 50. Quelle dorate si nascondono più in fretta, quindi colpiscile per prime.",
        "Non colpire la talpina addormentata con il berretto da notte: costa 25 punti e interrompe la tua serie. Lasciala semplicemente rientrare.",
        "Colpisci le talpe di fila per costruire una serie: 5 di fila raddoppiano i punti, 10 li triplicano e 20 li quadruplicano. Se una talpa ti scappa, la serie riparte da zero. Toccare una buca vuota non costa niente.",
        "Man mano che i 60 secondi scorrono, le talpe sbucano più veloci e si nascondono prima. Quando il tempo finisce, in base al punteggio ricevi le stelle: in Facile ci sono 6 buche, in Medio e Difficile 9.",
      ],
      tips: [
        "Tieni il dito o il martello vicino al centro del campo: così ogni buca è a due passi.",
        "Se ci sono due talpe fuori, colpisci quella spuntata per prima: sarà la prima a nascondersi.",
        "Prendi sempre prima la talpa dorata: ne vale cinque marroni, e anche di più con una serie in corso.",
        "Guarda bene prima di toccare quando spunta un berretto da notte. La talpina è più piccola e più chiara di una talpa, ha gli occhi chiusi e porta un berretto da notte blu.",
        "La serie conta più della singola talpa: con una serie da 20 ogni talpa vale 40 punti.",
        "Sei in difficoltà? Attiva Insegnami: Hops ti indica la prossima talpa prima che spunti, ti avvisa della talpina e rallenta un po' il round. I round con aiuto sono solo allenamento e non fanno record.",
      ],
      faq: [
        ["Come si gioca ad Acchiappa la talpa?", "Le talpe sbucano per un attimo dalle buche e tu le colpisci prima che si nascondano di nuovo. Ogni talpa colpita fa guadagnare punti. Su GameLake un round dura 60 secondi, le talpe dorate valgono 50 punti, quelle marroni 10, e colpire la talpina addormentata ne toglie 25."],
        ["Acchiappa la talpa è gratis?", "Sì. Puoi giocare gratis nel browser, da telefono, tablet o computer, senza scaricare niente e senza creare un account."],
        ["Come si fa un punteggio alto ad Acchiappa la talpa?", "Costruisci le serie. Cinque colpi di fila raddoppiano i punti e venti di fila li quadruplicano, quindi non lasciare scappare nessuna talpa vale più della sola velocità. Prendi tutte le talpe dorate e non colpire mai la talpina."],
        ["Che differenza c'è tra Facile, Medio e Difficile?", "In Facile ci sono 6 buche e talpe lente che restano fuori quasi due secondi. In Medio le buche sono 9 e le talpe fuori insieme fino a tre. In Difficile le buche sono 9, verso la fine le talpe si nascondono in circa mezzo secondo e ci sono più talpine."],
        ["Posso giocare ad Acchiappa la talpa con un amico?", "Sì. Apri la scheda Sfida e manda il link al tuo amico, oppure aspetta una partita veloce. Per 60 secondi avete esattamente le stesse talpe negli stessi momenti, vedete il punteggio dell'altro in diretta e vince chi fa più punti."],
        ["Cos'è il round del giorno?", "Ogni giorno tutti ricevono lo stesso round Medio, con le stesse talpe che spuntano dalle stesse buche. Giocalo per mantenere la tua serie giornaliera e confrontare i punteggi con gli amici."],
      ],
    },
    airhockey: {
      intro:
        "Gioca ad air hockey online gratis: fai scivolare il tuo spingidisco lucido su un tavolo al neon e spedisci la perla bianca nella porta di Hops. Vince chi arriva per primo a 7. Dai effetto alla perla per farla curvare, scatena tiri potenti, prendi i bonus nella modalità Festa, sfida Hops a Facile, Medio o Difficile, gioca in 2 sullo stesso dispositivo o contro un amico online in tempo reale. Niente da scaricare, pensato per il telefono.",
      howTo: [
        "Trascina il tuo spingidisco (quello verde lime) nella tua metà del tavolo: quella in basso sul telefono, quella a sinistra sul computer. Con il mouse basta muoverlo; puoi anche guidarlo con W A S D o con le frecce. Sul telefono, lo schermo intero rende il tavolo più grande.",
        "Colpisci la perla (il disco) verso la porta di Hops, l'apertura in fondo al tavolo. Hops gioca con lo spingidisco rosa. Non puoi oltrepassare la linea di metà campo, quindi aspetta che la perla arrivi dalla tua parte.",
        "Colpisci la perla con un movimento deciso invece di toccarla e basta: la velocità dello spingidisco passa alla perla. Un colpo fortissimo è un tiro potente: la perla si illumina d'ambra, lascia una scia e la sua velocità compare in km/h. L'indicatore sulla sponda destra mostra quanto forte hai colpito; il punteggio è sulle targhe dei giocatori accanto al tavolo.",
        "Muoviti di lato mentre colpisci per dare effetto alla perla: così curva lungo il tragitto. L'effetto si spegne man mano che la perla corre, e una sponda gliene toglie quasi tutto.",
        "Difendi la tua porta tra un tiro e l'altro. Mettiti sulla linea tra la perla e il centro della tua porta, un po' più avanti.",
        "Ogni gol vale un punto, e a battere dopo è chi lo ha subito. Vince la partita chi arriva per primo a 7 gol, e il gol della vittoria si rivede al rallentatore (tocca per saltarlo).",
      ],
      tips: [
        "I tiri di sponda battono un portiere piazzato al centro: mira a una sponda laterale e la perla rimbalza con un angolo difficile da parare.",
        "Fai curvare la perla attorno a chi para: un colpo di lato la piega, quindi un tiro che parte verso lo spingidisco di Hops può aggirarlo. Tira da più vicino, perché la curva si spegne man mano che la perla va lontano.",
        "Tieni i tiri potenti per un angolo libero. Una perla a tutta velocità è difficile da fermare, ma se colpisce il suo spingidisco torna indietro altrettanto veloce.",
        "Non inseguire la perla nella metà di Hops. Colpiscila, poi torna subito davanti alla tua porta.",
        "Non spingere mai la perla verso la tua porta stando davanti a lei. Se è dietro il tuo spingidisco, aggirala prima.",
        "A Facile, Hops non legge i tiri di sponda. A Difficile sì, quindi alterna tiri diretti, di sponda e a effetto per tenerlo sulle spine.",
        "Nella modalità Festa, fai passare la perla sui gettoni luminosi: Due perle ti dà una seconda perla per 12 secondi, Porta gigante allarga la porta di Hops per 10 secondi e Scudo mette una barriera davanti alla tua che blocca un tiro.",
        "Stai imparando? Tocca «Insegnami»: Hops segna dove metterti o quale tiro fare, con una linea tratteggiata per la perla e una riga che spiega perché. La perla va un po' più piano, e le partite con il coach sono allenamento, quindi non contano per il tuo record.",
      ],
      faq: [
        ["Come si gioca ad air hockey?", "Ogni giocatore ha uno spingidisco nella propria metà del tavolo. Colpisci il disco (qui, la perla) verso la porta dell'avversario e impedisci che entri nella tua. Ogni gol vale un punto, e vince chi arriva per primo a 7."],
        ["Quali sono le regole base dell'air hockey?", "Resta nella tua metà, segna facendo entrare tutto il disco nella porta avversaria, e a battere dopo è chi ha subito il gol. In questo gioco la partita arriva a 7 gol, che è anche la durata abituale sui tavoli veri."],
        ["Come si vince a air hockey?", "Prima di tutto difendi: tieni lo spingidisco tra il disco e il centro della tua porta. Poi attacca con tiri di sponda, tiri a effetto e tiri diretti veloci verso il lato della porta che l'avversario non copre."],
        ["Come si fa curvare il disco?", "Muovi lo spingidisco di lato nel momento in cui colpisci. Il movimento dà effetto alla perla, che curva lungo il tragitto. L'effetto si spegne piano piano, e un rimbalzo sulla sponda gliene toglie quasi tutto."],
        ["Posso giocare ad air hockey online con un amico?", "Sì. Scegli Online, poi Partita veloce per giocare con il prossimo che cerca un avversario, oppure invita un amico con il link o il codice di un tavolo privato. Si gioca in tempo reale, uno contro uno, e vince chi arriva per primo a 7."],
        ["Cosa fa la modalità Festa?", "Festa è una partita contro Hops con dei gettoni bonus sul tavolo. Colpiscine uno con la perla per ottenere Due perle (una seconda perla per 12 secondi), Porta gigante (la porta dell'avversario si allarga per 10 secondi) o Scudo (una barriera davanti alla tua porta per 10 secondi che blocca un tiro). Le partite normali non hanno bonus."],
        ["Si può giocare ad air hockey in due su un solo dispositivo?", "Sì. Scegli 2 giocatori. Sul telefono, un giocatore ha la metà in basso e l'altro quella in alto. Sul computer, il giocatore 1 usa il mouse o W A S D e il giocatore 2 usa le frecce."],
        ["L'air hockey è gratis?", "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["C'è una versione per bambini?", "Sì. A Facile, Hops è lento e spesso un passo indietro, così anche i più piccoli possono vincere, e «Insegnami» mostra dove stare e dove tirare."],
      ],
    },
    dinorun: {
      intro:
        "Gioca al gioco del dinosauro online gratis: Dino Run è un endless runner in cui un simpatico dinosauro corre lungo un sentiero vulcanico. Salta canne, sassi e tronchi, abbassati sotto le libellule e scopri fin dove riesci ad arrivare mentre la velocità sale e il giorno diventa notte. Funziona su telefono e computer.",
      howTo: [
        "Tocca il sentiero (o premi Spazio o ↑) per saltare. Tieni premuto per un salto più alto e più lungo: ti servirà per i tronchi lunghi e per due ostacoli di fila.",
        "Scorri verso il basso (o premi ↓, o il pulsante per abbassarti sul telefono) per abbassarti. Abbassati sotto le libellule che volano all'altezza della testa; quelle basse le salti, quelle alte ti passano sopra.",
        "Se ti abbassi in aria, il dinosauro scende di colpo: utile quando hai saltato troppo presto.",
        "Il punteggio sono i metri che corri più 10 punti per ogni bacca che raccogli. Alcune bacche sono in alto, quindi devi saltare per prenderle.",
        "La corsa diventa sempre più veloce e ogni 700 m scende la notte per un po'. In modalità Facile hai 3 cuori; in Medio, Difficile, nell'Enigma del giorno e nelle gare online basta un urto per finire la corsa.",
      ],
      tips: [
        "Guarda il lato destro dello schermo, non il dinosauro: più presto vedi un ostacolo, più il salto sarà tranquillo.",
        "Tocca per canne e sassi; tieni premuto per i tronchi lunghi. Un salto tenuto resta in aria più a lungo, quindi supera anche una coppia di ostacoli.",
        "Abbassati solo per le libellule all'altezza della testa. Una libellula bassa si salta come un sasso, e una alta puoi semplicemente ignorarla.",
        "Non saltare troppo presto: un salto che parte troppo in anticipo atterra sull'ostacolo, mentre un salto rapido funziona fino all'ultimo momento. E un salto premuto poco prima di atterrare parte appena i piedi toccano terra.",
        "Attiva Insegnami per allenarti: Hops segna il prossimo ostacolo e grida «salta» o «abbassati» al momento giusto, spiegando il perché. Le corse con aiuto non contano per il tuo record.",
      ],
      faq: [
        ["Come si gioca al gioco del dinosauro?", "Tocca o premi Spazio per saltare e scorri verso il basso o premi ↓ per abbassarti. Salta canne, sassi e tronchi, abbassati sotto le libellule e continua a correre il più a lungo possibile. Più corri lontano, più alto è il punteggio."],
        ["Il gioco del dinosauro finisce mai?", "No, è un endless runner: il percorso non finisce mai. Continua ad accelerare fino alla velocità massima, quindi la corsa finisce quando urti qualcosa."],
        ["Come si salta più in alto in Dino Run?", "Tieni premuto il salto (tieni il dito giù, o tieni premuto Spazio) invece di toccare e basta. Più lo tieni premuto, fino a un breve momento, più il salto è alto e lungo."],
        ["Posso sfidare un amico?", "Sì. Scegli Gara per correre sullo stesso percorso di un altro giocatore nello stesso momento. Vedi il suo dinosauro fantasma correre accanto a te e vince chi arriva più lontano. La classifica rigioca ogni salto e ogni abbassamento per controllare la distanza, quindi i punteggi non si possono truccare."],
        ["Dino Run è gratis?", "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza scaricare nulla e senza account."],
      ],
    },
    pingpong: {
      intro:
        "Gioca a ping pong online gratis: scambi arcade veloci su un tavolo blu da torneo nella palestra di un circolo, visto dall'alto. Fai scorrere la racchetta, apri l'angolo con il bordo, fai curvare la pallina mentre colpisci e segna quando la pallina supera l'altra racchetta. Sfida Hops la tartaruga a Facile, Medio o Difficile, un amico sullo stesso dispositivo o qualcuno online. Vuoi lo sport vero, con i rimbalzi sul tavolo e gli effetti? Prova Tennis da tavolo 3D.",
      howTo: [
        "Fai scorrere la racchetta lungo il tuo lato del tavolo: trascina ovunque sul telefono, oppure usa il mouse (o W/S, ↑/↓) sul computer. Tocca, fai clic o premi Spazio per servire.",
        "Vai incontro alla pallina con la racchetta. Il centro la rimanda dritta; più tocca vicino al bordo, più l'angolo è aperto.",
        "Muovi la racchetta mentre colpisci per far curvare la pallina. Gli scambi accelerano più durano.",
        "Segni quando la pallina supera la racchetta dell'avversario. Vince chi arriva a 11 con 2 punti di vantaggio; il servizio cambia ogni 2 punti, e a ogni punto dal 10–10.",
      ],
      tips: [
        "Colpisci con il bordo per mandare la pallina negli angoli, poi mira la successiva dall'altra parte.",
        "Muoverti mentre colpisci fa curvare la pallina lontano dalla racchetta avversaria: ottimo per chiudere il punto, rischioso quando sei sotto pressione.",
        "Torna al centro del tuo lato tra un colpo e l'altro, così arrivi da entrambe le parti.",
        "Stai imparando? Premi Insegnami e Hops ti mostra dove va la pallina e dove mettere la racchetta. Le partite con aiuto sono allenamento e non finiscono in classifica.",
      ],
      faq: [
        ["Come si gioca a ping pong online?", "Fai scorrere la racchetta verso la pallina e rimandala oltre il tuo avversario. Il bordo della racchetta apre l'angolo e muoverti mentre colpisci fa curvare la pallina. Segni quando la pallina supera l'altra racchetta; vince chi arriva a 11 con 2 punti di vantaggio."],
        ["Posso giocare a ping pong con un amico?", "Sì. Scegli 2 giocatori per condividere un dispositivo: sul telefono il giocatore 1 trascina nella metà in basso e il giocatore 2 in quella in alto; sul computer il giocatore 1 usa W e S, il giocatore 2 le frecce. Oppure scegli Online, poi Sfida un amico, e invia il link; Partita veloce ti trova un avversario a caso."],
        ["Che differenza c'è tra Ping Pong e Tennis da tavolo 3D?", "Ping Pong è il gioco arcade veloce visto dall'alto: la pallina non rimbalza sul tavolo e segni quando supera l'altra racchetta. Tennis da tavolo 3D è lo sport vero in un club al neon, visto da dietro la tua racchetta, con rimbalzi, rete, topspin, backspin ed effetto laterale, e un Tour di avversari."],
        ["Questo gioco di ping pong è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
      ],
    },
    stickragdoll: {
      intro:
        "Gioca a Ragdoll Ruckus, un gioco di combattimento con stickman ragdoll gratis online: otto lottatori stilizzati tutti molli, ognuno con la sua personalità, la sua provocazione e una Speciale pazzesca, se le danno su quattro scenari. Concatena pugni e calci, lancia l'avversario in aria e continua a colpirlo, afferra e proietta, e raccogli le armi che cadono, dalla mazza da baseball al pollo di gomma. Batti un rivale in Facile, Medio o Difficile, oppure sfida online un amico o chi sta cercando una partita.",
      howTo: [
        "Scegli il lottatore, lo scenario e se far cadere le armi. Ogni incontro è al meglio di 3 round: vinci un round per K.O. o con più vita allo scadere del tempo.",
        "Muoviti a destra e a sinistra, salta e abbassati. Tieni indietro (lontano dall'avversario) per parare; tocca indietro proprio quando arriva il colpo per deviarlo. Abbassato e indietro pari i calci bassi. Tocca due volte una direzione per correre.",
        "Pugno più volte fa jab, jab, diretto e montante; Calcio chiude la serie con un calcio girato che lo fa rimbalzare sul muro; Lancia lo manda in alto, così salti dietro di lui e continui a colpirlo in aria.",
        "Afferra fa una presa al collo: ginocchiata e poi proiezione. Le prese superano la parata. Se ti afferrano, premi Afferra in fretta per liberarti. A terra? Tieni una direzione per rotolare via.",
        "La barra del chi si riempie combattendo. Quando brilla, premi Speciale. Se le armi sono attive cadono nello scenario: mettiti sopra e premi Afferra per prenderla, Pugno o Calcio per colpire e di nuovo Afferra per lanciarla.",
      ],
      tips: [
        "Para e punisci. Quasi ogni serie finisce con un colpo forte che si vede arrivare: paralo o devialo, poi rispondi prima che si riprenda.",
        "Afferra chi continua a parare. La presa supera la guardia e la proiezione lo manda dalla parte in cui guardavi.",
        "Impara la Speciale del tuo lottatore. Il Picco di Lag di Script si blocca, si teletrasporta e il taglio arriva in ritardo; il Trucco del Cappello di Trickster ti rimpicciolisce e non puoi attaccare; Samon mangia per curarsi, ma se lo colpisci mentre mangia ti becchi una panciata a danno doppio; la Pace Interiore di Syla ti fa sedere mentre lei si cura.",
        "Le armi si consumano dopo qualche colpo e la sedia si rompe al primo. Lancia l'arma quando sta per finire e attento alle bucce di banana.",
        "Stai imparando? Attiva Consigli del coach nella schermata iniziale o in pausa: un consiglio sul combattimento ti dice quando parare, fare lo sgambetto, afferrare o usare la Speciale. Gli incontri con l'aiuto sono allenamento e non vanno in classifica.",
      ],
      faq: [
        ["Come si gioca a un gioco di combattimento con stickman ragdoll?", "Muoviti, salta e abbassati, para tenendo la direzione opposta all'avversario e attacca con Pugno, Calcio, Lancia e Afferra. I colpi diventano combo e gli omini stilizzati volano, rimbalzano sui muri e rotolano. Vinci 2 round per vincere l'incontro."],
        ["Chi sono i lottatori?", "Otto: Script, serio e sempre in lag; Trickster, il burlone col cilindro; Syla, che non si scompone mai; Samon, che ha sempre fame; Kuro, il mago; e tre nuovi arrivati, Volt, Ronin e Juno. Si conoscono tutti (tranne i nuovi), quindi chiacchierano mentre combattono."],
        ["Quali armi ci sono?", "Una mazza da baseball, una padella, i nunchaku, un pollo di gomma, una sedia pieghevole, una banana, un cono stradale, un ombrello e un rastrello, a seconda dello scenario. Ognuna colpisce a modo suo e si consuma dopo qualche colpo; puoi anche lanciarle."],
        ["Posso giocare a Ragdoll Ruckus online con un amico?", "Sì. Scegli Gioca online nella schermata iniziale, poi Sfida un amico e manda il link, oppure Partita veloce per sfidare il prossimo che sta cercando. Ognuno sceglie il suo lottatore; scenario e armi vengono dalle impostazioni del tavolo."],
        ["Si può giocare sul telefono?", "Sì. Sul telefono c'è un pannello di comandi sotto l'incontro: uno stick per muoverti, saltare, abbassarti e parare, e i tasti Pugno, Calcio, Lancia, Afferra, Speciale e Provoca, così i pollici non coprono mai i lottatori. Al computer: A e D per muoverti, W salta, S abbassati, J pugno, K calcio, U lancia, O afferra, I speciale ed E provocazione."],
        ["Ragdoll Ruckus è gratis?", "Sì. Gioca gratis nel browser su telefono, tablet o computer, senza download e senza account."],
      ],
    },
    rooftop: {
      intro:
        "Rooftop Scramble è un gioco di parkour gratis nel browser: una corsa infinita sui tetti della città per un massimo di 8 giocatori. Cambia corsia, salta barriere e vuoti, scivola sotto i fili del bucato, gira a ogni angolo e resta davanti allo stormo di piccioni che insegue gli ultimi. Gioca da solo contro Hops, in Coppie, dove i compagni si lanciano in avanti a vicenda, oppure crea un gruppo e sfida i tuoi amici online.",
      howTo: [
        "Sul telefono scorri a sinistra o a destra per cambiare corsia, in su per saltare e in giù per scivolare. Sul computer usa ← → (A D) per muoverti, ↑ / W / Spazio per saltare e ↓ / S / Maiusc per scivolare.",
        "Ogni tetto finisce con un angolo. Mentre ti avvicini scorri (o premi) verso la svolta: la freccia diventa verde quando la svolta conta, ed esci dall'angolo nella stessa corsia in cui sei entrato. Se la manchi, finisci contro il muro.",
        "Q sbilancia il corridore accanto a te o appena davanti (in Coppie lancia invece il tuo compagno, e contrattacca una spinta contro di te). E usa il tuo potenziamento e R lo dà a qualcun altro.",
        "Potenziamenti: Turbo, Scudo a bolla e Doppio salto ti aiutano; Granata appiccicosa e Pista di ghiaccio fanno cadere chi ti segue; Sacchetto di pane e Gavettone si tirano a qualcuno davanti (un anello rosso mostra dove cadono).",
        "Lo stormo di piccioni insegue la coda della corsa e accelera col tempo. Se resti troppo indietro, ti prende. Vince l'ultimo corridore (o squadra) ancora in corsa. Per giocare con gli amici tocca Gioca con gli amici, condividi l'invito, ognuno tocca un posto e l'host avvia la gara; Hops occupa i posti liberi.",
      ],
      tips: [
        "Scorri per la svolta un secondo prima dell'angolo. Nel rettilineo puoi ancora cambiare corsia: scorrere verso la svolta ti sposta di una corsia e conta anche come svolta.",
        "Il pane attira i piccioni su chi viene colpito, e su di te se passi sulle tue briciole.",
        "In Coppie mettiti subito dietro il tuo compagno e premi Q per lanciarlo in un lungo balzo in avanti.",
        "Ti spingono? Premi Q in tempo per contrattaccare e cade il tuo rivale.",
        "Le casse in fondo alla corsa contengono più oggetti da tirare, quindi restare indietro non è la fine.",
      ],
      faq: [
        ["Quante persone possono giocare insieme a Rooftop Scramble?", "Fino a 8 in un gruppo, online. Hops corre nei posti liberi, quindi potete iniziare anche in due."],
        ["Cos'è la modalità Coppie?", "Squadre di due: tu e il tuo compagno vi attraversate, le tue spinte non lo colpiscono mai e potete lanciarvi in avanti a vicenda. Vince l'ultima squadra ancora in corsa."],
        ["Si può giocare a Rooftop Scramble sul telefono?", "Sì. È fatto per scorrere: sinistra e destra per cambiare corsia e girare, su per saltare, giù per scivolare, con pulsanti per spingere e usare i potenziamenti. Sul computer si gioca con la tastiera."],
        ["Rooftop Scramble è gratis?", "Sì. Gioca gratis nel browser, senza download e senza account. Con le monete delle tue corse compri felpe e scarpe in Look."],
      ],
    },
    drift: {
      intro:
        "Gioca a Drift Racing, un gioco di drift gratis online: otto auto, due giri e due circuiti in 3D, visti da dietro la tua auto. Corri sul Circuito di Mezzanotte, una città al neon di notte, o a Città Sakura, strade al sole sotto i ciliegi. Scegli una coupé GT, una compatta o una muscle car nel garage, scivola nelle curve per fare punti drift e riempire il nitro, usa il turbo sui rettilinei e stai lontano dai muri e dalle altre auto, perché ogni colpo ti costa velocità e il combo. Sfida Hops e sei rivali a Facile, Medio o Difficile, o fino a sette altre persone online, da telefono o computer.",
      howTo: [
        "Sul telefono l'acceleratore è automatico: sterza con i tasti freccia. Sul computer usa ↑ per accelerare, ↓ per frenare e ← → per sterzare.",
        "Tieni premuto Drift (Spazio sul computer) mentre entri in curva e continua a sterzare verso l'interno: il posteriore scivola e l'auto passa di traverso. Lascia e raddrizza per ritrovare aderenza.",
        "Il drift dà punti: più angolo e più velocità valgono di più, e il moltiplicatore sale più a lungo tieni la scivolata. I punti si sommano quando il drift finisce.",
        "Il drift riempie anche il nitro. Tocca Turbo (Maiusc) su un rettilineo per uno scatto di velocità.",
        "Muri e auto hanno conseguenze: un colpo ti costa velocità, uno forte ti fa girare e cancella il combo che stavi costruendo, e un tocco dietro può far girare un rivale. Le pozzanghere di due curve hanno meno aderenza e la via di fuga a bordo pista è lenta e scivolosa. Chiudi per primo i due giri per vincere.",
      ],
      tips: [
        "Entra in curva un po' prima, tocca Drift e sterza verso la scivolata. Troppo angolo ti rallenta: tra 30 e 40 gradi è il modo più veloce.",
        "Tieni il nitro per il rettilineo di partenza e l'uscita del tornante, dove dura di più.",
        "Sorpassa all'interno della curva. Toccare un rivale sull'angolo posteriore lo fa girare, ma un colpo forte cancella anche il tuo combo.",
        "Stai imparando? Premi Insegnami: Hops ti annuncia le curve e ti dice quando fare drift e quando usare il turbo. Le gare con aiuto sono allenamento e non finiscono in classifica.",
      ],
      faq: [
        ["Come si fa drift in Drift Racing?", "Tieni premuto Drift (Spazio sul computer) mentre entri in curva e continua a sterzare verso l'interno. Il posteriore scivola: resta sull'acceleratore e sterza per tenere l'angolo, poi lascia Drift e raddrizza per ritrovare aderenza."],
        ["A cosa serve il nitro?", "Il nitro ti dà uno scatto di velocità. Si riempie mentre fai drift, quindi più scivoli, più turbo hai. Tocca Turbo (Maiusc) su un rettilineo; finisce dopo pochi secondi."],
        ["Cosa succede se vado a sbattere?", "Colpire un muro ti costa velocità in base alla forza dell'urto, e un colpo forte o di traverso fa girare l'auto, ti fa perdere nitro e cancella il combo di drift. Anche le auto si urtano: una spinta da dietro sposta quella davanti e un tocco sull'angolo posteriore può farla girare."],
        ["Drift Racing è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
        ["Quali circuiti e auto ci sono?", "Due circuiti: il Circuito di Mezzanotte, una città al neon di notte con pozzanghere in due curve, e Città Sakura, strade al sole in stile Tokyo. Nel garage scegli una coupé GT, una compatta o una muscle car, ognuna con la sua velocità, accelerazione e aderenza, in otto colori."],
        ["Posso giocare a questo gioco di drift con gli amici online?", "Sì. Scegli Online, poi Sfida un amico e manda il link, oppure Partita veloce per correre con chi sta cercando. Fino a otto piloti condividono il circuito, ognuno con l'auto scelta, e i bot di Hops occupano i posti liberi."],
        ["Drift Racing è sbloccato?", "Gira nel browser su gamelake.com, senza download, senza installare nulla e senza account. Puoi anche salvarlo con Scarica per offline sul lettore, così funziona senza internet (le gare online richiedono comunque la connessione)."],
      ],
    },
    tabletennis: {
      intro:
        "Gioca a tennis da tavolo online gratis in un club al neon: laser, un pubblico che agita i braccialetti luminosi e un tavolo che brilla, visto in 3D da dietro la tua racchetta. La pallina ha un'altezza vera: rimbalza sul tavolo, tocca la rete ed esce, quindi ogni punto si gioca come nello sport vero. Dai topspin, backspin ed effetto laterale, riempi la barra della potenza e schiaccia. Scala il Tour senza fine contro avversari con il loro stile oppure sfida Hops la tartaruga a Facile, Medio o Difficile.",
      howTo: [
        "Muovi la racchetta di lato e avanti o indietro: scorri verso l'alto per avanzare e verso il basso per arretrare (sul telefono trascina in qualsiasi punto dello schermo; sul computer con il mouse o le frecce). Colpisce la pallina dove la incontra dopo il rimbalzo, quindi avanza per prenderla presto. Tocca, clicca o premi Spazio per servire.",
        "Colpisci la pallina in modo che rimbalzi dall'altra parte della rete. Il centro della racchetta è una risposta sicura; il bordo la manda larga e può farle mancare il tavolo.",
        "L'effetto nasce dal movimento: spingi la racchetta in avanti contro la pallina (scorri verso l'alto o tieni ↑) per il topspin, più veloce, basso e profondo, e tirala indietro (↓) per il backspin, più lento, alto e corto. Scorri a destra o a sinistra mentre colpisci e la pallina va da quella parte con effetto laterale, curvando in aria; basta tirare un po' indietro per il backspin.",
        "Perdi il punto se il tuo colpo finisce in rete, va fuori o manca il tavolo, o se la pallina rimbalza due volte nella tua metà. Scorri in diagonale (avanti e da un lato) mentre colpisci per schiacciare; le tue risposte in uno scambio riempiono anche la barra della potenza: quando è piena, tocca SCHIACCIATA (o premi S) e il colpo successivo è una schiacciata veloce e profonda.",
        "I set si giocano a 11 punti e devi vincere con 2 di vantaggio. Il servizio cambia ogni 2 punti, e a ogni punto dal 10–10. Scegli il Tour, oppure Facile, Medio o Difficile contro Hops.",
      ],
      tips: [
        "Quando sei sotto pressione, usa il centro della racchetta. Il bordo serve per chiudere il punto: manda la pallina larga, ma è anche così che finisce fuori dal tavolo.",
        "Mira lontano dall'avversario. Una pallina larga lo porta da una parte, e la successiva può andare dall'altra.",
        "Alterna gli effetti. Il topspin arriva veloce e profondo, il backspin cade corto e lento. Passare dall'uno all'altro rompe il ritmo dell'avversario.",
        "Tieni la schiacciata per la pallina giusta. La barra si riempie a ogni risposta dello scambio, quindi prima tieni la pallina in gioco e poi schiaccia quando sei ben piazzato. Una schiacciata è difficilissima da ribattere.",
        "Impara a conoscere gli avversari del Tour: Pinch il granchio dà effetto a ogni colpo, Hoot il gufo ribatte tutto (abbi pazienza e gioca largo), Zap la rana schiaccia le palle alte (tieni basse le tue) e Dash la volpe gioca smorzate corte.",
        "Stai imparando? Premi Insegnami: Hops ti mostra dove rimbalzerà la pallina e un anello luminoso dove mettere la racchetta, e ti spiega il centro sicuro, il bordo e gli effetti. Le partite con aiuto sono allenamento e non finiscono in classifica.",
      ],
      faq: [
        ["Come si gioca a ping pong online?", "Fai scorrere la racchetta fino alla pallina e colpiscila in modo che rimbalzi dall'altra parte. Usa il centro della racchetta per una risposta sicura e il bordo per giocare largo, e spingi in avanti o tira indietro mentre colpisci per dare effetto. Fai punto quando l'avversario sbaglia, colpisce la rete o la pallina va fuori; vince chi arriva per primo a 11 con due punti di vantaggio."],
        ["Ping pong e tennis da tavolo sono la stessa cosa?", "Sì. Tennis da tavolo è il nome ufficiale dello sport e ping pong quello di tutti i giorni; le regole sono le stesse. Questo gioco le segue: la pallina deve rimbalzare dall'altra parte, due rimbalzi nella tua metà ti fanno perdere il punto, i set si giocano a 11 e il servizio cambia ogni 2 punti."],
        ["Come si dà effetto alla pallina?", "L'effetto nasce dal movimento. Spingi la racchetta in avanti contro la pallina mentre colpisci (scorri verso l'alto o tieni ↑) per il topspin: la pallina va più veloce, bassa e profonda. Tirala indietro (↓) per il backspin: più lenta, con un arco più alto e corta. Scorri a destra o a sinistra mentre colpisci e la pallina va da quella parte, curvando con effetto laterale."],
        ["Che cos'è il Tour?", "Una scala senza fine di avversari: Pip il pinguino gioca un po' di tutto, Pinch il granchio dà effetto a ogni colpo, Hoot il gufo ribatte tutto, Zap la rana schiaccia le palle alte e, più avanti, Dash la volpe gioca smorzate corte. Ogni 5 partite arriva il boss, DJ Octo, al meglio dei 3 set. Gli avversari migliorano man mano che sali, ogni vittoria vale da 1 a 3 stelle (3 se l'avversario fa in media 3 punti o meno a set, 2 se ne fa 6 o meno) e con la mappa del Tour puoi rigiocare qualsiasi partita che hai già raggiunto."],
        ["Posso giocare a tennis da tavolo online con un amico?", "Sì. Scegli Online, poi Sfida un amico, e invia il link, oppure scegli Partita veloce per giocare con la prossima persona che cerca. Tu giochi dal lato vicino sul tuo schermo e il tuo amico sul suo, colpo dopo colpo in tempo reale, con gli stessi effetti e le stesse schiacciate. Vince chi arriva a 11 con 2 punti di vantaggio."],
        ["Questo gioco di ping pong è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account. Il club ha la sua musica, e lo schermo intero ingrandisce il tavolo."],
      ],
    },
    mancala: {
      intro:
        "Gioca a Mancala online gratis su una tavola di legno intagliato. Prendi le pietre di vetro da una delle tue buche e seminale lungo la tavola, una per buca. Se l’ultima finisce nel tuo magazzino, giochi ancora; se finisce in una tua buca vuota, catturi. Sfida Hops la tartaruga in Facile, Medio o Difficile, un amico sullo stesso schermo o online, oppure risolvi l’enigma del giorno.",
      howTo: [
        "La tavola ha due file da sei buche con quattro pietre in ciascuna e un magazzino a ogni estremità. Le tue buche sono la fila in basso e il tuo magazzino è quello a destra.",
        "Tocca una delle tue buche per prendere tutte le sue pietre. Vengono seminate una alla volta nelle buche successive, andando verso destra lungo la tua fila, poi nel tuo magazzino e avanti lungo la fila in alto. Il magazzino dell’avversario si salta.",
        "Se l’ultima pietra finisce nel tuo magazzino, hai diritto a un altro turno.",
        "Se l’ultima pietra finisce in una buca vuota dal tuo lato e la buca di fronte contiene pietre, le catturi tutte, insieme alla tua, direttamente nel tuo magazzino.",
        "Quando una fila è vuota la partita finisce e ogni giocatore aggiunge al proprio magazzino le pietre rimaste dal suo lato. Vince chi ha più pietre nel magazzino.",
      ],
      tips: [
        "Cerca prima di tutto i turni extra. Una buca ti regala un altro turno quando il numero di pietre è uguale alla sua distanza dal magazzino: 1 pietra nella buca accanto al magazzino, 2 in quella prima, e così via.",
        "Gioca presto la buca più vicina al magazzino quando è pronta. Se muovi prima le buche lontane, puoi aggiungerle una pietra e rovinare il turno extra.",
        "Tieni d’occhio le tue buche vuote. Una buca vuota con di fronte una buca piena è una cattura che ti aspetta, e lo stesso vale per il tuo avversario.",
        "Non lasciare un grosso mucchio di fronte a una buca vuota dell’avversario. Spostalo, oppure lascia cadere una pietra nella sua buca vuota per bloccare la cattura.",
        "Tieni qualche pietra dal tuo lato nel finale. Quando una fila si svuota, le pietre rimaste vanno al loro proprietario, quindi una fila piena alla fine vale punti.",
        "Sei bloccato? Premi Insegnami: Hops illumina la buca migliore e ti spiega perché, che sia un turno extra, una cattura o una buca da proteggere. Le partite con aiuto contano come allenamento.",
      ],
      faq: [
        ["Come si gioca a Mancala?", "Al tuo turno prendi tutte le pietre da una delle tue sei buche e le semini una a una nelle buche successive, in senso antiorario, compreso il tuo magazzino ma non quello dell’avversario. Se l’ultima finisce nel tuo magazzino giochi di nuovo; se finisce in una tua buca vuota catturi le pietre di fronte. La partita finisce quando un lato è vuoto e vince chi ha più pietre."],
        ["Come si vince a Mancala?", "Concatena i turni extra giocando le buche che finiscono esattamente nel tuo magazzino, prepara le catture con le tue buche vuote e proteggi i tuoi mucchi più grossi dalle buche vuote dell’avversario. Insegnami ti mostra la mossa migliore e il motivo."],
        ["Cosa succede quando si finisce in una buca vuota?", "Se è una tua buca e quella di fronte contiene pietre, catturi quelle pietre e la tua ultima pietra nel tuo magazzino. Se la buca di fronte è vuota, o se la buca vuota è dal lato dell’avversario, non succede nulla e il tuo turno finisce."],
        ["Quali regole usa questo Mancala?", "Le regole più diffuse del Kalah: 6 buche per lato, 4 pietre in ciascuna, turno extra se finisci nel tuo magazzino, catture dalle tue buche vuote e, a fine partita, le pietre rimaste vanno nel magazzino del loro proprietario. Giochi affini come Oware e Congkak hanno regole diverse."],
        ["Cos’è l’enigma del giorno di Mancala?", "Ogni giorno tutti ricevono la stessa posizione di finale. Muovi per primo e Hops gioca in modo perfetto, ma c’è sempre un modo per vincere. Risolvilo per mantenere la tua serie giornaliera e riprova quante volte vuoi."],
        ["Posso giocare a Mancala online con un amico?", "Sì. Scegli Online, poi Sfida un amico e manda il link. Il tuo amico lo apre e la partita inizia; il tavolo controlla ogni mossa. Con la partita veloce trovi un avversario a caso e, se nessuno si presenta entro 20 secondi, Hops prende il suo posto."],
        ["Quanto è forte Hops?", "In Facile Hops spesso sceglie una buca a caso, quindi è un buon inizio per i bambini. In Medio guarda avanti tre mosse e in Difficile circa undici."],
        ["Mancala è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
      ],
    },
    hearts: {
      intro:
        "Gioca a Cuori online gratis contro la tartaruga Hops e i suoi amici dello stagno, Pip e Shelly. Passa tre carte, rispondi al seme e schiva ogni cuore e la Regina di picche: ogni cuore costa 1 punto e la Regina ne costa 13. Se le prendi tutte e 26, invece, fai il cappotto. La partita finisce quando qualcuno arriva a 100 e vince chi ha il punteggio più basso. Scegli Facile, Medio o Difficile, prova la mano del giorno, oppure gioca a Cuori online con 2–4 amici.",
      howTo: [
        "A ogni mano ricevi 13 carte. Prima di giocare, tocca 3 carte da passare e premi Passa. Passi a sinistra, poi a destra, poi al compagno di fronte, e ogni quarta mano non si passa nulla.",
        "Chi ha il 2 di fiori lo gioca per aprire la prima presa. Poi, andando verso sinistra, ognuno gioca una carta.",
        "Devi rispondere al seme: gioca una carta del seme di mano, se ce l’hai. Se non ce l’hai, puoi giocare qualsiasi carta: è il momento giusto per scartare la Regina di picche o un cuore.",
        "La carta più alta del seme di mano vince la presa, e chi la vince apre la successiva. Non si può aprire con i cuori finché non è già uscito un cuore in una presa precedente.",
        "Dopo 13 prese, ogni cuore che hai preso vale 1 punto e la Regina di picche 13. Se le prendi tutte, fai il cappotto: tu segni 0 e gli altri 26. A 100 punti vince chi ne ha di meno.",
      ],
      tips: [
        "Passa la Regina di picche, a meno che tu non abbia quattro o più picche basse dietro cui nasconderla. Passa anche l’Asso e il Re di picche: sono le carte che finiscono per prenderla.",
        "Passa un seme corto, per esempio due fiori, così resti senza. Quando quel seme esce puoi scartare la Regina o un cuore alto.",
        "Gioca sotto: quando non puoi evitare di rispondere al seme, gioca la tua carta più alta che sia comunque più bassa di quella che sta vincendo. Perdi la presa e ti liberi di una carta pericolosa.",
        "Nessuno può scartare punti nella prima presa, quindi è un’occasione sicura per liberarti del tuo fiori più alto.",
        "Se non hai la Regina, apri con picche basse. Chi ce l’ha potrebbe essere costretto a giocarla, e tu sei al sicuro sotto di lei.",
        "Tieni d’occhio i punti che ogni giocatore ha preso in questa mano (il numeretto accanto al suo punteggio). Se un solo giocatore ha tutti i punti finora, prendi tu un cuore per fermare il suo cappotto.",
        "Stai imparando? Premi Insegnami: Hops evidenzia le carte da passare o la carta da giocare e ti spiega il perché in una riga. Le partite con aiuto sono allenamento, quindi non contano come vittorie.",
      ],
      faq: [
        ["Come si gioca a Cuori?", "Ogni giocatore riceve 13 carte, ne passa 3 e poi gioca una carta per presa, rispondendo al seme di mano quando può. Ogni cuore che vinci vale 1 punto e la Regina di picche 13. Quando qualcuno arriva a 100 punti, vince chi ne ha di meno."],
        ["Cos’è il cappotto a Cuori?", "Se in una mano prendi tutti i 13 cuori e la Regina di picche, fai il cappotto: per quella mano segni 0 e tutti gli altri giocatori prendono 26 punti."],
        ["Quanto vale la Regina di picche?", "13 punti, quanto tutti i cuori messi insieme. Per questo la maggior parte dei giocatori la passa o la scarta su una presa che non può vincere."],
        ["Quando si può aprire con i cuori?", "Solo dopo che i cuori sono stati «rotti», cioè quando in una presa precedente è uscito un cuore perché qualcuno non poteva rispondere al seme. Se hai solo cuori, puoi comunque aprire con uno."],
        ["Cos’è la mano del giorno?", "Ogni giorno tutti ricevono la stessa mano, con le stesse carte passate. Il par è il numero di punti che Hops prende giocando al tuo posto: se ne prendi altrettanti o meno, batti il par."],
        ["Posso giocare a Cuori online con gli amici?", "Sì. Scegli Online, poi Sfida un amico, seleziona 2, 3 o 4 giocatori e manda il link. Hops e i suoi amici dello stagno occupano i posti vuoti, e il tavolo controlla ogni passaggio e ogni giocata. Con la partita veloce trovi subito un altro giocatore."],
      ],
    },
    spades: {
      intro:
        "Gioca a Spades online gratis in squadra con Hops la tartaruga contro Pip e Shelly. Dichiara quante prese farai, rispondi al seme e taglia con le picche, che battono tutti gli altri semi. Scegli Facile, Medio o Difficile, prova la mano del giorno o gioca a Spades online con gli amici.",
      howTo: [
        "Ognuno riceve 13 carte. Tu siedi in basso e Hops, il tuo compagno, ti sta di fronte; Pip e Shelly sono l'altra squadra.",
        "Dichiara quante prese pensi di fare, da 1 a 13, oppure Nil se pensi di non farne nessuna. La tua dichiarazione e quella di Hops formano il contratto della squadra.",
        "Attacca il giocatore a sinistra di chi ha dato le carte. Rispondi al seme di mano se puoi; se non puoi, gioca quello che vuoi, anche una picca per tagliare.",
        "La picca più alta vince la presa; se non è stata giocata nessuna picca, vince la carta più alta del seme di mano. Fai 10 punti per ogni presa dichiarata se rispetti il contratto, altrimenti ne perdi 10 per ogni presa dichiarata. Vince la prima squadra che arriva a 500.",
      ],
      tips: [
        "Conta le prese sicure: Assi, Re protetti (con almeno un'altra carta del seme) e picche alte. Dichiara sempre un po' meno, mai di più.",
        "Se un seme ti manca, taglia con una picca bassa. Una o due carte in un seme valgono una presa se hai picche di scorta.",
      ],
      faq: [
        ["Come si gioca a Spades?", "Quattro giocatori in due squadre da due dichiarano quante prese faranno. Poi si giocano 13 prese, rispondendo al seme quando si può; le picche sono sempre briscola. Rispetta la dichiarazione della squadra per fare 10 punti a presa. Vince la prima squadra a 500 punti."],
        ["Posso giocare a Spades online con gli amici?", "Sì. Scegli Gioca online, poi Sfida un amico, e manda il link. I posti vuoti li riempiono Hops e i suoi amici. Con la partita veloce trovi un altro giocatore."],
      ],
    },
    pyramid: {
      intro:
        "Gioca a Solitario Piramide online gratis: 28 carte scoperte formano una piramide di sette file e la svuoti eliminando le coppie di carte libere che sommano 13. I Re valgono 13 da soli. Ogni mano qui è stata controllata da un solutore e si può vincere. Scegli Facile, Medio o Difficile (quante volte puoi rigirare il mazzo) oppure gioca la mano del giorno.",
      howTo: [
        "Elimina due carte libere che sommano 13. L'Asso vale 1, il Fante 11 e la Regina 12, quindi le coppie sono A+Q, 2+J, 3+10, 4+9, 5+8 e 6+7. Il Re vale 13 da solo: toccalo e sparisce.",
        "Una carta della piramide è libera quando non ha nessuna carta sopra. Quelle coperte sono più scure, così vedi subito cosa si può giocare.",
        "Tocca una carta e poi la sua compagna, oppure trascina una carta sull'altra. In Facile si illuminano le compagne della carta che hai scelto.",
        "Tocca il mazzo per girare una carta sul mucchio accanto. Anche la carta in cima al mucchio si può giocare: abbinala a una carta della piramide, oppure da sola se è un Re.",
        "Quando il mazzo finisce, tocca il mazzo vuoto per rigirare il mucchio e rifare il giro: quante volte vuoi in Facile, due volte in Medio e nella mano del giorno, una volta in Difficile. Il contatore sul mazzo mostra quanti giri restano.",
        "Elimina tutte le 28 carte della piramide per vincere. Le carte rimaste nel mazzo non contano.",
      ],
      tips: [
        "Abbina prima le carte dentro la piramide. Le carte del mucchio tornano al giro successivo; quelle della piramide se ne vanno solo quando le abbini.",
        "Lavora dalle file in basso verso l'alto: ogni carta bassa ne copre due sopra, quindi liberare la base apre più carte.",
        "Prima di fare una coppia, guarda cosa libera. Se hai due coppie possibili, scegli quella che libera più carte o quelle che ti servono.",
        "Attenzione alle due carte di una stessa coppia che si bloccano a vicenda, come un 4 sopra il suo unico 9. Ti serviranno gli altri 4 e 9, quindi non sprecarli altrove.",
        "In Medio e Difficile usa una carta del mucchio quando ci sta: finiti i giri non tornerà più.",
        "Sei bloccato? Premi Insegnami: Hops chiede al solutore una mossa che tenga la mano vincibile, la evidenzia e spiega il perché in una riga. Se non resta nessuna strada vincente, ti dice di annullare qualche mossa.",
      ],
      faq: [
        ["Come si gioca a Solitario Piramide?", "Elimina le coppie di carte libere che sommano 13 (Asso 1, Fante 11, Regina 12); i Re vanno da soli. Gira le carte del mazzo quando ti servono nuove compagne e svuota tutte le 28 carte della piramide per vincere."],
        ["Quali carte fanno 13 nel Solitario Piramide?", "Asso e Regina, 2 e Fante, 3 e 10, 4 e 9, 5 e 8, 6 e 7. Il Re vale 13 da solo."],
        ["Si può vincere ogni partita a Solitario Piramide?", "No, molte mani casuali non si possono svuotare. Ogni mano su GameLake è stata controllata da un solutore con le regole del suo livello, quindi si può sempre vincere."],
        ["Quante volte posso rigirare il mazzo?", "Quante volte vuoi in Facile, due volte in Medio e nella mano del giorno, una volta in Difficile."],
        ["Cos'è la Piramide del giorno?", "Ogni giorno tutti ricevono la stessa mano, giocata con le regole del livello Medio. Svuotala per mantenere la tua serie giornaliera e confronta il tuo tempo con gli amici."],
        ["Il Solitario Piramide è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza registrarti."],
      ],
    },
    toepen: {"intro": "Gioca a Toepen online gratis, il gioco da bar olandese in cui conta solo l'ultima presa e il bluff è metà del divertimento. Giochi contro Pip, Hops e Shelly con quattro carte a testa: chi vince la quarta presa fa prendere punti di penalità a tutti gli altri. Di' Toep! per alzare la posta e guarda chi resta in gioco e chi passa. Chi raggiunge il limite è fuori; l'ultimo rimasto vince. Da facile a difficile, oppure gioca a Toepen online con gli amici.", "howTo": ["32 carte, dal 7 all'Asso. Ognuno riceve 4 carte e gioca per sé; si gioca in senso antiorario.", "In ogni seme le carte valgono in quest'ordine: 10, 9, 8, 7, Asso, Re, Regina, Fante. Il 10 è la carta più alta, il Fante la più bassa. Non ci sono briscole.", "Rispondi al seme se puoi; altrimenti gioca qualsiasi carta. La carta più alta del seme di mano vince la presa e apre la successiva.", "Conta solo la quarta presa: chi la vince si aggiudica la mano, e tutti gli altri ancora in gioco prendono punti di penalità pari alla posta.", "Al tuo turno puoi dire Toep!: la posta sale di 1. Gli altri decidono se restare in gioco o passare; passare costa la posta di prima del Toep. Non puoi dire Toep! due volte di fila.", "Biancheria sporca (vuile was): se le tue quattro carte sono tutte Assi e figure, puoi mostrarle e prendere quattro carte nuove prima di iniziare.", "Chi arriva a 10 punti di penalità (o 15) è fuori. L'ultimo giocatore rimasto vince la partita."], "tips": ["Tieni la carta più forte per l'ultima presa e usa le prime tre per liberarti di quelle deboli.", "Vincere la terza presa ti permette di aprire l'ultima: con un 10 in mano, spesso vuol dire vincere la mano.", "Di' Toep! quando hai il 10 di un seme con cui puoi aprire, oppure per far scappare gli avversari con un bluff quando la posta è ancora bassa.", "Passa subito quando la posta è bassa e le carte sono scarse: restare in gioco con una mano debole può costare più punti in un colpo solo.", "Osserva chi passa: quando i giocatori forti escono, anche una carta media può vincere l'ultima presa.", "Stai imparando? Premi Insegnami: Hops ti dice se fare Toep!, restare o passare, oppure evidenzia la carta da giocare, con il motivo in una riga."], "faq": [["Come si gioca a Toepen?", "Ognuno riceve quattro carte e si giocano quattro prese, rispondendo al seme quando possibile. Conta solo l'ultima presa: chi la vince si aggiudica la mano e gli altri prendono punti di penalità. Al proprio turno chiunque può dire Toep! per alzare la posta; gli altri restano in gioco o passano. Si esce a 10 punti di penalità e vince l'ultimo rimasto."], ["Qual è la carta più alta nel Toepen?", "Il 10. L'ordine è 10, 9, 8, 7, Asso, Re, Regina, Fante, quindi il Fante è la carta più bassa."], ["Cosa vuol dire fare Toep (toepen)?", "Bussare alza la posta di un punto. Gli altri decidono se restare in gioco, rischiando la posta più alta, oppure passare e prendere la posta di prima del Toep."], ["Cos'è la biancheria sporca (vuile was)?", "È una mano di soli Assi, Re, Regine e Fanti. Prima di iniziare puoi mostrarla e prendere quattro carte nuove."], ["Posso giocare a Toepen online con gli amici?", "Sì. Scegli Online, poi Gioca con un amico e invia il link. Possono giocare da due a quattro persone; Hops occupa i posti vuoti."], ["Toepen è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza registrarti."]]},
    plump: {"intro": "Gioca a Oh Hell gratis online, il gioco di carte in cui dichiari esattamente quante prese farai. Contro Pip, Hops e Shelly, a ogni mano si distribuisce una carta in meno, da 10 fino a 1 e poi di nuovo su. Conta le prese sicure, fai la tua dichiarazione e poi prendi esattamente quel numero: una presa in più è un errore come una in meno. Gioca a Oh Hell con la briscola scoperta, oppure passa alle regole del Plump svedese (senza briscola) o del Boerenbridge olandese, da solo o online con gli amici.", "howTo": ["Un normale mazzo da 52 carte, l'Asso è la carta più alta. Ognuno gioca per sé e il gioco procede verso sinistra.", "Nella mano 1 si danno 10 carte a testa, nella 2 se ne danno 9, fino a 1, e poi si risale fino a 10 (19 mani, oppure 10 nella partita breve).", "Si scopre la carta successiva del mazzo: il suo seme è la briscola della mano (nel Plump non c'è briscola).", "A partire da chi sta a sinistra del mazziere, ognuno dichiara quante prese farà. Il mazziere dichiara per ultimo e non può far sì che le dichiarazioni sommino al numero di prese.", "Rispondi al seme se puoi, altrimenti gioca una carta qualsiasi. Vince la briscola più alta, altrimenti la carta più alta del seme di mano.", "Prendi esattamente quanto dichiarato per fare 10 punti più le prese. Se sbagli, anche di una sola, in quella mano non fai punti.", "Dopo l'ultima mano vince chi ha il totale più alto."], "tips": ["Conta gli Assi e le briscole alte come prese sicure; i Re solo se hai compagnia nel seme, oppure quando hai poche carte.", "Con una mano di carte basse dichiarare zero è spesso la scelta migliore: poi scarta le carte più alte quando non puoi vincere.", "Quando hai fatto le tue prese, gioca sotto: metti una carta sotto quella che vince e liberati delle carte alte sulle prese degli altri.", "La regola del mazziere fa sì che qualcuno al tavolo sbagli: osserva chi ha bisogno di prese e chi non ne vuole.", "Stai imparando? Premi Insegnami: Hops ti suggerisce una dichiarazione con il motivo, oppure evidenzia la carta da giocare."], "faq": [["Come si gioca a Oh Hell?", "A ogni mano tutti ricevono lo stesso numero di carte e dichiarano quante prese faranno. Poi si giocano le prese, rispondendo al seme quando si può. Fanno punti solo i giocatori che prendono esattamente quanto dichiarato: 10 punti più il numero di prese. Il numero di carte cambia a ogni mano e alla fine vince il totale più alto."], ["Perché il mazziere non può dichiarare qualsiasi numero?", "Il mazziere dichiara per ultimo e non può far sì che il totale delle dichiarazioni sia uguale al numero di prese. In questo modo a ogni mano almeno un giocatore al tavolo sbaglia la dichiarazione."], ["Che cos'è il Plump?", "È la versione svedese: niente briscola, attacca chi ha fatto la dichiarazione più alta, le dichiarazioni esatte fanno 10 punti più le prese e uno zero riuscito ne fa 5. Una dichiarazione sbagliata è un plump."], ["Che cos'è il Boerenbridge?", "È la versione olandese: briscola scoperta, 10 punti più 2 a presa per una dichiarazione esatta e meno 2 per ogni presa di scarto."], ["Posso giocare online con gli amici?", "Sì. Scegli Online, poi Gioca con un amico e manda il link. Possono giocare da due a quattro persone; Hops occupa i posti vuoti. Chi ospita sceglie le regole e la durata."], ["È gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza registrarti."]]},
    klaverjassen: {"intro": "Gioca gratis online a Klaverjassen, il gioco di carte olandese dei caffè, con la tartaruga Hops come compagno contro Pip e Shelly. Scegli la briscola, rispondi al seme, taglia e sovrataglia, e fai roem con sequenze, stuk e quattro carte uguali in una presa. La squadra che ha scelto la briscola deve fare più di metà dei punti, altrimenti è nat. Gioca una partita completa da 16 mani (o 8) con le regole Rotterdam o Amsterdam, da facile a difficile, oppure gioca a Klaverjassen online con gli amici.", "howTo": ["32 carte, dal 7 all'Asso. Tu e Hops (di fronte) giocate contro Pip e Shelly. Ognuno riceve 8 carte e si gioca in senso antiorario.", "Si estrae un seme. A turno, ogni giocatore può giocarlo come briscola o passare. Se passano tutti e quattro, il primo giocatore (a sinistra di chi dà le carte) deve scegliere un altro seme. Con la briscola obbligata, sceglie sempre il primo giocatore.", "Rispondi al seme. Se esce una briscola, gioca una briscola più alta se puoi. Se non puoi rispondere al seme, devi tagliare, e sovratagliare se qualcuno ha già tagliato. Puoi tagliare con una briscola più bassa solo se hai in mano soltanto briscole.", "Regole Rotterdam: taglia sempre se non puoi rispondere al seme. Regole Amsterdam: se il tuo compagno sta vincendo la presa, puoi giocare qualsiasi carta.", "Briscole: Jack 20, 9 14, Asso 11, 10 10, Re 4, Donna 3. Altri semi: Asso 11, 10 10, Re 4, Donna 3, Jack 2. L'ultima presa vale 10 in più: in tutto 162.", "Il roem in una presa va a chi la vince: tre in sequenza 20, quattro in sequenza 50, Re e Donna di briscola (stuk) 20, quattro Assi, 10, Re o Donne 100, quattro Jack 200.", "La squadra che ha scelto la briscola deve fare più di metà dei punti totali, roem compreso, altrimenti è nat: gli altri prendono 162 più tutto il roem. Vincere tutte e 8 le prese è un pit: 100 di roem in più. Dopo 16 mani vince chi ha il totale più alto."], "tips": ["Gioca con il Jack di briscola e almeno altre due briscole, meglio ancora con il 9. Senza il Jack ti serve una mano fortissima.", "Quando la tua squadra ha scelto la briscola, gioca le briscole presto per farle uscire dalle mani degli avversari, poi incassa gli Assi.", "Quando Hops vincerà di sicuro una presa, aggiungi punti: un 10 o un Asso di cui puoi fare a meno, o una carta che fa roem.", "Occhio al roem quando la presa la sta vincendo l'altra squadra: non regalargli una sequenza o uno stuk se puoi giocare altro.", "Conta le briscole: sono 8. Quando sono usciti il Jack e il 9, il tuo Asso di briscola è il più forte.", "Stai imparando? Premi Insegnami: Hops ti consiglia se giocare o passare, oppure evidenzia la carta da giocare, e spiega perché in una riga. Le partite con aiuto sono allenamento, quindi non contano come vittorie."], "faq": [["Come si gioca a Klaverjassen?", "Klaverjassen si gioca in quattro, in due squadre, con 32 carte. Una squadra sceglie la briscola, poi tutti giocano 8 prese, rispondendo al seme e tagliando quando non possono. I punti delle carte arrivano a 162 per mano, più il roem. La squadra che ha scelto la briscola deve fare più di metà dei punti e, dopo 16 mani, vince la squadra con più punti."], ["Che cos'è il roem nel Klaverjassen?", "Sono punti bonus per le combinazioni in una presa, assegnati alla squadra che la vince: tre carte in sequenza dello stesso seme 20, quattro in sequenza 50, Re e Donna di briscola (stuk) 20, quattro Assi, 10, Re o Donne 100 e quattro Jack 200. Le sequenze seguono l'ordine 7 8 9 10 J Q K A."], ["Che cosa significa nat?", "Se la squadra che ha scelto la briscola non fa più di metà dei punti totali (carte più roem), è nat: in quella mano non segna nulla e l'altra squadra prende tutti i 162 punti più tutto il roem."], ["Che cos'è un pit?", "È vincere tutte e 8 le prese. Un pit vale 100 di roem in più oltre ai 162 punti delle carte."], ["Qual è la differenza tra le regole Rotterdam e Amsterdam?", "Con le regole Rotterdam devi sempre tagliare se non puoi rispondere al seme. Con le regole Amsterdam non devi tagliare se il tuo compagno sta già vincendo la presa. In entrambe non si può tagliare con una briscola più bassa, a meno che ti restino solo briscole."], ["Posso giocare a Klaverjassen online con gli amici?", "Sì. Scegli Online, poi Gioca con un amico, e manda il link. In quattro si gioca due contro due; con due o tre persone, Hops e i suoi amici occupano i posti vuoti. Le partite online durano 8 mani (16 se lo sceglie chi ospita), con regole Rotterdam o Amsterdam."], ["Klaverjassen è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza registrarti."]]},
    belote: {
      intro:
        "Gioca a Belote gratis online, il classico gioco di carte francese, con Hops la tartaruga come compagno contro Pip e Shelly. Scegli il seme della carta scoperta come briscola oppure passa, rispondi a seme e annuncia belote e rebelote con il Re e la Dama di briscola. Vince la prima squadra a 1000 punti (o 500 o 1500): scegli Facile, Medio o Difficile e gioca anche con gli amici.",
      howTo: [
        "Si gioca con 32 carte, dal 7 all'Asso. Tu e Hops (di fronte a te) sfidate Pip e Shelly. Ognuno riceve 5 carte e una viene scoperta.",
        "Prendi il seme della carta scoperta come briscola oppure passa. Se passano tutti, al secondo giro puoi scegliere un altro seme.",
        "Chi prende riceve la carta scoperta e 2 carte in più, gli altri 3. Si gioca in senso antiorario.",
        "Rispondi a seme; se non puoi, taglia con la briscola, a meno che Hops non stia già vincendo la presa. Il Fante di briscola vale 20, il 9 vale 14. Con 8 prese hai 162 punti in tutto. Se tutte le prese sono tue, è capot: 252.",
      ],
      tips: [
        "Prendi con il Fante di briscola e almeno altre due briscole, meglio ancora con il 9 o l'Asso. Senza il Fante serve una mano molto forte.",
        "Se la tua squadra ha preso, gioca subito le briscole per far uscire quelle degli avversari, poi incassa i tuoi Assi.",
      ],
      faq: [
        ["Come si gioca a Belote?", "Belote si gioca in quattro, in due squadre, con 32 carte. Dopo un giro di dichiarazioni per scegliere la briscola, si giocano 8 prese rispondendo a seme e tagliando quando non si può. In ogni mano i punti valgono 162 in totale e la squadra che ha scelto la briscola deve farne più degli avversari. Vince la prima squadra a 1000 punti."],
        ["Cosa significa belote e rebelote?", "Se hai il Re e la Dama di briscola, fai 20 punti. Dici belote quando giochi la prima delle due carte e rebelote quando giochi la seconda."],
      ],
    },
    chinesecheckers: {
      intro:
        "Gioca a dama cinese online gratis con 2, 3, 4 o 6 giocatori: premi Gioca e il gioco ti trova gli avversari, oppure giocate tutti sullo stesso dispositivo. Fai saltare le tue dieci biglie attraverso la stella a sei punte e sii il primo a riempire il triangolo dall’altra parte. Puoi anche giocare online con gli amici: manda il tuo codice e si collegano da qualsiasi telefono o computer.",
      howTo: [
        "Scegli 2, 3, 4 o 6 giocatori e premi Gioca al centro della stella: la punta di ogni giocatore si accende quando si siede. Stesso dispositivo fa giocare tutti su un solo telefono o computer.",
        "Nel tuo turno muovi una biglia: toccala (o trascinala), poi tocca un anello dorato. Se scegli un salto, ogni balzo della catena è numerato sul tavoliere.",
        "Il passo sposta una biglia in un buco vuoto subito accanto. Il salto scavalca una biglia di qualsiasi colore e atterra nel buco vuoto dietro di lei.",
        "Dopo un salto puoi continuare a saltare da dove sei atterrato, quante volte riesci e in qualsiasi direzione. Le biglie saltate restano sulla scacchiera: non si cattura nulla.",
        "Vince il primo che riempie il triangolo opposto a quello di partenza. Se nel tuo obiettivo ci sono ancora biglie avversarie, vinci quando tutti i buchi sono pieni e almeno una biglia è tua.",
      ],
      tips: [
        "Costruisci delle scale: biglie a un buco di distanza in fila ti permettono di concatenare salti lunghi attraverso la stella.",
        "Non lasciare indietro nessuna biglia. Una biglia rimasta in fondo costa tanti passi lenti alla fine.",
        "Anche le biglie avversarie sono ottimi appoggi: puoi saltare qualsiasi colore.",
        "Riempi prima la punta più lontana del tuo obiettivo, così le biglie che arrivano dopo hanno ancora spazio.",
        "Porta fuori le biglie dal triangolo di partenza presto: con la regola moderna, le biglie rimaste a casa possono aiutare un avversario a finire.",
        "Sei bloccato? Premi Insegnami e Hops ti mostra una buona mossa e ti spiega perché, per esempio di quante righe avanza una catena di salti.",
        "Per giocare online con gli amici, manda il codice della schermata iniziale: è pronto appena si apre la pagina. Ogni turno ha un orologio, e se qualcuno esce, un altro giocatore prende il suo posto.",
      ],
      faq: [
        ["Come si gioca a dama cinese?", "Ogni giocatore ha 10 biglie in una punta della stella. A turno si muove una biglia: un passo in un buco vicino, oppure salti sopra singole biglie fino ai buchi vuoti dietro di loro, quanti ne riesci in fila. Vince chi per primo riempie la punta opposta."],
        ["Si può saltare sulle proprie biglie?", "Sì. Puoi saltare qualsiasi singola biglia, tua o dell’avversario, purché il buco subito dietro sia vuoto. Non si cattura nulla."],
        ["Si può fare un passo e poi un salto nello stesso turno?", "No. Un turno è o un solo passo, oppure uno o più salti di fila. Dopo un passo il turno è finito."],
        ["E se un avversario lascia delle biglie nel mio triangolo obiettivo?", "GameLake usa la comune regola moderna contro il blocco: vinci appena tutti i buchi del tuo triangolo obiettivo sono pieni e almeno una di quelle biglie è tua. Parcheggiare biglie nell’obiettivo di qualcuno non può fermarlo."],
        ["Una biglia può uscire di nuovo dal triangolo obiettivo?", "No. Una volta che una biglia ha raggiunto il tuo triangolo obiettivo può ancora muoversi al suo interno, ma non può uscirne."],
        ["Quante persone possono giocare?", "Due, tre, quattro o sei. In due si parte uno di fronte all’altro, in tre si usa una punta sì e una no, in quattro due coppie opposte e in sei si riempie tutta la stella. La scheda di ogni giocatore sta sulla sua punta, con dieci puntini per le biglie già arrivate."],
        ["La dama cinese viene dalla Cina?", "No. È stata inventata in Germania nel 1892 con il nome Stern-Halma, una versione a stella del gioco più antico Halma. I venditori americani le diedero il nome Chinese Checkers alla fine degli anni Venti."],
        ["Contro chi gioco?", "Premi Gioca e il gioco ti trova avversari per il numero di giocatori scelto. Ogni partita porta nuovi giocatori, al tuo livello. Scegli Stesso dispositivo per giocare con gli amici su un solo schermo, dove Hops può mostrarti una buona mossa."],
        ["Posso giocare a dama cinese online con gli amici?", "Sì. Manda il codice o il link dalla schermata iniziale; fino a sei persone possono sedersi allo stesso tavolo. Non serve nessun account."],
        ["La dama cinese è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account. La partita viene salvata se esci a metà."],
      ],
    },
    batak: {
      intro:
        "Gioca a Batak online gratis, il gioco di carte turco a prese, contro la tartaruga Hops e i suoi amici dello stagno, Shelly e Pip. Vinci l'asta, scegli la briscola e fai almeno tante prese quante ne hai dichiarate. Scegli tra Batak all'asta e Batak a coppie, tre livelli di difficoltà, l'enigma del giorno o la sfida online con gli amici.",
      howTo: [
        "Ognuno riceve 13 carte da un mazzo da 52. Si gioca in senso antiorario e parla per primo il giocatore a destra di chi dà le carte.",
        "All'asta dichiari quante prese farai: più dell'ultima offerta, oppure passi. Si parte da 4 (7 nel Batak a coppie) fino a 13. Chi offre di più sceglie il seme di briscola e apre la prima presa.",
        "Devi rispondere al seme giocato e, se puoi, giocare una carta più alta di quelle già sul tavolo. Se non hai quel seme devi giocare una briscola; se non hai neanche quella, scarti una carta qualsiasi.",
        "Vince la presa la briscola più alta o, senza briscole, la carta più alta del seme di mano. Chi ha fatto l'offerta e prende almeno le prese dichiarate segna tutte le sue prese; altrimenti perde l'importo dell'offerta.",
      ],
      tips: [
        "Conta le prese sicure partendo dal tuo seme migliore come briscola: assi, re protetti da un asso e le briscole alte. Offri solo quello che sai contare.",
        "Se hai una mano così così, lascia l'asta agli altri e pensa a fare le tue prese: un'offerta fallita costa cara.",
      ],
      faq: [
        ["Come si gioca a Batak?", "Quattro giocatori ricevono 13 carte e dichiarano quante prese faranno. Chi offre di più sceglie la briscola e comincia. Bisogna rispondere al seme e superare la carta sul tavolo se si può; senza il seme si taglia con la briscola. Chi ha fatto l'offerta segna le sue prese se la mantiene, altrimenti perde l'offerta."],
        ["Posso giocare a Batak online con gli amici?", "Sì. Scegli Gioca online, poi Sfida un amico, seleziona 2, 3 o 4 giocatori e invia il link. Gli amici dello stagno di Hops occupano i posti liberi."],
      ],
    },
    farkle: {
      intro:
        "Gioca a Farkle online gratis, il classico gioco di dadi in cui devi rischiare al momento giusto, conosciuto anche come Zilch o 10.000. Tira sei dadi, metti da parte quelli che fanno punti e scegli: ritiri per guadagnare di più o metti al sicuro il bottino prima che un Farkle ti cancelli il turno? Sfida Hops la tartaruga e i suoi amici fino a 10.000, passa il telefono da 2 a 4 giocatori o gioca a Farkle online con gli amici.",
      howTo: [
        "Scegli Facile, Medio o Difficile per giocare contro 1-3 bot, oppure Amici per passarti un solo dispositivo tra 2-4 giocatori. Scegli il numero di giocatori e premi Start.",
        "Premi Tira per lanciare sei dadi, poi tocca i dadi che fanno punti per metterli da parte: ogni 1 vale 100, ogni 5 vale 50 e un tris vale il numero × 100 (tre 1 valgono 1.000). Tocca un dado di un tris e li prendi tutti e tre.",
        "Le combinazioni più grandi valgono di più: poker, cinque o sei dadi uguali valgono 1.000, 2.000 o 3.000; una scala 1–6, tre coppie o un poker con una coppia valgono 1.500; due tris valgono 2.500. Tocca ? accanto al totale del turno per vedere l'elenco completo.",
        "Poi premi Tira per rilanciare i dadi che ti restano, oppure Incassa per aggiungere i punti del turno al tuo punteggio. Un lancio senza dadi che fanno punti è un Farkle e perdi tutto il turno. Se tutti e sei i dadi fanno punti, hai i dadi roventi: tira di nuovo tutti e sei.",
        "Il primo che arriva a 10.000 fissa l'obiettivo e tutti gli altri hanno un ultimo turno per superarlo; vince chi ha il punteggio più alto. Nella sfida del giorno tutti hanno gli stessi dadi: fai più punti che puoi in 5 turni e batti Hops.",
      ],
      tips: [
        "Con 6 o 5 dadi continua a tirare: un Farkle ha solo circa il 2% o l'8% di probabilità. Con 2 dadi sale al 44% e con 1 dado al 67%, quindi incassa, a meno che il turno non valga ancora poco.",
        "Non sei obbligato a tenere tutti i dadi che fanno punti. Con un 1 e un 5, tenere solo l'1 ti lascia cinque dadi da tirare invece di quattro: è più sicuro e in media fa più punti.",
        "Sei indietro verso la fine? Rischia di più. Sei molto avanti? Incassa turni più piccoli e fai inseguire gli altri.",
        "Nell'ultimo giro devi battere chi è in testa, quindi continua a tirare finché non lo superi: incassare troppo presto è come perdere.",
        "Attiva Insegnami e Hops ti dice quali dadi tenere e se ritirare o incassare, con le probabilità di fare Farkle.",
        "Preferisci la regola della casa per cui il primo incasso deve essere di almeno 500? Attiva 500 per entrare in classifica prima di premere Start.",
        "Per giocare con gli amici online, apri Online, scegli Sfida un amico, seleziona 2, 3 o 4 giocatori e manda il link. Hops può riempire i posti vuoti. Il tavolo tira i dadi per tutti, quindi nessuno può barare, e ogni mossa ha un limite di 30 secondi.",
      ],
      faq: [
        ["Come si gioca a Farkle?", "Tira sei dadi e metti da parte almeno un dado che fa punti. Poi ritira gli altri per far crescere il turno oppure incassa i punti. Se un lancio non ha niente che fa punti, è un Farkle e i punti del turno sono persi. Chi arriva per primo a 10.000 fa scattare un ultimo giro e vince il punteggio più alto."],
        ["Quanto valgono le combinazioni a Farkle?", "Ogni 1 vale 100 e ogni 5 vale 50. Un tris vale il numero × 100, tranne tre 1 che valgono 1.000. Poker, cinque e sei dadi uguali valgono 1.000, 2.000 e 3.000. Una scala 1–6, tre coppie o un poker con una coppia valgono 1.500, e due tris valgono 2.500. I dadi che fanno punti devono venire dallo stesso lancio."],
        ["Cos'è un Farkle?", "È un lancio in cui nessun dado fa punti: niente 1, niente 5, niente tris e nessuna combinazione da sei dadi. Il turno finisce subito e perdi tutti i punti messi da parte in quel turno."],
        ["Cosa sono i dadi roventi?", "Quando in un turno hai messo da parte tutti e sei i dadi come dadi che fanno punti, li raccogli tutti e tiri di nuovo sei dadi, tenendo i punti accumulati finora. Puoi continuare finché non fai Farkle."],
        ["Che probabilità ci sono di fare Farkle?", "Dipende da quanti dadi tiri: circa il 2,3% con 6 dadi, il 7,7% con 5, il 15,7% con 4, il 27,8% con 3, il 44,4% con 2 e il 66,7% con 1."],
        ["Farkle è lo stesso di Zilch o 10.000?", "Sì, sono nomi diversi per la stessa famiglia di giochi di dadi, e il punteggio cambia un po' da tavolo a tavolo. GameLake usa il punteggio moderno più diffuso, con il primo a 10.000 e un ultimo giro."],
        ["Quanto è bravo Hops?", "A Facile gioca a intuito e incassa a soglie approssimative. A Medio tiene ogni dado che fa punti e incassa quando lo dice la media dei punti. A Difficile gioca per vincere: a volte tiene meno dadi per tirarne di più, e quando incassare dipende dai dadi rimasti e dai punteggi di tutti."],
        ["Posso giocare a Farkle online con gli amici?", "Sì. Scegli Online, poi Sfida un amico, seleziona da 2 a 4 giocatori e manda il link. I tuoi amici lo toccano ed entrano da qualsiasi telefono o computer, senza app e senza account. Con Partita veloce trovi invece un avversario."],
        ["Farkle è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account. La partita viene salvata se esci a metà."],
      ],
    },
    shutthebox: {
      intro:
        "Gioca a Chiudi la scatola online gratis: tira due dadi e abbassa le tessere che sommano al tiro, finché non ne entra più nessuna. Le tessere rimaste aperte sono il tuo punteggio, quindi più basso è meglio, e se chiudi tutte le tessere vinci subito. Fai un giro in solitaria, sfida Hops e i suoi amici, passa il telefono, gioca online o prova i dadi del giorno.",
      howTo: [
        "Tira i dadi. Finché ci sono ancora tessere aperte dal 7 in su tiri due dadi; quando sono tutte chiuse puoi scegliere se tirarne uno o due.",
        "Tocca le tessere aperte che sommano esattamente al tiro, usandone quante vuoi (un 9 può essere 9, 8+1, 5+4 o 6+2+1).",
        "Tira ancora e continua a chiudere. Quando nessuna combinazione di tessere aperte fa il tuo tiro, il giro è finito.",
        "Il tuo punteggio è la somma delle tessere ancora aperte. Ognuno gioca un giro e vince il punteggio più basso.",
        "Chiudi tutte le tessere e hai chiuso la scatola: punteggio 0 e vittoria immediata. La scatola lunga ha le tessere da 1 a 12, per una partita più difficile.",
      ],
      tips: [
        "Chiudi prima le tessere alte. Un 9 o un 8 si chiudono solo con un tiro alto, mentre le tessere basse si possono combinare in tanti modi.",
        "Quando un tiro ti dà più scelte, tieni aperte tessere ben distribuite: così più tiri successivi andranno ancora bene.",
        "Una volta abbassati 7, 8 e 9, tira un dado solo quando le tessere aperte sono tutte 6 o meno: i totali piccoli escono molto più spesso.",
        "Conta quello che resta: un giro che finisce a 4 batte uno che finisce a 12, quindi anche quando non riesci a chiudere la scatola, ogni tessera conta.",
        "Sei bloccato? Tocca Insegnami: Hops ti mostra le tessere migliori per il tuo tiro e ti dice quante volte il tiro dopo entrerà ancora.",
      ],
      faq: [
        ["Come si gioca a Chiudi la scatola?", "Tira due dadi e chiudi le tessere aperte che sommano al totale, usando una tessera o più d'una. Continua a tirare finché non entra più nulla. Le tessere rimaste aperte sono il tuo punteggio e vince chi ha il punteggio più basso."],
        ["Quando si può tirare un dado solo?", "Su GameLake puoi tirare un dado solo quando 7, 8 e 9 sono tutte chiuse (e anche le tessere più alte, nella scatola lunga). Prima tiri sempre due dadi."],
        ["Che cosa vuol dire chiudere la scatola?", "Vuol dire chiudere tutte le tessere. Il tuo punteggio è 0 e vinci subito la partita, a prescindere dai punteggi degli altri."],
        ["Qual è la strategia migliore?", "Chiudi le tessere più alte che puoi, tieni aperti numeri diversi e passa a un dado solo quando restano solo tessere piccole. Insegnami ti mostra la mossa migliore per ogni tiro."],
        ["Posso giocare a Chiudi la scatola con gli amici?", "Sì. Passa il telefono da 2 a 4 giocatori su un solo schermo, oppure scegli Online e manda un link. Puoi anche sfidare Hops e i suoi amici, o fare un giro in solitaria."],
      ],
    },
    morris: {
      intro:
        "Gioca a Mulino online gratis, uno dei giochi da tavolo più antichi del mondo. Piazza le tue nove pedine, falle scivolare lungo le linee e allinea tre pedine per fare un mulino e mangiare una pedina avversaria. Premi Gioca per trovare un avversario, gioca con un amico sullo stesso dispositivo o manda il tuo codice per giocare online.",
      howTo: [
        "La tavola ha 24 punti su tre quadrati concentrici uniti da quattro linee. Tu giochi con il Bianco e muovi per primo; ogni giocatore ha 9 pedine.",
        "Per cominciare, a turno piazzate una pedina su un punto libero qualsiasi, finché tutte e 18 sono sulla tavola.",
        "Poi, a turno, fai scivolare una delle tue pedine lungo una linea fino al punto libero successivo.",
        "Tre tue pedine in fila lungo una linea formano un mulino: tocca una pedina avversaria per toglierla. Le pedine in un mulino sono al sicuro, a meno che tutte le pedine dell'avversario siano in un mulino.",
        "Quando a un giocatore restano tre pedine, può volare su qualsiasi punto libero (disattiva Volo nella schermata iniziale). Vinci quando all'avversario restano solo due pedine o non può muovere.",
      ],
      tips: [
        "Nella fase di piazzamento, prendi i punti dove si incrociano le linee (i punti centrali dei lati): sono collegati a quattro vicini, mentre gli angoli solo a due.",
        "Non avere fretta di fare un mulino mentre piazzi. Una pedina che blocca due pedine in fila di Hops spesso vale di più.",
        "Costruisci un doppio mulino: una pedina che può andare avanti e indietro tra due mulini mangia una pedina a ogni mossa.",
        "Fai in modo che le tue pedine possano sempre muoversi. Chi non ha mosse valide perde, anche con tante pedine ancora in gioco.",
        "Sei bloccato? Tocca Insegnami: Hops ti mostra una buona mossa e ti spiega perché, per esempio bloccare un mulino o aprirne uno per il turno dopo.",
      ],
      faq: [
        ["Come si vince a Mulino?", "Lasciando all'avversario solo due pedine, oppure nessuna mossa valida. Ogni mulino che chiudi ti fa mangiare una sua pedina."],
        ["Che cos'è un mulino?", "Tre pedine dello stesso colore in fila lungo una linea. Quando chiudi un mulino mangi una pedina avversaria, ma non una che fa parte di un mulino, a meno che lo siano tutte."],
        ["Che cos'è il volo?", "Quando a un giocatore restano solo tre pedine, può spostarne una su qualsiasi punto libero invece di muoverla lungo una linea. Disattiva Volo nella schermata iniziale per giocare senza."],
        ["La partita può finire in parità?", "Sì. Una posizione che si ripete tre volte, o 50 mosse di fila senza un mulino, è patta."],
        ["Posso giocare a Mulino con un amico?", "Sì. Scegli Stesso dispositivo per giocare su un solo telefono o computer, oppure manda il tuo codice dalla schermata iniziale per giocare online."],
      ],
    },
    truco: {
      intro:
        "Gioca a Truco gratis online, il gioco di carte e di bluff dell’Argentina e dell’Uruguay. A ogni mano ricevi tre carte del mazzo spagnolo: vinci due prese su tre, chiama Envido per fare punti con la tua coppia migliore dello stesso seme e chiama Truco per alzare il valore della mano. Sfida Hops in Facile, Medio o Difficile, oppure un amico online.",
      howTo: [
        "Il Truco si gioca con il mazzo spagnolo da 40 carte: spade, bastoni, denari e coppe, numerate da 1 a 7 e da 10 a 12. Ricevete tre carte a testa.",
        "Le carte hanno un ordine speciale. Dalla più alta: l’asso di spade, l’asso di bastoni, il 7 di spade, il 7 di denari, tutti i 3, tutti i 2, gli assi di denari e di coppe, i 12, gli 11, i 10, gli altri 7, i 6, i 5 e i 4.",
        "A ogni presa giocate una carta a testa: la più alta vince. Vinci due prese su tre per aggiudicarti la mano. Se due carte hanno lo stesso valore è parda (pareggio) e decide la presa successiva.",
        "Nella prima presa, prima di giocare la tua carta, puoi chiamare Envido: vince chi ha l’envido più alto. Il tuo envido è 20 più le due carte migliori dello stesso seme (10, 11 e 12 valgono 0), oppure la tua carta più alta se non hai due carte dello stesso seme. Al tuo turno puoi anche chiamare Truco: la mano vale 2 punti, e chi risponde può dire Quiero, No quiero o rilanciare a Retruco (3) e poi a Vale cuatro (4). Vince chi arriva per primo a 15 o a 30.",
      ],
      tips: [
        "Conta il tuo envido appena ricevi le carte: da 27 in su conviene chiamarlo, da 30 in su è fortissimo.",
        "Tieni da parte la carta più forte per la seconda presa: aprire con una carta media spesso fa vincere la mano.",
      ],
      faq: [
        ["Qual è la carta più alta del Truco?", "L’asso di spade (ancho de espadas), poi l’asso di bastoni, il 7 di spade e il 7 di denari. Dopo di loro vengono tutti i 3 e tutti i 2."],
        ["Posso giocare a Truco con un amico?", "Sì. Scegli Online e manda il link a un amico: chi crea la partita decide se giocare a 15 o a 30 punti."],
      ],
    },
    yatzy: {
      intro:
        "Gioca a Yatzy online gratis, il classico gioco con cinque dadi: tira fino a tre volte a turno, tieni i dadi che ti servono e riempi le 13 caselle del tuo foglio punteggio, da Uno a Yatzy, cinque dadi uguali per 50 punti. Sfida Hops la tartaruga a livello Facile, Medio o Difficile, passa il telefono da 2 a 4 giocatori, gioca online con gli amici o prova la sfida Ogni giorno, in cui tutti ricevono gli stessi dadi.",
      howTo: [
        "Scegli Facile, Medio o Difficile per giocare contro 1-3 bot, oppure Amici per passarti un solo dispositivo tra 2 e 4 giocatori. Scegli il numero di giocatori, il foglio punteggio (Classico o Scandinavo) e premi Start.",
        "Premi Tira per lanciare i cinque dadi. Tocca i dadi che vuoi tenere (si sollevano e mostrano Tieni), poi rilancia gli altri. Puoi tirare fino a tre volte per turno: i puntini sul pulsante Tira indicano quanti lanci ti restano.",
        "Dopo ogni lancio, le caselle libere del tuo foglio mostrano quanti punti faresti con quei dadi. Tocca una casella per segnare il punteggio. Ogni casella si usa una sola volta, quindi a volte devi scrivere uno 0: toccala due volte per barrarla.",
        "Parte alta: da Uno a Sei si sommano i dadi di quel numero. Arriva a 63 o più (tre dadi per ogni numero) e ottieni un bonus di 35 punti. Parte bassa: Tris e Poker (si sommano tutti e cinque i dadi), Full 25, Scala piccola (quattro numeri di fila) 30, Scala grande (cinque di fila) 40, Yatzy 50 e Chance (qualsiasi combinazione, si sommano tutti i dadi).",
        "Ogni Yatzy in più dopo un 50 vale +100 e fa da jolly. Quando tutte le 13 caselle sono piene, vince chi ha il totale più alto. Le schede in alto mostrano il totale di ciascuno: tocca una scheda per vedere il foglio di quel giocatore.",
      ],
      tips: [
        "Punta a tre dadi uguali per ogni numero della parte alta: fanno esattamente 63 e ti fanno prendere il bonus. Un poker di 5 o di 6 in alto compensa una casella debole altrove.",
        "Non inseguire le scale partendo da una coppia: tieni le sequenze 3-4-5 o 2-3-4-5, ma con una coppia e tre dadi sparsi di solito conviene tenere la coppia.",
        "Usa Chance come rete di sicurezza per un tiro alto che non va in nessun'altra casella, non all'inizio per un totale basso.",
        "Quando un turno va male, barra una casella che per te vale poco, come Uno o, a fine partita, Yatzy, invece di una che in media rende bene.",
        "La Scala grande vale 40 e il Full 25 con qualsiasi numero: segnali appena li tiri.",
        "Attiva Insegnami e Hops ti dice quali dadi tenere o quale casella segnare, con il motivo in una riga. Hops Difficile gioca sul valore atteso ed è un avversario tosto.",
        "Preferisci le regole scandinave? Scegli quel foglio punteggio prima di Start: aggiunge Coppia e Doppia coppia, contano solo i dadi che formano la combinazione, le scale sono 1-2-3-4-5 (15) e 2-3-4-5-6 (20) e il bonus è 50.",
      ],
      faq: [
        ["Come si gioca a Yatzy?", "Al tuo turno tira cinque dadi fino a tre volte, tenendo i dadi che vuoi tra un lancio e l'altro, poi segna il risultato in una delle 13 caselle del foglio. Ogni casella si usa una volta sola, quindi dopo 13 turni il foglio è pieno e vince il totale più alto."],
        ["Come si calcola il punteggio a Yatzy?", "Da Uno a Sei si sommano i dadi di quel numero, con un bonus di 35 se arrivi a 63 o più. Tris e Poker valgono la somma di tutti e cinque i dadi, Full 25, Scala piccola 30, Scala grande 40, Yatzy (cinque dadi uguali) 50 e Chance la somma di tutti i dadi."],
        ["Che cos'è il bonus di Yatzy?", "Se la somma da Uno a Sei arriva a 63 o più, ottieni 35 punti extra (50 nello Yatzy scandinavo). 63 corrisponde a tre dadi per ogni numero, quindi basta fare almeno un tris in ogni casella della parte alta."],
        ["Che cosa succede se fai un secondo Yatzy?", "Se nella casella Yatzy hai già 50, ogni Yatzy in più vale +100. Fa anche da jolly: deve andare nella sua casella della parte alta se è libera, altrimenti puoi metterlo in qualsiasi casella della parte bassa, dove Full e scale valgono il punteggio pieno."],
        ["Yatzy è uguale a Yahtzee?", "Sono lo stesso gioco con cinque dadi, con nomi diversi. Yatzy è il nome più diffuso; il foglio classico qui usa le solite 13 caselle, mentre quello scandinavo segue le regole nordiche con coppie e scale fisse."],
        ["Quante probabilità ci sono di fare Yatzy?", "Con tre lanci, tenendo sempre il numero più frequente, circa il 4,6% dei turni finisce con cinque dadi uguali. Con un solo lancio di cinque dadi sono appena 6 su 7.776, cioè circa lo 0,08%."],
        ["Qual è il punteggio massimo possibile?", "Senza Yatzy extra, 375 sul foglio classico e 374 su quello scandinavo. Con il +100 per ogni Yatzy in più, il punteggio classico può salire molto di più."],
        ["Quanto è bravo Hops?", "Facile tiene il numero che ha più volte e sceglie la casella che dà più punti. Medio guarda un lancio avanti. Difficile calcola il valore atteso di ogni modo di tenere i dadi sui lanci rimasti, bonus della parte alta compreso, e fa circa 250 di media."],
        ["Posso giocare a Yatzy online con gli amici?", "Sì. Scegli Online, poi Sfida un amico, seleziona da 2 a 4 giocatori e invia il link. Il tavolo tira i dadi per tutti, così nessuno può barare, e Hops occupa i posti vuoti. In alternativa, la partita veloce ti trova un avversario."],
      ],
    },
    okey: {
      intro:
        "Gioca a Okey online gratis, il gioco turco con le tessere che si fa in ogni caffè: 106 tessere e quattro giocatori. Giochi con Hops la tartaruga e i suoi amici dello stagno, Pip e Shelly. Pesca una tessera, scarta una tessera e sii il primo a sistemare tutte e 14 le tessere in scale e gruppi, oppure in sette coppie. L’okey è un jolly e la tessera indicatore ti dice qual è. Scegli Facile, Medio o Difficile, oppure gioca a Okey online con gli amici, fino a quattro persone al tavolo.",
      howTo: [
        "Ci sono 106 tessere: i numeri da 1 a 13 in rosso, giallo, blu e nero, due per ciascuno, più due falsi jolly. Dopo la distribuzione una tessera viene girata a faccia in su come indicatore.",
        "L’okey è la tessera di valore subito superiore all’indicatore e dello stesso colore (dopo il 13 viene l’1). Entrambi gli okey sono jolly e valgono qualsiasi tessera; i falsi jolly valgono il numero e il colore dell’okey stesso. Al centro del tavolo l’okey ha un bordo dorato.",
        "Chi inizia riceve 15 tessere e ne scarta una; gli altri ne hanno 14. Si gioca verso destra. Al tuo turno prendi la tessera in cima al mazzo centrale o quella appena scartata dal giocatore alla tua sinistra, poi scarta una tessera nel tuo angolo.",
        "Sistema il tuo leggio. Una scala è formata da 3 o più tessere dello stesso colore in sequenza (l’1 può seguire il 13, come in 12-13-1); un gruppo è formato da 3 o 4 tessere con lo stesso numero in colori diversi. Trascina le tessere per spostarle, oppure tocca Scale, Gruppi o Coppie per ordinarle.",
        "Quando 14 tessere formano combinazioni valide, o sette coppie, tocca Chiudi: la tua quindicesima tessera va al centro e la mano è tua. Tutti gli altri perdono 2 punti, 4 se chiudi scartando l’okey o con sette coppie, e 8 se fai entrambe le cose.",
        "Al tuo primo turno, se hai la gemella dell’indicatore, tocca Mostra e tutti gli altri perdono 1 punto. Si parte tutti da 20 punti (10 in una partita breve); quando qualcuno arriva a 0, vince chi ha il punteggio più alto.",
      ],
      tips: [
        "Trova subito l’okey: guarda l’indicatore, conta uno in più nel suo colore e tieniti entrambi gli okey. Scartarne uno regala un jolly al giocatore alla tua destra.",
        "Tieni le coppie che possono crescere da entrambi i lati (un 5-6 rosso aspetta un 4 o un 7) piuttosto che i buchi (un 5-7 rosso ha bisogno proprio del 6).",
        "Occhio alla tessera alla tua sinistra: prenderla fa vedere a tutti cosa stai collezionando, quindi prendila solo se completa una combinazione o si abbina a una coppia forte.",
        "Non favorire il giocatore alla tua destra. Se prima ha preso un 8 blu, pensaci bene prima di scartare un 7 blu, un 9 blu o un altro 8.",
        "Tieni il conto di cosa è uscito. Quando entrambe le copie di una tessera sono negli angoli, ogni combinazione che la aspetta è morta: smontala per prima.",
        "Con cinque o più coppie all’inizio, puntare alle sette coppie è spesso più veloce e costa 4 punti a tutti gli altri.",
        "Tieni l’okey per la chiusura: chiudere scartando l’okey raddoppia la vittoria.",
        "Stai imparando? Premi Insegnami: Hops ti indica la tessera da prendere o scartare, o ti dice che puoi chiudere, e spiega il perché in una riga.",
      ],
      faq: [
        ["Come si gioca a Okey?", "Quattro giocatori ricevono 14 tessere a testa, e chi inizia ne riceve 15. A turno prendi una tessera dal centro o quella appena scartata dal vicino di sinistra, poi ne scarti una. Il primo a sistemare 14 tessere in scale e gruppi, o in sette coppie, mette la quindicesima tessera al centro e vince la mano."],
        ["Cos’è la tessera okey?", "L’okey è la tessera di valore subito superiore all’indicatore scoperto, dello stesso colore; dopo il 13 viene l’1. Entrambe le copie sono jolly. I due falsi jolly (sahte okey) prendono il numero e il colore dell’okey."],
        ["Il 13 e l’1 possono stare insieme in una scala?", "Sì. L’1 può seguire il 13, quindi 11-12-13-1 è una scala. Non si può però girare l’angolo: 13-1-2 non è una scala."],
        ["Come funziona il punteggio a Okey?", "Nel classico gioco a punti si parte tutti da 20 punti. Quando qualcuno chiude, ogni altro giocatore perde 2 punti. Chiudere scartando l’okey, o con sette coppie, costa 4 punti a tutti, e le due cose insieme 8. Mostrare la gemella dell’indicatore al primo turno fa perdere 1 punto a tutti gli altri. Quando un giocatore arriva a 0, vince chi ha il punteggio più alto."],
        ["Cosa significa mostrare l’indicatore?", "Se hai l’altra copia della tessera indicatore scoperta, puoi mostrarla al tuo primo turno e tutti gli altri perdono 1 punto. Dopo il primo turno è troppo tardi."],
        ["Cosa succede quando il mazzo centrale finisce?", "Se nessuno chiude prima che l’ultima tessera venga pescata e scartata, la mano finisce senza vincitore e nessuno perde punti."],
        ["Posso giocare a Okey online con gli amici?", "Sì. Scegli Online, poi Sfida un amico, seleziona 2, 3 o 4 giocatori e manda il link. Gli amici dello stagno di Hops occupano i posti vuoti, così ci sono sempre quattro leggii. Con la partita veloce trovi subito un altro giocatore."],
        ["Questo è l’Okey 101?", "No. Questo è l’Okey classico, in cui chiudi con una mano completa. L’Okey 101, in cui si apre con combinazioni che valgono 101 punti, è un altro gioco."],
      ],
    },
    okey101: {
      intro:
        "Gioca gratis a 101 Okey online, il gioco turco con le tessere in cui apri la mano sul tavolo: 106 tessere, quattro giocatori e una corsa a calare tutto. Giochi con Hops la tartaruga e i suoi amici Pip e Shelly, da solo o in coppia (eşli), e dopo l'ultima mano vince il totale più basso. Apri con scale e tris da 101 punti, o cinque coppie, poi continua ad attaccare al tavolo finché il leggio è vuoto. Scegli Facile, Medio o Difficile, o gioca online con gli amici, fino a quattro per tavolo.",
      howTo: [
        "Ci sono 106 tessere: da 1 a 13 in rosso, giallo, blu e nero, due per tipo, più due falsi jolly. Una tessera viene girata come indicatore; quella successiva dello stesso colore è l'okey, e i due okey sono jolly. I falsi jolly valgono come la tessera dell'okey.",
        "Chi inizia riceve 22 tessere e gioca senza pescare; gli altri ne hanno 21. Al tuo turno pesca dal centro, oppure prendi la tessera appena scartata dal giocatore alla tua sinistra, ma solo se la usi sul tavolo in quel turno.",
        "Le combinazioni sono scale (almeno tre tessere di fila dello stesso colore; l'1 vale solo in basso, quindi 12-13-1 non conta), tris (tre o quattro dello stesso numero in colori diversi) e coppie (due tessere uguali).",
        "Per aprire, cala in un turno scale e tris che valgono 101 o più (somma i numeri; un jolly vale la tessera che sostituisce), oppure cinque coppie. Tocca le tessere, Cala per mettere ogni combinazione nel vassoio e Apri quando segna 101.",
        "Una volta aperto puoi calare altre combinazioni del tuo tipo e attaccare tessere a qualsiasi scala o tris sul tavolo: tocca una tessera, poi la combinazione che brilla. Alle coppie non si attacca, e un jolly sul tavolo resta dov'è.",
        "Ogni turno finisce scartando una tessera. Scartare un jolly, o una tessera che si attacca al tavolo, costa 101 punti. Cala tutte le tessere tranne una e scarta l'ultima per vincere la mano: −101 per te, gli altri segnano ciò che resta loro (202 se non hanno aperto). Chiudere con l'okey o dopo un'apertura a coppie raddoppia tutto; calare tutto in un turno (elden) vale −202.",
      ],
      tips: [
        "Conta prima di aprire: il pulsante Combo ordina le tue scale e i tuoi tris migliori, così vedi quanto manca a 101.",
        "Le tessere alte aprono prima: un tris di 13 vale 39 da solo. Ma sono anche quelle che costano di più se qualcuno chiude.",
        "Tieni l'okey per l'apertura: unisce due mezze scale, e un jolly rimasto in mano costa 101.",
        "Prima di scartare guarda il tavolo: una tessera che si attacca a una scala o a un tris è un errore da 101 punti. Il gioco ti avvisa e chiede di nuovo.",
        "Tieni d'occhio la tessera alla tua sinistra. Puoi prenderla solo se la usi subito: il momento migliore è quando completa la tua apertura.",
        "Aprire a coppie è una scommessa: se chiudi, tutti pagano il doppio, ma anche quello che ti resta in mano conta doppio.",
        "In coppia aiuta la squadra: non scartare all'avversario alla tua destra ciò che serve alle sue combinazioni.",
        "Stai imparando? Tocca Insegnami: Hops ti indica la tessera da prendere, la combinazione da calare o quella da scartare, e riempie il vassoio quando puoi aprire.",
      ],
      faq: [
        ["Come si gioca a 101 Okey?", "Ognuno ha 21 tessere (chi inizia 22). Al tuo turno peschi, cali combinazioni se puoi e scarti una tessera. Apri calando in un turno scale e tris da almeno 101 punti, o cinque coppie; poi puoi attaccare al tavolo. Chi cala tutto tranne la tessera che scarta vince la mano, e il totale più basso vince la partita."],
        ["Quanti punti servono per aprire nel 101?", "101 punti in scale e tris calati nello stesso turno, contando il numero di ogni tessera; un jolly vale la tessera che sostituisce. In alternativa si apre con cinque coppie."],
        ["Come si contano i punti nel 101 Okey?", "Chi vince la mano segna −101. Gli altri segnano i numeri che restano in mano, o 202 se non hanno aperto. Chiudere scartando l'okey, o dopo un'apertura a coppie, raddoppia i punti; le due cose insieme li moltiplicano per quattro. Scartare un jolly o una tessera che si attacca aggiunge 101 di penalità."],
        ["Cosa succede quando finisce il centro?", "La mano finisce senza vincitore: ognuno segna le tessere rimaste (il doppio dopo un'apertura a coppie), e 202 chi non ha aperto."],
        ["Il 13 e l'1 possono stare insieme in una scala?", "No. Nel 101 Okey l'1 vale solo in basso: 1-2-3 è una scala, 12-13-1 no."],
        ["Cos'è il 101 a coppie (eşli)?", "Tu e Pip giocate contro Hops e Shelly, seduti uno di fronte all'altro. Ognuno segna come al solito, il compagno di chi chiude segna 0 in quella mano e vince la squadra con il totale più basso."],
        ["Posso giocare a 101 Okey online con gli amici?", "Sì. Scegli Online e poi Gioca con un amico, da 2 a 4 giocatori, singolo o a coppie e 3, 5 o 11 mani, e invia il link. Gli amici di Hops occupano i posti vuoti, così ci sono sempre quattro leggii."],
        ["È lo stesso dell'Okey?", "No. Nell'Okey classico chiudi sistemando 14 tessere sul leggio. Nel 101 cali le combinazioni sul tavolo, servono 101 punti per aprire e conti ciò che resta: vince il totale più basso."],
      ],
    },
    golf: {
      intro:
        "Gioca a Solitario Golf online gratis: 35 carte scoperte in sette colonne, che elimini spostandole sul mucchio quando sono di un valore più alto o più basso, qualunque sia il seme. Si gioca su nove buche come nel golf vero: ogni buca ti dà un punteggio in base alle carte che restano, quindi più basso è, meglio è. Ogni mano qui è stata controllata da un solver e si può sempre svuotare. Scegli Facile, Medio o Difficile oppure gioca la buca del giorno.",
      howTo: [
        "L'ultima carta di ogni colonna è libera. Spostala sul mucchio se è di un valore più alta o più bassa della carta in cima: un 7 va su un 6 o su un 8. I semi non contano.",
        "Tocca una carta libera per spostarla, oppure trascinala sul mucchio. In Facile le carte che si possono giocare si illuminano.",
        "Quando non ne entra nessuna, tocca il mazzo per scoprire una nuova carta sul mucchio. Il numero sul mazzo indica quante carte restano.",
        "I Re dipendono dal livello: in Facile Re e Assi sono vicini (Q–K–A–2), in Medio una Donna può andare su un Re ma non si gira in cerchio, in Difficile su un Re non va nessuna carta.",
        "La buca finisce quando le colonne sono vuote, oppure quando il mazzo è finito e nessuna carta entra. Conta le carte rimaste nelle colonne; se le svuoti tutte, ogni carta del mazzo non usata vale meno uno.",
        "Un giro è di nove buche, ciascuna con par 3, 4 o 5. Sul tuo tabellino i birdie sono cerchiati e i bogey quadrati. Chiudi pari o sotto par per vincere il giro.",
      ],
      tips: [
        "Quando entrano due carte, prendi quella che apre la sequenza più lunga. Un 6 che ti fa giocare 5, 4, 3 vale più di un 6 che non porta a niente.",
        "Parti dalle colonne più alte. Una colonna di cinque nasconde quattro carte che ancora non raggiungi; quelle corte si chiudono in fretta dopo.",
        "Tieni il conto di quello che è uscito: ogni valore ha quattro carte. Se tre 8 sono già sul mucchio, un 7 o un 9 in attesa di un 8 potrebbe dover trovare un'altra strada.",
        "Usa il mazzo con parsimonia: quando le colonne sono vuote, ogni carta del mazzo che non ti è servita toglie un altro colpo dal punteggio.",
        "In Difficile un Re sul mucchio ferma la tua serie, quindi gioca i Re quando comunque non entra altro.",
        "Sei bloccato? Premi Insegnami: Hops chiede al solver la mossa che lascia la mano risolvibile, la evidenzia e ti spiega perché in una riga.",
      ],
      faq: [
        ["Come si gioca a Solitario Golf?", "Sposta l'ultima carta di una delle sette colonne sul mucchio quando è di un valore più alta o più bassa della carta in cima, qualunque sia il seme. Quando non entra niente, scopri una nuova carta dal mazzo. Svuota tutte le 35 carte per il miglior punteggio sulla buca."],
        ["Come si calcola il punteggio a Solitario Golf?", "Come nel golf, più basso è, meglio è. Una buca conta le carte rimaste nelle colonne; se le svuoti tutte, ogni carta del mazzo non usata vale meno uno. Un giro è di nove buche, ciascuna con par 3, 4 o 5."],
        ["A Solitario Golf si può giocare un Re su un Asso?", "In Facile sì: Re e Assi sono vicini, quindi vanno bene sia K su A sia A su K. In Medio no, ma una Donna può andare su un Re. In Difficile su un Re non va nessuna carta, la regola tradizionale più severa."],
        ["Si può vincere ogni partita a Solitario Golf?", "No. Con le regole rigide meno della metà delle mani casuali si può svuotare. Ogni mano su GameLake è stata controllata da un solver con le regole del suo livello, quindi si può sempre svuotare."],
        ["Che cos'è la buca del giorno?", "Ogni giorno tutti ricevono la stessa mano, giocata con le regole del livello Medio e con un suo par. Svuotala per mantenere la tua serie giornaliera e confronta il punteggio con gli amici."],
        ["Solitario Golf è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare niente e senza registrarti."],
      ],
    },
    tripeaks: {
      intro:
        "Gioca a Solitario TriPeaks online gratis: 28 carte formano tre picchi sovrapposti e li svuoti giocando carte di un valore più alto o più basso di quella sul mazzetto, qualunque sia il seme. Più la serie è lunga, più punti fai, e ogni cima di un picco vale un bonus. Ogni smazzata è stata verificata da un risolutore e si può vincere. Scegli Facile, Medio o Difficile oppure gioca la smazzata del giorno.",
      howTo: [
        "La fila in basso, di dieci carte, parte scoperta. Una carta si può giocare quando nulla la copre: toccala oppure trascinala sul mazzetto.",
        "Deve valere uno in più o uno in meno della carta in cima al mazzetto: un 9 va su un 8 o su un 10. I semi non contano. In Facile e Medio Re e Asso sono vicini (Q–K–A–2); in Difficile no.",
        "Una carta coperta si gira appena le due carte che la coprono sono sparite.",
        "Quando non c'è nessuna mossa, tocca il mazzo di riserva per girare una nuova carta sul mazzetto. Il numero sul mazzo indica quante carte ti restano.",
        "Ogni carta di una serie vale 10 punti in più della precedente, quindi le serie lunghe fanno un sacco di punti; pescare una carta inizia una nuova serie. Ogni cima di picco dà un bonus e le carte non usate del mazzo contano quando vinci.",
        "Svuota tutti e tre i picchi per vincere. Se il mazzo finisce e non c'è nessuna mossa, annulla qualche mossa o riprova la smazzata.",
      ],
      tips: [
        "Gioca per prime le carte che scoprono quelle coperte: ogni carta nuova è un'altra occasione per continuare la serie.",
        "Prima di iniziare una serie, cerca il percorso più lungo: 7, 8, 9, 10 vale molto più che fermarsi all'8.",
        "Quando due carte vanno bene, tieni quella che fa da ponte migliore più avanti, soprattutto se è l'ultima carta di quel valore rimasta in tavola.",
        "Lavora su tutti e tre i picchi. Un picco che ignori tiene bloccate le sue carte coperte fino alla fine.",
        "Pesca solo quando non c'è nessuna mossa utile: ogni carta del mazzo che non usi vale punti quando vinci.",
        "Sei bloccato? Premi Insegnami: Hops chiede al risolutore una mossa che mantenga la smazzata vincibile, la evidenzia e ti spiega perché in una riga, senza rivelare nessuna carta coperta.",
      ],
      faq: [
        ["Come si gioca a Solitario TriPeaks?", "Gioca una qualsiasi carta scoperta e libera sul mazzetto quando vale uno in più o uno in meno della carta in cima, qualunque sia il seme. Le carte si girano quando vengono liberate. Quando non c'è nessuna mossa, gira una carta dal mazzo di riserva. Svuota tutti e tre i picchi per vincere."],
        ["Nel TriPeaks il Re va sull'Asso?", "In Facile e Medio sì: i valori sono circolari, quindi il Re va su un Asso o su una Donna, e un Asso su un Re o su un 2. In Difficile non sono circolari."],
        ["Come funziona il punteggio nel TriPeaks?", "Ogni carta di una serie vale 10 punti in più della precedente (10, 20, 30…), quindi le serie lunghe rendono; pescare dal mazzo inizia una nuova serie. Ogni cima di picco dà un bonus di 150, l'ultima 500, e ogni carta del mazzo rimasta quando vinci aggiunge 25. Finire in fretta dà un bonus, e Medio e smazzata del giorno raddoppiano il totale, Difficile lo triplica."],
        ["Si può vincere ogni partita a TriPeaks?", "Non ogni smazzata casuale, ma la maggior parte sì, se sai dove sta ogni carta. Ogni smazzata su GameLake è stata verificata da un risolutore con le regole del suo livello, quindi ognuna si può vincere."],
        ["Cos'è il TriPeaks del giorno?", "Ogni giorno tutti ricevono la stessa smazzata, da giocare con le regole del livello Medio. Completala per mantenere la tua serie giornaliera e confronta il punteggio con gli amici."],
        ["Il Solitario TriPeaks è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza registrarti."],
      ],
    },
    backgammon: {
      intro:
        "Gioca a backgammon online gratis su una scacchiera di legno. Tira i dadi, porta le tue 15 pedine in giro per il tavoliere, colpisci le pedine isolate dell'avversario e porta fuori le tue per primo. Gioca una partita a 1, 3 o 5 punti contro Hops, la tartaruga, a livello Facile, Medio o Difficile, con o senza cubo del raddoppio, oppure sfida un amico sullo stesso schermo o online.",
      howTo: [
        "Tu giochi con le pedine verdi e le muovi verso la tua casa in basso a destra, dal punto 24 giù fino al punto 1. Hops gioca con le pedine di legno nel senso opposto.",
        "All'inizio ognuno tira un dado. Il dado più alto muove per primo e gioca entrambi i numeri. Dopo, i tuoi dadi vengono tirati per te all'inizio di ogni turno.",
        "Tocca una pedina, poi un punto illuminato, oppure trascinala fin lì. Ogni dado muove una pedina di tanti punti quanti ne indica, e i due dadi possono muovere la stessa pedina. I doppi si giocano quattro volte. Devi usare entrambi i dadi, se puoi, oppure quello più alto se se ne può giocare uno solo.",
        "Puoi fermarti su un punto vuoto, sulle tue pedine o su una singola pedina avversaria (un blot). Se ti fermi su un blot lo colpisci: va sul bar e deve rientrare dalla casa dell'avversario prima che si muova qualsiasi altra pedina. Due o più pedine su un punto lo bloccano.",
        "Annulla riprende indietro una mossa; premi Fatto quando il turno è completo. Quando tutte le tue pedine sono in casa, portale fuori nel vassoio a destra. Vince la partita chi porta fuori per primo tutte e 15 le pedine.",
        "Una vittoria vale 1 punto, un gammon (lo sconfitto non ha portato fuori nemmeno una pedina) 2, e un backgammon (lo sconfitto ha ancora una pedina sul bar o nella casa del vincitore) 3. Con il cubo del raddoppio attivo puoi raddoppiare prima di tirare: l'avversario accetta e gioca per il doppio dei punti, oppure passa e perde la partita al valore attuale.",
      ],
      tips: [
        "Costruisci dei punti, soprattutto il tuo punto 5, il punto 4 e il punto del bar (7). Due pedine insieme non si possono colpire e bloccano la strada di casa a Hops.",
        "Se puoi, non lasciare blot a meno di sei punti dalle pedine di Hops: un blot così viene colpito con circa un tiro su tre. I blot più lontani vengono colpiti molto meno spesso.",
        "Costruisci un prime. Sei punti di fila intrappolano del tutto una pedina là dietro, e anche quattro o cinque di fila rendono difficile la fuga.",
        "Metti in movimento presto le pedine di retroguardia, oppure crea un'àncora sul punto 5 o sul punto 4 di Hops, così hanno sempre un posto sicuro dove atterrare.",
        "Tieni d'occhio il conteggio dei pip nel vassoio. Sei molto avanti nella corsa? Smetti di combattere e corri a casa. Sei indietro? Tieni l'àncora e aspetta il momento giusto per colpire.",
        "Sei indietro e rischi un gammon? Affrettati a portare fuori una pedina: una sola pedina fuori ti salva dalla sconfitta doppia.",
        "Raddoppia quando sei chiaramente in vantaggio ma la partita non è ancora vinta. Accetta un raddoppio se pensi di vincere comunque circa una partita su quattro.",
        "Sei in difficoltà? Premi Insegnami: Hops illumina la mossa migliore per il tuo tiro e te la spiega in una riga, e ti dice anche quando raddoppiare, accettare o passare. Le partite con aiuto contano come allenamento.",
      ],
      faq: [
        ["Come si gioca a backgammon?", "Ogni giocatore ha 15 pedine e le muove sul tavoliere in base al tiro di due dadi, verso la propria casa. Non puoi fermarti su un punto occupato da due o più pedine avversarie, mentre se ti fermi su una pedina singola la mandi sul bar. Quando tutte le tue pedine sono in casa, le porti fuori. Vince chi porta fuori per primo tutte e 15 le pedine."],
        ["Come si vince a backgammon?", "Costruisci dei punti per bloccare l'avversario, colpisci i suoi blot quando è sicuro farlo, evita di lasciare i tuoi blot a tiro e corri a casa quando sei avanti nel conteggio dei pip. Un prime di più punti di fila può intrappolare le pedine dell'avversario per il resto della partita."],
        ["Cosa sono un gammon e un backgammon?", "Se porti fuori tutte le tue pedine prima che l'avversario ne abbia portata fuori anche una sola, vinci un gammon, che vale 2 punti. Se in più ha ancora una pedina sul bar o nella tua casa, è un backgammon e vale 3 punti. Il cubo del raddoppio moltiplica questi valori."],
        ["Come funziona il cubo del raddoppio?", "Prima di tirare, il giocatore che può usare il cubo può raddoppiare la posta. L'avversario accetta, giocando per il doppio dei punti e prendendo il cubo (solo lui potrà raddoppiare dopo), oppure passa e perde la partita al valore attuale. In un match, la partita subito dopo che qualcuno arriva a un punto dalla vittoria è la partita Crawford, giocata senza raddoppi."],
        ["Cosa succede se non posso muovere?", "Se nessuna pedina può muovere con il tuo tiro, passi il turno. Se puoi giocare solo uno dei due numeri, giochi quello, e se si può giocare l'uno o l'altro ma non entrambi, devi giocare il più alto. Il gioco mostra solo le mosse permesse dal regolamento."],
        ["Cosa significano i numeri sul tavoliere?", "Ogni punto è numerato dal tuo lato, da 1 a 24, nell'ordine in cui viaggiano le tue pedine. Il vassoio a destra mostra il conteggio dei pip di ciascun lato: il totale dei punti che le sue pedine devono ancora percorrere."],
        ["Posso giocare a backgammon online con un amico?", "Sì. Scegli Online, poi Sfida un amico, e manda il link. Le partite online sono un match a 3 punti con il cubo del raddoppio, e il tavolo tira i dadi e controlla ogni mossa. Hai 60 secondi per ogni turno. Con Partita veloce trovi un altro giocatore, e se nessuno si presenta entro 20 secondi, Hops prende il suo posto."],
        ["Quanto è forte Hops?", "A livello Facile Hops gioca in modo approssimativo e fa spesso errori, ideale per chi comincia. A livello Medio valuta ogni mossa possibile per il suo tiro, e a Difficile guarda anche come potresti rispondere a ciascuna."],
        ["Il backgammon è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
      ],
    },
    dotsandboxes: {
      intro:
        "Gioca a Punti e quadrati online gratis contro Hops la tartaruga, oppure passatevi il telefono da 2 a 4 giocatori. A turno si tracciano linee tra i puntini: chiudi il quarto lato di un quadrato e lo conquisti, poi tocca ancora a te. Scegli una griglia piccola, media o grande, oppure gioca a Punti e quadrati online con gli amici: manda un link e si uniscono da qualsiasi telefono o computer.",
      howTo: [
        "Scegli Facile, Medio o Difficile per giocare contro Hops (con 3 o 4 giocatori si uniscono i suoi amici), oppure Amici per giocare su un solo dispositivo. Scegli una griglia da 3×3, 5×5 o 7×7 quadrati e premi Inizia.",
        "Al tuo turno traccia una linea tra due puntini vicini: tocca lo spazio tra i due, oppure trascina da un puntino all'altro.",
        "Traccia il quarto lato di un quadrato e il quadrato è tuo: si colora del tuo colore e tracci un'altra linea.",
        "Il turno finisce con una linea che non chiude nessun quadrato. Una linea che dà a un quadrato il terzo lato lo regala al giocatore dopo di te.",
        "Quando tutti i quadrati sono stati conquistati, vince chi ne ha di più.",
      ],
      tips: [
        "All'inizio non tracciare mai il terzo lato di un quadrato: chi gioca dopo di te se lo prende e basta.",
        "Prima o poi ogni linea regala qualche quadrato. A quel punto regala per prima la catena più corta.",
        "Una catena di due quadrati regalala con la linea al centro, così non può tornarti indietro.",
        "Il doppio taglio: quando l'avversario apre una catena lunga, prendi tutti i quadrati tranne gli ultimi due e lasciali con una sola linea in mezzo. L'avversario li prende, ma poi deve aprire la catena successiva per te.",
        "La regola delle catene lunghe per due giocatori: su tutte e tre le griglie di qui (numero pari di puntini) chi ha mosso per primo vuole un numero pari di catene lunghe (da 3 quadrati in su), l'altro un numero dispari. Battiti per ottenerlo finché ci sono linee sicure.",
        "Tenere il controllo con i cicli costa caro: quattro quadrati invece di due.",
        "Sei bloccato? Premi Insegnami e Hops ti mostra una buona linea e ti spiega perché, tipo «Questa linea non regala niente».",
        "Per giocare online con gli amici apri la scheda Online, scegli Sfida un amico, seleziona 2, 3 o 4 giocatori e manda il link. Le partite online usano la griglia 5×5, con 30 secondi per ogni linea.",
      ],
      faq: [
        ["Come si gioca a Punti e quadrati?", "Si parte da una griglia di puntini. A turno ogni giocatore traccia una linea tra due puntini vicini. Chi traccia il quarto lato di un quadrato lo conquista e gioca ancora. Quando tutti i quadrati sono presi, vince chi ne ha di più."],
        ["Se completo un quadrato gioco ancora?", "Sì. Chiudere un quadrato (o due insieme) ti obbliga a tracciare un'altra linea. Il turno finisce con la prima linea che non chiude nessun quadrato."],
        ["Qual è la migliore strategia a Punti e quadrati?", "Non regalare i terzi lati finché puoi evitarlo. Quando ogni linea regala dei quadrati, regala per prime le catene più corte e conquista il controllo di quelle lunghe: prendi tutti i quadrati tranne due di ogni catena che apre l'avversario e restituisci gli ultimi due, così sarà lui ad aprire la catena successiva."],
        ["Che cos'è la regola delle catene lunghe?", "È una regola per due giocatori che ti dice chi si prenderà le catene lunghe. Su una griglia con un numero pari di puntini, come tutte e tre qui, il primo giocatore vuole un numero pari di catene lunghe (da 3 quadrati in su) e il secondo un numero dispari."],
        ["Che cos'è il doppio taglio a Punti e quadrati?", "Quando prendi tutti i quadrati di una catena tranne gli ultimi due e li lasci con una linea in mezzo, l'avversario può prenderli entrambi con una sola linea: questo è il doppio taglio. Poi deve muovere di nuovo, di solito aprendo un'altra catena per te."],
        ["Come si chiama Punti e quadrati in altre lingue?", "In spagnolo si dice Timbiriche (o puntos y cajas), in portoghese Jogo dos Pontinhos, in turco Kutu Kapmaca, in francese Pipopipette e in tedesco Käsekästchen. Il matematico francese Édouard Lucas descrisse il gioco per la prima volta nel 1889."],
        ["Quanto è bravo Hops?", "Facile gioca senza pensarci troppo e a volte regala dei quadrati. Medio prende ogni quadrato gratis ed evita i terzi lati. Difficile conta catene e cicli, si batte per il controllo con la regola delle catene lunghe e ti fa il doppio taglio nel finale."],
        ["Posso giocare a Punti e quadrati online con gli amici?", "Sì. Scegli Online, poi Sfida un amico, seleziona 2, 3 o 4 giocatori e manda il link. Hops e i suoi amici occupano i posti vuoti. Con Partita veloce trovi invece un altro giocatore. Non serve un account."],
        ["Punti e quadrati è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare niente e senza account. La partita viene salvata se esci a metà."],
      ],
    },
    cribbage: {
      intro:
        "Gioca a cribbage online gratis contro Hops, con un vero tabellone per i punti sul lago. Scarta due carte nel crib, segna quindici, coppie e scale fino a 31, poi conta la mano con la carta di partenza: primo a 121 vince.",
      howTo: [
        "Tu e Hops ricevete 6 carte a testa. Scegline 2 da scartare nel crib, una mano in più che appartiene a chi ha dato le carte. Il mazziere cambia a ogni mano.",
        "Si scopre una carta dal mazzo: la carta di partenza. Vale come quinta carta per entrambe le mani e per il crib. Se è un Fante, il mazziere segna 2 punti.",
        "Fase di gioco: a turno si posa una carta e si somma il totale. Fai 15 o 31 per 2 punti, una coppia per 2, un tris per 6, un poker per 12 e una scala di almeno tre carte per 1 punto a carta. Il totale non può superare 31.",
        "Poi si contano le mani e il crib, ciascuno con la carta di partenza: ogni gruppo che somma 15 vale 2 punti, ogni coppia 2, ogni scala 1 punto a carta. Il primo a 121 vince subito.",
      ],
      tips: [
        "Nel tuo crib scarta carte che lavorano insieme, come un 5 o due carte che fanno 15. Nel crib di Hops scegli carte distanti tra loro.",
        "Se sei alle prime armi premi Insegnami: Hops ti suggerisce le carte migliori da scartare e da giocare, e ti spiega perché.",
      ],
      faq: [
        ["Come si gioca a cribbage?", "Due giocatori ricevono 6 carte a testa e ne scartano 2 nel crib del mazziere, poi si scopre una carta di partenza. A turno si posano le carte senza superare 31, segnando punti per quindici, coppie, scale e ultima carta. Poi si contano le mani e il crib. I punti si segnano sul tabellone e il primo a 121 vince."],
        ["Il cribbage online è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account. Puoi sfidare Hops con tre livelli di difficoltà o giocare online contro un amico."],
      ],
    },
    burraco: {
      intro:
        "Gioca gratis a Burraco contro Hops: il gioco di carte italiano in stile ramino per due, con due mazzi e quattro jolly. Cala scale e tris, forma un burraco di sette carte, prendi il pozzetto e chiudi per primo. Scegli una partita veloce a 1005 o completa a 2005 e tocca Insegnami se vuoi che Hops ti mostri la mossa migliore. Gioca uno contro uno, in coppia (due contro due, con Hops, Pip e Shelly agli altri posti) oppure online con amici e altri giocatori.",
      howTo: [
        "Ogni giocatore riceve 13 carte. Due mazzetti da 11 carte, i pozzetti, aspettano sul tavolo. Una carta apre gli scarti e il resto è il mazzo.",
        "Al tuo turno pesca una carta dal mazzo, oppure prendi tutti gli scarti se la carta in cima entra in una combinazione (va usata subito).",
        "Cala combinazioni: 3 o più carte dello stesso valore, oppure dello stesso seme in scala (l'asso può essere basso o alto). Jolly e 2 sono matte, ma una sola per combinazione.",
        "Una combinazione di 7 o più carte è un burraco: +200 punti senza matta (pulito), +100 con la matta (sporco). Puoi attaccare carte alle tue combinazioni quando vuoi.",
        "Chiudi il turno con uno scarto. Se svuoti la mano la prima volta, prendi il pozzetto. Per chiudere davvero serve un burraco sul tavolo: prendi +100 e la mano viene contata. Vince chi arriva per primo all'obiettivo.",
      ],
      tips: [
        "Prendi gli scarti quando sono tanti o quando la carta in cima allunga una combinazione: tutte quelle carte sono materiale e punti in più.",
        "Punta presto a un burraco pulito: vale il doppio di uno sporco, quindi tieni jolly e 2 per i buchi che non puoi riempire in altro modo.",
        "Non scartare carte che si attaccano a una combinazione sul tavolo, e non buttare una matta se non sei costretto: Hops si prende il mazzetto.",
        "Guarda cosa prende e cosa scarta Hops. Se continua a prendere gli scarti, seppellisci le carte che si legano alle sue combinazioni.",
        "Prendi presto il pozzetto. Se la mano finisce senza, perdi 100 punti.",
        "Le carte rimaste in mano contano contro di te: cala quelle alte (assi, jolly) prima che la mano finisca.",
        "Stai imparando? Tocca Insegnami: Hops ti dice se pescare o prendere gli scarti, cosa calare e cosa scartare, con il motivo in una riga. Le partite con aiuto sono allenamento e non contano come vittorie.",
      ],
      faq: [
        ["Come si gioca a Burraco?", "Due giocatori ricevono 13 carte da due mazzi più quattro jolly. A ogni turno peschi (o prendi gli scarti), cali scale e tris e scarti. Le combinazioni di 7 carte sono burraco e danno grossi bonus. Prendi il pozzetto quando finisci le carte e chiudi con un burraco sul tavolo. Ogni mano viene contata e vince chi arriva per primo all'obiettivo."],
        ["Che cos'è un burraco?", "Una combinazione di sette o più carte. Il burraco pulito non ha matte e vale +200; quello sporco usa un jolly o un 2 come sostituto e vale +100. Le carte si contano a parte."],
        ["Che cos'è il pozzetto?", "Un mazzetto separato di 11 carte per ogni parte. Quando svuoti la mano (calando o scartando) prendi il pozzetto e continui. Se finisci la mano senza averlo preso, perdi 100 punti."],
        ["Posso prendere gli scarti quando voglio?", "Al momento di pescare, se la carta in cima si può calare subito: attaccata a una tua combinazione o insieme a due carte della tua mano. Prendi tutto il mazzetto e devi usare quella carta prima di finire il turno."],
        ["Come si contano i punti a Burraco?", "Ogni carta calata vale il suo valore: asso 15, 2 20, jolly 30, dall'8 al re 10, dal 3 al 7 cinque. Si sommano i bonus burraco (+200 pulito, +100 sporco), +100 per la chiusura, e si tolgono le carte rimaste in mano e 100 se non hai mai preso il pozzetto."],
        ["Si può giocare a burraco in coppia o online?", "Sì. Scegli Coppie (2 contro 2) per la partita a quattro: tu e Hops contro Pip e Shelly, 11 carte a testa, combinazioni comuni e un pozzetto per coppia. Premi Online per giocare con un amico o con un altro giocatore, a un tavolo da due o da quattro; Hops occupa i posti vuoti."],
      ],
    },
    scopa: {
      "intro": "Gioca a Scopa gratis online contro Hops: il classico gioco di carte italiano per due giocatori, oppure in quattro a coppie (2 contro 2). Se cerchi come si gioca a scopa o le regole della scopa, qui trovi tutto: si gioca con il mazzo italiano da 40 carte, una carta per turno, prendendo le carte del tavolo dello stesso valore o che sommate fanno il valore della tua, e si spazza il tavolo per fare scopa. Si segnano punti per le carte, i denari, il settebello e la primiera, e vince chi arriva a 11. Scegli Facile, Medio o Difficile, premi Insegnami per un suggerimento o apri un tavolo online con un amico.",
      "howTo": [
        "Il mazzo italiano ha 40 carte in quattro semi (denari, coppe, spade, bastoni): Asso, dal 2 al 7, Fante (8), Cavallo (9) e Re (10). Ogni giocatore riceve 3 carte e 4 vengono scoperte sul tavolo.",
        "A ogni turno giochi una carta. Se sul tavolo c'è una carta dello stesso valore, devi prenderla (una sola, se ce ne sono più di una).",
        "Altrimenti prendi un gruppo di carte del tavolo che sommate fanno il valore della tua (scegli tu quali), per esempio un 3 e un 4 con un 7. Se non puoi prendere nulla, la tua carta resta sul tavolo.",
        "Se prendi tutte le carte del tavolo, fai scopa e segni un punto (non con l'ultima carta della smazzata). Quando le mani sono finite, si danno altre 3 carte a testa fino a esaurire il mazzo; chi ha preso per ultimo prende anche le carte rimaste sul tavolo.",
        "A ogni smazzata si segna un punto per le carte, uno per i denari, uno per il settebello e uno per la primiera, più uno per ogni scopa. Vince chi arriva per primo a 11."
      ],
      "tips": [
        "Prendi il sette di denari ogni volta che puoi: è un punto da solo, e i sette contano molto anche per la primiera.",
        "Non lasciare sul tavolo un totale di 10 o meno: una sola carta del valore giusto può spazzarlo e fare scopa.",
        "Posa carte di poco valore che non siano denari e tieni sette, sei e denari per prendere.",
        "Se puoi prendere in due modi, scegli il gruppo con più denari e più sette, non quello con più carte.",
        "Conta i sette e i denari usciti: decidono la primiera e il punto dei denari.",
        "Stai imparando? Premi Insegnami: Hops ti mostra la presa migliore e te la spiega. Le partite con aiuto sono allenamento e non contano come vittorie."
      ],
      "faq": [
        [
          "Come si gioca a Scopa?",
          "Ogni giocatore ha 3 carte e 4 sono scoperte sul tavolo. Giochi una carta e prendi una carta del tavolo dello stesso valore, oppure carte che sommate fanno il suo valore; se non puoi, la carta resta sul tavolo. Liberare il tavolo è una scopa. I punti vanno a chi ha più carte, più denari, il settebello, la primiera e le scope; vince chi arriva a 11."
        ],
        [
          "Quante carte si danno a Scopa?",
          "3 a testa, dal mazzo italiano da 40 carte, con 4 carte scoperte sul tavolo. Quando le mani sono finite se ne danno altre 3 a testa, finché il mazzo non finisce."
        ],
        [
          "Che cos'è una scopa?",
          "Prendere tutte le carte del tavolo in una sola mossa. Vale un punto, tranne con l'ultima carta della smazzata."
        ],
        [
          "Che cos'è la primiera?",
          "Un punto per il miglior insieme di quattro carte, una per seme: 7 = 21, 6 = 18, Asso = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 e figure = 10. Per giocarti la primiera ti serve una carta di ogni seme."
        ],
        [
          "Si può giocare a Scopa in 4?",
          "Sì: a coppie, 2 contro 2, con il compagno seduto di fronte a te. I compagni mettono insieme carte e punti."
        ]
      ]
    },
    tressette: {
      "intro": "Gioca gratis a Tressette online contro Hops: il classico italiano di prese senza briscola, per due giocatori o in quattro a coppie (2 contro 2). Ognuno ha 10 carte del mazzo italiano da 40, vince la presa la carta più alta del seme di mano e il Tre batte perfino l'Asso. In due peschi dal mazzo dopo ogni presa; quando è finito, e sempre in quattro, devi rispondere al seme. Fai prese piene di Assi, Tre e Due, tieni una carta sicura per l'ultima presa e arriva a 21 punti (o a 11 nella partita breve). Scegli Facile, Medio o Difficile, premi Insegnami per un suggerimento oppure apri un tavolo online con un amico.",
      "howTo": [
        "Il mazzo italiano ha 40 carte in quattro semi (denari, coppe, spade, bastoni): Asso, dal 2 al 7, Fante, Cavallo e Re. Ogni giocatore riceve 10 carte; in due le altre 20 formano il mazzo.",
        "Giochi una carta a turno e vince la presa la carta più alta del seme di mano. L'ordine è 3, 2, Asso, Re, Cavallo, Fante, 7, 6, 5, 4. Non ci sono briscole: una carta di un altro seme non vince mai.",
        "Chi vince la presa prende le carte, pesca per primo dal mazzo (in due) e apre la presa successiva. Finché c'è il mazzo puoi giocare qualsiasi carta; quando è finito, e sempre in quattro, se puoi devi rispondere al seme.",
        "I punti si contano in terzi: Asso = 1 punto; 3, 2, Re, Cavallo e Fante = ⅓ ciascuno; l'ultima presa = 1 punto. A fine smazzata ogni squadra butta la frazione, quindi una smazzata vale 11 punti in tutto.",
        "Si gioca smazzata dopo smazzata finché una squadra arriva a 21 punti (11 nella partita breve). In quattro si gioca 2 contro 2: i compagni siedono uno di fronte all'altro e sommano i punti."
      ],
      "tips": [
        "Non aprire con un Asso finché il 3 e il 2 di quel seme sono ancora in gioco: lo batterebbero. Giocalo quando è la carta più alta rimasta.",
        "Tieni una carta sicura per l'ultima presa: vale un punto intero.",
        "Il tuo compagno sta vincendo la presa? Aggiungi una carta di punti (un Asso, un 3, un 2 o una figura) e non sprecare una carta forte su una presa che è già vostra.",
        "Quando non puoi vincere una presa, scarta la carta più debole e conserva 3, 2 e Assi per dopo.",
        "Stai imparando? Premi Insegnami: Hops ti mostra la carta migliore e te la spiega. Le partite con aiuto sono allenamento e non contano come vittorie."
      ],
      "faq": [
        [
          "Come si gioca a Tressette?",
          "Ogni giocatore ha 10 carte del mazzo italiano da 40. Giochi una carta a turno e vince la presa la carta più alta del seme di mano (3, 2, Asso, Re, Cavallo, Fante, 7, 6, 5, 4). L'Asso vale 1 punto, i 3, i 2 e le figure ⅓ ciascuno, l'ultima presa 1 punto. Vince chi arriva per primo a 21."
        ],
        [
          "A Tressette il Tre batte davvero l'Asso?",
          "Sì. L'ordine è 3, 2, Asso, Re, Cavallo, Fante, 7, 6, 5, 4: il Tre è la carta più forte e l'Asso è solo terzo, anche se è quello che vale un punto intero."
        ],
        [
          "A Tressette bisogna rispondere al seme?",
          "Sì, ma solo quando il mazzo è finito. In due puoi giocare qualsiasi carta finché ci sono carte nel mazzo; in quattro il mazzo non c'è, quindi devi rispondere al seme fin dalla prima presa."
        ],
        [
          "Quanti punti vale una smazzata di Tressette?",
          "11: i quattro Assi (4), venti carte da ⅓ (6⅔) e l'ultima presa (1) fanno 11⅔, e ogni squadra butta la sua frazione. La partita si gioca a 21, oppure a 11 nella partita breve."
        ],
        [
          "Si può giocare a Tressette in 4?",
          "Sì: 2 contro 2 a coppie, con il compagno seduto di fronte a te. Ognuno ha 10 carte e non c'è il mazzo, quindi devi rispondere al seme ogni volta."
        ]
      ]
    },
    wordquad: {
      "intro": "Il gioco indovina la parola, ma con quattro parole insieme. Gioca gratis online a Indovina 4 parole: quattro parole nascoste di 5 lettere insieme, una sola tastiera e 9 tentativi. Ogni parola che scrivi finisce su tutte e quattro le griglie e ognuna la colora secondo la sua soluzione, così un buon tentativo può accendere più parole alla volta. Passa a 8 parole per la grande sfida con 13 tentativi, torna ogni giorno per l'enigma del giorno (le stesse quattro parole per tutti) e premi Insegnami quando sei bloccato: Hops sceglie la griglia più vicina alla soluzione e ti mostra una parola che va bene.",
      "howTo": [
        "Scrivi una qualsiasi parola vera di 5 lettere e premi Invio. Va su tutte e quattro le griglie nello stesso momento.",
        "Ogni griglia colora il tentativo secondo la sua parola nascosta: verde = lettera giusta al posto giusto, giallo (con un puntino) = in quella parola ma in un altro posto, scuro = non c'è in quella parola.",
        "Una griglia è risolta quando scrivi la sua parola: lì si ferma, mentre le altre griglie vanno avanti.",
        "Risolvile tutte e quattro entro 9 tentativi per vincere. Nella modalità 8 parole hai 13 tentativi per otto griglie.",
        "La tastiera mostra una piccola macchia per ogni griglia, così vedi con un'occhiata cosa ha fatto ogni lettera su ogni griglia."
      ],
      "tips": [
        "Apri con due o tre parole che usano lettere comuni diverse, come SPORT, CLIMA e FUNGE: insieme provano quindici lettere su ogni griglia.",
        "Dopo le aperture, chiudi la griglia con meno parole possibili rimaste, poi usa quello che hai scoperto lì sulle altre.",
        "Non sprecare gli ultimi tentativi su griglie che non puoi ancora risolvere: punta ogni parola su una griglia dove può essere la soluzione.",
        "Guarda le macchie sulla tastiera: una lettera scura su tre griglie e verde su una ti dice esattamente dove va.",
        "Stai imparando? Premi Insegnami: Hops ti dice su quale griglia lavorare e una parola che rispetta tutti gli indizi. Anche le partite con l'aiuto contano come vittorie."
      ],
      "faq": [
        [
          "Come si gioca a Indovina 4 parole?",
          "Scrivi una parola di 5 lettere e premi Invio. Il tentativo compare su tutte e quattro le griglie e ognuna lo colora per la sua parola nascosta. Trova tutte e quattro le parole in 9 tentativi per vincere."
        ],
        [
          "Quanti tentativi hai?",
          "9 tentativi per quattro parole e 13 tentativi per otto parole. Una griglia si ferma appena la risolvi."
        ],
        [
          "C'è un enigma del giorno?",
          "Sì. La modalità Ogni giorno ha quattro parole, le stesse per tutti quelli che giocano nella tua lingua, con una serie di giorni su GameLake."
        ],
        [
          "Cosa mostra la tastiera?",
          "Ogni tasto ha una piccola macchia per griglia: verde, gialla o scura secondo cosa ha fatto quella lettera su quella griglia, e una macchia vuota quando la griglia è risolta."
        ],
        [
          "È come Quordle e Octordle?",
          "L'idea è la stessa: risolvere più parole di 5 lettere insieme con tentativi condivisi, ma con le liste di parole di GameLake in 8 lingue e un enigma del giorno gratis."
        ]
      ]
    },
    flags: {
      "intro": "Gioca gratis online al Quiz bandiere: indovina la bandiera, cioè il paese a cui appartiene, e sali di livello in livello. Facile usa le bandiere dei paesi più conosciuti con 4 scelte, Medio tutte le bandiere del mondo (194 paesi) con risposte sbagliate dello stesso continente che si somigliano, e Difficile ti chiede di scrivere il nome. Poi prova il paese del giorno: indovinalo dalla sua sagoma in 6 tentativi, con distanza, direzione e quanto sei vicino dopo ogni tentativo.",
      "howTo": [
        "Scegli Facile, Medio o Difficile. Compare una bandiera e tu scegli (o scrivi) il paese a cui appartiene.",
        "Ogni livello ha 10 bandiere: indovinane 8 per superarlo e sbloccare il successivo, con bandiere meno conosciute man mano che avanzi. Dopo tre errori il livello finisce.",
        "A Medio le risposte sbagliate sono dello stesso continente, quindi le bandiere si somigliano di più.",
        "Nella sfida del giorno scrivi un paese qualsiasi per indovinare la sagoma di oggi. Ogni tentativo ti mostra a quanti km si trova la risposta, una freccia che punta verso di lei e una percentuale di vicinanza (100% = trovato).",
        "Insegnami: nel quiz Hops ti dice il continente e toglie due risposte sbagliate; nella sfida del giorno ti dà il continente, poi la prima lettera, poi la bandiera."
      ],
      "tips": [
        "Impara le bandiere per famiglie: le croci nordiche, il rosso, bianco, nero e verde panarabo, il verde, giallo e rosso panafricano, il bianco, blu e rosso panslavo.",
        "Guarda i dettagli che distinguono le gemelle: Ciad e Romania sono quasi identiche, ma Andorra e Moldavia aggiungono uno stemma al centro.",
        "Nella sfida del giorno parti da un paese grande e centrale per avere subito una direzione, poi segui la freccia.",
        "Una vicinanza sopra il 90% indica un paese confinante: pensa ai vicini del paese che hai provato.",
        "Gioca ogni giorno: il paese è lo stesso per tutti e la tua serie cresce."
      ],
      "faq": [
        [
          "Come si gioca al Quiz bandiere?",
          "Compare una bandiera e scegli tra 4 risposte il paese a cui appartiene (a Difficile lo scrivi). Ogni livello ha 10 bandiere; indovinane 8 per superarlo e sbloccare il livello successivo."
        ],
        [
          "Quante bandiere ci sono?",
          "Le bandiere di 194 paesi, dai più grandi ai più piccoli. Facile usa circa 130 dei paesi più grandi e conosciuti."
        ],
        [
          "Cos'è il paese del giorno?",
          "Un paese da indovinare dalla sua sagoma in 6 tentativi. Dopo ogni tentativo vedi la distanza in km, la direzione e quanto sei vicino. Ogni giorno il paese è lo stesso per tutti."
        ],
        [
          "Devo scrivere i nomi in inglese?",
          "No: scrivili in italiano. Funzionano anche le forme brevi più comuni come USA o UK, e mentre scrivi l'elenco ti suggerisce i nomi."
        ],
        [
          "È come Worldle?",
          "La sfida del giorno funziona allo stesso modo (una sagoma, distanza e direzione), mentre il quiz sulle bandiere del mondo è una modalità a parte con tre livelli."
        ]
      ]
    },
    mapquiz: {
      "intro": "Gioca gratis al quiz di geografia online: appare il nome di uno stato e tu lo tocchi sulla cartina. Impara gli stati del mondo intero o di una regione (Europa, Africa, Asia, Medio Oriente, America del Nord, Centrale e del Sud, Oceania) livello dopo livello, prima i paesi grandi e poi quelli piccoli. In Difficile si illumina uno stato e devi scriverne il nome, mentre la sfida del giorno dà a tutti gli stessi 10 stati sulla cartina del mondo.",
      "howTo": [
        "Scegli una cartina in alto: il Mondo o una regione come l’Europa o l’Africa.",
        "Sopra la cartina appare il nome di uno stato: toccalo. Hai 3 tocchi per ogni stato e, se sbagli, vedi quale stato hai toccato.",
        "Ogni livello ha 10 stati: trovane 8 per superarlo e sbloccare il successivo. I primi livelli usano gli stati più grandi, quelli dopo i più piccoli.",
        "Fai zoom con due dita, con la rotellina del mouse o con i pulsanti + e −, e trascina per spostarti. Gli stati più piccoli hanno un cerchio che puoi toccare.",
        "Difficile: si illumina uno stato e ne scrivi il nome, con i suggerimenti mentre digiti. Insegnami disegna un cerchio intorno alla zona dove si trova lo stato (in Difficile ti dà la prima lettera)."
      ],
      "tips": [
        "Impara una regione partendo dagli stati grandi, poi sistema quelli piccoli in mezzo: la Slovenia sta tra Italia, Austria e Croazia; Ruanda e Burundi stanno tra Uganda, Tanzania e Repubblica Democratica del Congo.",
        "Usa coste e mari come punti di riferimento: quali stati si affacciano sul Baltico, sul Mar Rosso o sui Caraibi si ricorda più facilmente dei confini di terra.",
        "Quando sbagli, leggi il nome dello stato che hai toccato: ti dice da che parte cercare.",
        "Fai zoom prima di toccare uno stato piccolo, così lo prendi al primo colpo.",
        "Gioca la sfida del giorno ogni giorno: 10 stati da tutto il mondo, uguali per tutti."
      ],
      "faq": [
        [
          "Come si gioca al quiz di geografia?",
          "Appare il nome di uno stato e tu lo tocchi sulla cartina. Hai 3 tocchi per stato; trova 8 dei 10 stati di un livello per superarlo."
        ],
        [
          "Quali cartine ci sono?",
          "Il Mondo, l’Europa, l’Africa, l’Asia, il Medio Oriente, l’America del Nord, l’America Centrale e i Caraibi, l’America del Sud e l’Oceania."
        ],
        [
          "Come tocco uno stato piccolissimo?",
          "Fai zoom con due dita, con la rotellina del mouse o con il pulsante +. Gli stati minuscoli come Malta, Monaco o le isole del Pacifico hanno anche un cerchio che puoi toccare."
        ],
        [
          "Cos’è la modalità Difficile?",
          "Sulla cartina si illumina uno stato e tu ne scrivi il nome in italiano. Mentre digiti compaiono i suggerimenti."
        ],
        [
          "C’è una sfida del giorno?",
          "Sì: 10 stati sulla cartina del mondo, gli stessi per tutti ogni giorno. Condividi il punteggio e torna domani per altri 10."
        ]
      ]
    },
    briscola: {
      "intro": "Gioca a Briscola gratis online contro Hops: il classico gioco di carte italiano per due giocatori, oppure in quattro a coppie (2 contro 2). Se cerchi le regole della briscola o come si gioca a briscola, qui trovi tutto: si gioca con il mazzo da 40 carte italiane, una carta per turno, si vincono le mani con la carta più alta del seme di mano o con una briscola e si cercano i carichi, Asso e Tre. Vince chi arriva a 61 punti su 120. Scegli Facile, Medio o Difficile, premi Insegnami per un suggerimento o apri un tavolo online con un amico.",
      "howTo": [
        "Il mazzo italiano ha 40 carte in quattro semi (denari, coppe, spade, bastoni): Asso, dal 2 al 7, Fante, Cavallo e Re. Ogni giocatore riceve 3 carte e una carta viene scoperta sotto il mazzo: il suo seme è la briscola.",
        "Comincia il giocatore a destra di chi ha dato le carte (contro Hops giochi per primo tu). Ognuno gioca una carta per mano e non sei obbligato a rispondere al seme.",
        "Vince la mano la carta più alta del seme di mano, a meno che non sia stata giocata una briscola: in quel caso vince la briscola più alta. L'ordine è Asso, 3, Re, Cavallo, Fante, 7, 6, 5, 4, 2.",
        "Chi vince prende le carte, pesca per primo e apre la mano successiva. Alla fine chi pesca per ultimo prende la briscola scoperta.",
        "Punti: Asso 11, Tre 10, Re 4, Cavallo 3, Fante 2, le lisce 0 (120 in tutto). Con 61 o più vinci; 60 a 60 è pareggio."
      ],
      "tips": [
        "Apri con una liscia: gioca una carta senza punti e tieni briscole, Assi e Tre per dopo.",
        "Prendi con una briscola bassa quando sul tavolo c'è un Asso o un Tre, non per pochi punti.",
        "Non sprecare una briscola su una mano da 0 punti: lascia andare una carta di poco valore.",
        "Conta i carichi: quando Assi e Tre sono usciti tutti, i tuoi Re diventano le carte migliori rimaste.",
        "A coppie, dai al compagno una carta con punti quando sta già vincendo la mano.",
        "A mazzo finito tutto è scoperto: conta le carte rimaste e gioca con attenzione le ultime tre mani.",
        "Stai imparando? Premi Insegnami: Hops ti mostra quale carta giocare e perché. Le partite con aiuto sono allenamento e non contano come vittorie."
      ],
      "faq": [
        [
          "Come si gioca a Briscola?",
          "Ogni giocatore riceve 3 carte e si scopre la briscola. Si gioca a turno una carta; vince la mano la carta più alta del seme di mano, a meno che qualcuno non giochi una briscola. Chi vince prende le carte, pesca e apre la mano dopo. Alla fine vince chi ha 61 o più dei 120 punti."
        ],
        [
          "Quante carte si danno a Briscola?",
          "3 a testa, dal mazzo italiano da 40 carte. Dopo ogni mano si pesca per tornare a 3 carte, finché il mazzo non finisce."
        ],
        [
          "Qual è il valore delle carte a Briscola?",
          "Asso 11, Tre 10, Re 4, Cavallo 3, Fante 2. Le altre carte (2, 4, 5, 6, 7), dette lisce, valgono zero. In tutto ci sono 120 punti."
        ],
        [
          "Si può giocare a Briscola in 4?",
          "Sì: a coppie, 2 contro 2, con il compagno seduto di fronte a te. Tu e il tuo compagno sommate i vostri punti."
        ],
        [
          "Che cos'è la briscola?",
          "È il seme di maggioranza: lo decide la carta scoperta sotto il mazzo. Qualsiasi briscola batte una carta di un altro seme."
        ]
      ]
    },
    machiavelli: {
        "intro": "Regole di Machiavelli e partita gratis online contro Hops: il rummy all'italiana per due-quattro giocatori, in cui il tavolo è in comune e puoi smontarlo e rimontarlo. Se ti chiedi come si gioca a Machiavelli, è semplice: a ogni turno cala almeno una carta dalla tua mano, spezza le scale, prendi carte dai tris e sostituisci i jolly, purché a fine turno ogni combinazione sia valida. Non puoi giocare? Pesca una carta. Vince chi finisce per primo le carte in mano.",
        "howTo": [
              "Quante carte si danno a Machiavelli? 13 a testa, usando due mazzi più quattro jolly (108 carte in tutto). Le carte rimaste formano il mazzo da cui pescare e all'inizio il tavolo è vuoto.",
              "Al tuo turno puoi riorganizzare tutte le combinazioni sul tavolo: spezzare le scale, unirle, spostare carte da una combinazione all'altra e aggiungere carte dalla tua mano.",
              "Quando hai finito, ogni combinazione deve essere valida: un tris o un poker (3 o 4 carte dello stesso valore, di semi diversi) oppure una scala di 3 o più carte consecutive dello stesso seme. L'Asso vale come carta bassa o alta, ma mai entrambe (Q-K-A va bene, K-A-2 no). Un solo jolly per combinazione.",
              "Devi calare almeno una carta dalla tua mano e non puoi far sparire dal tavolo nessuna carta. Se non puoi (o non vuoi), pesca una carta e il turno passa.",
              "Vince chi resta per primo senza carte in mano. Se il mazzo finisce e nessuno può giocare, vince chi ha meno punti in mano."
        ],
        "tips": [
              "Cerca prima di tutto di giocare una carta alla volta: aggiungere una sola carta a una combinazione è la mossa più sicura.",
              "Spezza una scala lunga (7 o più carte) in due per liberare una carta centrale e usarla in un tris tuo.",
              "Prendi una carta da un poker, oppure dalla estremità di una scala di quattro o più carte, per formare una nuova combinazione con due carte della tua mano.",
              "Tieni un jolly per la mossa che ti fa chiudere: il jolly ti permette anche di togliere una carta dal tavolo.",
              "Sostituisci un jolly in una combinazione con la carta vera, poi usa il jolly da un'altra parte.",
              "Quando un avversario ha poche carte in mano, cala subito quelle che si incastrano nel tavolo: se aspetti, ti passa davanti e chiude per primo.",
              "Stai imparando? Premi Insegnami: Hops ti mostra la prossima carta da giocare e dove metterla. Le partite con aiuto sono allenamento e non contano come vittorie."
        ],
        "faq": [
              [
                    "Come si gioca a Machiavelli?",
                    "Ogni giocatore riceve 13 carte da due mazzi più quattro jolly. Al tuo turno puoi riorganizzare tutto il tavolo, purché a fine turno ogni combinazione sia valida e tu abbia calato almeno una carta dalla tua mano. Se non puoi, peschi una carta. Vince il primo che resta senza carte in mano."
              ],
              [
                    "Quante carte si danno a Machiavelli?",
                    "13 carte a ciascun giocatore, da un mazzo di 108 carte (due mazzi e quattro jolly). Le carte rimaste formano il mazzo da cui pescare."
              ],
              [
                    "Posso prendere carte dalle altre combinazioni?",
                    "Sì. Puoi spostare qualsiasi carta da una combinazione all'altra, spezzare le scale e unire le combinazioni, purché a fine turno ogni combinazione sia valida."
              ],
              [
                    "A cosa serve il jolly?",
                    "Sostituisce qualsiasi carta, ma uno solo per combinazione. Se hai in mano la carta vera, puoi metterla al posto del jolly e usare il jolly da un'altra parte."
              ],
              [
                    "Che succede se nessuno può giocare?",
                    "Quando il mazzo è finito e tutti sono costretti a passare, vince chi ha meno punti in mano (Asso 11, 10 e figure 10, jolly 25, le altre carte il loro valore)."
              ]
        ]
  },
    crazyeights: {
      intro:
        "Gioca a Crazy Eights gratis online, il classico gioco di carte per tutti: rispondi con lo stesso seme o lo stesso numero della carta in cima, gioca un 8 jolly per cambiare seme e resta per primo senza carte. Scegli le regole classiche, quelle Azione con pesca due, salta turno e cambio giro, oppure le versioni tedesca e polacca, Mau Mau e Makao. Sfida Hops e i suoi amici a Facile, Medio o Difficile, o fino a tre amici online.",
      howTo: [
        "Ognuno riceve 7 carte (6 a Mau Mau, 5 a Makao) e una carta apre la pila degli scarti.",
        "Al tuo turno gioca una carta dello stesso seme o numero di quella in cima. Toccala, oppure tocca il mazzo per pescare se non puoi (o non vuoi) giocare.",
        "Se la carta pescata va bene puoi giocarla subito, altrimenti il turno finisce.",
        "I jolly cambiano il seme: l'8 in Classico e Azione, il fante a Mau Mau, l'asso a Makao. Scegli il seme dopo averlo giocato.",
        "Carte azione: in Azione 2 = pesca due, Q = salta, A = inverte il giro; a Mau Mau 7 = pesca due e 8 = salta; a Makao i 2, i 3 e i re di cuori e picche fanno pescare, il 4 fa stare fermi e il fante chiede un numero. Rispondi a una carta che fa pescare con un'altra per passare la penalità.",
        "Ti resta una carta? Tocca il pulsante dell'ultima carta (Mau! o Makao!) prima di giocare, o peschi di penalità. Vince chi gioca per primo l'ultima carta.",
      ],
      tips: [
        "Tieni il jolly per quando sei bloccato o stai per chiudere: è la tua via d'uscita.",
        "Cambia nel seme che hai di più, così avrai sempre mosse.",
        "Tieni da parte una carta che fa pescare: quando ti arriva un +2 potrai passarlo invece di pescare.",
        "Guarda quante carte hanno gli altri: colpisci chi ne ha una o due con un pesca due o un salta turno.",
        "Liberati presto delle carte alte: sono quelle che contano se un altro chiude.",
        "Stai imparando? Premi Insegnami: Hops ti mostra la carta da giocare e spiega perché. Le partite con aiuto sono allenamento e non contano come vittorie.",
      ],
      faq: [
        ["Come si gioca a Crazy Eights?", "Rispondi alla carta in cima agli scarti con lo stesso seme o lo stesso numero. Gli 8 sono jolly: li giochi su tutto e scegli il seme successivo. Se non puoi giocare, peschi. Vince chi resta per primo senza carte."],
        ["Crazy Eights è come Uno?", "Uno è un gioco di marca basato su Crazy Eights. Qui si gioca con un mazzo normale: scegli le regole Azione per avere pesca due, salta turno e cambio giro con lo stesso spirito."],
        ["Quali sono le regole di Mau Mau e Makao?", "Sono le versioni tedesca e polacca. A Mau Mau il fante è jolly, il 7 fa pescare 2 al prossimo e l'8 gli fa saltare il turno. A Makao i 2, i 3 e i re di cuori e picche fanno pescare, il 4 fa stare fermi, il fante chiede un numero e l'asso cambia seme."],
        ["Cosa succede se dimentico di dichiarare l'ultima carta?", "Peschi di penalità: 2 carte, o 5 a Makao. Tocca il pulsante prima di giocare la penultima carta."],
        ["Posso giocare con gli amici?", "Sì. Scegli Online, poi Sfida un amico e manda il link: fino a quattro persone a un tavolo, e gli amici di Hops occupano i posti liberi. Chi ospita sceglie le regole."],
        ["È gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account."],
      ],
    },
    scala40: {
      intro:
        "Gioca gratis a Scala 40 contro Hops: il ramino italiano per due-quattro giocatori con due mazzi e quattro jolly. Apri con 40 punti, attacca a qualsiasi combinazione sul tavolo, cambia i jolly con la carta vera e chiudi per primo. A 101 sei fuori, quindi ogni mano conta. Premi Insegnami per vedere la mossa migliore, o gioca online con gli amici.",
      howTo: [
        "Ogni giocatore riceve 13 carte da due mazzi più quattro jolly. Una carta avvia gli scarti.",
        "Al tuo turno pesca dal mazzo o prendi lo scarto in cima se puoi usarlo subito (per aprire, o in una combinazione se hai già aperto).",
        "La tua prima calata deve valere 40 punti o più in una volta: tris o poker dello stesso valore in semi diversi, oppure scale di 3+ carte di un seme. L'asso è basso o alto, mai entrambi (Q-K-A va, K-A-2 no). Asso 11 (1 in A-2-3), figure 10, il jolly vale la carta che sostituisce.",
        "Una volta aperto puoi attaccare carte a qualsiasi combinazione sul tavolo, anche degli avversari, calare nuove combinazioni e cambiare un jolly con la carta vera che sostituisce (il jolly resta a te).",
        "Finisci il turno con uno scarto. Svuota la mano per chiudere. Gli altri sommano le carte rimaste (asso 11, figure 10, jolly 25, 100 se non hanno mai aperto). A 101 sei fuori; vince l'ultimo rimasto.",
      ],
      tips: [
        "Conta i punti prima di aprire: 40 è più facile con un tris di carte alte (tre re fanno 30) più una scala.",
        "Non aprire troppo presto con 40 giusti: con più carte cali di più in un colpo e chiudi prima.",
        "Tieni i jolly per scale e tris che non riesci a completare: in mano costano 25.",
        "Prendi lo scarto quando ti permette di aprire o completa una combinazione; prenderlo solo per vedere non è consentito.",
        "Cambia un jolly dal tavolo appena hai la carta vera: ti dà un jolly.",
        "Butta presto le carte alte che non usi: assi e re in mano costano cari.",
        "Stai imparando? Premi Insegnami: Hops mostra se pescare o prendere lo scarto, con cosa aprire e cosa scartare. Le partite con aiuto sono allenamento e non contano come vittorie.",
      ],
      faq: [
        ["Come si gioca a Scala 40?", "Da due a quattro giocatori ricevono 13 carte da due mazzi più quattro jolly. Peschi o prendi lo scarto in cima, cali combinazioni (tris dello stesso valore in semi diversi, o scale di un seme) e scarti. La prima calata deve valere 40 punti. Chi svuota per primo la mano vince la mano; gli altri contano le carte rimaste, e chi arriva a 101 è fuori."],
        ["Perché si chiama Scala 40?", "Scala indica la sequenza e 40 sono i punti per aprire. È un classico ramino italiano."],
        ["Posso attaccare alle combinazioni degli avversari?", "Sì, dopo aver aperto puoi attaccare carte a qualsiasi combinazione sul tavolo, chiunque l'abbia calata."],
        ["Cosa fa un jolly?", "Sostituisce qualsiasi carta, uno per combinazione. Se hai la carta vera, puoi metterla e prenderti il jolly."],
        ["Come si conta una mano?", "Chi chiude fa 0. Gli altri sommano le carte rimaste: asso 11, 10 e figure 10, le altre al valore, jolly 25. Chi non ha mai aperto prende 100. A 101 sei fuori."],
      ],
    },
    pinochle: {
      intro:
        "Gioca a Pinochle online gratis: il classico gioco di carte americano a coppie con un mazzo da 48 carte. Tu e la tua compagna Shelly sfidate Hops e Pip: dichiara quanto pensate di fare, scegli la briscola, cala le combinazioni e vinci le prese. Scegli Facile, Medio o Difficile, impara giocando con Insegnami, oppure gioca online con altri amici.",
      howTo: [
        "48 carte: due di ognuna tra 9, J, Q, K, 10 e A in ogni seme, 12 per seme. L’ordine è A, 10, K, Q, J, 9. Il tuo compagno siede di fronte a te.",
        "Dichiara quanti punti farà la tua coppia con le combinazioni e le prese. Si parte da 250 e si sale di 10 in 10; chi passa non può più rilanciare.",
        "Chi ha fatto l’offerta più alta sceglie la briscola e tutti mostrano le proprie combinazioni, come una scala (150), assi in tutti i semi (100) o un pinochle, Q♠ J♦ (40).",
        "Rispondi al seme e batti la carta vincente se puoi. Se non hai il seme, devi giocare una briscola. Aggiudicarsi assi, dieci e re vale 10 punti ciascuno, l’ultima presa altri 10: raggiungi la tua offerta o la perdi. Vince la prima coppia a 1500.",
      ],
      tips: [
        "Conta prima di dichiarare: le tue combinazioni con il tuo seme migliore come briscola, circa 100-150 dalle prese e un po’ per le combinazioni del compagno.",
        "Gioca presto gli assi dei semi laterali, prima che gli avversari finiscano quel seme e li taglino con la briscola.",
      ],
      faq: [
        ["Come si gioca a Pinochle?", "Quattro giocatori in due coppie ricevono 12 carte ciascuno da un mazzo da 48. Si dichiara quanto farà la propria coppia, chi offre di più sceglie la briscola, tutti mostrano le combinazioni e poi si giocano 12 prese: rispondi al seme, batti la carta vincente se puoi, taglia con la briscola se non hai il seme. Assi, dieci e re nelle prese valgono 10 punti ciascuno. La coppia che ha dichiarato deve raggiungere l’offerta con combinazioni e punti, altrimenti la perde."],
        ["Il Pinochle è gratis?", "Sì. Gioca gratis nel browser da telefono, tablet o computer, senza scaricare nulla e senza account. La partita viene salvata se esci a metà."],
      ],
    },
  },
};

export default it;
