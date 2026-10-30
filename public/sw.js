/* GameLake service worker: makes the site installable and keeps visited pages
   playable offline. Network first for pages (so updates arrive right away),
   cache first for built assets (they are content-hashed). */
const VERSION = "gl-v2";
const SHELL = ["/", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const url = new URL(req.url);
  // never keep account data, scores or the admin page on the device
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin")) return;
  const isAsset = url.pathname.startsWith("/_next/static/") || /\.(png|webp|svg|woff2?)$/.test(url.pathname);
  if (isAsset) {
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
            return res;
          }),
      ),
    );
    return;
  }
  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("/"))),
  );
});

/* ---- Daily reminders ----
   The server sends an empty push at 9 am local time; the text lives here so
   no message content ever passes through a push service. The page stores the
   player's language and where to open in the cache under /__gl_push. */
const REMINDER = {
  en: ["New daily puzzles are ready 🐸", "Today's crossword, sudoku and more are waiting. Keep your streak going!"],
  es: ["Nuevos retos diarios listos 🐸", "El crucigrama, el sudoku y más de hoy te esperan. ¡Mantén tu racha!"],
  pt: ["Novos desafios do dia prontos 🐸", "As palavras cruzadas, o sudoku e mais de hoje estão esperando. Mantenha a sequência!"],
  tr: ["Yeni günlük bulmacalar hazır 🐸", "Bugünün bulmacası, sudokusu ve fazlası seni bekliyor. Serini sürdür!"],
  fr: ["Nouveaux défis du jour prêts 🐸", "Les mots croisés, le sudoku et plus encore vous attendent. Gardez votre série !"],
  de: ["Neue Tagesrätsel sind da 🐸", "Das heutige Kreuzworträtsel, Sudoku und mehr warten auf dich. Halte deine Serie!"],
};

self.addEventListener("push", (e) => {
  e.waitUntil(
    caches
      .open("gl-push")
      .then((c) => c.match("/__gl_push"))
      .then((r) => (r ? r.json() : {}))
      .catch(() => ({}))
      .then((cfg) => {
        const [title, body] = REMINDER[cfg.locale] || REMINDER.en;
        return self.registration.showNotification(title, {
          body,
          icon: "/icon-192.png",
          badge: "/icon-192.png",
          tag: "gl-daily",
          renotify: false,
          data: { url: cfg.url || "/#daily" },
        });
      }),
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
