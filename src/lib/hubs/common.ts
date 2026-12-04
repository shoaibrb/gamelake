import type { Locale } from "../i18n";

/** Words every hub page shares (5 Dec 2026 hub layout). Each hub's own words are in src/content/hubs/<hub>/<locale>.ts. */
export type HubCommon = {
  breadcrumb: string;
  all: string;
  daily: string;
  online: string;
  newTag: string;
  play: string;
  invite: string;
  challenge: string;
  played: string;
  keep: string;
  guide: string;
  back: string;
  more: string;
  /** the Multiplayer page's people-looking card */
  waiting: string;
  take: string;
  post: string;
  /** a play-count-free "how many can play" line under a cover */
  seats: (min: number, max: number) => string;
};

export const hubCommon: Record<Locale, HubCommon> = {
  en: { waiting: "Someone's waiting", take: "Take it", post: "Post one", breadcrumb: "Breadcrumb", all: "All", daily: "Daily", online: "Online", newTag: "New", play: "Play", invite: "Invite", challenge: "Challenge", played: "Played", keep: "Keep exploring", guide: "Guide", back: "Back", more: "More",
    seats: (a, b) => (a === b ? (a === 1 ? "1 player" : `${a} players`) : `${a}–${b} players`) },
  es: { waiting: "Alguien está esperando", take: "Aceptar", post: "Publicar uno", breadcrumb: "Ruta de navegación", all: "Todos", daily: "Diario", online: "Online", newTag: "Nuevo", play: "Jugar", invite: "Invitar", challenge: "Retar", played: "Jugado", keep: "Sigue explorando", guide: "Guía", back: "Atrás", more: "Más",
    seats: (a, b) => (a === b ? (a === 1 ? "1 jugador" : `${a} jugadores`) : `${a}–${b} jugadores`) },
  pt: { waiting: "Alguém está esperando", take: "Aceitar", post: "Publicar um", breadcrumb: "Trilha de navegação", all: "Todos", daily: "Diário", online: "Online", newTag: "Novo", play: "Jogar", invite: "Convidar", challenge: "Desafiar", played: "Jogado", keep: "Explore mais", guide: "Guia", back: "Voltar", more: "Mais",
    seats: (a, b) => (a === b ? (a === 1 ? "1 jogador" : `${a} jogadores`) : `${a}–${b} jogadores`) },
  tr: { waiting: "Biri bekliyor", take: "Kabul et", post: "Sen aç", breadcrumb: "Sayfa yolu", all: "Tümü", daily: "Günlük", online: "Çevrimiçi", newTag: "Yeni", play: "Oyna", invite: "Davet et", challenge: "Meydan oku", played: "Oynandı", keep: "Keşfetmeye devam", guide: "Rehber", back: "Geri", more: "Daha fazla",
    seats: (a, b) => (a === b ? `${a} oyuncu` : `${a}–${b} oyuncu`) },
  fr: { waiting: "Quelqu'un attend", take: "Accepter", post: "En poster un", breadcrumb: "Fil d'Ariane", all: "Tous", daily: "Du jour", online: "En ligne", newTag: "Nouveau", play: "Jouer", invite: "Inviter", challenge: "Défier", played: "Joué", keep: "Continuer à explorer", guide: "Guide", back: "Retour", more: "Plus",
    seats: (a, b) => (a === b ? (a === 1 ? "1 joueur" : `${a} joueurs`) : `${a} à ${b} joueurs`) },
  de: { waiting: "Jemand wartet", take: "Annehmen", post: "Selbst posten", breadcrumb: "Brotkrumen", all: "Alle", daily: "Täglich", online: "Online", newTag: "Neu", play: "Spielen", invite: "Einladen", challenge: "Herausfordern", played: "Gespielt", keep: "Weiter entdecken", guide: "Anleitung", back: "Zurück", more: "Mehr",
    seats: (a, b) => (a === b ? (a === 1 ? "1 Spieler" : `${a} Spieler`) : `${a}–${b} Spieler`) },
  it: { waiting: "Qualcuno aspetta", take: "Accetta", post: "Pubblicane una", breadcrumb: "Percorso", all: "Tutti", daily: "Del giorno", online: "Online", newTag: "Nuovo", play: "Gioca", invite: "Invita", challenge: "Sfida", played: "Giocato", keep: "Continua a esplorare", guide: "Guida", back: "Indietro", more: "Altro",
    seats: (a, b) => (a === b ? (a === 1 ? "1 giocatore" : `${a} giocatori`) : `${a}–${b} giocatori`) },
  pl: { waiting: "Ktoś czeka", take: "Przyjmij", post: "Wystaw swoje", breadcrumb: "Ścieżka", all: "Wszystkie", daily: "Codzienna", online: "Online", newTag: "Nowa", play: "Graj", invite: "Zaproś", challenge: "Wyzwij", played: "Zagrane", keep: "Odkrywaj dalej", guide: "Poradnik", back: "Wstecz", more: "Więcej",
    seats: (a, b) => (a === b ? (a === 1 ? "1 gracz" : `${a} graczy`) : `${a}–${b} graczy`) },
  nl: { waiting: "Er wacht iemand", take: "Aannemen", post: "Zelf plaatsen", breadcrumb: "Kruimelpad", all: "Alle", daily: "Dagelijks", online: "Online", newTag: "Nieuw", play: "Spelen", invite: "Uitnodigen", challenge: "Uitdagen", played: "Gespeeld", keep: "Ontdek meer", guide: "Uitleg", back: "Terug", more: "Meer",
    seats: (a, b) => (a === b ? (a === 1 ? "1 speler" : `${a} spelers`) : `${a}–${b} spelers`) },
  sv: { waiting: "Någon väntar", take: "Anta", post: "Lägg upp en", breadcrumb: "Sökväg", all: "Alla", daily: "Dagens", online: "Online", newTag: "Nytt", play: "Spela", invite: "Bjud in", challenge: "Utmana", played: "Spelat", keep: "Upptäck mer", guide: "Guide", back: "Tillbaka", more: "Mer",
    seats: (a, b) => (a === b ? (a === 1 ? "1 spelare" : `${a} spelare`) : `${a}–${b} spelare`) },
  ja: { waiting: "待っている人がいます", take: "受ける", post: "募集する", breadcrumb: "パンくずリスト", all: "すべて", daily: "デイリー", online: "オンライン", newTag: "新着", play: "遊ぶ", invite: "招待", challenge: "対戦", played: "プレイ済み", keep: "ほかのページも見る", guide: "ガイド", back: "戻る", more: "もっと見る",
    seats: (a, b) => (a === b ? `${a}人` : `${a}〜${b}人`) },
  ko: { waiting: "기다리는 사람이 있어요", take: "받기", post: "올리기", breadcrumb: "탐색 경로", all: "전체", daily: "데일리", online: "온라인", newTag: "새 게임", play: "하기", invite: "초대", challenge: "도전", played: "완료", keep: "더 둘러보기", guide: "가이드", back: "뒤로", more: "더 보기",
    seats: (a, b) => (a === b ? `${a}명` : `${a}~${b}명`) },
};
