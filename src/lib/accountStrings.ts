import type { Locale } from "./i18n";

export type AccountStrings = {
  leaderboard: string;
  today: string;
  week: string;
  allTime: string;
  daily: string;
  easy: string;
  medium: string;
  hard: string;
  /** Leaderboard tab: results against other people at online tables. */
  online: string;
  wins: string;
  win: string;
  points: string;
  you: string;
  empty: string;
  notRanked: string;
  offline: string;
  loading: string;
  myGames: string;
  level: string;
  xp: string;
  nickname: string;
  save: string;
  saved: string;
  badName: string;
  guestTitle: string;
  guestBody: string;
  claimTitle: string;
  username: string;
  password: string;
  createAccount: string;
  haveAccount: string;
  signIn: string;
  signOut: string;
  signedInAs: string;
  newHere: string;
  deleteAccount: string;
  confirmDelete: string;
  errors: Record<string, string>;
  played: string;
  won: string;
  best: string;
  recent: string;
  noGames: string;
  playSomething: string;
  hats: string;
  usernameHint: string;
  passwordHint: string;
};

const en: AccountStrings = {
  leaderboard: "Leaderboard",
  today: "Today",
  week: "This week",
  allTime: "All time",
  daily: "Daily",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  online: "Online",
  wins: "wins",
  win: "win",
  points: "pts",
  you: "You",
  empty: "No scores yet. Be the first!",
  notRanked: "Finish a game to get on the board.",
  offline:
    "Leaderboards are taking a nap. Your progress is saved on this device.",
  loading: "Loading…",
  myGames: "My games",
  level: "Level",
  xp: "XP",
  nickname: "Nickname on leaderboards",
  save: "Save",
  saved: "Saved!",
  badName: "Use 2 to 20 letters or numbers.",
  guestTitle: "You're playing as a guest",
  guestBody:
    "Your progress lives on this device. Create an account to keep it safe and play on any phone or computer.",
  claimTitle: "Create an account",
  username: "Username",
  password: "Password",
  createAccount: "Create account",
  haveAccount: "Already have an account?",
  signIn: "Sign in",
  signOut: "Sign out",
  signedInAs: "Signed in as",
  newHere: "New here?",
  deleteAccount: "Delete account",
  confirmDelete: "Delete your account, scores and progress for good?",
  errors: {
    bad_login: "That username and password don't match.",
    username_taken: "That username is taken.",
    bad_username: "Usernames are 3 to 20 letters, numbers or _.",
    bad_password: "Passwords need at least 8 characters.",
    slow_down: "Too many tries. Wait a few minutes.",
    network: "No connection. Try again.",
    offline: "Accounts aren't available right now.",
    default: "Something went wrong. Try again.",
  },
  played: "Played",
  won: "Won",
  best: "Best",
  recent: "Recent games",
  noGames: "No games yet.",
  playSomething: "Pick a game",
  hats: "Hops' hats",
  usernameHint: "3–20 letters, numbers or _",
  passwordHint: "At least 8 characters",
};

const es: AccountStrings = {
  ...en,
  leaderboard: "Clasificación",
  today: "Hoy",
  week: "Esta semana",
  allTime: "Histórico",
  daily: "Diario",
  easy: "Fácil",
  medium: "Medio",
  hard: "Difícil",
  online: "En línea",
  wins: "victorias",
  win: "victoria",
  you: "Tú",
  empty: "Aún no hay puntuaciones. ¡Sé el primero!",
  notRanked: "Termina una partida para entrar en la tabla.",
  offline:
    "La clasificación está descansando. Tu progreso se guarda en este dispositivo.",
  loading: "Cargando…",
  myGames: "Mis juegos",
  level: "Nivel",
  nickname: "Apodo en la clasificación",
  save: "Guardar",
  saved: "¡Guardado!",
  badName: "Usa de 2 a 20 letras o números.",
  guestTitle: "Estás jugando como invitado",
  guestBody:
    "Tu progreso vive en este dispositivo. Crea una cuenta para guardarlo y jugar en cualquier móvil u ordenador.",
  claimTitle: "Crear una cuenta",
  username: "Usuario",
  password: "Contraseña",
  createAccount: "Crear cuenta",
  haveAccount: "¿Ya tienes cuenta?",
  signIn: "Entrar",
  signOut: "Cerrar sesión",
  signedInAs: "Sesión iniciada como",
  newHere: "¿Eres nuevo?",
  deleteAccount: "Eliminar cuenta",
  confirmDelete: "¿Eliminar tu cuenta, puntuaciones y progreso para siempre?",
  errors: {
    bad_login: "El usuario y la contraseña no coinciden.",
    username_taken: "Ese usuario ya existe.",
    bad_username: "El usuario debe tener de 3 a 20 letras, números o _.",
    bad_password: "La contraseña necesita al menos 8 caracteres.",
    slow_down: "Demasiados intentos. Espera unos minutos.",
    network: "Sin conexión. Inténtalo de nuevo.",
    offline: "Las cuentas no están disponibles ahora.",
    default: "Algo salió mal. Inténtalo de nuevo.",
  },
  played: "Jugadas",
  won: "Ganadas",
  best: "Récord",
  recent: "Partidas recientes",
  noGames: "Aún no hay partidas.",
  playSomething: "Elige un juego",
  hats: "Sombreros de Hops",
  usernameHint: "3–20 letras, números o _",
  passwordHint: "Al menos 8 caracteres",
};

