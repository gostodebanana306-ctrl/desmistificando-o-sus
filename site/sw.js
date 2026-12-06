// Guarda o site no celular para funcionar sem internet.
// Com internet, sempre busca a versão mais nova (e atualiza a cópia guardada).
// Sem internet, ou se a internet demorar mais de 3 segundos, mostra a cópia guardada.
var CACHE = "sus-v30";
var ARQUIVOS = [
  "./", "index.html", "cartilha.html", "pra-onde.html", "conheca.html", "teste.html",
  "direitos.html", "sobre.html", "palavras.html", "cartao.html", "palavras.js", "estilo.css", "app.js", "pra-onde.js", "conheca.js",
  "teste.js", "personagens.js", "fontes/nunito.woff2", "fontes/baloo2-800.woff2", "manifest.webmanifest",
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

var ESPERA = 3000; // milissegundos

function guardada(req) {
  return caches.match(req, { ignoreSearch: true }).then(function (r) {
    return r || (req.mode === "navigate" ? caches.match("index.html") : undefined);
  });
}

self.addEventListener("fetch", function (ev) {
  var req = ev.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  var rede = fetch(req).then(function (resp) {
    if (resp.ok) {
      var copia = resp.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copia); });
    }
    return resp;
  });
  ev.waitUntil(rede.catch(function () {})); // a cópia guardada se atualiza mesmo se a rede chegar depois
  ev.respondWith(new Promise(function (responder) {
    var pronto = false;
    function enviar(r) { if (!pronto && r) { pronto = true; responder(r); } }
    var relogio = setTimeout(function () { guardada(req).then(enviar); }, ESPERA);
    rede.then(function (r) { clearTimeout(relogio); enviar(r); })
      .catch(function () {
        clearTimeout(relogio);
        guardada(req).then(function (r) { enviar(r || Response.error()); });
      });
  }));
});
