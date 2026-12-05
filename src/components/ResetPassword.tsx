"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ApiError, checkResetLink, forgotPassword, resetPassword } from "@/lib/account";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { authStrings } from "@/lib/authStrings";
import a from "./auth.module.css";
import r from "./resetPassword.module.css";

type T = { title: string; forName: (n: string) => string; pw: string; again: string; save: string; short: string; mismatch: string; bad: string; done: string; play: string; checking: string; failed: string; expiredTitle: string; expiredBody: string; noEmail: string };

/** Words in the reader's language (the link is shared with players of every language). */
const STR: Record<Locale, T> = {
  en: { title: "Choose a new password", forName: (n) => `For @${n}`, pw: "New password", again: "Type it again", save: "Save and sign in", short: "Use at least 8 characters.", mismatch: "The two passwords don't match.", bad: "This link has expired or was already used. Ask GameLake for a new one.", done: "Done! You're signed in with your new password.", play: "Go to games", checking: "Checking the link…", failed: "Couldn't save. Check your connection and try again." , expiredTitle: "This link has expired", expiredBody: "Password links work once and only for a short time. Send yourself a new one with the email on your account.", noEmail: "No email on your account? Write to hello@gamelake.com from any address and tell us your username." },
  es: { title: "Elige una contraseña nueva", forName: (n) => `Para @${n}`, pw: "Contraseña nueva", again: "Escríbela otra vez", save: "Guardar y entrar", short: "Usa al menos 8 caracteres.", mismatch: "Las dos contraseñas no coinciden.", bad: "Este enlace ha caducado o ya se usó. Pide uno nuevo a GameLake.", done: "¡Listo! Ya has entrado con tu contraseña nueva.", play: "Ir a los juegos", checking: "Comprobando el enlace…", failed: "No se pudo guardar. Revisa tu conexión e inténtalo de nuevo." , expiredTitle: "Este enlace ha caducado", expiredBody: "Los enlaces de contraseña sirven una sola vez y solo durante poco tiempo. Envíate uno nuevo con el correo de tu cuenta.", noEmail: "¿Tu cuenta no tiene correo? Escribe a hello@gamelake.com desde cualquier dirección y dinos tu nombre de usuario." },
  pt: { title: "Escolha uma senha nova", forName: (n) => `Para @${n}`, pw: "Senha nova", again: "Digite de novo", save: "Salvar e entrar", short: "Use pelo menos 8 caracteres.", mismatch: "As duas senhas não são iguais.", bad: "Este link expirou ou já foi usado. Peça um novo ao GameLake.", done: "Pronto! Você entrou com a sua senha nova.", play: "Ir para os jogos", checking: "Verificando o link…", failed: "Não deu para salvar. Confira a conexão e tente de novo." , expiredTitle: "Este link expirou", expiredBody: "Os links de senha funcionam uma vez só e por pouco tempo. Envie um novo para você com o e-mail da sua conta.", noEmail: "Sua conta não tem e-mail? Escreva para hello@gamelake.com de qualquer endereço e diga seu nome de usuário." },
  tr: { title: "Yeni bir şifre seç", forName: (n) => `@${n} için`, pw: "Yeni şifre", again: "Tekrar yaz", save: "Kaydet ve giriş yap", short: "En az 8 karakter kullan.", mismatch: "İki şifre aynı değil.", bad: "Bu bağlantının süresi doldu ya da kullanıldı. GameLake'ten yenisini iste.", done: "Tamam! Yeni şifrenle giriş yaptın.", play: "Oyunlara git", checking: "Bağlantı kontrol ediliyor…", failed: "Kaydedilemedi. Bağlantını kontrol edip tekrar dene." , expiredTitle: "Bu bağlantının süresi doldu", expiredBody: "Şifre bağlantıları yalnızca bir kez ve kısa bir süre çalışır. Hesabındaki e-postayla kendine yenisini gönder.", noEmail: "Hesabında e-posta yok mu? Herhangi bir adresten hello@gamelake.com'a yaz ve kullanıcı adını bildir." },
  fr: { title: "Choisis un nouveau mot de passe", forName: (n) => `Pour @${n}`, pw: "Nouveau mot de passe", again: "Retape-le", save: "Enregistrer et se connecter", short: "Utilise au moins 8 caractères.", mismatch: "Les deux mots de passe ne sont pas identiques.", bad: "Ce lien a expiré ou a déjà servi. Demande-en un nouveau à GameLake.", done: "C'est fait ! Tu es connecté avec ton nouveau mot de passe.", play: "Aller aux jeux", checking: "Vérification du lien…", failed: "Enregistrement impossible. Vérifie ta connexion et réessaie." , expiredTitle: "Ce lien a expiré", expiredBody: "Les liens de mot de passe ne servent qu'une fois et peu de temps. Envoie-toi un nouveau lien avec l'e-mail de ton compte.", noEmail: "Pas d'e-mail sur ton compte ? Écris à hello@gamelake.com depuis n'importe quelle adresse en indiquant ton nom d'utilisateur." },
  de: { title: "Wähle ein neues Passwort", forName: (n) => `Für @${n}`, pw: "Neues Passwort", again: "Noch einmal eingeben", save: "Speichern und anmelden", short: "Mindestens 8 Zeichen.", mismatch: "Die beiden Passwörter stimmen nicht überein.", bad: "Dieser Link ist abgelaufen oder wurde schon benutzt. Bitte GameLake um einen neuen.", done: "Fertig! Du bist mit deinem neuen Passwort angemeldet.", play: "Zu den Spielen", checking: "Link wird geprüft …", failed: "Speichern hat nicht geklappt. Prüfe deine Verbindung und versuch es noch mal." , expiredTitle: "Dieser Link ist abgelaufen", expiredBody: "Passwort-Links funktionieren nur einmal und nur kurze Zeit. Schick dir mit der E-Mail deines Kontos einen neuen.", noEmail: "Keine E-Mail in deinem Konto? Schreib von einer beliebigen Adresse an hello@gamelake.com und nenn uns deinen Benutzernamen." },
  it: { title: "Scegli una nuova password", forName: (n) => `Per @${n}`, pw: "Nuova password", again: "Scrivila di nuovo", save: "Salva ed entra", short: "Usa almeno 8 caratteri.", mismatch: "Le due password non coincidono.", bad: "Questo link è scaduto o è già stato usato. Chiedine uno nuovo a GameLake.", done: "Fatto! Sei entrato con la nuova password.", play: "Vai ai giochi", checking: "Controllo del link…", failed: "Impossibile salvare. Controlla la connessione e riprova." , expiredTitle: "Questo link è scaduto", expiredBody: "I link per la password funzionano una sola volta e per poco tempo. Mandati un nuovo link con l'email del tuo account.", noEmail: "Il tuo account non ha un'email? Scrivi a hello@gamelake.com da qualsiasi indirizzo e indicaci il tuo nome utente." },
  pl: { title: "Wybierz nowe hasło", forName: (n) => `Dla @${n}`, pw: "Nowe hasło", again: "Wpisz je jeszcze raz", save: "Zapisz i zaloguj się", short: "Użyj co najmniej 8 znaków.", mismatch: "Hasła nie są takie same.", bad: "Ten link wygasł albo został już użyty. Poproś GameLake o nowy.", done: "Gotowe! Logujesz się nowym hasłem.", play: "Przejdź do gier", checking: "Sprawdzam link…", failed: "Nie udało się zapisać. Sprawdź połączenie i spróbuj ponownie." , expiredTitle: "Ten link wygasł", expiredBody: "Linki do hasła działają tylko raz i przez krótki czas. Wyślij sobie nowy na e-mail z konta.", noEmail: "Nie masz e-maila na koncie? Napisz na hello@gamelake.com z dowolnego adresu i podaj swoją nazwę użytkownika." },
  nl: { title: "Kies een nieuw wachtwoord", forName: (n) => `Voor @${n}`, pw: "Nieuw wachtwoord", again: "Typ het nog een keer", save: "Opslaan en inloggen", short: "Gebruik minstens 8 tekens.", mismatch: "De twee wachtwoorden zijn niet hetzelfde.", bad: "Deze link is verlopen of al gebruikt. Vraag GameLake om een nieuwe.", done: "Klaar! Je bent ingelogd met je nieuwe wachtwoord.", play: "Naar de spellen", checking: "Link controleren…", failed: "Opslaan lukte niet. Controleer je verbinding en probeer het opnieuw." , expiredTitle: "Deze link is verlopen", expiredBody: "Wachtwoordlinks werken maar één keer en maar kort. Stuur jezelf een nieuwe met het e-mailadres van je account.", noEmail: "Geen e-mailadres op je account? Mail vanaf elk adres naar hello@gamelake.com en noem je gebruikersnaam." },
  sv: { title: "Välj ett nytt lösenord", forName: (n) => `För @${n}`, pw: "Nytt lösenord", again: "Skriv det igen", save: "Spara och logga in", short: "Använd minst 8 tecken.", mismatch: "Lösenorden är inte likadana.", bad: "Länken har gått ut eller redan använts. Be GameLake om en ny.", done: "Klart! Du är inloggad med ditt nya lösenord.", play: "Till spelen", checking: "Kollar länken…", failed: "Det gick inte att spara. Kolla anslutningen och försök igen." , expiredTitle: "Länken har gått ut", expiredBody: "Lösenordslänkar fungerar bara en gång och bara en kort tid. Skicka en ny till dig själv med e-postadressen på ditt konto.", noEmail: "Ingen e-postadress på kontot? Skriv till hello@gamelake.com från valfri adress och ange ditt användarnamn." },
  ja: { title: "新しいパスワードを決める", forName: (n) => `@${n} さん用`, pw: "新しいパスワード", again: "もう一度入力", save: "保存してログイン", short: "8文字以上にしてください。", mismatch: "2つのパスワードが一致しません。", bad: "このリンクは期限切れか、すでに使われています。GameLake に新しいリンクを頼んでください。", done: "完了です。新しいパスワードでログインしました。", play: "ゲームへ", checking: "リンクを確認しています…", failed: "保存できませんでした。接続を確認して、もう一度お試しください。" , expiredTitle: "このリンクは期限切れです", expiredBody: "パスワードのリンクは1回だけ、短い時間しか使えません。アカウントのメールアドレスで新しいリンクを送ってください。", noEmail: "アカウントにメールアドレスがない場合は、どのアドレスからでも hello@gamelake.com にユーザー名を書いて送ってください。" },
  ko: { title: "새 비밀번호 정하기", forName: (n) => `@${n} 님`, pw: "새 비밀번호", again: "한 번 더 입력", save: "저장하고 로그인", short: "8자 이상으로 해 주세요.", mismatch: "두 비밀번호가 같지 않아요.", bad: "이 링크는 만료되었거나 이미 사용되었어요. GameLake에 새 링크를 요청해 주세요.", done: "완료! 새 비밀번호로 로그인했어요.", play: "게임으로", checking: "링크를 확인하는 중…", failed: "저장하지 못했어요. 연결을 확인하고 다시 시도해 주세요." , expiredTitle: "링크가 만료되었어요", expiredBody: "비밀번호 링크는 한 번만, 짧은 시간 동안만 쓸 수 있어요. 계정의 이메일로 새 링크를 보내세요.", noEmail: "계정에 이메일이 없나요? 아무 주소에서나 hello@gamelake.com으로 사용자 이름을 적어 보내 주세요." },
};

