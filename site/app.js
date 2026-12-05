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

  // Ouvir: lê um pedaço da tela com a voz do próprio celular.
  // Usado pelo painel ("Ouvir esta página") e pelos botões de alto-falante de cada tela (.ouvir-tela).
  var tocando = null; // botão que está tocando agora
  function pararFala() {
    if (falar) speechSynthesis.cancel();
    document.querySelectorAll(".tocando").forEach(function (b) {
      b.classList.remove("tocando");
      b.setAttribute("aria-pressed", "false");
    });
    var rotuloPainel = document.querySelector("#botao-ouvir span:last-child");
    if (rotuloPainel) rotuloPainel.textContent = "Ouvir esta página";
    tocando = null;
  }
  function lerElemento(alvo, botaoQueTocou) {
    if (!falar || !alvo) return;
    // Não lê as fontes "(Fonte: 12)", as marcas de revisão nem os desenhos.
    raiz.classList.add("lendo");
    // Cada linha (título, item de lista) vira uma frase, para a voz fazer uma pausa entre elas.
    var texto = alvo.innerText.split(/\n+/).map(function (l) {
      l = l.replace(/\s+/g, " ").trim();
      return l && !/[.!?:;]$/.test(l) ? l + "." : l;
    }).filter(Boolean).join(" ");
    raiz.classList.remove("lendo");
    if (!texto) return;
    pararFala();
    // A fala corta textos longos em alguns celulares: lê em pedaços, frase por frase.
    var pedacos = texto.match(/[^.!?]+[.!?]*/g) || [texto];
    var vozes = speechSynthesis.getVoices().filter(function (v) { return /^pt(-|_)BR/i.test(v.lang); });
    pedacos.forEach(function (p, i) {
      var u = new SpeechSynthesisUtterance(p.trim());
      u.lang = "pt-BR";
      u.rate = 0.95;
      if (vozes[0]) u.voice = vozes[0];
      if (i === pedacos.length - 1) u.onend = pararFala;
      speechSynthesis.speak(u);
    });
    if (botaoQueTocou) {
      tocando = botaoQueTocou;
      botaoQueTocou.classList.add("tocando");
      botaoQueTocou.setAttribute("aria-pressed", "true");
    }
  }
  window.SUS = window.SUS || {};
  window.SUS.podeOuvir = falar;
  // HTML do botão de alto-falante de uma tela. Ao tocar, lê a ".tela" onde ele está.
  window.SUS.botaoOuvir = function () {
    if (!falar) return "";
    return '<button class="ouvir-tela" type="button" aria-pressed="false" aria-label="Ouvir esta tela">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      "<span>Ouvir</span></button>";
  };
  if (falar) {
    document.addEventListener("click", function (ev) {
      var b = ev.target.closest(".ouvir-tela");
      if (!b) return;
      if (tocando === b) { pararFala(); return; }
      lerElemento(b.closest(".tela") || document.getElementById("conteudo"), b);
    });
    var ouvir = document.getElementById("botao-ouvir");
    ouvir.addEventListener("click", function () {
      if (tocando === ouvir) { pararFala(); return; }
      var aberto = document.querySelector("dialog[open]:not(.painel-acess)");
      lerElemento(aberto || document.getElementById("conteudo"), ouvir);
      ouvir.querySelector("span:last-child").textContent = "Parar de ouvir";
      painel.close();
    });
    window.addEventListener("pagehide", pararFala);
    window.addEventListener("hashchange", pararFala);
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

// ---------- Cartilha em texto: progresso de leitura e botão "Seções" ----------
// A cartilha é longa. Uma linha no topo mostra quanto já foi lido, e o botão "Seções"
// (aparece depois de rolar) abre a lista das seções, com a seção atual marcada.
(function () {
  var sumario = document.querySelector(".sumario ol");
  var barra = document.querySelector(".barra");
  if (!sumario || !barra) return;

  var linha = document.createElement("div");
  linha.className = "progresso-leitura";
  linha.setAttribute("aria-hidden", "true");
  barra.appendChild(linha);

  var botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao-secoes";
  botao.hidden = true;
  botao.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>Seções';
  document.body.appendChild(botao);

  var painel = document.createElement("dialog");
  painel.className = "painel-secoes";
  painel.setAttribute("aria-labelledby", "titulo-secoes");
  painel.innerHTML = '<div class="acess-topo"><h2 id="titulo-secoes">Seções da cartilha</h2>' +
    '<button class="fechar" type="button" aria-label="Fechar">×</button></div>' +
    '<ol>' + sumario.innerHTML + '</ol>' +
    '<a class="topo" href="#conteudo">↑ Voltar ao começo</a>';
  document.body.appendChild(painel);
  botao.addEventListener("click", function () { painel.showModal(); });
  painel.querySelector(".fechar").addEventListener("click", function () { painel.close(); });
  painel.addEventListener("click", function (ev) {
    if (ev.target === painel || ev.target.closest("a")) painel.close();
  });

  var secoes = Array.prototype.slice.call(document.querySelectorAll("section.secao"));
  var links = painel.querySelectorAll("ol a");
  function atualizar() {
    var alto = document.documentElement.scrollHeight - window.innerHeight;
    var feito = alto > 0 ? Math.min(1, window.scrollY / alto) : 0;
    linha.style.transform = "scaleX(" + feito + ")";
    botao.hidden = window.scrollY < window.innerHeight;
    // seção atual: a última cujo começo já passou do meio da tela
    var atual = -1;
    secoes.forEach(function (sec, i) { if (sec.getBoundingClientRect().top < window.innerHeight / 2) atual = i; });
    links.forEach(function (a, i) {
      if (i === atual) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", atualizar, { passive: true });
  window.addEventListener("resize", atualizar);
  atualizar();
})();

// ---------- Selo na tela inicial ----------
// Quem já ganhou o selo no teste vê um aviso no botão do teste.
(function () {
  var teste = document.querySelector(".acao.teste .txt");
  var tem = false;
  try { tem = localStorage.getItem("sus-selo") === "1"; } catch (e) { /* modo privado */ }
  if (!teste || !tem) return;
  var selo = document.createElement("span");
  selo.className = "tem-selo";
  selo.textContent = "✓ Você já tem o selo";
  teste.appendChild(selo);
})();

// ---------- Sem internet ----------
// Quando o site abre sem internet (cópia guardada no celular), um aviso discreto avisa.
(function () {
  var aviso = null;
  function mostrar() {
    if (navigator.onLine) { if (aviso) aviso.hidden = true; return; }
    if (!aviso) {
      aviso = document.createElement("p");
      aviso.className = "aviso-offline";
      aviso.setAttribute("role", "status");
      aviso.textContent = "Sem internet. Você está vendo a cópia guardada no celular.";
      var barra = document.querySelector(".barra");
      if (barra) barra.after(aviso); else document.body.prepend(aviso);
    }
    aviso.hidden = false;
  }
  window.addEventListener("online", mostrar);
  window.addEventListener("offline", mostrar);
  mostrar();
})();

// ---------- No computador, "ligar" mostra o número ----------
// Computador não faz ligação. Em vez de abrir outro programa, mostra o número para discar no telefone.
(function () {
  if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var aviso = null, tempo = null;
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest('a[href^="tel:"]');
    if (!a) return;
    ev.preventDefault();
    if (!aviso) {
      aviso = document.createElement("div");
      aviso.className = "aviso-ligar";
      aviso.setAttribute("role", "status");
      document.body.appendChild(aviso);
    }
    var numero = a.getAttribute("href").slice(4);
    aviso.innerHTML = "Ligue de um telefone para<strong>" + numero + "</strong>";
    aviso.hidden = false;
    clearTimeout(tempo);
    tempo = setTimeout(function () { aviso.hidden = true; }, 6000);
  });
})();

// ---------- Compartilhar ----------
// Abre o menu de compartilhar do celular. Sem ele (computador), abre o WhatsApp.
// Botões: <button class="compartilhar" data-texto="..." data-pagina="teste.html">.
(function () {
  window.SUS = window.SUS || {};
  function enderecoDe(pagina) { return new URL(pagina || "./", location.href).href.replace(/index\.html$/, ""); }
  window.SUS.compartilhar = function (texto, pagina, arquivo) {
    var url = enderecoDe(pagina);
    var dados = { title: "Desmistificando o SUS", text: texto, url: url };
    if (arquivo && navigator.canShare && navigator.canShare({ files: [arquivo] })) {
      return navigator.share({ files: [arquivo], title: dados.title, text: texto + " " + url }).catch(function () {});
    }
    if (navigator.share) return navigator.share(dados).catch(function () {});
    window.open("https://wa.me/?text=" + encodeURIComponent(texto + " " + url), "_blank", "noopener");
  };
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("button.compartilhar[data-texto]");
    if (b) window.SUS.compartilhar(b.getAttribute("data-texto"), b.getAttribute("data-pagina"));
  });
})();

// ---------- Funcionar sem internet (PWA) ----------
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      // Quem deixa o site aberto por muito tempo: confere se há versão nova ao voltar para ele.
      document.addEventListener("visibilitychange", function () {
        if (!document.hidden) reg.update().catch(function () {});
      });
    }).catch(function () { /* sem modo offline */ });
  });

  // ---------- Aviso de versão nova ----------
  // Se o site já estava guardado no celular e uma versão nova assumiu, pede para recarregar.
  // (Na primeira visita não havia versão guardada: não avisa.)
  var tinhaVersao = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (!tinhaVersao) { tinhaVersao = true; return; }
    if (document.querySelector(".aviso-versao")) return;
    var aviso = document.createElement("div");
    aviso.className = "aviso-versao";
    aviso.setAttribute("role", "status");
    aviso.innerHTML = '<span>Tem uma versão nova do site.</span>' +
      '<button type="button" class="atualizar">Toque para atualizar</button>' +
      '<button type="button" class="fechar" aria-label="Fechar o aviso">✕</button>';
    aviso.querySelector(".atualizar").addEventListener("click", function () { location.reload(); });
    aviso.querySelector(".fechar").addEventListener("click", function () { aviso.remove(); });
    document.body.appendChild(aviso);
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
