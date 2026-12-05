// Guarda o site no celular para funcionar sem internet.
// Com internet, sempre busca a versão mais nova (e atualiza a cópia guardada).
// Sem internet, mostra a cópia guardada.
var CACHE = "sus-v1";
var ARQUIVOS = [
  "./", "index.html", "cartilha.html", "pra-onde.html", "conheca.html", "teste.html",
  "direitos.html", "sobre.html", "estilo.css", "app.js", "pra-onde.js", "conheca.js",
  "teste.js", "fontes/nunito.woff2", "fontes/baloo2-800.woff2", "manifest.webmanifest",
  "icones/icone.svg", "icones/icone-192.png"
];

self.addEventListener("install", function (ev) {
  ev.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARQUIVOS); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (ev) {
  ev.waitUntil(caches.keys().then(function (nomes) {
    return Promise.all(nomes.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (ev) {
  var req = ev.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  ev.respondWith(
    fetch(req).then(function (resp) {
      if (resp.ok) {
        var copia = resp.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copia); });
      }
      return resp;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (r) {
        return r || (req.mode === "navigate" ? caches.match("index.html") : undefined);
      });
    })
  );
});
