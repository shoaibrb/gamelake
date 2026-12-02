/**
 * The two emails GameLake sends to players by itself (server/auth.ts): the "Forgot password?" link and the link that
 * confirms an email typed in Me › Sign-in methods. In the language the player was reading the site in. The body uses the
 * Inbox composer's marks (src/lib/mailTemplate.ts): **bold** and [button: words](link).
 */
import type { Locale } from "../src/lib/i18n";

type W = {
  resetSubject: string;
  resetBody: (name: string, username: string, link: string, min: number) => string;
  resetWhy: string;
  checkSubject: string;
  checkBody: (name: string, link: string) => string;
  checkWhy: string;
};

const W: Record<Locale, W> = {
  en: {
    resetSubject: "Set a new GameLake password",
    resetBody: (n, u, l, m) =>
      `Hi ${n}, here's your link.\n\nSomeone (hopefully you) asked to reset the password for **${u}**. Tap the button and choose a new one. Your points, streak and rewards stay as they are.\n\n[button: Set a new password](${l})\n\nThe link works once, for ${m} minutes. Didn't ask for this? Ignore this email: your password stays the same.`,
    resetWhy: "You're getting this because someone asked for a new password on gamelake.com.",
    checkSubject: "Confirm your email for GameLake",
    checkBody: (n, l) => `Hi ${n},\n\nTap the button to confirm this is your email. Then you can sign in with it and reset your password yourself if you ever forget it.\n\n[button: Confirm my email](${l})\n\nThe link works for 24 hours. Didn't add this email on GameLake? Just ignore this.`,
    checkWhy: "You're getting this because this email was added to a GameLake account.",
  },
  es: {
    resetSubject: "Elige una contraseña nueva para GameLake",
    resetBody: (n, u, l, m) =>
      `Hola, ${n}. Aquí tienes tu enlace.\n\nAlguien (esperamos que tú) pidió cambiar la contraseña de **${u}**. Pulsa el botón y elige una nueva. Tus puntos, tu racha y tus premios siguen igual.\n\n[button: Elegir contraseña nueva](${l})\n\nEl enlace funciona una vez y durante ${m} minutos. ¿No lo pediste tú? Ignora este correo: tu contraseña no cambia.`,
    resetWhy: "Te llega porque alguien pidió una contraseña nueva en gamelake.com.",
    checkSubject: "Confirma tu correo en GameLake",
    checkBody: (n, l) => `Hola, ${n}:\n\nPulsa el botón para confirmar que este es tu correo. Así podrás entrar con él y cambiar tu contraseña tú mismo si algún día la olvidas.\n\n[button: Confirmar mi correo](${l})\n\nEl enlace funciona durante 24 horas. ¿No añadiste este correo en GameLake? Ignora este mensaje.`,
    checkWhy: "Te llega porque este correo se añadió a una cuenta de GameLake.",
  },
  pt: {
    resetSubject: "Crie uma senha nova no GameLake",
    resetBody: (n, u, l, m) =>
      `Oi, ${n}! Aqui está o seu link.\n\nAlguém (tomara que você) pediu para trocar a senha de **${u}**. Toque no botão e escolha uma nova. Seus pontos, sua sequência e suas recompensas continuam iguais.\n\n[button: Criar senha nova](${l})\n\nO link funciona uma vez, por ${m} minutos. Não foi você? Ignore este e-mail: sua senha continua a mesma.`,
    resetWhy: "Você recebeu isto porque alguém pediu uma senha nova em gamelake.com.",
    checkSubject: "Confirme seu e-mail no GameLake",
    checkBody: (n, l) => `Oi, ${n}!\n\nToque no botão para confirmar que este é o seu e-mail. Assim você pode entrar com ele e trocar a senha sozinho se esquecer.\n\n[button: Confirmar meu e-mail](${l})\n\nO link funciona por 24 horas. Não adicionou este e-mail no GameLake? É só ignorar.`,
    checkWhy: "Você recebeu isto porque este e-mail foi adicionado a uma conta do GameLake.",
  },
  tr: {
    resetSubject: "GameLake için yeni şifre belirle",
    resetBody: (n, u, l, m) =>
      `Merhaba ${n}, bağlantın burada.\n\nBiri (umarız sensin) **${u}** hesabının şifresini sıfırlamak istedi. Düğmeye dokun ve yeni bir şifre seç. Puanların, serin ve ödüllerin olduğu gibi kalır.\n\n[button: Yeni şifre belirle](${l})\n\nBağlantı bir kez ve ${m} dakika boyunca çalışır. Bunu sen istemedin mi? Bu e-postayı yok say: şifren değişmez.`,
    resetWhy: "Bu e-postayı gamelake.com'da yeni şifre istendiği için aldın.",
    checkSubject: "GameLake için e-postanı onayla",
    checkBody: (n, l) => `Merhaba ${n},\n\nBunun senin e-postan olduğunu onaylamak için düğmeye dokun. Sonra bu adresle giriş yapabilir, şifreni unutursan kendin sıfırlayabilirsin.\n\n[button: E-postamı onayla](${l})\n\nBağlantı 24 saat çalışır. Bu e-postayı GameLake'e sen eklemedin mi? Yok sayabilirsin.`,
    checkWhy: "Bu e-postayı bu adres bir GameLake hesabına eklendiği için aldın.",
  },
  fr: {
    resetSubject: "Choisis un nouveau mot de passe GameLake",
    resetBody: (n, u, l, m) =>
      `Salut ${n}, voici ton lien.\n\nQuelqu'un (toi, on espère) a demandé à changer le mot de passe de **${u}**. Appuie sur le bouton et choisis-en un nouveau. Tes points, ta série et tes récompenses ne bougent pas.\n\n[button: Choisir un nouveau mot de passe](${l})\n\nLe lien marche une fois, pendant ${m} minutes. Ce n'est pas toi ? Ignore ce mail : ton mot de passe reste le même.`,
    resetWhy: "Tu reçois ce mail car un nouveau mot de passe a été demandé sur gamelake.com.",
    checkSubject: "Confirme ton e-mail pour GameLake",
    checkBody: (n, l) => `Salut ${n},\n\nAppuie sur le bouton pour confirmer que c'est bien ton e-mail. Tu pourras alors te connecter avec et changer ton mot de passe toi-même si tu l'oublies.\n\n[button: Confirmer mon e-mail](${l})\n\nLe lien marche pendant 24 heures. Tu n'as pas ajouté cet e-mail sur GameLake ? Ignore ce message.`,
    checkWhy: "Tu reçois ce mail car cette adresse a été ajoutée à un compte GameLake.",
  },
  de: {
    resetSubject: "Neues Passwort für GameLake festlegen",
    resetBody: (n, u, l, m) =>
      `Hallo ${n}, hier ist dein Link.\n\nJemand (hoffentlich du) möchte das Passwort für **${u}** zurücksetzen. Tippe auf den Button und wähle ein neues. Deine Punkte, deine Serie und deine Belohnungen bleiben, wie sie sind.\n\n[button: Neues Passwort festlegen](${l})\n\nDer Link funktioniert einmal und ${m} Minuten lang. Warst du das nicht? Dann ignoriere diese Mail: Dein Passwort bleibt gleich.`,
    resetWhy: "Du bekommst diese Mail, weil auf gamelake.com ein neues Passwort angefordert wurde.",
    checkSubject: "Bestätige deine E-Mail für GameLake",
    checkBody: (n, l) => `Hallo ${n},\n\nTippe auf den Button, um zu bestätigen, dass das deine E-Mail ist. Dann kannst du dich damit anmelden und dein Passwort selbst zurücksetzen, falls du es vergisst.\n\n[button: E-Mail bestätigen](${l})\n\nDer Link funktioniert 24 Stunden lang. Du hast diese E-Mail nicht bei GameLake eingetragen? Dann ignoriere die Nachricht einfach.`,
    checkWhy: "Du bekommst diese Mail, weil diese Adresse zu einem GameLake-Konto hinzugefügt wurde.",
  },
  it: {
    resetSubject: "Scegli una nuova password per GameLake",
    resetBody: (n, u, l, m) =>
      `Ciao ${n}, ecco il tuo link.\n\nQualcuno (speriamo tu) ha chiesto di cambiare la password di **${u}**. Tocca il pulsante e scegline una nuova. Punti, serie e premi restano come sono.\n\n[button: Scegli una nuova password](${l})\n\nIl link funziona una volta, per ${m} minuti. Non sei stato tu? Ignora questa email: la password resta la stessa.`,
    resetWhy: "Ricevi questa email perché su gamelake.com è stata chiesta una nuova password.",
    checkSubject: "Conferma la tua email per GameLake",
    checkBody: (n, l) => `Ciao ${n},\n\nTocca il pulsante per confermare che questa è la tua email. Potrai entrare con lei e cambiare la password da solo se la dimentichi.\n\n[button: Conferma la mia email](${l})\n\nIl link funziona per 24 ore. Non hai aggiunto tu questa email su GameLake? Ignora pure il messaggio.`,
    checkWhy: "Ricevi questa email perché l'indirizzo è stato aggiunto a un account GameLake.",
  },
  pl: {
    resetSubject: "Ustaw nowe hasło do GameLake",
    resetBody: (n, u, l, m) =>
      `Cześć ${n}, oto twój link.\n\nKtoś (mamy nadzieję, że ty) poprosił o zmianę hasła dla **${u}**. Dotknij przycisku i wybierz nowe. Punkty, seria i nagrody zostają bez zmian.\n\n[button: Ustaw nowe hasło](${l})\n\nLink działa raz, przez ${m} minut. To nie ty? Zignoruj tę wiadomość: hasło się nie zmieni.`,
    resetWhy: "Dostajesz tę wiadomość, bo ktoś poprosił o nowe hasło na gamelake.com.",
    checkSubject: "Potwierdź e-mail w GameLake",
    checkBody: (n, l) => `Cześć ${n},\n\nDotknij przycisku, aby potwierdzić, że to twój e-mail. Wtedy zalogujesz się nim i sam zmienisz hasło, gdy je zapomnisz.\n\n[button: Potwierdź mój e-mail](${l})\n\nLink działa przez 24 godziny. To nie ty dodałeś ten e-mail w GameLake? Po prostu zignoruj tę wiadomość.`,
    checkWhy: "Dostajesz tę wiadomość, bo ten adres dodano do konta GameLake.",
  },
  nl: {
    resetSubject: "Kies een nieuw GameLake-wachtwoord",
    resetBody: (n, u, l, m) =>
      `Hoi ${n}, hier is je link.\n\nIemand (hopelijk jij) wil het wachtwoord van **${u}** opnieuw instellen. Tik op de knop en kies een nieuw. Je punten, reeks en beloningen blijven zoals ze zijn.\n\n[button: Nieuw wachtwoord kiezen](${l})\n\nDe link werkt één keer, ${m} minuten lang. Was jij dit niet? Negeer deze mail: je wachtwoord blijft hetzelfde.`,
    resetWhy: "Je krijgt deze mail omdat iemand op gamelake.com een nieuw wachtwoord heeft gevraagd.",
    checkSubject: "Bevestig je e-mail voor GameLake",
    checkBody: (n, l) => `Hoi ${n},\n\nTik op de knop om te bevestigen dat dit je e-mail is. Dan kun je ermee inloggen en zelf je wachtwoord opnieuw instellen als je het vergeet.\n\n[button: Mijn e-mail bevestigen](${l})\n\nDe link werkt 24 uur. Heb je dit e-mailadres niet bij GameLake toegevoegd? Negeer dit bericht dan.`,
    checkWhy: "Je krijgt deze mail omdat dit adres aan een GameLake-account is toegevoegd.",
  },
  sv: {
    resetSubject: "Välj ett nytt lösenord för GameLake",
    resetBody: (n, u, l, m) =>
      `Hej ${n}, här är din länk.\n\nNågon (förhoppningsvis du) vill byta lösenord för **${u}**. Tryck på knappen och välj ett nytt. Dina poäng, din svit och dina belöningar ligger kvar.\n\n[button: Välj nytt lösenord](${l})\n\nLänken fungerar en gång, i ${m} minuter. Var det inte du? Strunta i mejlet: ditt lösenord är detsamma.`,
    resetWhy: "Du får det här för att någon bad om ett nytt lösenord på gamelake.com.",
    checkSubject: "Bekräfta din e-post för GameLake",
    checkBody: (n, l) => `Hej ${n},\n\nTryck på knappen för att bekräfta att det här är din e-post. Då kan du logga in med den och byta lösenord själv om du glömmer det.\n\n[button: Bekräfta min e-post](${l})\n\nLänken fungerar i 24 timmar. Lade du inte till den här adressen på GameLake? Strunta bara i det här.`,
    checkWhy: "Du får det här för att adressen lades till på ett GameLake-konto.",
  },
  ja: {
    resetSubject: "GameLake の新しいパスワードを決める",
    resetBody: (n, u, l, m) =>
      `${n} さん、リンクをお送りします。\n\n**${u}** のパスワードを変える依頼がありました。ボタンを押して、新しいパスワードを決めてください。ポイント、連続記録、ごほうびはそのまま残ります。\n\n[button: 新しいパスワードを決める](${l})\n\nこのリンクは1回だけ、${m}分間使えます。心当たりがない場合は、このメールは無視してください。パスワードは変わりません。`,
    resetWhy: "gamelake.com で新しいパスワードの依頼があったため、このメールをお送りしています。",
    checkSubject: "GameLake のメールアドレスを確認してください",
    checkBody: (n, l) => `${n} さん\n\nボタンを押して、このアドレスがあなたのものか確認してください。確認すると、このアドレスでログインでき、パスワードを忘れても自分で変えられます。\n\n[button: メールアドレスを確認する](${l})\n\nこのリンクは24時間使えます。GameLake にこのアドレスを登録していない場合は、無視してください。`,
    checkWhy: "このアドレスが GameLake のアカウントに登録されたため、このメールをお送りしています。",
  },
  ko: {
    resetSubject: "GameLake 새 비밀번호 정하기",
    resetBody: (n, u, l, m) =>
      `${n} 님, 링크를 보내 드려요.\n\n누군가(아마 회원님) **${u}** 계정의 비밀번호 재설정을 요청했어요. 버튼을 눌러 새 비밀번호를 정해 주세요. 포인트, 연속 기록, 보상은 그대로예요.\n\n[button: 새 비밀번호 정하기](${l})\n\n이 링크는 한 번, ${m}분 동안 쓸 수 있어요. 요청한 적이 없다면 이 메일은 무시하세요. 비밀번호는 바뀌지 않아요.`,
    resetWhy: "gamelake.com에서 새 비밀번호를 요청해서 이 메일을 보냈어요.",
    checkSubject: "GameLake 이메일을 확인해 주세요",
    checkBody: (n, l) => `${n} 님,\n\n버튼을 눌러 이 이메일이 회원님 것인지 확인해 주세요. 확인하면 이 이메일로 로그인하고, 비밀번호를 잊어도 직접 재설정할 수 있어요.\n\n[button: 내 이메일 확인하기](${l})\n\n이 링크는 24시간 동안 쓸 수 있어요. GameLake에 이 이메일을 추가한 적이 없다면 무시하세요.`,
    checkWhy: "이 이메일이 GameLake 계정에 추가되어 이 메일을 보냈어요.",
  },
};

export const authMailWords = (l: Locale): W => W[l] ?? W.en;
