import type { Locale } from "@/lib/i18n";

/** Football Grid's words in the twelve languages. `{n}` etc. are filled by `fill`. */
export type T = {
  title: string;
  daily: string;
  left: string;
  doneTag: string;
  head: string;
  sub: string;
  nameIt: string;
  missed: string;
  picked: string;
  rare: string;
  named: string;
  hint: string;
  hintsLeft: string;
  hintNone: string;
  hintLine: string;
  play: string;
  playSub: string;
  type: string;
  pick: string;
  born: string;
  close: string;
  none: string;
  more: string;
  wrong: string;
  used: string;
  right: string;
  doneHead: string;
  doneSub: string;
  share: string;
  shareText: string;
  copied: string;
  next: string;
  popPick: string;
  popRare: string;
  noStats: string;
  wc: string;
  cl: string;
  wcChip: string;
  clChip: string;
  match: string;
  finding: string;
  found: string;
  cancel: string;
  you: string;
  level: string;
  rules: string;
  kickoff: string;
  yourTurn: string;
  theirTurn: string;
  squares: string;
  tapSquare: string;
  takeHint: string;
  thinking: string;
  theyGot: string;
  theyMissed: string;
  youMissed: string;
  timeUp: string;
  youWin: string;
  theyWin: string;
  draw: string;
  rematch: string;
  newOpp: string;
  menu: string;
  friend: string;
  sendLink: string;
  copy: string;
  making: string;
  getCode: string;
  retry: string;
  noTable: string;
  arrived: string;
  loading: string;
  noHelp: string;
  oppTag: string;
  keys: string;
  home: { EN: string; SC: string; WA: string };
  bayern: string;
};