const pt: AccountStrings = {
  ...en,
  leaderboard: "Ranking",
  today: "Hoje",
  week: "Esta semana",
  allTime: "Geral",
  daily: "Diário",
  easy: "Fácil",
  medium: "Médio",
  hard: "Difícil",
  online: "Online",
  wins: "vitórias",
  win: "vitória",
  you: "Você",
  empty: "Ainda sem pontuações. Seja o primeiro!",
  notRanked: "Termine uma partida para entrar no ranking.",
  offline:
    "O ranking está tirando um cochilo. Seu progresso fica salvo neste aparelho.",
  loading: "Carregando…",
  myGames: "Meus jogos",
  level: "Nível",
  nickname: "Apelido no ranking",
  save: "Salvar",
  saved: "Salvo!",
  badName: "Use de 2 a 20 letras ou números.",
  guestTitle: "Você está jogando como convidado",
  guestBody:
    "Seu progresso fica neste aparelho. Crie uma conta para guardá-lo e jogar em qualquer celular ou computador.",
  claimTitle: "Criar conta",
  username: "Usuário",
  password: "Senha",
  createAccount: "Criar conta",
  haveAccount: "Já tem conta?",
  signIn: "Entrar",
  signOut: "Sair",
  signedInAs: "Conectado como",
  newHere: "Novo por aqui?",
  deleteAccount: "Excluir conta",
  confirmDelete: "Excluir sua conta, pontuações e progresso para sempre?",
  errors: {
    bad_login: "Usuário e senha não conferem.",
    username_taken: "Esse usuário já existe.",
    bad_username: "O usuário deve ter de 3 a 20 letras, números ou _.",
    bad_password: "A senha precisa de pelo menos 8 caracteres.",
    slow_down: "Muitas tentativas. Aguarde alguns minutos.",
    network: "Sem conexão. Tente de novo.",
    offline: "Contas indisponíveis no momento.",
    default: "Algo deu errado. Tente de novo.",
  },
  played: "Jogadas",
  won: "Vitórias",
  best: "Recorde",
  recent: "Partidas recentes",
  noGames: "Nenhuma partida ainda.",
  playSomething: "Escolha um jogo",
  hats: "Chapéus do Hops",
  usernameHint: "3–20 letras, números ou _",
  passwordHint: "Pelo menos 8 caracteres",
};

const tr: AccountStrings = {
  ...en,
  leaderboard: "Liderlik tablosu",
  today: "Bugün",
  week: "Bu hafta",
  allTime: "Tüm zamanlar",
  daily: "Günlük",
  easy: "Kolay",
  medium: "Orta",
  hard: "Zor",
  online: "Çevrimiçi",
  wins: "galibiyet",
  win: "galibiyet",
  points: "puan",
  you: "Sen",
  empty: "Henüz skor yok. İlk sen ol!",
  notRanked: "Tabloya girmek için bir oyun bitir.",
  offline: "Liderlik tablosu şu an dinleniyor. İlerlemen bu cihazda kayıtlı.",
  loading: "Yükleniyor…",
  myGames: "Oyunlarım",
  level: "Seviye",
  nickname: "Tablodaki takma adın",
  save: "Kaydet",
  saved: "Kaydedildi!",
  badName: "2–20 harf veya rakam kullan.",
  guestTitle: "Misafir olarak oynuyorsun",
  guestBody:
    "İlerlemen bu cihazda duruyor. Güvende tutmak ve her telefonda ya da bilgisayarda oynamak için hesap oluştur.",
  claimTitle: "Hesap oluştur",
  username: "Kullanıcı adı",
  password: "Şifre",
  createAccount: "Hesap oluştur",
  haveAccount: "Zaten hesabın var mı?",
  signIn: "Giriş yap",
  signOut: "Çıkış yap",
  signedInAs: "Giriş yapan:",
  newHere: "Yeni misin?",
  deleteAccount: "Hesabı sil",
  confirmDelete: "Hesabın, skorların ve ilerlemen kalıcı olarak silinsin mi?",
  errors: {
    bad_login: "Kullanıcı adı ve şifre eşleşmiyor.",
    username_taken: "Bu kullanıcı adı alınmış.",
    bad_username: "Kullanıcı adı 3–20 harf, rakam veya _ olmalı.",
    bad_password: "Şifre en az 8 karakter olmalı.",
    slow_down: "Çok fazla deneme. Birkaç dakika bekle.",
    network: "Bağlantı yok. Tekrar dene.",
    offline: "Hesaplar şu anda kullanılamıyor.",
    default: "Bir şeyler ters gitti. Tekrar dene.",
  },
  played: "Oynanan",
  won: "Kazanılan",
  best: "En iyi",
  recent: "Son oyunlar",
  noGames: "Henüz oyun yok.",
  playSomething: "Bir oyun seç",
  hats: "Hops'un şapkaları",
  usernameHint: "3–20 harf, rakam veya _",
  passwordHint: "En az 8 karakter",
};

