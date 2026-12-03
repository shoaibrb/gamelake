/* GameLake service worker: makes the site installable and keeps visited pages
   playable offline.
   - Pages (navigations): network first, falling back to the last copy.
   - Pictures, fonts and 3D files with fixed names (logo, covers, Hops, game art): the saved copy at once, refreshed
     in the background when it is over 12 hours old.
   - Built files under /_next/static and the game text under /gl/: cache first. They are content-hashed and
     never change, and older ones are kept so a page that was opened before a
     new release can still load what it needs (no "Application error").
   - A page load that lands on Next's page-data file (…/index.txt, after a new release) is sent to the page.
   - Everything else (page data .txt / ?_rsc requests, the API, admin) is left
     to the network and never stored here.
   - Games downloaded for offline play (src/lib/offline.ts) live in their own cache, "gl-offline",
     which this worker never trims or deletes. With no internet, page loads, page data and files
     are answered from it; a page that was not saved gets the /offline/ page. */
const PAGES = "gl-pages-v3";
const ASSETS = "gl-assets";
const OFFLINE = "gl-offline";
/** How long a saved picture, font or 3D file is shown before it is checked for a new version again. */
const RECHECK_MS = 12 * 3600 * 1000;
const SHELL = ["/", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png"];
/** Look in every cache; saved copies are plain fetches, so ignore Vary. */
const fromCache = (req, opts) => caches.match(req, { ignoreVary: true, ...opts });

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  // drop old page caches only; the asset cache is shared across releases
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== PAGES && k !== ASSETS && k !== OFFLINE && k !== "gl-push").map((k) => caches.delete(k))))
      .then(trimAssets)
      .then(() => self.clients.claim()),
  );
});

/** Keep the asset cache from growing forever: at most 900 files (a 3D game alone has ~150 pictures). */
function trimAssets() {
  return caches.open(ASSETS).then((c) =>
    c.keys().then((keys) => Promise.all(keys.slice(0, Math.max(0, keys.length - 900)).map((k) => c.delete(k)))),
  );
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin")) return;

  // Pictures and fonts outside /_next/static keep their names when they change (the logo, covers, Hops, game art):
  // a saved copy is shown at once and refreshed in the background for next time (21 Nov 2026: asking the network
  // first cost a round trip per picture on every page, dozens on the home page, ~150 for a 3D game's textures).
  // Escape Room's rooms are the exception: their state layers are cut to match the room picture of the same release.
  if (!url.pathname.startsWith("/_next/static/") && /\.(png|webp|svg|woff2?|jpg|hdr|glb)$/.test(url.pathname)) {
    if (url.pathname.startsWith("/escape/")) {
      e.respondWith(fetch(req, { cache: "no-cache" }).catch(() => fromCache(req).then((hit) => hit || Response.error())));
      return;
    }
    const refresh = () =>
      fetch(req, { cache: "no-cache" }).then((res) => {
        if (res.ok) {
          // saved with the time it was checked (the server's Date header is when Cloudflare's edge fetched it)
          const head = new Headers(res.headers);
          head.set("x-gl-at", String(Date.now()));
          head.delete("content-encoding"); // the body below is already decoded
          head.delete("content-length");
          const copy = res.clone();
          caches.open(ASSETS).then((c) => copy.blob().then((b) => c.put(req, new Response(b, { status: copy.status, statusText: copy.statusText, headers: head }))));
        }
        return res;
      });
    e.respondWith(
      fromCache(req).then((hit) => {
        if (hit) {
          // re-check a saved picture at most every RECHECK_MS (4 Dec 2026: the home page fired ~80 cover checks on
          // every visit, which on a phone competed with the game just tapped).
          // Copies saved before this have no x-gl-at, so they are checked once and saved with it.
          const at = Number(hit.headers.get("x-gl-at"));
          if (!(at > Date.now() - RECHECK_MS)) e.waitUntil(refresh().catch(() => {}));
          return hit;
        }
        return refresh().catch(() => Response.error());
      }),
    );
    return;
  }
  // A tab that was open during a new release asks for page data, sees the new build id and makes the browser
  // navigate to that data file (…/index.txt), which would show as a black page of raw text. Send it to the
  // page itself instead. Only Next's own data files: robots.txt, llms.txt and the like load as usual.
  if (req.mode === "navigate" && /(^|\/)(index|__next[^/]*)\.txt$/.test(url.pathname)) {
    const page = url.pathname.replace(/(^|\/)(index|__next[^/]*)\.txt$/, "$1") || "/";
    e.respondWith(Response.redirect(new URL(page, location.origin).href, 302));
    return;
  }
  // page data for in-app navigation: the network, or a saved game's copy when offline
  if (url.pathname.endsWith(".txt") && req.mode !== "navigate") {
    e.respondWith(fetch(req).catch(() => fromCache(url.pathname, { ignoreSearch: true }).then((hit) => hit || Response.error())));
    return;
  }
  const isAsset = url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/gl/");
  if (isAsset) {
    e.respondWith(
      fromCache(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(ASSETS).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
    return;
  }

  // only real page loads are cached; page data for in-app navigation goes straight to the network
  if (req.mode !== "navigate") return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && (res.headers.get("content-type") || "").includes("text/html")) {
          const copy = res.clone();
          caches.open(PAGES).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        fromCache(req, { ignoreSearch: true }).then(
          (hit) => hit || fromCache("/offline/").then((page) => page || fromCache("/")),
        ),
      ),
  );
});