function readerLocale(): Locale {
  for (const l of navigator.languages ?? [navigator.language]) {
    const x = l.slice(0, 2).toLowerCase();
    if (isLocale(x)) return x;
  }
  return "en";
}

/**
 * /reset-password/#t=<token>: the one-time link from Admin › Accounts (owners only, 24 hours, one use). The token sits after
 * the # so it never reaches a server log or another site's Referer; the page takes it out of the address at once.
 */
export function ResetPassword() {
  const [loc, setLoc] = useState<Locale>("en");
  const [token, setToken] = useState<string | null>(null);
  const [who, setWho] = useState<string | null>(null);
  const [state, setState] = useState<"checking" | "bad" | "form" | "done">("checking");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [others, setOthers] = useState(true);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const t = STR[loc];
  const au = authStrings[loc];
  // a rough strength: length and how many kinds of characters
  const kinds = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((x) => x.test(pw)).length;
  const strength = pw.length === 0 ? 0 : pw.length < 8 ? 1 : pw.length >= 12 && kinds >= 2 ? 4 : kinds >= 2 || pw.length >= 12 ? 3 : 2;

  useEffect(() => {
    setLoc(readerLocale());
    const tok = new URLSearchParams(location.hash.slice(1)).get("t") ?? "";
    history.replaceState(null, "", location.pathname);
    if (!/^[A-Za-z0-9_-]{30,80}$/.test(tok)) {
      setState("bad");
      return;
    }
    setToken(tok);
    checkResetLink(tok)
      .then((r) => {
        setWho(r.username);
        setState("form");
      })
      .catch(() => setState("bad"));
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || busy) return;
    if (pw.length < 8) return setErr(t.short);
    setBusy(true);
    setErr("");
    try {
      await resetPassword(token, pw, !others);
      setState("done");
    } catch (x) {
      if (x instanceof ApiError && (x.code === "bad_link" || x.code === "not_found")) setState("bad");
      else setErr(x instanceof ApiError && x.code === "bad_password" ? t.short : t.failed);
    } finally {
      setBusy(false);
    }
  };

  const sendNew = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setErr("");
    try {
      await forgotPassword(email.trim(), loc);
      setSent(true);
    } catch (x) {
      setErr(x instanceof ApiError && x.code === "bad_email" ? au.errors.bad_email : au.errors.send_failed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className={r.page} lang={loc}>
      <div className={r.card}>
        <Link href="/" className={r.brand}>
          gamelake
        </Link>
        <h1>{state === "bad" ? t.expiredTitle : t.title}</h1>
        {state === "checking" && <p className={r.muted}>{t.checking}</p>}
        {state === "bad" &&
          (sent ? (
            <>
              <p role="status">{au.sentBody(email.trim())}</p>
              <p className={r.muted}>{au.spam}</p>
            </>
          ) : (
            <>
              <p>{t.expiredBody}</p>
              <form onSubmit={sendNew} className={r.form}>
                <label>
                  {au.email}
                  <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} required />
                </label>
                {err && <p className={r.err} role="alert">{err}</p>}
                <button type="submit" className={r.btn} disabled={busy}>
                  {au.sendLink}
                </button>
              </form>
              <p className={r.muted}>{withMail(t.noEmail)}</p>
              <Link className={r.ghost} href={localePath(loc, "")}>
                {t.play}
              </Link>
            </>
          ))}
        {state === "form" && (
          <form onSubmit={submit} className={r.form}>
            {who && <p className={r.muted}>{t.forName(who)}</p>}
            <label>
              {t.pw}
              <input type={show ? "text" : "password"} autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} minLength={8} maxLength={200} required />
            </label>
            <div className={a.meter} data-s={strength} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            {strength > 0 && <span className={a.meterWord}>{au.strength[strength === 1 ? 0 : strength === 4 ? 2 : 1]}</span>}
            <label className={a.tick}>
              <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
              {au.showPassword}
            </label>
            <label className={a.tick}>
              <input type="checkbox" checked={others} onChange={(e) => setOthers(e.target.checked)} />
              {au.signOutOthers}
            </label>
            {err && <p className={r.err} role="alert">{err}</p>}
            <button type="submit" className={r.btn} disabled={busy}>
              {au.saveAndPlay}
            </button>
          </form>
        )}
        {state === "done" && (
          <>
            <p role="status">{t.done}</p>
            <Link className={r.btn} href={localePath(loc, "")}>
              {t.play}
            </Link>
          </>
        )}
      </div>
    </main>
  );
}

/** "… hello@gamelake.com …" with the address as a mail link. */
function withMail(text: string) {
  const at = text.indexOf("hello@gamelake.com");
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <a href="mailto:hello@gamelake.com">hello@gamelake.com</a>
      {text.slice(at + 18)}
    </>
  );
}
