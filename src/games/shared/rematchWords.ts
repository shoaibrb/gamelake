import type { Locale } from "@/lib/i18n";

/** The online card's rematch-request lines (kept apart from togetherStrings so game pages don't load the whole Friends page's words). */
export type RematchWords = {
  waitingFor: (names: string) => string;
  requestSent: string;
  sendLink: string;
  notByLake: string;
};

export const rematchWords: Record<Locale, RematchWords> = {
  en: {
    waitingFor: (n) => `Waiting for ${n}…`,
    requestSent: "Rematch request sent.",
    sendLink: "Not seeing it? Send them the link",
    notByLake: "Looks like they may not be by the lake…",
  },
  es: {
    waitingFor: (n) => `Esperando a ${n}…`,
    requestSent: "Petición de revancha enviada.",
    sendLink: "¿No le llega? Envíale el enlace",
    notByLake: "Parece que no hay nadie por el lago…",
  },
  pt: {
    waitingFor: (n) => `Esperando ${n}…`,
    requestSent: "Pedido de revanche enviado.",
    sendLink: "Não apareceu? Envie o link",
    notByLake: "Parece que não tem ninguém no lago…",
  },
  tr: {
    waitingFor: (n) => `${n} bekleniyor…`,
    requestSent: "Rövanş isteği gönderildi.",
    sendLink: "Görmedi mi? Bağlantıyı gönder",
    notByLake: "Görünüşe göre gölün başında kimse yok…",
  },
  fr: {
    waitingFor: (n) => `En attente de ${n}…`,
    requestSent: "Demande de revanche envoyée.",
    sendLink: "Rien ne s'affiche ? Envoyez le lien",
    notByLake: "On dirait qu'il n'y a personne au bord du lac…",
  },
  de: {
    waitingFor: (n) => `Warte auf ${n}…`,
    requestSent: "Revanche-Anfrage geschickt.",
    sendLink: "Kommt nicht an? Schick den Link",
    notByLake: "Sieht aus, als wäre gerade niemand am See…",
  },
  pl: {
    waitingFor: (n) => `Czekamy na: ${n}…`,
    requestSent: "Prośba o rewanż wysłana.",
    sendLink: "Nie widać jej? Wyślij link",
    notByLake: "Wygląda na to, że nikogo nie ma nad jeziorem…",
  },
  it: {
    waitingFor: (n) => `In attesa di ${n}…`,
    requestSent: "Richiesta di rivincita inviata.",
    sendLink: "Non arriva? Manda il link",
    notByLake: "Sembra che non ci sia nessuno al lago…",
  },
  nl: {
    waitingFor: (n) => `Wachten op ${n}…`,
    requestSent: "Revanche-verzoek verstuurd.",
    sendLink: "Komt het niet aan? Stuur de link door",
    notByLake: "Het lijkt erop dat ze niet bij het meer zijn…",
  },
  sv: {
    waitingFor: (n) => `Väntar på ${n}…`,
    requestSent: "Revanschbegäran skickad.",
    sendLink: "Syns den inte? Skicka länken",
    notByLake: "Verkar som att de inte är vid sjön…",
  },
  ja: {
    waitingFor: (n) => `${n}さんを待っています…`,
    requestSent: "再戦リクエストを送りました。",
    sendLink: "届いていない？リンクを送る",
    notByLake: "湖のほとりにいないようです…",
  },
  ko: {
    waitingFor: (n) => `${n}님을 기다리는 중…`,
    requestSent: "재대결 요청을 보냈어요.",
    sendLink: "안 보이나요? 링크를 보내 주세요",
    notByLake: "지금은 호숫가에 없는 것 같아요…",
  },
};
