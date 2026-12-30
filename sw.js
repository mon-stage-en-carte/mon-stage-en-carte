/* Mon Stage en carte — application installable (PWA), gratuite, sans store.
   Version 2.59 (30 décembre 2026).
   Ce fichier doit être publié à la racine du site, à côté de index.html
   (sur GitHub Pages : à la racine du dépôt, avec le dossier assets/).

   Cache d'abord : la page et les fichiers du site s'ouvrent depuis le
   cache, sans retélécharger toute la page à chaque ouverture.
   - Fichiers du site (logo, icônes, manifeste, palettes des mois) :
     servis depuis le cache, aucune revalidation à chaque visite. Le
     nom du cache porte le numéro de version : à chaque publication,
     ce fichier change, le nouveau service worker s'installe, remplit
     le nouveau cache et supprime les anciens à l'activation
     (skipWaiting + clients.claim : un vieux cache ne bloque jamais
     sur une vieille version).
   - Page (navigation) : servie depuis le cache tout de suite ; la
     version à jour n'est récupérée en arrière-plan qu'au plus une
     fois par heure (cache HTTP contourné), puis remplace l'ancienne
     dans le cache : la mise à jour — patch notes et numéro de
     version compris — est visible à la visite suivante au plus tard,
     sans retélécharger les ~7 Mo de la page à chaque ouverture.
   Aucune donnée de compte n'est mise en cache ici : seuls les
   fichiers du site le sont. Les requêtes vers d'autres origines
   (carte, Google, Firebase…) partent en réseau direct, jamais en
   cache. */
var CACHE = "mon-stage-en-carte-2.59";
var CORE = ["./", "./index.html", "./assets/manifest.webmanifest",
  "./assets/palettes-mois.js",
  "./assets/logo-mon-stage-en-carte.webp",
  "./assets/logo-mon-stage-en-carte.png",
  "./assets/icon-192.png", "./assets/icon-512.png",
  "./assets/icon-maskable-512.png", "./assets/apple-touch-icon.png"];
var META = "./__msc-derniere-verification__";
var REVALIDATE_MS = 60 * 60 * 1000; /* page revérifiée au plus 1 fois/heure */

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(CORE.map(function (u) {
      /* no-cache : les fichiers frais, pas ceux du cache HTTP. */
      return c.add(new Request(u, { cache: "no-cache" })).catch(function () {});
    })).then(function () {
      return c.put(META, new Response(String(Date.now())));
    });
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function revalidatePage() {
  return caches.open(CACHE).then(function (c) {
    return c.match(META).then(function (meta) {
      var last = 0;
      var read = meta ? meta.text().then(function (t) { last = Number(t) || 0; }) : Promise.resolve();
      return read.then(function () {
        if (Date.now() - last < REVALIDATE_MS) return null; /* déjà vérifié récemment */
        return fetch(new Request("./index.html", { cache: "no-cache" }))
          .then(function (res) {
            if (res && res.ok) {
              return c.put("./index.html", res.clone()).then(function () {
                return c.put(META, new Response(String(Date.now())));
              }).then(function () { return res; });
            }
            return res;
          })
          .catch(function () { return null; });
      });
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* carte, Google, Firebase : réseau direct */
  if (req.mode === "navigate") {
    /* Page : cache d'abord, revérification en arrière-plan au plus
       une fois par heure, jamais de retéléchargement complet à
       chaque ouverture. */
    e.waitUntil(revalidatePage());
    e.respondWith(caches.match("./index.html").then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put("./index.html", copy); });
        }
        return res;
      }).catch(function () { return caches.match("./"); });
    }));
    return;
  }
  /* Fichiers du site : cache d'abord, sans revalidation à chaque
     visite (le cache versionné est refait à chaque publication).
     Absent du cache : réseau, puis mise en cache pour la suite. */
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    });
  }));
});

/* Notification du téléphone (2.51) : un toucher dessus rouvre
   Mon Stage en carte (fenêtre existante si possible). */
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true })
    .then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if ("focus" in list[i]) return list[i].focus();
      }
      if (clients.openWindow) return clients.openWindow("./");
    }));
});
