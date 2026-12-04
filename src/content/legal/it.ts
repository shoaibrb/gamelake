import type { LegalSet } from "./types";

const it: LegalSet = {
  updatedLabel: "Ultimo aggiornamento",
  about: {
    title: "Chi siamo",
    description: "GameLake è un sito di giochi gratis nel browser: {games} giochi da fare da soli, con gli amici online o sullo stesso dispositivo, in 12 lingue.",
    sections: [
      {
        heading: "Cos'è GameLake",
        body: [
          "GameLake è un sito di giochi gratis che funziona nel browser di telefono, tablet o computer. Ci sono {games} giochi, tutti fatti da noi, ognuno con il suo stile e i suoi suoni.",
          "Categorie: giochi di carte, da tavolo, rompicapo, di parole, arcade, io e idle, più giochi per coppie e per le feste.",
        ],
      },
      {
        heading: "Giocare insieme",
        body: [
          "{online} giochi si giocano online. Manda a un amico un link o un codice di sei lettere, pubblica una sfida aperta o giocate sullo stesso dispositivo. Se non arriva nessuno, il posto libero lo prende Hops.",
          "Con un account puoi aggiungere amici, vedere chi è online e chattare ai tavoli privati (13+).",
        ],
      },
      {
        heading: "Qualcosa di nuovo ogni giorno",
        body: [
          "{daily} giochi hanno una sfida del giorno, uguale per tutti quel giorno. Mantieni la serie, sali di livello, guadagna ricompense e scala le classifiche.",
        ],
      },
      {
        heading: "Dodici lingue",
        body: [
          "Inglese, spagnolo, portoghese, turco, francese, tedesco, polacco, italiano, olandese, svedese, giapponese e coreano. I giochi di parole usano vere liste di parole di ogni lingua: un cruciverba in italiano è davvero in italiano.",
        ],
      },
      {
        heading: "Onesto per scelta",
        body: [
          "Conta l'abilità. Rompicapo, mani di carte e livelli nascono solo dalle regole del gioco, mai da come hai giocato: niente è regolato per farti perdere. Bloccato? Tocca Hops per Insegnami: ti mostra la mossa successiva e il perché.",
          "La pubblicità non compare mai dentro un gioco né nella home page. Le guide e le pagine dei giochi possono mostrare annunci di Google intorno ai contenuti.",
        ],
      },
      {
        heading: "A modo tuo",
        body: [
          "Gioca come ospite senza compilare nulla. Un account chiede solo nome utente e password, niente email, e tiene i tuoi progressi su ogni dispositivo. Ogni gioco si può salvare per giocare offline.",
        ],
      },
      {
        heading: "Chi gestisce GameLake",
        id: "contact",
        body: [
          "GameLake è indipendente e crea i propri giochi. Idee, bug o domande: [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Note open source",
        body: [
          "Le liste di parole usano dati di wordfreq di Robyn Speer e collaboratori (CC BY-SA 4.0). L'analisi delle partite di Scacchi usa [Stockfish](https://stockfishchess.org) (GNU GPL v3; [licenza e sorgenti](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Informativa sulla privacy",
    description: "Cosa conserva GameLake sul tuo dispositivo e sui nostri server, perché e per quanto tempo, le tue scelte e i tuoi diritti, e come cancellarlo.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "In breve",
        body: [
          "GameLake raccoglie il meno possibile. Per giocare non devi darci il tuo nome né la tua email. Non vendiamo i tuoi dati e puoi eliminare il tuo account e i tuoi punteggi in qualsiasi momento. La pubblicità non compare mai dentro un gioco; le guide e le pagine dei giochi possono mostrare annunci di Google intorno ai contenuti, che usano i cookie solo con il tuo consenso dove la legge lo richiede.",
        ],
      },
      {
        heading: "Chi gestisce GameLake",
        body: ["GameLake (gamelake.com) è responsabile dei dati descritti qui. Contatto: hello@gamelake.com."],
      },
      {
        heading: "Cosa viene salvato sul tuo dispositivo",
        body: [
          "Per far funzionare i giochi, conserviamo alcune cose nella memoria locale del tuo browser: i progressi e le partite salvate, le impostazioni come l’audio, il tuo livello, gli XP e i premi che usi e, dopo aver finito una partita, una chiave di sessione casuale che collega questo dispositivo al tuo giocatore ospite o al tuo account.",
          "Finché una scheda è aperta, conserva anche un breve segnaposto dei dati più recenti ricevuti dal nostro database, così le pagine che apri dopo mostrano i tuoi punteggi e le tue impostazioni più recenti. Non contiene nulla su di te e viene cancellato quando chiudi la scheda.",
          "Tutto questo resta sul tuo dispositivo. Puoi rimuoverlo in qualsiasi momento cancellando i dati di questo sito nel browser.",
        ],
      },
      {
        heading: "Cosa viene salvato sui nostri server",
        body: [
          "Profilo del giocatore: un ID giocatore casuale, il tuo soprannome (uno casuale come «Ripple902» finché non lo cambi), il tuo livello, i premi che usi e i progressi di gioco, così da poterli ripristinare su un altro dispositivo. Conserviamo anche un paese approssimativo (un codice di due lettere fornito da Cloudflare, mai il tuo indirizzo IP né la tua città), mostrato al nostro team accanto al tuo profilo.",
          "Account (solo se ne crei uno): il tuo nome utente e una password protetta da hash. Non conserviamo mai la password in chiaro e un indirizzo email solo se lo aggiungi o entri con Google o Discord (vedi sotto). Se non riesci a entrare nel tuo account, il nostro team può creare un link monouso (vale una volta, per 24 ore) per scegliere una nuova password; non la vediamo mai. Teniamo nota delle modifiche fatte dal team a un account, come un punteggio corretto o una ricompensa regalata, finché l'account non viene eliminato. Alcuni giochi conservano anche una copia della tua partita salvata nel tuo account, così puoi continuare da un altro dispositivo (per ora: Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). Viene sostituita ogni volta che giochi e cancellata insieme all'account.",
          "Punteggi: il gioco, la modalità, il punteggio, se hai vinto e quando hai giocato, in modo che classifiche e cronologia funzionino. Il tuo soprannome, il livello, la cornice e il titolo sono visibili pubblicamente nelle classifiche.",
          "Leghe (con un account): ogni partita finita aggiunge punti lega sul nostro server in base al gioco, alla modalità, a se hai vinto e al giorno; le partite online le aggiunge il server dei tavoli. Conserviamo i tuoi punti, la lega e il gruppo di ogni settimana, i giorni in cui hai giocato, come è finita ogni settimana (posto e se sei salito o sceso), i premi di lega, i giochi in cui hai fatto punti e le spinte tra amici (una al giorno). Il tuo nickname, bandiera, livello, cornice, punti e giorni giocati sono visibili agli altri giocatori del tuo gruppo e nelle classifiche. I conteggi giornalieri vengono cancellati dopo 3 giorni e le spinte dopo 2; lo storico settimanale resta finché hai un account e viene cancellato con esso. Questo dispositivo ricorda i posti del tuo gruppo visti l'ultima volta (gl-lb-seen) e le partite da inviare (gl-league-q).",
          "Conteggi di utilizzo anonimi: ogni giorno contiamo quante volte vengono aperte le pagine e quante partite vengono iniziate e concluse, per lingua e tipo di dispositivo (telefono, tablet o computer). Questi conteggi non sono collegati a te, al tuo dispositivo né al tuo indirizzo IP. Per distinguere i visitatori dalle visualizzazioni di pagina, ogni visita riceve anche un codice visitatore giornaliero: un codice a senso unico ricavato dal tuo indirizzo IP e dal tipo di browser, mescolati con una chiave casuale che cambia ogni giorno e poi viene eliminata. Non conserviamo mai l’indirizzo IP; il codice non può essere ricondotto a te, è diverso ogni giorno e viene eliminato dopo 35 giorni.",
          "Attività di visite e partite: durante una visita registriamo quali giochi apri, inizi, finisci o abbandoni, quanto tempo giochi attivamente (solo mentre la pagina è aperta e la stai usando) e se condividi un gioco, inviti qualcuno o chiedi la rivincita, insieme al codice del paese, al tipo di dispositivo, alla lingua e a da dove sei arrivato (per esempio un motore di ricerca, l'app che ha aperto il link o i tag di campagna del link) e alla pagina da cui sei entrato. Se hai un account o un profilo ospite, questi dati sono collegati a esso, così il nostro team può vedere l'attività di un giocatore. Per contare chi torna usiamo un cookie, gl_v, con un codice casuale. Viene inviato solo al nostro indirizzo di conteggio, dura 13 mesi e si rinnova quando torni. Dove la legge richiede il consenso (UE/SEE, Regno Unito, Svizzera, Turchia e Brasile), viene creato solo dopo che accetti nell'avviso sui cookie, e mai se il tuo browser invia il segnale Global Privacy Control; se poi rifiuti, viene cancellato alla visita successiva. Per escludere i bot controlliamo anche se una visita arriva dalla rete di un data center. Questi dati vengono cancellati dopo 13 mesi. Contiamo anche quando il logo o il pulsante di uno sponsor viene mostrato o toccato, e quando una ricompensa sponsorizzata viene ottenuta o usata, per dare agli sponsor dei totali; gli sponsor non sanno mai chi sei. Per ogni partita contiamo anche quante volte tocchi lo schermo o premi un tasto nel gioco e annotiamo se sei uscito mentre la schermata iniziale era ancora visibile, per capire dove un gioco perde giocatori. Quando pubblichiamo una notifica (nella campanella di Profilo o come scheda nell'angolo della pagina), contiamo quando viene mostrata, chiusa o quando ne tocchi il pulsante. Il tuo browser ricorda quali notifiche hai visto e chiuso (gl-notice-seen, gl-notice-closed, gl-notice-shown) e, se hai un account, quelle che hai chiuso vengono salvate con i tuoi progressi così restano chiuse sugli altri dispositivi. Quando condividi o apri un link di invito, crei o entri in un tavolo online, o fai una partita rapida, registriamo anche il codice breve di quel tavolo e se hai trovato posto (e se no, perché: per esempio il tavolo era pieno o il nostro server non ha risposto), così il nostro team vede quali inviti funzionano e chi ha giocato con chi. Annotiamo anche il fuso orario del tuo dispositivo (per esempio UTC+3), così il nostro team vede gli orari di gioco nella tua ora. Per alcuni giochi annotiamo anche fin dove è arrivata una partita (per esempio quale domanda, carta o lucchetto hai raggiunto), per vedere dove le persone si fermano. Registriamo anche quali pagine apri durante una visita (per esempio una guida, un gioco o una pagina di categoria), in che ordine e quanto tempo passi attivamente su ognuna, per vedere quali pagine le persone leggono e se poi si mettono a giocare. Queste registrazioni delle pagine vengono cancellate dopo 100 giorni.",
          "Segnalazioni di errore: se qualcosa si rompe in una pagina, ci invia il messaggio di errore, la pagina e il gioco, la versione del sito e una breve descrizione del dispositivo (come \"iOS, Safari, telefono\"), così possiamo sistemarlo. Non contiene nulla che ti identifichi, e le segnalazioni vengono cancellate dopo 30 giorni.",
          "Registri di sicurezza: per impedire che qualcuno indovini le password o inondi il sito di richieste, registriamo per breve tempo l’indirizzo IP usato nei tentativi di accesso, di registrazione e di creazione di profili ospite. Questi registri vengono eliminati dopo 24 ore.",
        ],
      },
      {
        heading: "Accesso con Google, Discord o email",
        body: [
          "Puoi registrarti o entrare con Google o Discord invece che con una password. In quel caso riceviamo da loro il numero del tuo account presso di loro, il nome che usi lì e il tuo indirizzo email (da Discord solo se Discord l'ha verificato). Li usiamo solo per farti entrare, per mostrare il nome la prima volta e perché «Password dimenticata?» possa raggiungerti. Non pubblichiamo mai nulla per te e non riceviamo mai i tuoi contatti o la tua password. Puoi scollegare Google o Discord in Io › Impostazioni › Modi di accesso (purché resti un modo per entrare); eliminando l'account si elimina tutto.",
          "Se aggiungi tu un'email, ti mandiamo un messaggio con un link per confermarla; il link vale 24 ore. Quando usi «Password dimenticata?», mandiamo un link all'email del tuo account per scegliere tu una nuova password; vale una volta, per 30 minuti. Non mandiamo altre email e non ti aggiungiamo a nessuna mailing list. Le email partono tramite il servizio email di Cloudflare.",
        ],
      },
      {
        heading: "Chat ai tavoli privati",
        body: [
          "Ai tavoli aperti con il link di un amico, i giocatori con un account che hanno finito 3 partite online possono scrivere messaggi; ai tavoli della partita rapida ci sono solo emote già pronte. La chat è per chi ha almeno 13 anni.",
          "Ogni messaggio scritto viene conservato con il tuo ID giocatore, il nome utente, il codice del tavolo, il gioco e l'ora, compresi i messaggi fermati dal nostro filtro automatico (mai mostrati a nessuno). Li conserviamo 30 giorni per poter verificare le segnalazioni e proteggere i giocatori, poi li cancelliamo. Se un giocatore viene segnalato, avvisato, silenziato o bloccato, i suoi messaggi restano conservati con quel caso fino a 1 anno.",
          "Se qualcuno segnala un giocatore, la segnalazione conserva una copia degli ultimi messaggi del tavolo. Segnalazioni, silenziamenti e ban, e gli eventuali ricorsi che invii, sono conservati 1 anno come registro di come li abbiamo gestiti e possono essere condivisi con le autorità se la legge lo richiede. Nascondere i messaggi di qualcuno cambia solo il tuo schermo e non viene salvato.",
          "Perché i giocatori bloccati non possano semplicemente creare un altro account, conserviamo anche un'impronta codificata della rete da cui scrivi: un hash a senso unico, con chiave, del tuo indirizzo IP (l'indirizzo in sé non viene mai conservato). Viene cancellata dopo 30 giorni. Se un account viene bloccato, le impronte delle sue reti restano conservate finché dura il blocco, al massimo 30 giorni, e un nuovo account creato dopo il blocco che scrive da una di esse viene trattenuto finché non abbiamo controllato. Gli account creati prima del blocco non vengono mai toccati.",
          "Il filtro e i silenziamenti automatici funzionano sui nostri server; una persona del nostro team esamina segnalazioni e ricorsi. Puoi fare ricorso contro un silenziamento o un ban una volta dalla chat.",
        ],
      },
      {
        heading: "Amici, sfide e notifiche",
        body: [
          "Prima di chattare o aggiungere amici ti chiediamo l'anno di nascita. Teniamo solo se hai 13 anni o più, mai l'anno: sul tuo account e su questo dispositivo (gl-age). Sotto i 13 anni niente chat né amici; tutti i giochi, anche online, continuano a funzionare. Per proteggere i bambini sotto i 13 anni, i messaggi della chat vengono controllati automaticamente nel caso qualcuno dica di avere meno di 13 anni, e i giocatori possono segnalare chi sembra avere meno di 13 anni. Il nostro team può allora guardare la chat, le partite e le persone con cui gioca quell'account, e può impostarlo come minore di 13 anni o rifare la domanda sull'età.",
          "Con un account puoi aggiungere amici. Teniamo i tuoi amici, le richieste di amicizia (cancellate dopo 60 giorni senza risposta), i giocatori che blocchi e con quale account hai giocato online e quando (cancellato dopo 90 giorni; serve per \"avete giocato insieme\" e per sapere chi può mandarti richieste). Le tue scelte di privacy (chi può mandarti richieste, chi può sfidarti, chi ti vede online) restano nel tuo account. Tutto parte privato, e tutto viene cancellato con il tuo account.",
          "Le sfide aperte che lanci restano sul nostro server dei tavoli al massimo 10 minuti con il tuo nome, il livello e il gioco; nient'altro viene salvato. Gli amici vedono che sei online solo mentre GameLake è aperto in una tua scheda, e solo se lo permetti. A un tavolo online gli altri giocatori vedono una piccola bandiera del paese da cui arriva la tua connessione; il tavolo la dimentica quando si chiude.",
          "Quando i tuoi amici possono vederti online, vedono anche su quale pagina di gioco sei («Gioca a Scacchi»); quando la chiudi non resta nulla. Per una partita tra due account teniamo quante volte ciascuno ha vinto contro l'altro in quel gioco (cancellato dopo un anno), così Amici può mostrare «sei 2–1 contro di lei».",
          "Se attivi le notifiche, teniamo l'indirizzo push del browser, la lingua, il fuso orario e, se hai effettuato l'accesso, il tuo account, perché ti arrivino la sfida di un amico o l'avviso che qualcuno ha accettato la tua. Ogni push è vuoto; il tuo dispositivo ci chiede il testo, che teniamo 30 giorni nella tua casella del Profilo. Non ne mandiamo tra le 23 e le 8 della tua ora. Disattivale quando vuoi in Profilo › Impostazioni.",
          "In Profilo › Impostazioni scegli quali notifiche ricevere: giochi del giorno, serie in scadenza (alle 20, dai tuoi progressi salvati: ultimo giorno di giornaliero, serie e scudi), sfide e rivincite e ricompense sbloccate (come la corona della settimana scorsa). Conserviamo queste scelte con il tuo indirizzo push e su questo dispositivo (gl-push-off). Con un account sfide, serie in scadenza e corone arrivano anche nella casella del Profilo a notifiche spente; questo dispositivo ricorda cosa hai letto o scartato lì e quali ricompense ha visto sbloccarsi (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). I tuoi progressi conservano anche qualche numero per ogni mese (partite giocate, gioco preferito, serie più lunga di giornalieri, miglior posto settimanale e nuovi badge) per il riepilogo del mese nel Profilo; l'immagine del riepilogo viene creata sul tuo dispositivo e non va da nessuna parte se non la condividi o la salvi. Questo dispositivo ricorda quando hai aperto il Profilo l'ultima volta e il tuo posto settimanale (gl-me-seen, gl-me-rank0), per la scheda «Mentre eri via» e i posti guadagnati questa settimana. Quando il giocatore appena sopra di te nella classifica della settimana batte uno dei tuoi record, Profilo e la casella delle notifiche te lo dicono, in base ai punteggi già presenti nelle classifiche; questo dispositivo ricorda quando te l'ha mostrato la prima volta (gl-rival-seen).",
        ],
      },
      {
        heading: "Se proponi un gioco",
        body: [
          "Quando ci invii un gioco tramite la pagina Per sviluppatori, conserviamo il tuo nome o quello del tuo studio, il tuo indirizzo email, il titolo, la descrizione, la categoria e le lingue del gioco, i link che ci fornisci, la lingua della pagina e la data dell’invio. Usiamo questi dati solo per valutare il gioco e risponderti in merito, con il tuo consenso. Non ti aggiungiamo a nessuna mailing list.",
          "Conserviamo le proposte per un massimo di 12 mesi dopo la fine della valutazione, o più a lungo per i giochi che pubblichiamo (per poterti citare tra i crediti). Scrivici a hello@gamelake.com e cancelleremo prima i tuoi dati. Per fermare lo spam, l’indirizzo IP usato per inviare il modulo resta nei nostri registri di sicurezza per un massimo di 24 ore.",
          "Giochi incorporati: quando un gioco di GameLake è incorporato in un altro sito, contiamo quante volte viene caricato al giorno e per sito (solo il nome di dominio) e quante persone diverse lo hanno visto in quel giorno, usando lo stesso codice visitatore giornaliero. I giochi incorporati non creano un profilo giocatore né inviano punteggi; i progressi restano nel browser.",
        ],
      },
      {
        heading: "Se ci scrivi un'email",
        body: [
          "Quando scrivi a hello@gamelake.com, conserviamo il tuo messaggio, il tuo indirizzo email e il tuo nome come li invia il tuo programma di posta, gli allegati e le nostre risposte nella nostra casella di posta, ospitata su Cloudflare (che consegna anche le email che inviamo). Li usiamo solo per risponderti e non ti aggiungiamo mai a una mailing list. Conserviamo ogni conversazione fino a 2 anni dopo l'ultimo messaggio; i messaggi che eliminiamo o segniamo come spam vengono cancellati dopo 30 giorni. Chiedicelo e cancelleremo i tuoi prima.",
        ],
      },
      {
        heading: "Se sostieni GameLake su Patreon",
        onlyWhen: "support",
        body: [
          "Se scegli di sostenere GameLake su Patreon, i pagamenti sono gestiti da Patreon secondo la sua informativa sulla privacy; non vediamo mai la tua carta né i tuoi dati bancari. Quando colleghi Patreon al tuo account GameLake, Patreon ci comunica solo il numero del tuo account Patreon, se sostieni GameLake e quanto al mese. Lo conserviamo con il tuo account per attivare o togliere i tuoi vantaggi e il badge, e Patreon ci avvisa quando cambia. Il tuo nome GameLake può comparire sul muro dei sostenitori (mai la cifra); puoi nasconderlo o scollegare Patreon in Io › Impostazioni, e viene cancellato con il tuo account.",
        ],
      },
      {
        heading: "Perché li usiamo",
        body: [
          "Usiamo questi dati solo per far funzionare i giochi, salvare i tuoi progressi, mostrare le classifiche, mantenere sicuro il sito e capire quali giochi piacciono alle persone. La nostra base giuridica è la fornitura del servizio che richiedi e il nostro legittimo interesse a mantenerlo sicuro e a migliorarlo.",
        ],
      },
      {
        heading: "Cookie",
        body: [
          "GameLake non usa cookie per giocare. Impostiamo un cookie di sicurezza per gli amministratori del sito. Usiamo anche Google Analytics (Google Ireland Limited e Google LLC), che imposta i cookie _ga e _ga_ seguito da un codice. Durano fino a 2 anni e ci aiutano a vedere quali pagine e quali giochi vengono usati, con il tuo indirizzo IP anonimizzato. Dove la legge richiede il tuo consenso (UE/SEE, Regno Unito, Svizzera, Türkiye e Brasile) te lo chiediamo una volta, con un piccolo avviso, e nulla di Google viene caricato se non accetti; «Rifiuta» vale quanto «Accetta». Altrove, Stati Uniti compresi, Google Analytics è attivo a meno che tu non scelga di disattivarlo. Ovunque puoi cambiare la tua scelta in qualsiasi momento con «Impostazioni cookie» nel piè di pagina (rifiutando, i cookie vengono eliminati) e rispettiamo il segnale Global Privacy Control del tuo browser. Nell'UE/SEE, nel Regno Unito e in Svizzera, questo avviso può essere il messaggio di consenso di Google, che chiede anche il consenso per gli annunci nelle nostre guide (vedi \"Pubblicità nelle guide\"). Il nostro contatore di visite usa anche un cookie, gl_v (un codice casuale per contare chi torna, 13 mesi), con le stesse regole di consenso. Il nostro avviso ha anche \"Altre opzioni\", dove puoi consentire separatamente l'analisi e gli annunci personalizzati; con gli annunci personalizzati disattivati, gli annunci su GameLake non usano cookie per profilarti.",
        ],
      },
      {
        heading: "Pubblicità nelle guide",
        body: [
          "Le nostre guide di strategia possono mostrare annunci di Google AdSense (Google Ireland Limited e Google LLC). I giochi stessi e la home page non mostrano mai pubblicità. Le pagine dei giochi possono mostrarla intorno al gioco (accanto, sotto la fila di giochi e accanto alla guida), mai dentro il gioco; tutto ciò che questa sezione dice delle guide vale anche per loro. Nelle guide, Google e i suoi partner pubblicitari possono usare cookie e tecnologie simili per mostrare annunci, limitare quante volte li vedi, misurarli e prevenire le frodi e, se lo consenti, scegliere annunci in base ai tuoi interessi. Google agisce come titolare autonomo del trattamento; puoi vedere come usa i dati su [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).",
          "Nell'UE/SEE, nel Regno Unito e in Svizzera chiediamo il tuo consenso con il messaggio di Google, che elenca le finalità e i partner pubblicitari; puoi accettare, rifiutare o scegliere, e cambiare idea in qualsiasi momento con \"Impostazioni cookie\" a piè di pagina. Se rifiuti, le guide possono comunque mostrare annunci semplici che non usano cookie per profilarti. Negli Stati Uniti puoi disattivare gli annunci personalizzati con il link sulla privacy che Google mostra nelle guide o in qualsiasi momento su [myadcenter.google.com](https://myadcenter.google.com).",
          "Fornitori di terze parti, tra cui Google, usano cookie per mostrare annunci in base alle tue visite precedenti a GameLake o ad altri siti web. L'uso dei cookie pubblicitari consente a Google e ai suoi partner di mostrarti annunci in base alle tue visite a GameLake e/o ad altri siti su internet. Puoi disattivare la pubblicità personalizzata nelle [Impostazioni annunci](https://adssettings.google.com) di Google e disattivare i cookie di alcuni fornitori di terze parti per la pubblicità personalizzata su [aboutads.info](https://www.aboutads.info/choices/) (in Europa, [youronlinechoices.eu](https://www.youronlinechoices.eu)).",
        ],
      },
      {
        heading: "Chi altro tratta i dati",
        body: [
          "Il sito è ospitato da Cloudflare, che distribuisce le pagine e conserva il database. Come qualsiasi servizio di hosting, Cloudflare tratta il tuo indirizzo IP per consegnare il sito e proteggerlo dagli attacchi. Se accetti i cookie di analisi, anche Google (Google Analytics) riceve le tue visualizzazioni di pagina e un indirizzo IP anonimizzato, e agisce come nostro responsabile del trattamento; i dati possono essere trasferiti fuori dal tuo paese con le garanzie standard di Google. Con la stessa scelta, Ahrefs (Ahrefs Pte. Ltd., Singapore) conta per noi le visualizzazioni di pagina con Ahrefs Web Analytics: non usa cookie e non salva nulla sul tuo dispositivo, riceve l'indirizzo della pagina, da dove arrivi e il tuo indirizzo IP (usato solo per capire il tuo paese, non conservato), e agisce come nostro responsabile del trattamento. Per il resto, non condividiamo i tuoi dati con nessun altro.",
          "Nelle guide, Google (AdSense) e i partner pubblicitari elencati nel messaggio di consenso di Google ricevono dati come il tuo indirizzo IP e informazioni sul dispositivo per mostrare e misurare gli annunci, come spiegato in \"Pubblicità nelle guide\".",
        ],
      },
      {
        heading: "Per quanto tempo li conserviamo",
        body: [
          "Conserviamo il tuo profilo, il tuo account e i tuoi punteggi finché non li cancelli. I giocatori ospite che non giocano da molto tempo possono essere rimossi. I registri di sicurezza vengono eliminati dopo 24 ore.",
        ],
      },
      {
        heading: "Le tue scelte e i tuoi diritti",
        body: [
          "Puoi cambiare il tuo soprannome, uscire dall’account o cancellare l’account e tutti i tuoi punteggi in qualsiasi momento dalla pagina I miei giochi. A seconda di dove vivi, puoi avere anche il diritto di accedere ai tuoi dati, correggerli, esportarli o cancellarli, o di opporti al loro utilizzo; scrivi a hello@gamelake.com e ti aiuteremo. Puoi anche presentare reclamo all’autorità di protezione dei dati del tuo paese; in Italia è il Garante per la protezione dei dati personali.",
        ],
      },
      {
        heading: "Minori",
        body: [
          "GameLake è un sito per tutti e chiunque può giocare come ospite. Non raccogliamo consapevolmente dati personali di minori di 13 anni oltre a quanto serve per far funzionare i giochi. Se pensi che un minore abbia creato un account, contattaci e lo cancelleremo.",
        ],
      },
      {
        heading: "Modifiche",
        body: ["Se cambiamo il modo in cui trattiamo i dati, aggiorneremo questa pagina e la data in alto."],
      },
    ],
  },
  terms: {
    title: "Termini di utilizzo",
    description: "Le semplici regole per usare GameLake: account e soprannomi, gioco corretto, i nostri contenuti, incorporare i giochi, proposte di giochi e modifiche.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "Usare GameLake",
        body: [
          "GameLake è gratuito e pensato per il tuo divertimento personale. Giocando accetti questi termini. Se non sei d’accordo, ti chiediamo di non usare il sito.",
        ],
      },
      {
        heading: "Account e soprannomi",
        body: [
          "Tieni la password per te: sei responsabile di ciò che succede sul tuo account. I soprannomi compaiono pubblicamente nelle classifiche, quindi non usare nomi offensivi, che impersonino qualcuno o che contengano dati personali. Possiamo cambiare qualsiasi soprannome o rimuovere qualsiasi account che violi queste regole.",
        ],
      },
      {
        heading: "Gioca pulito",
        body: [
          "Non barare, non usare bot o script, non inviare punteggi falsi e non cercare di rompere, sovraccaricare o accedere senza autorizzazione al sito. Possiamo rimuovere i punteggi e sospendere i giocatori che lo fanno.",
        ],
      },
      {
        heading: "Chat",
        body: [
          "Sii gentile. Niente insulti, odio, contenuti sessuali, minacce, spam o pubblicità, e non chiedere né condividere mai dati personali (nomi veri, indirizzi, numeri di telefono, social o altre app). Non cercare di aggirare il filtro.",
          "I messaggi che violano queste regole vengono fermati automaticamente, e ripeterli ti silenzia: 2 in 10 minuti per un'ora, un terzo nello stesso giorno per 24 ore. Le segnalazioni di 2 persone ti silenziano finché non controlliamo. Possiamo avvisare, silenziare o bannare chiunque dalla chat, o chiuderne l'account; 3 avvisi o silenziamenti confermati in un anno comportano un ban dalla chat di 7 giorni. Puoi fare ricorso una volta dalla chat. Non è permesso creare un nuovo account per aggirare un blocco: i nuovi account che chattano dalla rete di un giocatore bloccato vengono trattenuti finché non abbiamo controllato.",
        ],
      },
      {
        heading: "I nostri contenuti",
        body: [
          "I giochi, le illustrazioni, i personaggi (Hops compreso), i testi e il codice di GameLake appartengono a GameLake. Puoi condividere link e screenshot, ma ti chiediamo di non copiare né ripubblicare i giochi o le illustrazioni.",
        ],
      },
      {
        heading: "Incorporare i nostri giochi",
        body: [
          "Puoi incorporare gratuitamente nel tuo sito i giochi di GameLake, usando il codice del pulsante Incorpora o della pagina Per sviluppatori. Lascia invariati il riquadro, la barra di GameLake e il link ai crediti: non ritagliarli, coprirli, sovrapporli o nasconderli, non presentare i giochi come tuoi e non incorporarli in siti con contenuti illegali, per adulti, d’odio o legati al gioco d’azzardo. Incorporare un gioco non ti dà alcun diritto su di esso oltre a mostrarlo in questo modo. Possiamo disattivare l’incorporamento per i siti che violano queste regole (il gioco viene allora sostituito da un link per giocarlo su GameLake) e possiamo modificare o ritirare i giochi in qualsiasi momento.",
        ],
      },
      {
        heading: "Proposte di giochi",
        body: [
          "Se ci invii un gioco, il diritto d’autore resta tuo. Concedi a GameLake una licenza gratuita, non esclusiva e valida in tutto il mondo per ospitare, adattare, tradurre e mostrare il gioco con il marchio GameLake, anche negli incorporamenti su altri siti, e confermi di avere i diritti su tutto ciò che contiene. In cambio ti citiamo con il tuo nome e un link nella pagina del gioco e nei nostri crediti. Non paghiamo le proposte e non siamo obbligati a pubblicare alcun gioco. I giochi accettati li valutiamo e li ricostruiamo noi; il codice inviato non viene mai eseguito su GameLake senza essere stato controllato.",
        ],
      },
      {
        heading: "Nessuna garanzia",
        body: [
          "Ci impegniamo a fondo perché GameLake funzioni bene, ma il sito è fornito così com’è, senza garanzie. I progressi salvati solo sul tuo dispositivo possono andare persi se i dati del browser vengono cancellati. Nei limiti consentiti dalla legge, GameLake non risponde di eventuali perdite derivanti dall’uso del sito.",
        ],
      },
      {
        heading: "Modifiche",
        body: [
          "Di tanto in tanto possiamo aggiornare i giochi e questi termini. La data in alto indica l’ultima versione. Domande? Scrivi a hello@gamelake.com.",
        ],
      },
    ],
  },
};

export default it;
