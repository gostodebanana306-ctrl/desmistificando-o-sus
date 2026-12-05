// Interações da interface. O texto da cartilha vem de conteudo/cartilha.md.
(function () {
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Portas: ao tocar, a porta abre e depois a página segue o link.
  document.querySelectorAll(".porta").forEach(function (porta) {
    porta.addEventListener("click", function (ev) {
      if (semMovimento || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
      ev.preventDefault();
      var destino = porta.getAttribute("href");
      porta.classList.add("aberta");
      setTimeout(function () { window.location.href = destino; }, 480);
    });
  });

  // Barra do topo ganha uma linha quando a página rola.
  var barra = document.querySelector(".barra");
  if (barra) {
    var marcar = function () { barra.classList.toggle("rolou", window.scrollY > 8); };
    window.addEventListener("scroll", marcar, { passive: true });
    marcar();
  }

  // Ao voltar para a página (botão Voltar), as portas aparecem fechadas de novo.
  window.addEventListener("pageshow", function () {
    document.querySelectorAll(".porta.aberta").forEach(function (p) { p.classList.remove("aberta"); });
  });
})();


// ---------- Acessibilidade: ouvir, tamanho do texto, alto contraste e Libras ----------
(function () {
  var raiz = document.documentElement;
  var TAMANHOS = [100, 112, 125, 140];
  function ler(chave, padrao) { try { return localStorage.getItem(chave) || padrao; } catch (e) { return padrao; } }
  function guardar(chave, valor) { try { localStorage.setItem(chave, valor); } catch (e) { /* modo privado */ } }

  var nivel = Math.min(TAMANHOS.length - 1, Math.max(0, parseInt(ler("sus-tamanho", "0"), 10) || 0));
  function aplicarTamanho() {
    raiz.style.fontSize = TAMANHOS[nivel] === 100 ? "" : TAMANHOS[nivel] + "%";
    var rot = document.getElementById("tamanho-atual");
    if (rot) rot.textContent = TAMANHOS[nivel] + "%";
  }
  function aplicarContraste(ligado) {
    raiz.classList.toggle("alto-contraste", ligado);
    var b = document.getElementById("botao-contraste");
    if (b) b.setAttribute("aria-pressed", ligado ? "true" : "false");
  }
  aplicarTamanho();
  aplicarContraste(ler("sus-contraste", "0") === "1");

  var falar = "speechSynthesis" in window;
  var app = document.querySelector(".app");
  if (!app) return;

  var botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao-acess";
  botao.setAttribute("aria-label", "Acessibilidade: ouvir, tamanho do texto, contraste e Libras");
  botao.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.2" r="2.2" fill="currentColor"/><path d="M4 8.2l8 1.6 8-1.6M12 9.8v5.2l-3.2 6.2M12 15l3.2 6.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var painel = document.createElement("dialog");
  painel.className = "painel-acess";
  painel.setAttribute("aria-labelledby", "titulo-acess");
  painel.innerHTML =
    '<div class="acess-topo"><h2 id="titulo-acess">Acessibilidade</h2>' +
    '<button class="fechar" type="button" aria-label="Fechar">×</button></div>' +
    (falar ? '<button class="opcao" type="button" id="botao-ouvir"><span class="ico-op" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><span>Ouvir esta página</span></button>' : "") +
    '<div class="opcao tamanho"><span class="ico-op" aria-hidden="true">Aa</span><span>Tamanho do texto <small id="tamanho-atual"></small></span>' +
    '<span class="mais-menos"><button type="button" id="texto-menor" aria-label="Diminuir o texto">A−</button>' +
    '<button type="button" id="texto-maior" aria-label="Aumentar o texto">A+</button></span></div>' +
    '<button class="opcao" type="button" id="botao-contraste" aria-pressed="false"><span class="ico-op contraste" aria-hidden="true"></span><span>Alto contraste</span><span class="chave" aria-hidden="true"></span></button>' +
    '<button class="opcao" type="button" id="botao-libras" aria-pressed="false"><span class="ico-op" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 21v-5.5L5.2 11a1.6 1.6 0 0 1 2.6-1.8L10 12V4.5a1.5 1.5 0 0 1 3 0V11l.1-6a1.5 1.5 0 0 1 3 0v6.5l.2-4.2a1.5 1.5 0 0 1 3 .1L19 15c0 3-2 6-5 6z" fill="currentColor"/></svg></span><span>Libras (VLibras)<small>Tradução para Libras. Precisa de internet.</small></span><span class="chave" aria-hidden="true"></span></button>' +
    '<p class="nota-acess" id="nota-libras" hidden>Libras ligada: toque no botão azul com as mãos, no canto da tela, e depois em um texto.</p>';
  // O botão fica na barra do topo (não cobre o conteúdo). Nas páginas com o 192 na barra, fica antes dele.
  var barraTopo = document.querySelector(".barra");
  var depois = barraTopo && barraTopo.querySelector(".emergencia-barra");
  if (barraTopo) barraTopo.insertBefore(botao, depois || null);
  else app.appendChild(botao);
  document.body.appendChild(painel);
  aplicarTamanho();
  aplicarContraste(raiz.classList.contains("alto-contraste"));

  botao.addEventListener("click", function () { painel.showModal(); });
  painel.querySelector(".fechar").addEventListener("click", function () { painel.close(); });
  painel.addEventListener("click", function (ev) { if (ev.target === painel) painel.close(); });

  document.getElementById("texto-menor").addEventListener("click", function () {
    if (nivel > 0) { nivel--; guardar("sus-tamanho", String(nivel)); aplicarTamanho(); }
  });
  document.getElementById("texto-maior").addEventListener("click", function () {
    if (nivel < TAMANHOS.length - 1) { nivel++; guardar("sus-tamanho", String(nivel)); aplicarTamanho(); }
  });
  document.getElementById("botao-contraste").addEventListener("click", function () {
    var ligado = !raiz.classList.contains("alto-contraste");
    guardar("sus-contraste", ligado ? "1" : "0");
    aplicarContraste(ligado);
  });

  // Ouvir: lê o texto que está na tela (ou o painel aberto), com a voz do próprio celular.
  if (falar) {
    var ouvir = document.getElementById("botao-ouvir");
    var rotulo = ouvir.querySelector("span:last-child");
    function parar() {
      speechSynthesis.cancel();
      rotulo.textContent = "Ouvir esta página";
      ouvir.classList.remove("tocando");
    }
    ouvir.addEventListener("click", function () {
      if (speechSynthesis.speaking) { parar(); return; }
      var aberto = document.querySelector("dialog[open]:not(.painel-acess)");
      var alvo = aberto || document.getElementById("conteudo");
      // Não lê as fontes "(Fonte: 12)" nem as marcas de revisão: esconde por um instante só para tirar o texto.
      raiz.classList.add("lendo");
      var texto = (alvo ? alvo.innerText : "").replace(/\s+/g, " ").trim();
      raiz.classList.remove("lendo");
      if (!texto) return;
      // A fala corta textos longos em alguns celulares: lê em pedaços, frase por frase.
      var pedacos = texto.match(/[^.!?]+[.!?]*/g) || [texto];
      var vozes = speechSynthesis.getVoices().filter(function (v) { return /^pt(-|_)BR/i.test(v.lang); });
      pedacos.forEach(function (p, i) {
        var u = new SpeechSynthesisUtterance(p.trim());
        u.lang = "pt-BR";
        u.rate = 0.95;
        if (vozes[0]) u.voice = vozes[0];
        if (i === pedacos.length - 1) u.onend = parar;
        speechSynthesis.speak(u);
      });
      rotulo.textContent = "Parar de ouvir";
      ouvir.classList.add("tocando");
      painel.close();
    });
    window.addEventListener("pagehide", function () { speechSynthesis.cancel(); });
    window.addEventListener("hashchange", function () { if (speechSynthesis.speaking) parar(); });
  }

  // VLibras (tradução para Libras, do Governo Federal): só carrega se a pessoa ligar no painel.
  // Ao ligar ou desligar, a página recarrega: assim o VLibras carrega junto com a página,
  // do jeito da instalação oficial. A escolha fica guardada para as próximas páginas.
  var libras = ler("sus-libras", "0") === "1";
  var botaoLibras = document.getElementById("botao-libras");
  botaoLibras.setAttribute("aria-pressed", libras ? "true" : "false");
  document.getElementById("nota-libras").hidden = !libras;
  botaoLibras.addEventListener("click", function () {
    guardar("sus-libras", libras ? "0" : "1");
    location.reload();
  });
  if (libras && navigator.onLine !== false) {
    var vw = document.createElement("div");
    vw.setAttribute("vw", "");
    vw.className = "enabled";
    vw.innerHTML = '<div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>';
    document.body.appendChild(vw);
    var sc = document.createElement("script");
    sc.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    sc.onload = function () {
      try { new window.VLibras.Widget("https://vlibras.gov.br/app"); } catch (e) { /* sem Libras */ }
    };
    document.body.appendChild(sc);
  }
})();

// ---------- Funcionar sem internet (PWA) ----------
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () { /* sem modo offline */ });
  });
}

// ---------- Contador de visitas (GoatCounter) ----------
// Ligado: conta as visitas no GoatCounter (gratuito, sem cookies e sem dados pessoais).
// Painel: https://desmistificando-sus.goatcounter.com
// Para desligar, troque o endereço abaixo por "". Para trocar de conta, coloque
// o endereço da outra conta no formato https://NOME.goatcounter.com/count
// Só conta no site publicado (https), não no computador de quem edita.
(function () {
  var CONTADOR = "https://desmistificando-sus.goatcounter.com/count";
  if (!CONTADOR || location.protocol !== "https:") return;
  var sc = document.createElement("script");
  sc.async = true;
  sc.src = "https://gc.zgo.at/count.js";
  sc.setAttribute("data-goatcounter", CONTADOR);
  document.body.appendChild(sc);
})();