/* ---- Daily reminders ----
   The server sends an empty push at 9 am local time; the text lives here so
   no message content ever passes through a push service. The page stores the
   player's language and where to open in the cache under /__gl_push. */
const REMINDER = {
  en: ["New daily puzzles are ready", "Today's crossword, sudoku and more are waiting. Keep your streak going!"],
  es: ["Nuevos retos diarios listos", "El crucigrama, el sudoku y más de hoy te esperan. ¡Mantén tu racha!"],
  pt: ["Novos desafios do dia prontos", "As palavras cruzadas, o sudoku e mais de hoje estão esperando. Mantenha a sequência!"],
  tr: ["Yeni günlük bulmacalar hazır", "Bugünün bulmacası, sudokusu ve fazlası seni bekliyor. Serini sürdür!"],
  fr: ["Nouveaux défis du jour prêts", "Les mots croisés, le sudoku et plus encore vous attendent. Gardez votre série !"],
  de: ["Neue Tagesrätsel sind da", "Das heutige Kreuzworträtsel, Sudoku und mehr warten auf dich. Halte deine Serie!"],
  pl: ["Nowe codzienne łamigłówki gotowe", "Dzisiejsza krzyżówka, sudoku i inne czekają. Nie przerywaj serii!"],
  it: ["Nuovi rompicapi del giorno pronti", "Il cruciverba, il sudoku e altro di oggi ti aspettano. Non perdere la serie!"],
  nl: ["Nieuwe dagpuzzels staan klaar", "De kruiswoordpuzzel, sudoku en meer van vandaag wachten op je. Houd je reeks vast!"],
  sv: ["Nya dagens pussel är klara", "Dagens korsord, sudoku och mer väntar. Håll din svit vid liv!"],
  ja: ["今日のパズルが届きました", "今日のクロスワードやナンプレが待っています。連続記録をつなげよう！"],
  ko: ["오늘의 퍼즐이 도착했어요", "오늘의 십자말풀이와 스도쿠가 기다리고 있어요. 연속 기록을 이어 가세요!"],
};
/* A couples deck's question of the day ({deck} = the deck's name, stored by the page when Remind me was pressed there) */
const QUESTION = {
  en: ["Today's question for you two", "{deck}: a new question is waiting. Ask it together."],
  es: ["La pregunta de hoy para los dos", "{deck}: os espera una pregunta nueva. Hacedla juntos."],
  pt: ["A pergunta de hoje para vocês dois", "{deck}: uma pergunta nova está esperando. Façam juntos."],
  tr: ["İkiniz için bugünün sorusu", "{deck}: yeni bir soru sizi bekliyor. Birlikte sorun."],
  fr: ["La question du jour pour vous deux", "{deck} : une nouvelle question vous attend. Posez-la ensemble."],
  de: ["Die Frage des Tages für euch zwei", "{deck}: Eine neue Frage wartet. Stellt sie euch zusammen."],
  pl: ["Pytanie dnia dla was dwojga", "{deck}: czeka nowe pytanie. Zadajcie je sobie razem."],
  it: ["La domanda di oggi per voi due", "{deck}: vi aspetta una nuova domanda. Fatevela insieme."],
  nl: ["De vraag van vandaag voor jullie twee", "{deck}: er wacht een nieuwe vraag. Stel hem samen."],
  sv: ["Dagens fråga för er två", "{deck}: en ny fråga väntar. Ställ den tillsammans."],
  ja: ["ふたりへの今日の質問", "{deck}：新しい質問が届いています。ふたりで話してみましょう。"],
  ko: ["두 사람을 위한 오늘의 질문", "{deck}: 새 질문이 기다리고 있어요. 함께 이야기해 보세요."],
};
/* "presented by {sponsor}" when the Daily puzzles bundle has a sponsor (the page stores the name) */
const BY = { en: "Presented by", es: "Presentado por", pt: "Apresentado por", tr: "Sponsor:", fr: "Présenté par", de: "Präsentiert von", pl: "Prezentuje", it: "Presentato da", nl: "Aangeboden door", sv: "Presenteras av", ja: "提供：", ko: "제공:" };