const fr: AccountStrings = {
  ...en,
  leaderboard: "Classement",
  today: "Aujourd'hui",
  week: "Cette semaine",
  allTime: "Tout temps",
  daily: "Quotidien",
  easy: "Facile",
  medium: "Moyen",
  hard: "Difficile",
  online: "En ligne",
  wins: "victoires",
  win: "victoire",
  you: "Vous",
  empty: "Aucun score pour l'instant. Soyez le premier !",
  notRanked: "Terminez une partie pour entrer au classement.",
  offline:
    "Le classement fait une sieste. Votre progression reste sur cet appareil.",
  loading: "Chargement…",
  myGames: "Mes jeux",
  level: "Niveau",
  nickname: "Pseudo au classement",
  save: "Enregistrer",
  saved: "Enregistré !",
  badName: "Utilisez 2 à 20 lettres ou chiffres.",
  guestTitle: "Vous jouez en invité",
  guestBody:
    "Votre progression est sur cet appareil. Créez un compte pour la garder et jouer sur n'importe quel téléphone ou ordinateur.",
  claimTitle: "Créer un compte",
  username: "Nom d'utilisateur",
  password: "Mot de passe",
  createAccount: "Créer le compte",
  haveAccount: "Déjà un compte ?",
  signIn: "Se connecter",
  signOut: "Se déconnecter",
  signedInAs: "Connecté en tant que",
  newHere: "Nouveau ici ?",
  deleteAccount: "Supprimer le compte",
  confirmDelete:
    "Supprimer définitivement votre compte, vos scores et votre progression ?",
  errors: {
    bad_login: "Nom d'utilisateur ou mot de passe incorrect.",
    username_taken: "Ce nom d'utilisateur est pris.",
    bad_username: "3 à 20 lettres, chiffres ou _.",
    bad_password: "Au moins 8 caractères.",
    slow_down: "Trop d'essais. Patientez quelques minutes.",
    network: "Pas de connexion. Réessayez.",
    offline: "Les comptes sont indisponibles pour l'instant.",
    default: "Un problème est survenu. Réessayez.",
  },
  played: "Jouées",
  won: "Gagnées",
  best: "Record",
  recent: "Parties récentes",
  noGames: "Aucune partie pour l'instant.",
  playSomething: "Choisir un jeu",
  hats: "Chapeaux de Hops",
  usernameHint: "3–20 lettres, chiffres ou _",
  passwordHint: "Au moins 8 caractères",
};

