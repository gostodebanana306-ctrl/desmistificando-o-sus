// "Palavras do SUS": filtra a lista enquanto a pessoa digita.
// Acha a palavra mesmo sem acento e sem maiúscula ("regulacao" acha "Regulação").
// Também mostra as palavras cuja explicação cita o que foi digitado.
// Busca geral: com 3 letras ou mais, mostra também os trechos da cartilha e de "Seus direitos"
// que citam o que foi digitado, com link para o lugar. Lê as próprias páginas do site
// (funciona sem internet, depois da primeira visita).
(function () {
  var campo = document.getElementById("busca");
  var itens = Array.prototype.slice.call(document.querySelectorAll(".lista-palavras > li"));
  var contagem = document.getElementById("contagem");
  var vazio = document.querySelector(".sem-resultado");
  var caixaTrechos = document.querySelector(".achados");
  var listaTrechos = caixaTrechos ? caixaTrechos.querySelector("ol") : null;
  var MAX_TRECHOS = 8;
  var indice = document.querySelector(".indice-az");

  function simples(t) {
    return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  itens.forEach(function (li) {
    li._nome = simples(li.getAttribute("data-busca"));
    li._busca = li._nome + " " + simples(li.textContent);
  });

  // ---------- trechos da cartilha e dos direitos ----------
  var trechos = null, carregando = null;
  function texto(el) {
    var c = el.cloneNode(true);
    c.querySelectorAll(".fonte, .revisar, .local, svg, .so-leitor").forEach(function (x) { x.remove(); });
    return c.textContent.replace(/\s+/g, " ").trim();
  }
  function lerPagina(url, montar) {
    return fetch(url).then(function (r) { return r.ok ? r.text() : ""; }).then(function (html) {
      return html ? montar(new DOMParser().parseFromString(html, "text/html")) : [];
    }).catch(function () { return []; });
  }
  function daCartilha(doc) {
    var lista = [];
    doc.querySelectorAll("section.secao").forEach(function (sec) {
      if (/referencias/.test(sec.id)) return;
      var h2 = sec.querySelector("h2");
      var titulo = h2 ? texto(h2) : "Cartilha";
      var ancora = sec.id, sub = "";
      sec.querySelectorAll("h3, p, li, td").forEach(function (el) {
        if (el.tagName === "H3") { ancora = el.id || sec.id; sub = texto(el); return; }
        if (el.tagName === "LI" && el.querySelector("p")) return;
        var t = texto(el);
        if (t.length < 12) return;
        lista.push({ t: t, s: simples(t), onde: "Cartilha · " + titulo + (sub ? " · " + sub : ""), href: "cartilha.html#" + ancora });
      });
    });
    return lista;
  }
  function dosDireitos(doc) {
    var lista = [];
    doc.querySelectorAll(".direito, .deveres li").forEach(function (el) {
      var t = texto(el);
      lista.push({ t: t, s: simples(t), onde: el.classList.contains("direito") ? "Seus direitos" : "Seus deveres", href: "direitos.html" });
    });
    return lista;
  }
  function carregar() {
    if (!carregando) {
      carregando = Promise.all([lerPagina("cartilha.html", daCartilha), lerPagina("direitos.html", dosDireitos)])
        .then(function (r) { trechos = r[0].concat(r[1]); filtrar(); });
    }
    return carregando;
  }

  // Pedaço do texto em volta do que foi achado, com a palavra destacada.
  function recorte(item, q) {
    var i = item.s.indexOf(q);
    var ini = Math.max(0, i - 60), fim = Math.min(item.t.length, i + q.length + 90);
    if (ini > 0) ini = item.t.indexOf(" ", ini) + 1 || ini;
    var antes = (ini > 0 ? "… " : "") + esc(item.t.slice(ini, i));
    var depois = esc(item.t.slice(i + q.length, fim)) + (fim < item.t.length ? " …" : "");
    return antes + "<mark>" + esc(item.t.slice(i, i + q.length)) + "</mark>" + depois;
  }

  function mostrarTrechos(q) {
    if (!caixaTrechos) return 0;
    if (q.length < 3 || !trechos) { caixaTrechos.hidden = true; return 0; }
    var achados = trechos.filter(function (it) { return it.s.indexOf(q) >= 0; });
    caixaTrechos.hidden = achados.length === 0;
    listaTrechos.innerHTML = achados.slice(0, MAX_TRECHOS).map(function (it) {
      return '<li><a href="' + it.href + '"><span class="onde">' + esc(it.onde) + "</span>" +
        '<span class="trecho">' + recorte(it, q) + "</span></a></li>";
    }).join("");
    var mais = caixaTrechos.querySelector(".mais-trechos");
    mais.hidden = achados.length <= MAX_TRECHOS;
    mais.textContent = "Há mais " + (achados.length - MAX_TRECHOS) + " trechos. Escreva mais palavras para achar o que procura.";
    return achados.length;
  }

  function filtrar() {
    var q = simples(campo.value.trim());
    var n = 0;
    itens.forEach(function (li) {
      var mostra = !q || li._busca.indexOf(q) >= 0;
      li.hidden = !mostra;
      // Primeiro as palavras cujo nome bate com a busca; depois as que só citam a palavra no texto.
      li.style.order = q && li._nome.indexOf(q) < 0 ? 1 : 0;
      if (mostra) n++;
    });
    if (indice) indice.hidden = !!q;
    var nt = mostrarTrechos(q);
    vazio.hidden = n > 0 || nt > 0 || (q.length >= 3 && !trechos);
    var txt = n === 0 && nt ? "Nenhuma palavra" : n === 1 ? "1 palavra" : n + " palavras";
    if (q && nt) txt += " e " + (nt === 1 ? "1 trecho" : nt + " trechos") + " da cartilha";
    var fim = nt ? " encontrados" : n === 1 ? " encontrada" : " encontradas";
    contagem.textContent = q ? txt + fim : itens.length + " palavras";
    if (q.length >= 3 && !trechos) carregar();
  }
  campo.addEventListener("input", filtrar);
  // "Veja também" e índice de A a Z: se a palavra estiver escondida pela busca, limpa a busca antes de pular.
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest('.lista-palavras a[href^="#"], .indice-az a');
    if (!a) return;
    var alvo = document.getElementById(a.getAttribute("href").slice(1));
    if (alvo && alvo.hidden) { campo.value = ""; filtrar(); }
    if (alvo) {
      ev.preventDefault();
      history.replaceState(null, "", "#" + alvo.id);
      alvo.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      alvo.classList.remove("piscar"); void alvo.offsetWidth; alvo.classList.add("piscar");
      var h = alvo.querySelector("h3");
      if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    }
  });
  campo.addEventListener("focus", carregar, { once: true });
  // Endereço com busca: palavras.html?q=vacina
  var inicial = new URLSearchParams(location.search).get("q");
  if (inicial) campo.value = inicial;
  filtrar();
})();