export const TEXT: Record<Locale, T> = {
  en: {
    title: "Football Grid", daily: "DAILY #{n}", left: "{n} GUESSES LEFT", doneTag: "DONE",
    head: "NAME A PLAYER FOR EVERY SQUARE", sub: "He must fit his row and his column. Nobody twice.",
    nameIt: "NAME A PLAYER", missed: "MISSED", picked: "PICKED", rare: "RARE", named: "named",
    hint: "Hint", hintsLeft: "{n} left", hintNone: "No hints left", hintLine: "Born {y}, name starts with {l}…",
    play: "PLAY A MATCH", playSub: "1v1 · first to three in a row",
    type: "Type a player's name", pick: "Pick", born: "born {y}", close: "Close",
    none: "No player by that name in our list.", more: "Keep typing…",
    wrong: "{name} doesn't fit that square.", used: "{name} is already on the grid.", right: "{name}! Nice one.",
    doneHead: "{n} OF 9 · RARITY {r}", doneSub: "Lower is rarer.", share: "Share", shareText: "My Football Grid", copied: "Copied",
    next: "next grid", popPick: "{p}% of players picked him.", popRare: "Rare!", noStats: "Picks are still coming in today.",
    wc: "WORLD CUP WINNER", cl: "CHAMPIONS LEAGUE WINNER", wcChip: "WON THE WORLD CUP", clChip: "CHAMPIONS LEAGUE WINNER",
    match: "MATCH", finding: "Finding your opponent…", found: "OPPONENT FOUND", cancel: "Cancel", you: "YOU", level: "Level {n}",
    rules: "Name a player to claim a square. Three in a row wins. {s} seconds a turn.", kickoff: "KICK-OFF IN {n}",
    yourTurn: "YOUR TURN", theirTurn: "{name}'S TURN", squares: "{n} squares",
    tapSquare: "Tap a square to name a player. A wrong name loses your turn.", takeHint: "Take the free square to block {name}.",
    thinking: "{name} is thinking…", theyGot: "{name} named {p}.", theyMissed: "{name} couldn't name one.",
    youMissed: "Wrong name: your turn is gone.", timeUp: "Time's up.",
    youWin: "You win!", theyWin: "{name} wins", draw: "It's a draw", rematch: "Rematch", newOpp: "New opponent", menu: "Daily grid",
    friend: "Play a friend", sendLink: "Send them this code", copy: "Copy link", making: "Getting a code…", getCode: "Get a code",
    retry: "Try again", noTable: "No code right now.", arrived: "{name} is here!", loading: "Warming up the players…",
    noHelp: "Can't help you in a match!", oppTag: "THEM", keys: "Arrow keys move, Enter picks. Esc closes.",
    home: { EN: "England", SC: "Scotland", WA: "Wales" }, bayern: "Bayern Munich",
  },
  es: {
    title: "Football Grid", daily: "DIARIO #{n}", left: "QUEDAN {n} INTENTOS", doneTag: "HECHO",
    head: "NOMBRA UN JUGADOR PARA CADA CASILLA", sub: "Debe encajar en su fila y su columna. Nadie dos veces.",
    nameIt: "NOMBRA UN JUGADOR", missed: "FALLADA", picked: "ELEGIDO", rare: "RARO", named: "nombrados",
    hint: "Pista", hintsLeft: "quedan {n}", hintNone: "Sin pistas", hintLine: "Nació en {y}, su nombre empieza por {l}…",
    play: "JUGAR UN PARTIDO", playSub: "1 contra 1 · tres en raya gana",
    type: "Escribe el nombre de un jugador", pick: "Elegir", born: "nacido en {y}", close: "Cerrar",
    none: "No hay ningún jugador con ese nombre en la lista.", more: "Sigue escribiendo…",
    wrong: "{name} no encaja en esa casilla.", used: "{name} ya está en la cuadrícula.", right: "¡{name}! Muy bien.",
    doneHead: "{n} DE 9 · RAREZA {r}", doneSub: "Cuanto más bajo, más raro.", share: "Compartir", shareText: "Mi Football Grid", copied: "Copiado",
    next: "próxima cuadrícula", popPick: "El {p}% de los jugadores lo eligió.", popRare: "¡Raro!", noStats: "Las elecciones de hoy aún están llegando.",
    wc: "CAMPEÓN DEL MUNDO", cl: "CAMPEÓN DE LA CHAMPIONS", wcChip: "GANÓ EL MUNDIAL", clChip: "GANÓ LA CHAMPIONS",
    match: "PARTIDO", finding: "Buscando rival…", found: "RIVAL ENCONTRADO", cancel: "Cancelar", you: "TÚ", level: "Nivel {n}",
    rules: "Nombra un jugador para ganar una casilla. Tres en raya gana. {s} segundos por turno.", kickoff: "EMPIEZA EN {n}",
    yourTurn: "TU TURNO", theirTurn: "TURNO DE {name}", squares: "{n} casillas",
    tapSquare: "Toca una casilla para nombrar un jugador. Un nombre equivocado pierde el turno.", takeHint: "Toma la casilla libre para bloquear a {name}.",
    thinking: "{name} está pensando…", theyGot: "{name} nombró a {p}.", theyMissed: "{name} no supo nombrar a nadie.",
    youMissed: "Nombre equivocado: pierdes el turno.", timeUp: "Se acabó el tiempo.",
    youWin: "¡Ganas!", theyWin: "Gana {name}", draw: "Empate", rematch: "Revancha", newOpp: "Nuevo rival", menu: "Cuadrícula diaria",
    friend: "Jugar con un amigo", sendLink: "Envíale este código", copy: "Copiar enlace", making: "Consiguiendo un código…", getCode: "Conseguir código",
    retry: "Reintentar", noTable: "Ahora no hay código.", arrived: "¡{name} ya está aquí!", loading: "Calentando a los jugadores…",
    noHelp: "¡No puedo ayudarte en un partido!", oppTag: "RIVAL", keys: "Flechas para moverte, Intro elige, Esc cierra.",
    home: { EN: "Inglaterra", SC: "Escocia", WA: "Gales" }, bayern: "Bayern de Múnich",
  },
  pt: {
    title: "Football Grid", daily: "DIÁRIO #{n}", left: "{n} TENTATIVAS", doneTag: "FEITO",
    head: "DIGA UM JOGADOR PARA CADA CASA", sub: "Ele tem de servir na linha e na coluna. Ninguém duas vezes.",
    nameIt: "DIGA UM JOGADOR", missed: "ERROU", picked: "ESCOLHIDO", rare: "RARO", named: "acertos",
    hint: "Dica", hintsLeft: "faltam {n}", hintNone: "Sem dicas", hintLine: "Nasceu em {y}, nome começa com {l}…",
    play: "JOGAR UMA PARTIDA", playSub: "1 contra 1 · três em linha vence",
    type: "Digite o nome de um jogador", pick: "Escolher", born: "nascido em {y}", close: "Fechar",
    none: "Nenhum jogador com esse nome na lista.", more: "Continue digitando…",
    wrong: "{name} não serve nessa casa.", used: "{name} já está no tabuleiro.", right: "{name}! Boa.",
    doneHead: "{n} DE 9 · RARIDADE {r}", doneSub: "Quanto menor, mais raro.", share: "Compartilhar", shareText: "Meu Football Grid", copied: "Copiado",
    next: "próximo tabuleiro", popPick: "{p}% dos jogadores escolheram ele.", popRare: "Raro!", noStats: "As escolhas de hoje ainda estão chegando.",
    wc: "CAMPEÃO DO MUNDO", cl: "CAMPEÃO DA CHAMPIONS", wcChip: "GANHOU A COPA", clChip: "GANHOU A CHAMPIONS",
    match: "PARTIDA", finding: "Procurando adversário…", found: "ADVERSÁRIO ENCONTRADO", cancel: "Cancelar", you: "VOCÊ", level: "Nível {n}",
    rules: "Diga um jogador para ganhar a casa. Três em linha vence. {s} segundos por vez.", kickoff: "COMEÇA EM {n}",
    yourTurn: "SUA VEZ", theirTurn: "VEZ DE {name}", squares: "{n} casas",
    tapSquare: "Toque numa casa para dizer um jogador. Nome errado perde a vez.", takeHint: "Pegue a casa livre para bloquear {name}.",
    thinking: "{name} está pensando…", theyGot: "{name} disse {p}.", theyMissed: "{name} não lembrou de ninguém.",
    youMissed: "Nome errado: você perdeu a vez.", timeUp: "Acabou o tempo.",
    youWin: "Você venceu!", theyWin: "{name} venceu", draw: "Empate", rematch: "Revanche", newOpp: "Novo adversário", menu: "Tabuleiro do dia",
    friend: "Jogar com um amigo", sendLink: "Mande este código", copy: "Copiar link", making: "Pegando um código…", getCode: "Pegar código",
    retry: "Tentar de novo", noTable: "Sem código agora.", arrived: "{name} chegou!", loading: "Aquecendo os jogadores…",
    noHelp: "Não posso ajudar numa partida!", oppTag: "RIVAL", keys: "Setas movem, Enter escolhe, Esc fecha.",
    home: { EN: "Inglaterra", SC: "Escócia", WA: "País de Gales" }, bayern: "Bayern de Munique",
  },
  tr: {
    title: "Football Grid", daily: "GÜNLÜK #{n}", left: "{n} HAK KALDI", doneTag: "BİTTİ",
    head: "HER KAREYE BİR OYUNCU YAZ", sub: "Hem satırına hem sütununa uymalı. Kimse iki kez yok.",
    nameIt: "OYUNCU YAZ", missed: "KAÇTI", picked: "SEÇİLDİ", rare: "NADİR", named: "bilindi",
    hint: "İpucu", hintsLeft: "{n} kaldı", hintNone: "İpucu kalmadı", hintLine: "{y} doğumlu, adı {l} ile başlıyor…",
    play: "MAÇ YAP", playSub: "1'e 1 · üçü yan yana yapan kazanır",
    type: "Bir oyuncu adı yaz", pick: "Seç", born: "{y} doğumlu", close: "Kapat",
    none: "Listemizde bu adda oyuncu yok.", more: "Yazmaya devam et…",
    wrong: "{name} bu kareye uymuyor.", used: "{name} zaten tabloda.", right: "{name}! Harika.",
    doneHead: "9'DA {n} · NADİRLİK {r}", doneSub: "Düşük olan daha nadir.", share: "Paylaş", shareText: "Football Grid sonucum", copied: "Kopyalandı",
    next: "sonraki tablo", popPick: "Oyuncuların %{p}'i onu seçti.", popRare: "Nadir!", noStats: "Bugünün seçimleri hâlâ geliyor.",
    wc: "DÜNYA KUPASI ŞAMPİYONU", cl: "ŞAMPİYONLAR LİGİ ŞAMPİYONU", wcChip: "DÜNYA KUPASI KAZANDI", clChip: "ŞAMPİYONLAR LİGİ KAZANDI",
    match: "MAÇ", finding: "Rakip aranıyor…", found: "RAKİP BULUNDU", cancel: "Vazgeç", you: "SEN", level: "Seviye {n}",
    rules: "Kareyi almak için bir oyuncu yaz. Üçü yan yana kazanır. Hamle başına {s} saniye.", kickoff: "BAŞLAMA {n}",
    yourTurn: "SIRA SENDE", theirTurn: "SIRA {name}'DA", squares: "{n} kare",
    tapSquare: "Bir kareye dokun ve oyuncu yaz. Yanlış isim sıranı kaybettirir.", takeHint: "{name}'u durdurmak için boş kareyi al.",
    thinking: "{name} düşünüyor…", theyGot: "{name}: {p}.", theyMissed: "{name} kimseyi bulamadı.",
    youMissed: "Yanlış isim: sıranı kaybettin.", timeUp: "Süre doldu.",
    youWin: "Kazandın!", theyWin: "{name} kazandı", draw: "Berabere", rematch: "Rövanş", newOpp: "Yeni rakip", menu: "Günlük tablo",
    friend: "Arkadaşınla oyna", sendLink: "Ona bu kodu gönder", copy: "Bağlantıyı kopyala", making: "Kod alınıyor…", getCode: "Kod al",
    retry: "Tekrar dene", noTable: "Şu an kod yok.", arrived: "{name} geldi!", loading: "Oyuncular ısınıyor…",
    noHelp: "Maçta yardım edemem!", oppTag: "RAKİP", keys: "Ok tuşlarıyla gez, Enter seçer, Esc kapatır.",
    home: { EN: "İngiltere", SC: "İskoçya", WA: "Galler" }, bayern: "Bayern Münih",
  },
  fr: {
    title: "Football Grid", daily: "DU JOUR #{n}", left: "{n} ESSAIS RESTANTS", doneTag: "FINI",
    head: "TROUVE UN JOUEUR POUR CHAQUE CASE", sub: "Il doit coller à sa ligne et à sa colonne. Personne deux fois.",
    nameIt: "NOMME UN JOUEUR", missed: "RATÉ", picked: "CHOISI", rare: "RARE", named: "trouvés",
    hint: "Indice", hintsLeft: "{n} restants", hintNone: "Plus d'indice", hintLine: "Né en {y}, son nom commence par {l}…",
    play: "JOUER UN MATCH", playSub: "1 contre 1 · trois alignés gagnent",
    type: "Tape le nom d'un joueur", pick: "Choisir", born: "né en {y}", close: "Fermer",
    none: "Aucun joueur de ce nom dans notre liste.", more: "Continue d'écrire…",
    wrong: "{name} ne va pas dans cette case.", used: "{name} est déjà dans la grille.", right: "{name} ! Bien vu.",
    doneHead: "{n} SUR 9 · RARETÉ {r}", doneSub: "Plus c'est bas, plus c'est rare.", share: "Partager", shareText: "Ma Football Grid", copied: "Copié",
    next: "prochaine grille", popPick: "{p} % des joueurs l'ont choisi.", popRare: "Rare !", noStats: "Les choix du jour arrivent encore.",
    wc: "CHAMPION DU MONDE", cl: "VAINQUEUR DE LA LDC", wcChip: "A GAGNÉ LA COUPE DU MONDE", clChip: "A GAGNÉ LA LIGUE DES CHAMPIONS",
    match: "MATCH", finding: "Recherche d'un adversaire…", found: "ADVERSAIRE TROUVÉ", cancel: "Annuler", you: "TOI", level: "Niveau {n}",
    rules: "Nomme un joueur pour prendre une case. Trois alignées gagnent. {s} secondes par tour.", kickoff: "COUP D'ENVOI DANS {n}",
    yourTurn: "À TOI", theirTurn: "À {name}", squares: "{n} cases",
    tapSquare: "Touche une case pour nommer un joueur. Un mauvais nom fait perdre le tour.", takeHint: "Prends la case libre pour bloquer {name}.",
    thinking: "{name} réfléchit…", theyGot: "{name} a nommé {p}.", theyMissed: "{name} n'a trouvé personne.",
    youMissed: "Mauvais nom : tu perds ton tour.", timeUp: "Temps écoulé.",
    youWin: "Gagné !", theyWin: "{name} gagne", draw: "Match nul", rematch: "Revanche", newOpp: "Nouvel adversaire", menu: "Grille du jour",
    friend: "Jouer avec un ami", sendLink: "Envoie-lui ce code", copy: "Copier le lien", making: "Création du code…", getCode: "Obtenir un code",
    retry: "Réessayer", noTable: "Pas de code pour l'instant.", arrived: "{name} est là !", loading: "Échauffement des joueurs…",
    noHelp: "Je ne peux pas t'aider pendant un match !", oppTag: "ADV.", keys: "Flèches pour bouger, Entrée choisit, Échap ferme.",
    home: { EN: "Angleterre", SC: "Écosse", WA: "Pays de Galles" }, bayern: "Bayern Munich",
  },
  de: {
    title: "Football Grid", daily: "TÄGLICH #{n}", left: "NOCH {n} VERSUCHE", doneTag: "FERTIG",
    head: "NENNE FÜR JEDES FELD EINEN SPIELER", sub: "Er muss zu Zeile und Spalte passen. Keiner doppelt.",
    nameIt: "SPIELER NENNEN", missed: "VERPASST", picked: "GEWÄHLT", rare: "SELTEN", named: "gefunden",
    hint: "Tipp", hintsLeft: "noch {n}", hintNone: "Keine Tipps mehr", hintLine: "Geboren {y}, Name beginnt mit {l}…",
    play: "MATCH SPIELEN", playSub: "1 gegen 1 · drei in einer Reihe gewinnen",
    type: "Spielernamen eingeben", pick: "Wählen", born: "geb. {y}", close: "Schließen",
    none: "Kein Spieler mit diesem Namen in unserer Liste.", more: "Weiter tippen…",
    wrong: "{name} passt nicht in dieses Feld.", used: "{name} steht schon im Raster.", right: "{name}! Stark.",
    doneHead: "{n} VON 9 · SELTENHEIT {r}", doneSub: "Je niedriger, desto seltener.", share: "Teilen", shareText: "Mein Football Grid", copied: "Kopiert",
    next: "nächstes Raster", popPick: "{p} % der Spieler wählten ihn.", popRare: "Selten!", noStats: "Die Antworten von heute kommen noch rein.",
    wc: "WELTMEISTER", cl: "CHAMPIONS-LEAGUE-SIEGER", wcChip: "WELTMEISTER", clChip: "CHAMPIONS-LEAGUE-SIEGER",
    match: "MATCH", finding: "Gegner wird gesucht…", found: "GEGNER GEFUNDEN", cancel: "Abbrechen", you: "DU", level: "Level {n}",
    rules: "Nenne einen Spieler, um ein Feld zu holen. Drei in einer Reihe gewinnen. {s} Sekunden pro Zug.", kickoff: "ANSTOSS IN {n}",
    yourTurn: "DU BIST DRAN", theirTurn: "{name} IST DRAN", squares: "{n} Felder",
    tapSquare: "Tippe auf ein Feld und nenne einen Spieler. Ein falscher Name kostet den Zug.", takeHint: "Nimm das freie Feld und blocke {name}.",
    thinking: "{name} überlegt…", theyGot: "{name} nannte {p}.", theyMissed: "{name} fiel keiner ein.",
    youMissed: "Falscher Name: dein Zug ist weg.", timeUp: "Zeit um.",
    youWin: "Gewonnen!", theyWin: "{name} gewinnt", draw: "Unentschieden", rematch: "Revanche", newOpp: "Neuer Gegner", menu: "Tagesraster",
    friend: "Mit Freund spielen", sendLink: "Schick ihm diesen Code", copy: "Link kopieren", making: "Code wird geholt…", getCode: "Code holen",
    retry: "Nochmal", noTable: "Gerade kein Code.", arrived: "{name} ist da!", loading: "Die Spieler wärmen sich auf…",
    noHelp: "Im Match kann ich dir nicht helfen!", oppTag: "GEGNER", keys: "Pfeiltasten bewegen, Enter wählt, Esc schließt.",
    home: { EN: "England", SC: "Schottland", WA: "Wales" }, bayern: "Bayern München",
  },
  pl: {
    title: "Football Grid", daily: "DZIENNA #{n}", left: "ZOSTAŁO {n} PRÓB", doneTag: "GOTOWE",
    head: "PODAJ PIŁKARZA DO KAŻDEGO POLA", sub: "Musi pasować do wiersza i kolumny. Nikt dwa razy.",
    nameIt: "PODAJ PIŁKARZA", missed: "PUDŁO", picked: "WYBRAŁO", rare: "RZADKI", named: "trafionych",
    hint: "Podpowiedź", hintsLeft: "zostały {n}", hintNone: "Brak podpowiedzi", hintLine: "Urodzony w {y}, nazwisko na {l}…",
    play: "ZAGRAJ MECZ", playSub: "1 na 1 · trzy w rzędzie wygrywają",
    type: "Wpisz nazwisko piłkarza", pick: "Wybierz", born: "ur. {y}", close: "Zamknij",
    none: "Nie ma takiego piłkarza na naszej liście.", more: "Pisz dalej…",
    wrong: "{name} nie pasuje do tego pola.", used: "{name} już jest na planszy.", right: "{name}! Brawo.",
    doneHead: "{n} Z 9 · RZADKOŚĆ {r}", doneSub: "Im mniej, tym rzadziej.", share: "Udostępnij", shareText: "Mój Football Grid", copied: "Skopiowano",
    next: "następna plansza", popPick: "{p}% graczy go wybrało.", popRare: "Rzadki!", noStats: "Dzisiejsze wybory jeszcze spływają.",
    wc: "MISTRZ ŚWIATA", cl: "ZWYCIĘZCA LIGI MISTRZÓW", wcChip: "MISTRZ ŚWIATA", clChip: "WYGRAŁ LIGĘ MISTRZÓW",
    match: "MECZ", finding: "Szukam przeciwnika…", found: "PRZECIWNIK ZNALEZIONY", cancel: "Anuluj", you: "TY", level: "Poziom {n}",
    rules: "Podaj piłkarza, by zająć pole. Trzy w rzędzie wygrywają. {s} sekund na ruch.", kickoff: "START ZA {n}",
    yourTurn: "TWÓJ RUCH", theirTurn: "RUCH: {name}", squares: "pola: {n}",
    tapSquare: "Dotknij pola i podaj piłkarza. Złe nazwisko kosztuje ruch.", takeHint: "Zajmij wolne pole i zablokuj: {name}.",
    thinking: "{name} myśli…", theyGot: "{name} podaje: {p}.", theyMissed: "{name} nikogo nie wymyślił(a).",
    youMissed: "Złe nazwisko: tracisz ruch.", timeUp: "Koniec czasu.",
    youWin: "Wygrywasz!", theyWin: "Wygrywa {name}", draw: "Remis", rematch: "Rewanż", newOpp: "Nowy przeciwnik", menu: "Plansza dnia",
    friend: "Zagraj ze znajomym", sendLink: "Wyślij ten kod", copy: "Kopiuj link", making: "Pobieram kod…", getCode: "Pobierz kod",
    retry: "Spróbuj ponownie", noTable: "Brak kodu.", arrived: "{name} już jest!", loading: "Piłkarze się rozgrzewają…",
    noHelp: "W meczu nie mogę pomóc!", oppTag: "RYWAL", keys: "Strzałki przesuwają, Enter wybiera, Esc zamyka.",
    home: { EN: "Anglia", SC: "Szkocja", WA: "Walia" }, bayern: "Bayern Monachium",
  },
  it: {
    title: "Football Grid", daily: "DEL GIORNO #{n}", left: "{n} TENTATIVI", doneTag: "FATTO",
    head: "TROVA UN GIOCATORE PER OGNI CASELLA", sub: "Deve andare bene per la riga e la colonna. Nessuno due volte.",
    nameIt: "NOMINA UN GIOCATORE", missed: "MANCATA", picked: "SCELTO", rare: "RARO", named: "trovati",
    hint: "Aiuto", hintsLeft: "ne restano {n}", hintNone: "Niente aiuti", hintLine: "Nato nel {y}, il nome inizia per {l}…",
    play: "GIOCA UNA PARTITA", playSub: "1 contro 1 · tris vince",
    type: "Scrivi il nome di un giocatore", pick: "Scegli", born: "nato nel {y}", close: "Chiudi",
    none: "Nessun giocatore con questo nome nella lista.", more: "Continua a scrivere…",
    wrong: "{name} non va bene per quella casella.", used: "{name} è già nella griglia.", right: "{name}! Bravo.",
    doneHead: "{n} SU 9 · RARITÀ {r}", doneSub: "Più è basso, più è raro.", share: "Condividi", shareText: "La mia Football Grid", copied: "Copiato",
    next: "prossima griglia", popPick: "Il {p}% dei giocatori l'ha scelto.", popRare: "Raro!", noStats: "Le scelte di oggi stanno ancora arrivando.",
    wc: "CAMPIONE DEL MONDO", cl: "VINCITORE DELLA CHAMPIONS", wcChip: "HA VINTO IL MONDIALE", clChip: "HA VINTO LA CHAMPIONS",
    match: "PARTITA", finding: "Cerco un avversario…", found: "AVVERSARIO TROVATO", cancel: "Annulla", you: "TU", level: "Livello {n}",
    rules: "Nomina un giocatore per prendere una casella. Tris vince. {s} secondi a turno.", kickoff: "CALCIO D'INIZIO TRA {n}",
    yourTurn: "TOCCA A TE", theirTurn: "TOCCA A {name}", squares: "{n} caselle",
    tapSquare: "Tocca una casella e nomina un giocatore. Un nome sbagliato fa perdere il turno.", takeHint: "Prendi la casella libera per bloccare {name}.",
    thinking: "{name} ci pensa…", theyGot: "{name} ha detto {p}.", theyMissed: "A {name} non è venuto in mente nessuno.",
    youMissed: "Nome sbagliato: perdi il turno.", timeUp: "Tempo scaduto.",
    youWin: "Hai vinto!", theyWin: "Vince {name}", draw: "Pareggio", rematch: "Rivincita", newOpp: "Nuovo avversario", menu: "Griglia del giorno",
    friend: "Gioca con un amico", sendLink: "Mandagli questo codice", copy: "Copia link", making: "Prendo un codice…", getCode: "Prendi un codice",
    retry: "Riprova", noTable: "Nessun codice ora.", arrived: "{name} è arrivato!", loading: "I giocatori si scaldano…",
    noHelp: "In partita non posso aiutarti!", oppTag: "AVV.", keys: "Frecce per muoverti, Invio sceglie, Esc chiude.",
    home: { EN: "Inghilterra", SC: "Scozia", WA: "Galles" }, bayern: "Bayern Monaco",
  },
  nl: {
    title: "Football Grid", daily: "DAGELIJKS #{n}", left: "NOG {n} POGINGEN", doneTag: "KLAAR",
    head: "NOEM EEN SPELER VOOR ELK VAKJE", sub: "Hij moet bij zijn rij en zijn kolom passen. Niemand twee keer.",
    nameIt: "NOEM EEN SPELER", missed: "GEMIST", picked: "GEKOZEN", rare: "ZELDZAAM", named: "gevonden",
    hint: "Hint", hintsLeft: "nog {n}", hintNone: "Geen hints meer", hintLine: "Geboren in {y}, naam begint met {l}…",
    play: "SPEEL EEN WEDSTRIJD", playSub: "1 tegen 1 · drie op een rij wint",
    type: "Typ de naam van een speler", pick: "Kies", born: "geboren {y}", close: "Sluiten",
    none: "Geen speler met die naam in onze lijst.", more: "Typ verder…",
    wrong: "{name} past niet in dat vakje.", used: "{name} staat al op het rooster.", right: "{name}! Mooi.",
    doneHead: "{n} VAN 9 · ZELDZAAMHEID {r}", doneSub: "Lager is zeldzamer.", share: "Delen", shareText: "Mijn Football Grid", copied: "Gekopieerd",
    next: "volgend rooster", popPick: "{p}% van de spelers koos hem.", popRare: "Zeldzaam!", noStats: "De keuzes van vandaag komen nog binnen.",
    wc: "WERELDKAMPIOEN", cl: "CHAMPIONS LEAGUE-WINNAAR", wcChip: "WERELDKAMPIOEN", clChip: "CHAMPIONS LEAGUE-WINNAAR",
    match: "WEDSTRIJD", finding: "Tegenstander zoeken…", found: "TEGENSTANDER GEVONDEN", cancel: "Annuleren", you: "JIJ", level: "Level {n}",
    rules: "Noem een speler om een vakje te pakken. Drie op een rij wint. {s} seconden per beurt.", kickoff: "AFTRAP OVER {n}",
    yourTurn: "JOUW BEURT", theirTurn: "BEURT VAN {name}", squares: "{n} vakjes",
    tapSquare: "Tik op een vakje en noem een speler. Een foute naam kost je beurt.", takeHint: "Pak het vrije vakje om {name} te blokkeren.",
    thinking: "{name} denkt na…", theyGot: "{name} noemde {p}.", theyMissed: "{name} wist er geen.",
    youMissed: "Foute naam: je beurt is weg.", timeUp: "Tijd is om.",
    youWin: "Gewonnen!", theyWin: "{name} wint", draw: "Gelijkspel", rematch: "Revanche", newOpp: "Nieuwe tegenstander", menu: "Dagrooster",
    friend: "Speel met een vriend", sendLink: "Stuur deze code", copy: "Link kopiëren", making: "Code ophalen…", getCode: "Code ophalen",
    retry: "Opnieuw", noTable: "Nu geen code.", arrived: "{name} is er!", loading: "De spelers warmen op…",
    noHelp: "In een wedstrijd kan ik niet helpen!", oppTag: "ZIJ", keys: "Pijltjes bewegen, Enter kiest, Esc sluit.",
    home: { EN: "Engeland", SC: "Schotland", WA: "Wales" }, bayern: "Bayern München",
  },
  sv: {
    title: "Football Grid", daily: "DAGENS #{n}", left: "{n} FÖRSÖK KVAR", doneTag: "KLAR",
    head: "NÄMN EN SPELARE FÖR VARJE RUTA", sub: "Han måste passa både raden och kolumnen. Ingen två gånger.",
    nameIt: "NÄMN EN SPELARE", missed: "MISS", picked: "VALT", rare: "SÄLLSYNT", named: "hittade",
    hint: "Ledtråd", hintsLeft: "{n} kvar", hintNone: "Inga ledtrådar kvar", hintLine: "Född {y}, namnet börjar på {l}…",
    play: "SPELA EN MATCH", playSub: "1 mot 1 · tre i rad vinner",
    type: "Skriv en spelares namn", pick: "Välj", born: "född {y}", close: "Stäng",
    none: "Ingen spelare med det namnet i vår lista.", more: "Fortsätt skriva…",
    wrong: "{name} passar inte i den rutan.", used: "{name} finns redan på rutnätet.", right: "{name}! Snyggt.",
    doneHead: "{n} AV 9 · SÄLLSYNTHET {r}", doneSub: "Lägre är mer sällsynt.", share: "Dela", shareText: "Mitt Football Grid", copied: "Kopierad",
    next: "nästa rutnät", popPick: "{p} % av spelarna valde honom.", popRare: "Sällsynt!", noStats: "Dagens val kommer fortfarande in.",
    wc: "VÄRLDSMÄSTARE", cl: "CHAMPIONS LEAGUE-VINNARE", wcChip: "VÄRLDSMÄSTARE", clChip: "CHAMPIONS LEAGUE-VINNARE",
    match: "MATCH", finding: "Letar motståndare…", found: "MOTSTÅNDARE HITTAD", cancel: "Avbryt", you: "DU", level: "Nivå {n}",
    rules: "Nämn en spelare för att ta en ruta. Tre i rad vinner. {s} sekunder per drag.", kickoff: "AVSPARK OM {n}",
    yourTurn: "DIN TUR", theirTurn: "TUR: {name}", squares: "{n} rutor",
    tapSquare: "Tryck på en ruta och nämn en spelare. Fel namn kostar draget.", takeHint: "Ta den lediga rutan och blockera {name}.",
    thinking: "{name} tänker…", theyGot: "{name} nämnde {p}.", theyMissed: "{name} kom inte på någon.",
    youMissed: "Fel namn: draget är förlorat.", timeUp: "Tiden är ute.",
    youWin: "Du vann!", theyWin: "{name} vinner", draw: "Oavgjort", rematch: "Returmatch", newOpp: "Ny motståndare", menu: "Dagens rutnät",
    friend: "Spela med en vän", sendLink: "Skicka den här koden", copy: "Kopiera länk", making: "Hämtar kod…", getCode: "Hämta kod",
    retry: "Försök igen", noTable: "Ingen kod just nu.", arrived: "{name} är här!", loading: "Spelarna värmer upp…",
    noHelp: "Jag kan inte hjälpa dig i en match!", oppTag: "DE", keys: "Piltangenter flyttar, Enter väljer, Esc stänger.",
    home: { EN: "England", SC: "Skottland", WA: "Wales" }, bayern: "Bayern München",
  },
  ja: {
    title: "フットボールグリッド", daily: "デイリー #{n}", left: "あと{n}回", doneTag: "完了",
    head: "すべてのマスに選手を入れよう", sub: "行と列の両方に合う選手です。同じ選手は一度だけ。",
    nameIt: "選手を入れる", missed: "ミス", picked: "選択率", rare: "レア", named: "正解",
    hint: "ヒント", hintsLeft: "残り{n}", hintNone: "ヒントはもうありません", hintLine: "{y}年生まれ、名前は「{l}」から…",
    play: "対戦する", playSub: "1対1 · 3つ並べたら勝ち",
    type: "選手名を入力", pick: "選ぶ", born: "{y}年生まれ", close: "閉じる",
    none: "その名前の選手はリストにありません。", more: "続けて入力…",
    wrong: "{name}はこのマスに合いません。", used: "{name}はもうグリッドにいます。", right: "{name}！正解。",
    doneHead: "9マス中{n} · レア度 {r}", doneSub: "低いほどレアです。", share: "シェア", shareText: "私のフットボールグリッド", copied: "コピーしました",
    next: "次のグリッド", popPick: "{p}%のプレイヤーが選びました。", popRare: "レア！", noStats: "今日の回答はまだ集計中です。",
    wc: "W杯優勝", cl: "CL優勝", wcChip: "W杯優勝", clChip: "チャンピオンズリーグ優勝",
    match: "対戦", finding: "対戦相手を探しています…", found: "対戦相手が見つかりました", cancel: "キャンセル", you: "あなた", level: "レベル{n}",
    rules: "選手を答えてマスを取ろう。3つ並べたら勝ち。1手{s}秒。", kickoff: "キックオフまで{n}",
    yourTurn: "あなたの番", theirTurn: "{name}の番", squares: "{n}マス",
    tapSquare: "マスをタップして選手を答えよう。間違えると番が終わります。", takeHint: "空いたマスを取って{name}を止めよう。",
    thinking: "{name}が考えています…", theyGot: "{name}：{p}", theyMissed: "{name}は答えられませんでした。",
    youMissed: "不正解：番が終わりました。", timeUp: "時間切れ。",
    youWin: "勝ち！", theyWin: "{name}の勝ち", draw: "引き分け", rematch: "再戦", newOpp: "新しい相手", menu: "今日のグリッド",
    friend: "友だちと対戦", sendLink: "このコードを送ろう", copy: "リンクをコピー", making: "コードを準備中…", getCode: "コードを作る",
    retry: "もう一度", noTable: "今はコードがありません。", arrived: "{name}が来ました！", loading: "選手たちがウォームアップ中…",
    noHelp: "対戦中は手伝えません！", oppTag: "相手", keys: "矢印キーで移動、Enterで選ぶ、Escで閉じる。",
    home: { EN: "イングランド", SC: "スコットランド", WA: "ウェールズ" }, bayern: "バイエルン",
  },
  ko: {
    title: "풋볼 그리드", daily: "데일리 #{n}", left: "{n}번 남음", doneTag: "완료",
    head: "모든 칸에 선수를 넣어 보세요", sub: "행과 열에 모두 맞아야 해요. 같은 선수는 한 번만.",
    nameIt: "선수 넣기", missed: "놓침", picked: "선택", rare: "희귀", named: "정답",
    hint: "힌트", hintsLeft: "{n}개 남음", hintNone: "힌트가 없어요", hintLine: "{y}년생, 이름이 {l}(으)로 시작…",
    play: "대결하기", playSub: "1대1 · 세 칸을 이으면 승리",
    type: "선수 이름 입력", pick: "선택", born: "{y}년생", close: "닫기",
    none: "목록에 그 이름의 선수가 없어요.", more: "계속 입력하세요…",
    wrong: "{name}은(는) 그 칸에 맞지 않아요.", used: "{name}은(는) 이미 그리드에 있어요.", right: "{name}! 정답이에요.",
    doneHead: "9칸 중 {n} · 희귀도 {r}", doneSub: "낮을수록 희귀해요.", share: "공유", shareText: "나의 풋볼 그리드", copied: "복사했어요",
    next: "다음 그리드", popPick: "플레이어의 {p}%가 골랐어요.", popRare: "희귀!", noStats: "오늘의 선택이 아직 모이는 중이에요.",
    wc: "월드컵 우승", cl: "챔스 우승", wcChip: "월드컵 우승", clChip: "챔피언스리그 우승",
    match: "대결", finding: "상대를 찾는 중…", found: "상대를 찾았어요", cancel: "취소", you: "나", level: "레벨 {n}",
    rules: "선수를 말해 칸을 차지하세요. 세 칸을 이으면 승리. 한 턴에 {s}초.", kickoff: "{n}초 후 킥오프",
    yourTurn: "내 차례", theirTurn: "{name}의 차례", squares: "{n}칸",
    tapSquare: "칸을 눌러 선수를 말하세요. 틀리면 차례가 넘어가요.", takeHint: "빈칸을 차지해 {name}을(를) 막으세요.",
    thinking: "{name}이(가) 생각 중…", theyGot: "{name}: {p}", theyMissed: "{name}은(는) 답하지 못했어요.",
    youMissed: "틀렸어요: 차례가 넘어갔어요.", timeUp: "시간 종료.",
    youWin: "승리!", theyWin: "{name} 승리", draw: "무승부", rematch: "재대결", newOpp: "새 상대", menu: "오늘의 그리드",
    friend: "친구와 대결", sendLink: "이 코드를 보내세요", copy: "링크 복사", making: "코드를 받는 중…", getCode: "코드 받기",
    retry: "다시 시도", noTable: "지금은 코드가 없어요.", arrived: "{name}이(가) 왔어요!", loading: "선수들이 몸을 푸는 중…",
    noHelp: "대결 중에는 도와줄 수 없어요!", oppTag: "상대", keys: "화살표로 이동, Enter로 선택, Esc로 닫기.",
    home: { EN: "잉글랜드", SC: "스코틀랜드", WA: "웨일스" }, bayern: "바이에른 뮌헨",
  },
};

export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => (k in v ? String(v[k]) : `{${k}}`));