const de: AccountStrings = {
  ...en,
  leaderboard: "Bestenliste",
  today: "Heute",
  week: "Diese Woche",
  allTime: "Allzeit",
  daily: "Täglich",
  easy: "Leicht",
  medium: "Mittel",
  hard: "Schwer",
  online: "Online",
  wins: "Siege",
  win: "Sieg",
  points: "Pkt.",
  you: "Du",
  empty: "Noch keine Punkte. Sei der Erste!",
  notRanked: "Beende ein Spiel, um in die Liste zu kommen.",
  offline:
    "Die Bestenliste macht gerade Pause. Dein Fortschritt ist auf diesem Gerät gespeichert.",
  loading: "Lädt…",
  myGames: "Meine Spiele",
  level: "Level",
  nickname: "Spitzname in der Bestenliste",
  save: "Speichern",
  saved: "Gespeichert!",
  badName: "2 bis 20 Buchstaben oder Zahlen.",
  guestTitle: "Du spielst als Gast",
  guestBody:
    "Dein Fortschritt liegt auf diesem Gerät. Erstelle ein Konto, um ihn zu sichern und auf jedem Handy oder Computer zu spielen.",
  claimTitle: "Konto erstellen",
  username: "Benutzername",
  password: "Passwort",
  createAccount: "Konto erstellen",
  haveAccount: "Schon ein Konto?",
  signIn: "Anmelden",
  signOut: "Abmelden",
  signedInAs: "Angemeldet als",
  newHere: "Neu hier?",
  deleteAccount: "Konto löschen",
  confirmDelete: "Konto, Punkte und Fortschritt endgültig löschen?",
  errors: {
    bad_login: "Benutzername und Passwort passen nicht.",
    username_taken: "Dieser Benutzername ist vergeben.",
    bad_username: "3 bis 20 Buchstaben, Zahlen oder _.",
    bad_password: "Mindestens 8 Zeichen.",
    slow_down: "Zu viele Versuche. Warte ein paar Minuten.",
    network: "Keine Verbindung. Versuch es nochmal.",
    offline: "Konten sind gerade nicht verfügbar.",
    default: "Etwas ist schiefgelaufen. Versuch es nochmal.",
  },
  played: "Gespielt",
  won: "Gewonnen",
  best: "Rekord",
  recent: "Letzte Spiele",
  noGames: "Noch keine Spiele.",
  playSomething: "Spiel wählen",
  hats: "Hops' Hüte",
  usernameHint: "3–20 Buchstaben, Zahlen oder _",
  passwordHint: "Mindestens 8 Zeichen",
};

const pl: AccountStrings = {
  leaderboard: "Ranking",
  today: "Dziś",
  week: "Ten tydzień",
  allTime: "Cały czas",
  daily: "Codziennie",
  easy: "Łatwy",
  medium: "Średni",
  hard: "Trudny",
  online: "Online",
  wins: "wygrane",
  win: "wygrana",
  points: "pkt",
  you: "Ty",
  empty: "Brak wyników. Bądź pierwszy!",
  notRanked: "Skończ grę, żeby trafić do rankingu.",
  offline:
    "Rankingi ucięły sobie drzemkę. Twoje postępy są zapisane na tym urządzeniu.",
  loading: "Ładowanie…",
  myGames: "Moje gry",
  level: "Poziom",
  xp: "XP",
  nickname: "Nick w rankingach",
  save: "Zapisz",
  saved: "Zapisano!",
  badName: "Użyj od 2 do 20 liter lub cyfr.",
  guestTitle: "Grasz jako gość",
  guestBody:
    "Twoje postępy są zapisane na tym urządzeniu. Załóż konto, żeby ich nie stracić i grać na każdym telefonie czy komputerze.",
  claimTitle: "Załóż konto",
  username: "Nazwa użytkownika",
  password: "Hasło",
  createAccount: "Załóż konto",
  haveAccount: "Masz już konto?",
  signIn: "Zaloguj się",
  signOut: "Wyloguj się",
  signedInAs: "Zalogowano jako",
  newHere: "Jesteś tu nowy?",
  deleteAccount: "Usuń konto",
  confirmDelete: "Usunąć na zawsze konto, wyniki i postępy?",
  errors: {
    bad_login: "Nazwa użytkownika lub hasło się nie zgadzają.",
    username_taken: "Ta nazwa użytkownika jest zajęta.",
    bad_username: "Nazwa użytkownika: od 3 do 20 liter, cyfr lub _.",
    bad_password: "Hasło musi mieć co najmniej 8 znaków.",
    slow_down: "Za dużo prób. Poczekaj kilka minut.",
    network: "Brak połączenia. Spróbuj jeszcze raz.",
    offline: "Konta są teraz niedostępne.",
    default: "Coś poszło nie tak. Spróbuj jeszcze raz.",
  },
  played: "Rozegrane",
  won: "Wygrane",
  best: "Rekord",
  recent: "Ostatnie gry",
  noGames: "Brak gier.",
  playSomething: "Wybierz grę",
  hats: "Czapki Hopsa",
  usernameHint: "3–20 liter, cyfr lub _",
  passwordHint: "Co najmniej 8 znaków",
};

export const accountStrings: Record<Locale, AccountStrings> = {
  en,
  es,
  pt,
  tr,
  fr,
  de,
  pl,
};

export const hatEmoji: Record<string, string> = {
  /** "none" has no emoji: show the round Hops badge (HopsBadge) instead. */
  none: "",
  party: "🎉",
  shades: "😎",
  crown: "👑",
  snorkel: "🤿",
  wizard: "🧙",
};