/* A push may also be for a friend's challenge or "took your challenge" (26 Nov 2026): every push is still empty, so
   the worker asks the server for this subscription's newest unseen note first; none means it is the daily reminder. */
function nextNote() {
  return self.registration.pushManager
    .getSubscription()
    .then((sub) =>
      sub
        ? fetch("/api/push/next", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint }) })
            .then((r) => (r.ok ? r.json() : {}))
            .then((j) => j.note || null)
        : null,
    )
    .catch(() => null);
}

self.addEventListener("push", (e) => {
  e.waitUntil(
    nextNote().then((note) =>
      note && note.title
        ? self.registration.showNotification(String(note.title).slice(0, 80), {
            body: String(note.body || "").slice(0, 200),
            icon: "/icon-192.png",
            badge: "/icon-192.png",
            tag: String(note.tag || "gl-note"),
            renotify: true,
            data: { url: typeof note.url === "string" && note.url.startsWith("/") ? note.url : "/" },
          })
        : daily(),
    ),
  );
});

function daily() {
  return (
    caches
      .open("gl-push")
      .then((c) => c.match("/__gl_push"))
      .then((r) => (r ? r.json() : {}))
      .catch(() => ({}))
      .then((cfg) => {
        const q = cfg.kind === "question" && typeof cfg.deck === "string" && cfg.deck;
        const [title, line] = (q ? QUESTION : REMINDER)[cfg.locale] || (q ? QUESTION : REMINDER).en;
        const text = q ? line.replace("{deck}", q.slice(0, 60)) : line;
        const by = typeof cfg.sponsor === "string" && cfg.sponsor ? `\n${BY[cfg.locale] || BY.en} ${cfg.sponsor.slice(0, 40)}` : "";
        const body = text + by;
        return self.registration.showNotification(title, {
          body,
          icon: "/icon-192.png",
          badge: "/icon-192.png",
          tag: "gl-daily",
          renotify: false,
          data: { url: typeof cfg.url === "string" && cfg.url.startsWith("/") ? cfg.url : "/#daily" },
        });
      })
  );
}

/* The browser can swap or expire a push subscription at any time. Take the new one and tell the server, or
   reminders stop without anyone noticing. */
self.addEventListener("pushsubscriptionchange", (e) => {
  e.waitUntil(
    (async () => {
      const cfg = await caches
        .open("gl-push")
        .then((c) => c.match("/__gl_push"))
        .then((r) => (r ? r.json() : {}))
        .catch(() => ({}));
      const key = e.oldSubscription && e.oldSubscription.options && e.oldSubscription.options.applicationServerKey;
      let applicationServerKey = key;
      if (!applicationServerKey) {
        const { key: k } = await fetch("/api/push/key").then((r) => r.json());
        const pad = "=".repeat((4 - (k.length % 4)) % 4);
        applicationServerKey = Uint8Array.from(atob((k + pad).replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
      }
      const sub = e.newSubscription || (await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey }));
      await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ endpoint: sub.endpoint, locale: cfg.locale || "en", tz: -new Date().getTimezoneOffset() }),
      });
    })().catch(() => {}),
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const w of list) {
        if (new URL(w.url).origin === location.origin && "focus" in w) {
          w.navigate(url);
          return w.focus();
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});
