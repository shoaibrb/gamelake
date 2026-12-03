import type { Locale } from "./i18n";

/** Rewards as "Your locker" (approved canvas "GameLake: Rewards locker", 3 Dec 2026). */
export type LockerWords = {
  title: string;
  howOthers: string;
  alsoWearing: string;
  all: string;
  yours: string;
  toGet: string;
  search: string;
  backTo: (name: string) => string;
  rarity: string;
  see: string;
  nothing: string;
  kinds: string;
  /** the Wear button on a phone */
  wearOne: string;
  noTitle: string;
};

export const lockerStrings: Record<Locale, LockerWords> = {
  en: { title: "Your locker", howOthers: "How others see you", alsoWearing: "Also wearing", all: "All", yours: "Yours", toGet: "Still to get", search: "Search rewards", backTo: (n) => `Back to ${n}`, rarity: "Rarity", see: "See", nothing: "Nothing here yet.", kinds: "Kinds of reward", wearOne: "Wear", noTitle: "No title" },
  es: { title: "Tu taquilla", howOthers: "Así te ven los demás", alsoWearing: "También llevas", all: "Todo", yours: "Tuyos", toGet: "Por conseguir", search: "Buscar recompensas", backTo: (n) => `Volver a ${n}`, rarity: "Rareza", see: "Ver", nothing: "Aún no hay nada aquí.", kinds: "Tipos de recompensa", wearOne: "Ponérmelo", noTitle: "Sin título" },
  pt: { title: "Seu armário", howOthers: "Como os outros te veem", alsoWearing: "Também usando", all: "Tudo", yours: "Seus", toGet: "Para conseguir", search: "Buscar recompensas", backTo: (n) => `Voltar para ${n}`, rarity: "Raridade", see: "Ver", nothing: "Nada aqui ainda.", kinds: "Tipos de recompensa", wearOne: "Usar", noTitle: "Sem título" },
  tr: { title: "Dolabın", howOthers: "Başkaları seni böyle görüyor", alsoWearing: "Ayrıca kullandıkların", all: "Hepsi", yours: "Seninkiler", toGet: "Alınacaklar", search: "Ödül ara", backTo: (n) => `${n} geri gelsin`, rarity: "Nadirlik", see: "Gör", nothing: "Burada henüz bir şey yok.", kinds: "Ödül türleri", wearOne: "Kullan", noTitle: "Unvan yok" },
  fr: { title: "Ton casier", howOthers: "Comme les autres te voient", alsoWearing: "Tu portes aussi", all: "Tout", yours: "À toi", toGet: "À obtenir", search: "Chercher une récompense", backTo: (n) => `Revenir à ${n}`, rarity: "Rareté", see: "Voir", nothing: "Rien ici pour l'instant.", kinds: "Types de récompense", wearOne: "Porter", noTitle: "Aucun titre" },
  de: { title: "Dein Spind", howOthers: "So sehen dich die anderen", alsoWearing: "Außerdem dabei", all: "Alle", yours: "Deine", toGet: "Noch zu holen", search: "Belohnungen suchen", backTo: (n) => `Zurück zu ${n}`, rarity: "Seltenheit", see: "Ansehen", nothing: "Hier ist noch nichts.", kinds: "Arten von Belohnungen", wearOne: "Tragen", noTitle: "Kein Titel" },
  it: { title: "Il tuo armadietto", howOthers: "Come ti vedono gli altri", alsoWearing: "Indossi anche", all: "Tutto", yours: "Tuoi", toGet: "Da ottenere", search: "Cerca ricompense", backTo: (n) => `Torna a ${n}`, rarity: "Rarità", see: "Vedi", nothing: "Ancora niente qui.", kinds: "Tipi di ricompensa", wearOne: "Indossa", noTitle: "Nessun titolo" },
  pl: { title: "Twoja szafka", howOthers: "Tak widzą cię inni", alsoWearing: "Masz też", all: "Wszystko", yours: "Twoje", toGet: "Do zdobycia", search: "Szukaj nagród", backTo: (n) => `Wróć do: ${n}`, rarity: "Rzadkość", see: "Zobacz", nothing: "Na razie nic tu nie ma.", kinds: "Rodzaje nagród", wearOne: "Załóż", noTitle: "Bez tytułu" },
  nl: { title: "Je kluisje", howOthers: "Zo zien anderen je", alsoWearing: "Draag je ook", all: "Alles", yours: "Van jou", toGet: "Nog te halen", search: "Beloningen zoeken", backTo: (n) => `Terug naar ${n}`, rarity: "Zeldzaamheid", see: "Bekijk", nothing: "Hier staat nog niets.", kinds: "Soorten beloningen", wearOne: "Dragen", noTitle: "Geen titel" },
  sv: { title: "Ditt skåp", howOthers: "Så ser andra dig", alsoWearing: "Har också på dig", all: "Alla", yours: "Dina", toGet: "Kvar att få", search: "Sök belöningar", backTo: (n) => `Tillbaka till ${n}`, rarity: "Sällsynthet", see: "Visa", nothing: "Inget här än.", kinds: "Sorters belöningar", wearOne: "Använd", noTitle: "Ingen titel" },
  ja: { title: "マイロッカー", howOthers: "みんなからの見え方", alsoWearing: "ほかに使っているもの", all: "すべて", yours: "持っている", toGet: "まだのもの", search: "ごほうびを探す", backTo: (n) => `${n}に戻す`, rarity: "レア度", see: "見る", nothing: "まだ何もありません。", kinds: "ごほうびの種類", wearOne: "着ける", noTitle: "称号なし" },
  ko: { title: "내 사물함", howOthers: "다른 사람에게 보이는 모습", alsoWearing: "함께 쓰는 것", all: "전체", yours: "가진 것", toGet: "얻을 것", search: "보상 찾기", backTo: (n) => `${n}(으)로 돌아가기`, rarity: "희귀도", see: "보기", nothing: "아직 아무것도 없어요.", kinds: "보상 종류", wearOne: "착용", noTitle: "칭호 없음" },
};
