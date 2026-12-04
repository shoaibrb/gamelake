import type { LegalSet } from "./types";

const de: LegalSet = {
  updatedLabel: "Zuletzt aktualisiert",
  about: {
    title: "Über GameLake",
    description: "GameLake ist eine kostenlose Browserspiele-Seite: {games} Spiele für allein, mit Freunden online oder an einem Gerät, in 12 Sprachen.",
    sections: [
      {
        heading: "Was GameLake ist",
        body: [
          "GameLake ist eine kostenlose Spieleseite, die im Browser auf Handy, Tablet oder Computer läuft. Es gibt {games} Spiele, alle von uns gemacht, jedes mit eigenem Look und Sound.",
          "Kategorien: Kartenspiele, Brettspiele, Denkspiele, Wortspiele, Arcade, io-Spiele und Idle-Spiele, dazu Spiele für Paare und Partys.",
        ],
      },
      {
        heading: "Zusammen spielen",
        body: [
          "{online} Spiele lassen sich online spielen. Schick einem Freund einen Link oder einen Code aus sechs Buchstaben, stell eine offene Herausforderung ein oder spielt an einem Gerät. Kommt niemand, setzt sich Hops auf den freien Platz.",
          "Mit einem Konto kannst du Freunde hinzufügen, sehen, wer online ist, und an privaten Tischen chatten (ab 13).",
        ],
      },
      {
        heading: "Jeden Tag etwas Neues",
        body: [
          "{daily} Spiele haben ein Tagesrätsel, an diesem Tag für alle gleich. Halte deine Serie, steig im Level auf, sammle Belohnungen und klettere in den Bestenlisten.",
        ],
      },
      {
        heading: "Zwölf Sprachen",
        body: [
          "Englisch, Spanisch, Portugiesisch, Türkisch, Französisch, Deutsch, Polnisch, Italienisch, Niederländisch, Schwedisch, Japanisch und Koreanisch. Wortspiele nutzen echte Wortlisten jeder Sprache: Ein deutsches Kreuzworträtsel ist wirklich deutsch.",
        ],
      },
      {
        heading: "Fair von Grund auf",
        body: [
          "Es zählt Können. Rätsel, Karten und Level kommen nur aus den Regeln des Spiels, nie daraus, wie du gespielt hast: Nichts ist darauf eingestellt, dass du verlierst. Hängst du fest? Tipp auf Hops für Zeig's mir: Er zeigt den nächsten Zug und warum.",
          "Werbung erscheint nie in einem Spiel oder auf der Startseite. Ratgeber und Spielseiten können rund um den Inhalt Anzeigen von Google zeigen.",
        ],
      },
      {
        heading: "Wie du willst",
        body: [
          "Spiel als Gast, ohne etwas auszufüllen. Ein Konto braucht nur Benutzername und Passwort, keine E-Mail, und hält deinen Fortschritt auf allen Geräten. Jedes Spiel lässt sich zum Offline-Spielen speichern.",
        ],
      },
      {
        heading: "Wer hinter GameLake steht",
        id: "contact",
        body: [
          "GameLake ist unabhängig und entwickelt seine Spiele selbst. Ideen, Fehler oder Fragen: [hello@gamelake.com](mailto:hello@gamelake.com).",
        ],
      },
      {
        heading: "Open-Source-Hinweise",
        body: [
          "Die Wortlisten nutzen Daten aus wordfreq von Robyn Speer und Mitwirkenden (CC BY-SA 4.0). Die Partieanalyse im Schach nutzt [Stockfish](https://stockfishchess.org) (GNU GPL v3; [Lizenz und Quellcode](https://gamelake.com/stockfish/README.txt)).",
        ],
      },
    ],
  },
  privacy: {
    title: "Datenschutzerklärung",
    description: "Was GameLake auf deinem Gerät und unseren Servern speichert, warum, wie lange, welche Wahl und Rechte du hast und wie du alles löschen kannst.",
    updated: "2026-12-04",
    sections: [
      {
        heading: "Kurz gesagt",
        body: [
          "GameLake erhebt so wenig wie möglich. Zum Spielen musst du uns weder deinen Namen noch deine E-Mail-Adresse geben. Wir verkaufen deine Daten nicht, und du kannst dein Konto und deine Punkte jederzeit löschen. Werbung erscheint nie in einem Spiel; Ratgeber und Spielseiten können rund um den Inhalt Anzeigen von Google zeigen, die Cookies nur mit deiner Einwilligung nutzen, wo das Gesetz es verlangt.",
        ],
      },
      {
        heading: "Wer GameLake betreibt",
        body: ["GameLake (gamelake.com) ist für die hier beschriebenen Daten verantwortlich. Kontakt: hello@gamelake.com."],
      },
      {
        heading: "Was auf deinem Gerät gespeichert wird",
        body: [
          "Damit die Spiele funktionieren, speichern wir einige Dinge im lokalen Speicher (Local Storage) deines Browsers: deinen Spielfortschritt und gespeicherte Spiele, Einstellungen wie den Ton, dein Level, deine XP und die Belohnungen, die du nutzt, sowie, sobald du ein Spiel beendet hast, einen zufälligen Sitzungsschlüssel, der dieses Gerät mit deinem Gastspieler oder deinem Konto verknüpft.",
          "Solange ein Tab offen ist, merkt er sich außerdem eine kurze Markierung der neuesten Daten, die er von unserer Datenbank bekommen hat, damit die Seiten, die du als Nächstes öffnest, deine neuesten Punkte und Einstellungen zeigen. Sie enthält nichts über dich und wird gelöscht, wenn du den Tab schließt.",
          "Diese Daten bleiben auf deinem Gerät. Du kannst sie jederzeit entfernen, indem du die Daten dieser Website in deinem Browser löschst.",
        ],
      },
      {
        heading: "Was auf unseren Servern gespeichert wird",
        body: [
          "Spielerprofil: eine zufällige Spieler-ID, dein Spitzname (ein zufälliger wie \"Ripple902\", bis du ihn änderst), dein Level, die Belohnungen, die du nutzt, und dein Spielfortschritt, damit er auf einem anderen Gerät wiederhergestellt werden kann. Außerdem speichern wir ein ungefähres Land (ein zweibuchstabiger Code von Cloudflare, nie deine IP-Adresse oder Stadt), das unser Team neben deinem Profil sieht.",
          "Konto (nur wenn du eines erstellst): dein Benutzername und ein sicher gehashtes Passwort. Wir speichern niemals dein Passwort selbst, und eine E-Mail-Adresse nur, wenn du eine hinzufügst oder dich mit Google oder Discord anmeldest (siehe unten). Wenn du nicht mehr in dein Konto kommst, kann unser Team einen Einmal-Link erstellen (einmal nutzbar, 24 Stunden gültig), mit dem du ein neues Passwort wählst; wir sehen es nie. Änderungen, die unser Team an einem Konto vornimmt, etwa ein korrigierter Punktestand oder eine geschenkte Belohnung, halten wir fest, bis das Konto gelöscht wird. Manche Spiele speichern außerdem eine Kopie deines Spielstands in deinem Konto, damit du auf einem anderen Gerät weiterspielen kannst (vorerst: Puddle to Sea, Starseed, Candy Counter, Lantern Night, Scribble Scuffle, Armory Range). Sie wird bei jedem Spielen ersetzt und mit deinem Konto gelöscht.",
          "Punkte: das Spiel, der Modus, die Punktzahl, ob du gewonnen hast und wann du gespielt hast, damit die Bestenlisten und dein Verlauf funktionieren. Dein Spitzname, dein Level, dein Rahmen und dein Titel werden in den Bestenlisten öffentlich angezeigt.",
          "Ligen (mit Konto): Jede beendete Runde fügt auf unserem Server Ligapunkte hinzu, aus dem Spiel, dem Modus, ob du gewonnen hast, und dem Tag; Online-Spiele trägt der Tisch-Server ein. Wir speichern für jede Woche deine Punkte, Liga und Gruppe, die Tage, an denen du gespielt hast, wie jede Woche endete (Platz und ob du auf- oder abgestiegen bist), Ligapreise, die Spiele, in denen du Punkte bekommen hast, und Anstupser unter Freunden (einer pro Tag). Dein Spitzname, deine Flagge, dein Level, Rahmen, Punkte und Spieltage sind für die anderen Spieler deiner Gruppe und auf den Ranglisten sichtbar. Tageszähler werden nach 3 Tagen gelöscht, Anstupser nach 2; der Wochenverlauf bleibt, solange du ein Konto hast, und wird mit ihm gelöscht. Dieses Gerät merkt sich die zuletzt gesehenen Plätze deiner Gruppe (gl-lb-seen) und noch zu sendende Runden (gl-league-q).",
          "Anonyme Nutzungszahlen: Jeden Tag zählen wir, wie oft Seiten aufgerufen und Spiele gestartet und beendet werden, nach Sprache und Geräteart (Handy, Tablet oder Desktop). Diese Zahlen sind nicht mit dir, deinem Gerät oder deiner IP-Adresse verknüpft. Um Besucher von Seitenaufrufen zu unterscheiden, bekommt jeder Besuch zusätzlich einen Tages-Besuchercode: einen Einweg-Code aus deiner IP-Adresse und deinem Browsertyp, gemischt mit einem Zufallsschlüssel, der sich jeden Tag ändert und danach gelöscht wird. Die IP-Adresse speichern wir nie; der Code lässt keinen Rückschluss auf dich zu, ist jeden Tag ein anderer und wird nach 35 Tagen gelöscht.",
          "Besuchs- und Spielaktivität: Während eines Besuchs speichern wir, welche Spiele du öffnest, startest, beendest oder abbrichst, wie lange du aktiv spielst (nur solange die Seite offen ist und du sie benutzt) und ob du ein Spiel teilst, jemanden einlädst oder eine Revanche willst, zusammen mit Ländercode, Geräteart, Sprache und woher du kamst (zum Beispiel von einer Suchmaschine, aus der App, die den Link geöffnet hat, oder über die Kampagnen-Kennzeichnung eines Links) und die Seite, auf der du angekommen bist. Wenn du ein Konto oder ein Gastprofil hast, wird das damit verknüpft, damit unser Team die Aktivität eines Spielers sehen kann. Um wiederkehrende Besucher zu zählen, setzen wir ein Cookie, gl_v, mit einem zufälligen Code. Es wird nur an unsere Zähladresse gesendet, gilt 13 Monate und wird erneuert, wenn du wiederkommst. Wo das Gesetz eine Einwilligung verlangt (EU/EWR, Vereinigtes Königreich, Schweiz, Türkei und Brasilien), wird es erst gesetzt, nachdem du im Cookie-Hinweis zugestimmt hast, und nie, wenn dein Browser das Signal Global Privacy Control sendet; lehnst du später ab, wird es bei deinem nächsten Besuch gelöscht. Um Bots herauszufiltern, prüfen wir außerdem, ob ein Besuch aus dem Netz eines Rechenzentrums kommt. Diese Daten werden nach 13 Monaten gelöscht. Außerdem zählen wir, wann das Logo oder die Schaltfläche eines Sponsors angezeigt oder angetippt wird und wann eine gesponserte Belohnung verdient oder getragen wird, um Sponsoren Gesamtzahlen zu nennen; Sponsoren erfahren nie, wer du bist. Für jede Spielrunde zählen wir außerdem, wie oft du im Spiel tippst oder eine Taste drückst, und vermerken, ob du gegangen bist, während der Startbildschirm noch zu sehen war, damit wir sehen, wo ein Spiel Leute verliert. Wenn wir eine Benachrichtigung veröffentlichen (in der Glocke unter Profil oder als Karte in der Ecke der Seite), zählen wir, wann sie angezeigt, geschlossen oder ihr Button angetippt wird. Dein Browser merkt sich, welche Benachrichtigungen du gesehen und geschlossen hast (gl-notice-seen, gl-notice-closed, gl-notice-shown), und mit einem Konto werden die geschlossenen mit deinem Fortschritt gespeichert, damit sie auch auf deinen anderen Geräten geschlossen bleiben. Wenn du einen Einladungslink teilst oder öffnest, einen Online-Tisch erstellst oder ihm beitrittst oder ein Schnellspiel startest, speichern wir auch den kurzen Code dieses Tisches und ob du einen Platz bekommen hast (und wenn nicht, warum: zum Beispiel war der Tisch voll oder unser Server hat nicht geantwortet), damit unser Team sieht, welche Einladungen funktionieren und wer mit wem gespielt hat. Außerdem notieren wir die Zeitzone deines Geräts (zum Beispiel UTC+3), damit unser Team die Spielzeiten in deiner eigenen Uhrzeit sieht. Bei manchen Spielen notieren wir außerdem, wie weit eine Runde gekommen ist (zum Beispiel welche Frage, Karte oder welches Schloss du erreicht hast), damit wir sehen, wo Leute aufhören. Außerdem speichern wir, welche Seiten du während eines Besuchs öffnest (zum Beispiel eine Anleitung, ein Spiel oder eine Kategorieseite), in welcher Reihenfolge und wie lange du auf jeder aktiv bist, damit wir sehen, welche Seiten gelesen werden und ob danach gespielt wird. Diese Seitenaufzeichnungen werden nach 100 Tagen gelöscht.",
          "Fehlerberichte: Wenn auf einer Seite etwas schiefgeht, schickt sie uns die Fehlermeldung, die Seite und das Spiel, die Version der Website und eine kurze Gerätebeschreibung (zum Beispiel \"iOS, Safari, Handy\"), damit wir es beheben können. Nichts davon identifiziert dich, und die Berichte werden nach 30 Tagen gelöscht.",
          "Sicherheitsprotokolle: Um zu verhindern, dass jemand Passwörter errät oder die Website mit Anfragen überflutet, speichern wir kurzzeitig die IP-Adresse, die für Anmelde-, Registrierungs- und Gasterstellungsversuche verwendet wird. Diese Protokolle werden nach 24 Stunden gelöscht.",
        ],
      },
      {
        heading: "Anmelden mit Google, Discord oder E-Mail",
        body: [
          "Du kannst dich statt mit einem Passwort mit Google oder Discord registrieren oder anmelden. Dann bekommen wir von dort die Nummer deines Kontos dort, den Namen, den du dort nutzt, und deine E-Mail-Adresse (von Discord nur, wenn Discord sie bestätigt hat). Wir nutzen sie nur, um dich anzumelden, den Namen beim ersten Mal anzuzeigen und damit dich „Passwort vergessen?“ erreicht. Wir posten nie etwas für dich und bekommen nie deine Kontakte oder dein Passwort. Google oder Discord kannst du unter Ich › Einstellungen › Anmeldewege trennen (solange ein Weg zum Anmelden bleibt); wenn du dein Konto löschst, wird alles gelöscht.",
          "Wenn du selbst eine E-Mail hinzufügst, schicken wir eine Nachricht mit einem Link zum Bestätigen; der Link gilt 24 Stunden. Wenn du „Passwort vergessen?“ nutzt, schicken wir einen Link an die E-Mail deines Kontos, damit du selbst ein neues Passwort festlegst; er gilt einmal, 30 Minuten lang. Wir schicken keine anderen E-Mails und setzen dich auf keine Mailingliste. Die E-Mails gehen über den E-Mail-Dienst von Cloudflare raus.",
        ],
      },
      {
        heading: "Chat an privaten Tischen",
        body: [
          "An Tischen, die über den Link eines Freundes geöffnet werden, können Spieler mit Konto, die 3 Online-Spiele beendet haben, Nachrichten schreiben; an Tischen aus der Schnellsuche gibt es nur vorgefertigte Emotes. Der Chat ist ab 13 Jahren.",
          "Jede geschriebene Nachricht wird mit deiner Spieler-ID, deinem Benutzernamen, dem Tischcode, dem Spiel und der Uhrzeit gespeichert, auch Nachrichten, die unser automatischer Filter gestoppt hat (sie werden niemandem gezeigt). Wir speichern sie 30 Tage, um Meldungen prüfen und Spieler schützen zu können, und löschen sie dann. Wird ein Spieler gemeldet, verwarnt, stummgeschaltet oder gesperrt, bleiben seine Nachrichten bei diesem Fall bis zu 1 Jahr gespeichert.",
          "Meldet jemand einen Spieler, enthält die Meldung eine Kopie der letzten Nachrichten am Tisch. Meldungen, Stummschaltungen und Sperren sowie deine Einsprüche speichern wir 1 Jahr als Nachweis, wie wir sie behandelt haben; wenn das Gesetz es verlangt, können sie an Behörden weitergegeben werden. Wenn du die Nachrichten von jemandem ausblendest, ändert das nur deinen Bildschirm und wird nicht gespeichert.",
          "Damit gesperrte Spieler nicht einfach ein neues Konto anlegen, speichern wir außerdem einen verschlüsselten Fingerabdruck des Netzwerks, aus dem du schreibst: einen nicht umkehrbaren, mit einem Schlüssel gebildeten Hash deiner IP-Adresse (die Adresse selbst wird nie gespeichert). Er wird nach 30 Tagen gelöscht. Wird ein Konto gesperrt, bleiben die Fingerabdrücke seiner Netzwerke gespeichert, solange die Sperre läuft, höchstens 30 Tage, und ein nach der Sperre angelegtes Konto, das aus einem davon schreibt, wird angehalten, bis wir nachgesehen haben. Konten, die vor der Sperre angelegt wurden, sind nie betroffen.",
          "Der Filter und die automatischen Stummschaltungen laufen auf unseren Servern; ein Mensch aus unserem Team prüft Meldungen und Einsprüche. Gegen eine Stummschaltung oder Sperre kannst du einmal im Chat Einspruch erheben.",
        ],
      },
      {
        heading: "Freunde, Herausforderungen und Mitteilungen",
        body: [
          "Bevor du chattest oder Freunde hinzufügst, fragen wir nach deinem Geburtsjahr. Wir speichern nur, ob du 13 oder älter bist, nie das Jahr: in deinem Konto und auf diesem Gerät (gl-age). Unter 13 gibt es keinen Chat und keine Freunde; alle Spiele, auch online, funktionieren weiter. Um Kinder unter 13 zu schützen, werden Chatnachrichten automatisch darauf geprüft, ob jemand sagt, dass er jünger als 13 ist, und Spieler können jemanden melden, der jünger als 13 wirkt. Unser Team kann sich dann den Chat, die Spiele und die Mitspieler dieses Kontos ansehen und das Konto auf „unter 13“ setzen oder die Altersfrage erneut stellen.",
          "Mit einem Konto kannst du Freunde hinzufügen. Wir speichern deine Freunde, Freundschaftsanfragen (nach 60 Tagen ohne Antwort gelöscht), die Spieler, die du blockierst, und mit welchem Konto du wann online gespielt hast (nach 90 Tagen gelöscht; für „Ihr habt zusammen gespielt“ und dafür, wer dir Anfragen schicken darf). Deine Privatsphäre-Einstellungen (wer Anfragen schicken, dich herausfordern und dich online sehen darf) bleiben in deinem Konto. Alles startet privat, und alles wird mit deinem Konto gelöscht.",
          "Offene Herausforderungen, die du stellst, bleiben höchstens 10 Minuten mit deinem Spielernamen, Level und dem Spiel auf unserem Tisch-Server; sonst wird nichts gespeichert. Freunde sehen, dass du online bist, nur solange GameLake in einem deiner Tabs offen ist, und nur wenn du es erlaubst. An einem Online-Tisch sehen die anderen Spieler eine kleine Flagge des Landes, aus dem deine Verbindung kommt; der Tisch vergisst sie, wenn er schließt.",
          "Wenn Freunde sehen dürfen, dass du online bist, sehen sie auch, auf welcher Spielseite du gerade bist („Spielt Schach“); sobald du sie schließt, bleibt nichts gespeichert. Bei einem Spiel zwischen zwei Konten speichern wir, wie oft jeder von euch in diesem Spiel gegen den anderen gewonnen hat (nach einem Jahr gelöscht), damit Freunde „du führst 2–1 gegen sie“ zeigen kann.",
          "Wenn du Mitteilungen einschaltest, speichern wir die Push-Adresse deines Browsers, Sprache und Zeitzone und, wenn du angemeldet bist, dein Konto, damit dich die Herausforderung eines Freundes oder eine angenommene Herausforderung erreicht. Jeder Push ist leer; dein Gerät fragt uns nach dem Text, den wir 30 Tage in deinem Postfach im Profil aufbewahren. Zwischen 23 und 8 Uhr deiner Zeit schicken wir keine. Ausschalten jederzeit unter Profil › Einstellungen.",
          "Unter Profil › Einstellungen wählst du, welche Mitteilungen kommen: Tagesrätsel, Serie läuft ab (um 20 Uhr, aus deinem gespeicherten Fortschritt: letzter Tag mit Tagesrätsel, Serie und Schilde), Herausforderungen und Revanchen, neue Belohnungen (etwa die Krone der letzten Woche). Diese Wahl speichern wir mit deiner Push-Adresse und auf diesem Gerät (gl-push-off). Mit einem Konto landen Herausforderungen, eine ablaufende Serie und Kronen auch bei ausgeschalteten Mitteilungen in deinem Postfach im Profil; dieses Gerät merkt sich, was du dort gelesen oder weggeklickt hast und welche Belohnungen es freigeschaltet gesehen hat (gl-inbox-read, gl-inbox-hide, gl-rw-known, gl-rw-log). Dein Fortschritt speichert außerdem ein paar Zahlen je Monat (gespielte Spiele, dein Lieblingsspiel, deine längste Tagesrätsel-Serie, dein bester Wochenplatz und neue Abzeichen) für den Monatsrückblick im Profil; das Bild dazu entsteht auf deinem Gerät und geht nirgendwohin, außer du teilst oder speicherst es. Dieses Gerät merkt sich, wann du dein Profil zuletzt geöffnet hast, und deinen Wochenplatz (gl-me-seen, gl-me-rank0), für die Karte „Während du weg warst“ und die Plätze, die du diese Woche gutgemacht hast. Wenn der Spieler direkt über dir in der Wochenliste einen deiner Rekorde knackt, zeigen Profil und Postfach das an, aus den Punkten, die schon in den Bestenlisten stehen; dieses Gerät merkt sich, wann es das zuerst gezeigt hat (gl-rival-seen).",
        ],
      },
      {
        heading: "Wenn du uns ein Spiel einreichst",
        body: [
          "Wenn du über die Seite „Für Entwickler“ ein Spiel einreichst, speichern wir deinen Namen oder den Namen deines Studios, deine E-Mail-Adresse, Titel, Beschreibung, Kategorie und Sprachen des Spiels, die angegebenen Links, die Sprache der Seite und den Zeitpunkt. Wir nutzen das nur, um das Spiel zu prüfen und dir mit deiner Einwilligung dazu zu antworten. Wir tragen dich in keinen Newsletter ein.",
          "Einreichungen bewahren wir bis zu 12 Monate nach Abschluss der Prüfung auf, bei veröffentlichten Spielen länger (damit wir dich nennen können). Schreib an hello@gamelake.com, dann löschen wir deine früher. Gegen Spam wird die IP-Adresse, mit der das Formular gesendet wurde, bis zu 24 Stunden in unseren Sicherheitsprotokollen gespeichert.",
          "Eingebettete Spiele: Wenn ein GameLake-Spiel auf einer anderen Website eingebettet ist, zählen wir, wie oft es pro Tag und auf welcher Website (nur der Domainname) geladen wird und wie viele verschiedene Personen es an dem Tag gesehen haben, mit demselben Tagescode. Eingebettete Spiele legen kein Spielerprofil an und senden keine Punkte; der Fortschritt bleibt im Browser.",
        ],
      },
      {
        heading: "Wenn du uns eine E-Mail schreibst",
        body: [
          "Wenn du an hello@gamelake.com schreibst, speichern wir deine Nachricht, deine E-Mail-Adresse und deinen Namen so, wie dein Mailprogramm sie sendet, Anhänge und unsere Antworten in unserem eigenen Postfach bei Cloudflare (Cloudflare stellt auch die E-Mails zu, die wir senden). Wir nutzen sie nur, um dir zu antworten, und setzen dich nie auf eine Mailingliste. Wir bewahren ein Gespräch bis zu 2 Jahre nach der letzten Nachricht auf; Nachrichten, die wir löschen oder als Spam markieren, werden nach 30 Tagen entfernt. Sag uns Bescheid, dann löschen wir deine früher.",
        ],
      },
      {
        heading: "Wenn du GameLake auf Patreon unterstützt",
        onlyWhen: "support",
        body: [
          "Wenn du GameLake auf Patreon unterstützt, wickelt Patreon die Zahlungen nach seiner eigenen Datenschutzerklärung ab; deine Karten- oder Bankdaten sehen wir nie. Wenn du Patreon mit deinem GameLake-Konto verbindest, teilt uns Patreon nur deine Patreon-Kontonummer mit, ob du GameLake unterstützt und mit wie viel im Monat. Das speichern wir bei deinem Konto, um deine Vorteile und dein Abzeichen ein- oder auszuschalten, und Patreon sagt uns Bescheid, wenn sich etwas ändert. Dein GameLake-Name kann an der Wand der Unterstützer stehen (nie der Betrag); du kannst ihn unter Ich › Einstellungen ausblenden oder Patreon trennen, und er wird mit deinem Konto gelöscht.",
        ],
      },
      {
        heading: "Wofür wir die Daten verwenden",
        body: [
          "Wir verwenden diese Daten nur, um die Spiele zu betreiben, deinen Fortschritt zu speichern, Bestenlisten anzuzeigen, die Website sicher zu halten und zu verstehen, welche Spiele den Leuten Spaß machen. Unsere Rechtsgrundlage ist die Bereitstellung des Dienstes, den du anforderst, und unser berechtigtes Interesse daran, ihn sicher zu halten und zu verbessern.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "GameLake verwendet zum Spielen keine Cookies. Wir setzen ein Sicherheits-Cookie für Website-Administratoren. Außerdem nutzen wir Google Analytics (Google Ireland Limited und Google LLC), das die Cookies _ga und _ga_ mit einem Code setzt. Sie halten bis zu 2 Jahre und helfen uns zu sehen, welche Seiten und Spiele genutzt werden, mit anonymisierter IP-Adresse. Wo das Gesetz deine Einwilligung verlangt (EU/EWR, Vereinigtes Königreich, Schweiz, Türkei und Brasilien), fragen wir einmal mit einem kleinen Hinweis, und ohne deine Zustimmung wird nichts von Google geladen; \"Ablehnen\" gilt genauso wie \"Akzeptieren\". Anderswo, auch in den USA, läuft Google Analytics, sofern du nicht widersprichst. Überall kannst du deine Entscheidung jederzeit über \"Cookie-Einstellungen\" im Footer ändern (Ablehnen löscht die Cookies), und wir beachten das Global-Privacy-Control-Signal deines Browsers. In der EU/im EWR, im Vereinigten Königreich und in der Schweiz kann dieser Hinweis die Einwilligungsabfrage von Google sein, die auch nach den Anzeigen in unseren Ratgebern fragt (siehe \"Anzeigen in Ratgebern\"). Unser eigener Besuchszähler setzt außerdem ein Cookie, gl_v (ein zufälliger Code zum Zählen wiederkehrender Besucher, 13 Monate), nach denselben Einwilligungsregeln. Unser Hinweis hat außerdem „Weitere Optionen“, wo du Analyse und personalisierte Werbung getrennt erlauben kannst; ist personalisierte Werbung aus, nutzt die Werbung auf GameLake keine Cookies, um ein Profil von dir zu erstellen.",
        ],
      },
      {
        heading: "Anzeigen in Ratgebern",
        body: [
          "Unsere Strategie-Ratgeber können Anzeigen von Google AdSense (Google Ireland Limited und Google LLC) zeigen. Die Spiele selbst und die Startseite zeigen nie Werbung. Spielseiten können Anzeigen rund um das Spiel zeigen (daneben, unter der Spielereihe und neben der Anleitung), nie im Spiel selbst; alles in diesem Abschnitt über Ratgeberseiten gilt auch für sie. In den Ratgebern können Google und seine Werbepartner Cookies und ähnliche Technologien nutzen, um Anzeigen auszuliefern, zu begrenzen, wie oft du sie siehst, sie zu messen und Betrug zu verhindern, und, wenn du es erlaubst, Anzeigen nach deinen Interessen auszuwählen. Google ist dafür eigenständig verantwortlich; wie Google Daten nutzt, erfährst du unter [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites).",
          "In der EU/im EWR, im Vereinigten Königreich und in der Schweiz fragen wir mit der Einwilligungsabfrage von Google, die die Zwecke und Werbepartner auflistet; du kannst zustimmen, ablehnen oder auswählen und deine Entscheidung jederzeit über \"Cookie-Einstellungen\" im Footer ändern. Wenn du ablehnst, können Ratgeber weiterhin einfache Anzeigen zeigen, die keine Cookies für ein Profil von dir nutzen. In den USA kannst du personalisierte Anzeigen über den Datenschutz-Link abschalten, den Google in den Ratgebern zeigt, oder jederzeit unter [myadcenter.google.com](https://myadcenter.google.com).",
          "Drittanbieter, darunter Google, verwenden Cookies, um Anzeigen auf Grundlage deiner früheren Besuche auf GameLake oder anderen Websites auszuliefern. Mit Werbe-Cookies können Google und seine Partner dir Anzeigen auf Grundlage deiner Besuche auf GameLake und/oder anderen Websites im Internet zeigen. Personalisierte Werbung kannst du in Googles [Anzeigeneinstellungen](https://adssettings.google.com) deaktivieren, und Cookies mancher Drittanbieter für personalisierte Werbung unter [aboutads.info](https://www.aboutads.info/choices/) (in Europa unter [youronlinechoices.eu](https://www.youronlinechoices.eu)).",
        ],
      },
      {
        heading: "Wer sonst noch Daten verarbeitet",
        body: [
          "Die Website wird von Cloudflare gehostet, das die Seiten ausliefert und die Datenbank speichert. Wie jeder Webhoster verarbeitet Cloudflare deine IP-Adresse, um die Website auszuliefern und vor Angriffen zu schützen. Wenn du Analyse-Cookies akzeptierst, erhält außerdem Google (Google Analytics) deine Seitenaufrufe und eine anonymisierte IP-Adresse und handelt als unser Auftragsverarbeiter; die Daten können mit den Standardgarantien von Google in Länder außerhalb deines Landes übermittelt werden. Unter derselben Wahl zählt Ahrefs (Ahrefs Pte. Ltd., Singapur) mit Ahrefs Web Analytics Seitenaufrufe für uns: Es setzt keine Cookies und speichert nichts auf deinem Gerät, erhält die Seitenadresse, woher du kamst, und deine IP-Adresse (nur um dein Land zu bestimmen, nicht gespeichert) und handelt als unser Auftragsverarbeiter. Darüber hinaus teilen wir deine Daten mit niemandem sonst.",
          "In den Ratgebern erhalten Google (AdSense) und die in Googles Einwilligungsabfrage genannten Werbepartner Daten wie deine IP-Adresse und Geräteinformationen, um Anzeigen auszuliefern und zu messen, wie unter \"Anzeigen in Ratgebern\" beschrieben.",
        ],
      },
      {
        heading: "Wie lange wir die Daten aufbewahren",
        body: [
          "Wir bewahren dein Profil, dein Konto und deine Punkte auf, bis du sie löschst. Gastspieler, die lange nicht gespielt haben, können entfernt werden. Sicherheitsprotokolle werden nach 24 Stunden gelöscht.",
        ],
      },
      {
        heading: "Deine Möglichkeiten und Rechte",
        body: [
          "Auf der Seite Meine Spiele kannst du jederzeit deinen Spitznamen ändern, dich abmelden oder dein Konto und alle deine Punkte löschen. Je nachdem, wo du lebst, hast du möglicherweise auch das Recht, auf deine Daten zuzugreifen, sie berichtigen, exportieren oder löschen zu lassen oder ihrer Verwendung zu widersprechen; schreib an hello@gamelake.com, und wir helfen dir. Du kannst dich außerdem bei deiner örtlichen Datenschutzbehörde beschweren.",
        ],
      },
      {
        heading: "Kinder",
        body: [
          "GameLake ist eine Website für ein allgemeines Publikum, und jeder kann als Gast spielen. Wir erheben wissentlich keine personenbezogenen Daten von Kindern unter 13 Jahren, die über das hinausgehen, was zum Betrieb der Spiele nötig ist. Wenn du glaubst, dass ein Kind ein Konto erstellt hat, kontaktiere uns, und wir löschen es.",
        ],
      },
      {
        heading: "Änderungen",
        body: ["Wenn wir ändern, wie wir mit Daten umgehen, aktualisieren wir diese Seite und das Datum oben."],
      },
    ],
  },
  terms: {
    title: "Nutzungsbedingungen",
    description: "Die einfachen Regeln für die Nutzung von GameLake: Konten und Spitznamen, fair spielen, unsere Inhalte, Spiele einbetten, Einsendungen und Änderungen.",
    updated: "2026-11-21",
    sections: [
      {
        heading: "GameLake nutzen",
        body: [
          "Die Nutzung von GameLake ist für die private Unterhaltung kostenlos. Indem du spielst, stimmst du diesen Bedingungen zu. Wenn du nicht einverstanden bist, nutze die Website bitte nicht.",
        ],
      },
      {
        heading: "Konten und Spitznamen",
        body: [
          "Behalte dein Passwort für dich; du bist für alles verantwortlich, was in deinem Konto passiert. Spitznamen erscheinen öffentlich in den Bestenlisten, verwende also keine Namen, die beleidigend sind, sich als jemand anderes ausgeben oder persönliche Informationen enthalten. Wir können jeden Spitznamen ändern oder jedes Konto entfernen, das gegen diese Regeln verstößt.",
        ],
      },
      {
        heading: "Fair spielen",
        body: [
          "Schummle nicht, verwende keine Bots oder Skripte, reiche keine gefälschten Punktzahlen ein und versuche nicht, die Website lahmzulegen, zu überlasten oder dir unbefugten Zugriff darauf zu verschaffen. Wir können Punkte entfernen und Spieler sperren, die das tun.",
        ],
      },
      {
        heading: "Chat",
        body: [
          "Sei freundlich. Keine Beleidigungen, kein Hass, keine sexuellen Inhalte, Drohungen, Spam oder Werbung, und frag nie nach persönlichen Daten und gib keine weiter (echte Namen, Adressen, Telefonnummern, soziale Netzwerke oder andere Apps). Versuch nicht, den Filter zu umgehen.",
          "Nachrichten, die gegen diese Regeln verstoßen, werden automatisch gestoppt; wer sie wiederholt, wird stummgeschaltet: 2 in 10 Minuten für eine Stunde, eine dritte am selben Tag für 24 Stunden. Meldungen von 2 Personen schalten dich stumm, bis wir nachgesehen haben. Wir können jeden verwarnen, stummschalten, aus dem Chat sperren oder sein Konto schließen; 3 bestätigte Verwarnungen oder Stummschaltungen in einem Jahr führen zu 7 Tagen Chatsperre. Du kannst einmal im Chat Einspruch erheben. Ein neues Konto, um eine Sperre zu umgehen, ist nicht erlaubt: Neue Konten, die aus dem Netzwerk eines gesperrten Spielers chatten, werden angehalten, bis wir nachgesehen haben.",
        ],
      },
      {
        heading: "Unsere Inhalte",
        body: [
          "Die Spiele, Grafiken, Figuren (einschließlich Hops), Texte und der Code auf GameLake gehören GameLake. Du darfst gern Links und Screenshots teilen, aber bitte kopiere die Spiele oder Grafiken nicht und veröffentliche sie nicht erneut.",
        ],
      },
      {
        heading: "Spiele einbetten",
        body: [
          "Du darfst die eigenen Spiele von GameLake kostenlos auf deiner Website einbetten, mit dem Code aus dem Einbetten-Button oder von der Seite „Für Entwickler“. Lass den Rahmen, die GameLake-Leiste und den Link darunter, wie sie sind: nicht beschneiden, abdecken, überlagern oder ausblenden. Gib die Spiele nicht als deine eigenen aus und bette sie nicht auf Seiten mit illegalen, pornografischen, hetzerischen oder Glücksspiel-Inhalten ein. Das Einbetten gibt dir keine weiteren Rechte an den Spielen. Wir können das Einbetten für Websites sperren, die gegen diese Regeln verstoßen (statt des Spiels erscheint dann ein Link zum Spielen auf GameLake), und Spiele jederzeit ändern oder einstellen.",
        ],
      },
      {
        heading: "Eingereichte Spiele",
        body: [
          "Wenn du uns ein Spiel schickst, bleibt das Urheberrecht bei dir. Du gibst GameLake eine kostenlose, nicht exklusive, weltweite Lizenz, das Spiel zu hosten, anzupassen, zu übersetzen und mit GameLake-Branding zu zeigen, auch eingebettet auf anderen Websites, und du bestätigst, dass du die Rechte an allem darin besitzt. Im Gegenzug nennen wir dich mit Namen und Link auf der Spielseite und in unseren Credits. Wir bezahlen keine Einreichungen und sind nicht verpflichtet, ein Spiel zu veröffentlichen. Angenommene Spiele prüfen und bauen wir selbst neu; eingereichter Code läuft auf GameLake nie ungeprüft.",
        ],
      },
      {
        heading: "Keine Garantien",
        body: [
          "Wir geben uns viel Mühe, damit GameLake reibungslos läuft, aber die Website wird so bereitgestellt, wie sie ist, ohne Garantien. Fortschritt, der nur auf deinem Gerät gespeichert ist, kann verloren gehen, wenn die Daten deines Browsers gelöscht werden. Soweit gesetzlich zulässig, haftet GameLake nicht für Verluste, die aus der Nutzung der Website entstehen.",
        ],
      },
      {
        heading: "Änderungen",
        body: [
          "Wir können die Spiele und diese Bedingungen von Zeit zu Zeit aktualisieren. Das Datum oben zeigt die neueste Version. Fragen? Schreib an hello@gamelake.com.",
        ],
      },
    ],
  },
};

export default de;
