// Interações da interface. O texto da cartilha vem de conteudo/cartilha.md.
(function () {
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Tela inicial: o céu segue a hora do celular (dia, fim de tarde ou noite).
  // À noite, a UPA 24h e o hospital ficam acesos. Para testar: index.html?hora=21
  var cena = document.querySelector(".inicio-cena");
  if (cena) {
    var hora = parseInt(new URLSearchParams(location.search).get("hora"), 10);
    if (isNaN(hora) || hora < 0 || hora > 23) hora = new Date().getHours();
    cena.classList.add(hora >= 19 || hora < 6 ? "noite" : hora >= 17 ? "tarde" : "dia");
  }

  // Portas: ao tocar, o bonequinho anda até a porta, ela abre e depois a página segue o link.
  document.querySelectorAll(".porta").forEach(function (porta) {
    porta.addEventListener("click", function (ev) {
      if (semMovimento || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
      ev.preventDefault();
      var destino = porta.getAttribute("href");
      var n = porta.getAttribute("data-porta");
      var naCena = cena && n && cena.contains(porta);
      if (naCena) cena.classList.add("indo", "indo-" + n);
      porta.classList.add("aberta");
      setTimeout(function () { window.location.href = destino; }, naCena ? 720 : 480);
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
    if (cena) cena.classList.remove("indo", "indo-1", "indo-2", "indo-3");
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
  // Modo escuro: segue o celular, a não ser que a pessoa escolha no painel ("sus-tema": "escuro" ou "claro").
  // Com alto contraste ligado, fica claro.
  var temaEscuroCelular = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function escuroLigado() {
    if (raiz.classList.contains("alto-contraste")) return false;
    var t = ler("sus-tema", "");
    return t === "escuro" || (t !== "claro" && !!(temaEscuroCelular && temaEscuroCelular.matches));
  }
  function aplicarTema() {
    var escuro = escuroLigado();
    raiz.classList.toggle("escuro", escuro);
    var b = document.getElementById("botao-escuro");
    if (b) b.setAttribute("aria-pressed", escuro ? "true" : "false");
    var cor = document.querySelector('meta[name="theme-color"]');
    if (cor && !/barra-(samu|upa|ubs)/.test(document.body ? document.body.className : "")) {
      cor.setAttribute("content", escuro ? "#0f1722" : "#0055A5");
    }
  }
  if (temaEscuroCelular && temaEscuroCelular.addEventListener) temaEscuroCelular.addEventListener("change", aplicarTema);
  aplicarTamanho();
  aplicarContraste(ler("sus-contraste", "0") === "1");
  aplicarTema();

  var falar = "speechSynthesis" in window;
  var app = document.querySelector(".app");
  if (!app) return;

  var botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao-acess";
  botao.setAttribute("aria-label", "Acessibilidade: ouvir, tamanho do texto, contraste, modo escuro e Libras");
  botao.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.2" r="2.2" fill="currentColor"/><path d="M4 8.2l8 1.6 8-1.6M12 9.8v5.2l-3.2 6.2M12 15l3.2 6.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var painel = document.createElement("dialog");
  painel.className = "painel-acess";
  painel.setAttribute("aria-labelledby", "titulo-acess");
  painel.innerHTML =
    '<div class="acess-topo"><h2 id="titulo-acess">Acessibilidade</h2>' +
    '<button class="fechar" type="button" aria-label="Fechar">×</button></div>' +
    (falar ? '<button class="opcao" type="button" id="botao-ouvir"><span class="ico-op" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><span>Ouvir esta página</span></button>' : "") +
    (falar ? '<button class="opcao" type="button" id="botao-ler-sozinho" aria-pressed="false"><span class="ico-op" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 7.5l3 4.5-3 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>Ler as perguntas sozinho<small>No "Pra onde eu vou?" e no teste, cada tela é lida quando aparece.</small></span><span class="chave" aria-hidden="true"></span></button>' : "") +
    '<div class="opcao tamanho"><span class="ico-op" aria-hidden="true">Aa</span><span>Tamanho do texto <small id="tamanho-atual"></small></span>' +
    '<span class="mais-menos"><button type="button" id="texto-menor" aria-label="Diminuir o texto">A−</button>' +
    '<button type="button" id="texto-maior" aria-label="Aumentar o texto">A+</button></span></div>' +
    '<button class="opcao" type="button" id="botao-contraste" aria-pressed="false"><span class="ico-op contraste" aria-hidden="true"></span><span>Alto contraste</span><span class="chave" aria-hidden="true"></span></button>' +
    '<button class="opcao" type="button" id="botao-escuro" aria-pressed="false"><span class="ico-op" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor"/></svg></span><span>Modo escuro</span><span class="chave" aria-hidden="true"></span></button>' +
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
  aplicarTema();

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
    aplicarTema();
  });
  var botaoLerSozinho = document.getElementById("botao-ler-sozinho");
  if (botaoLerSozinho) {
    botaoLerSozinho.setAttribute("aria-pressed", ler("sus-ler-sozinho", "0") === "1" ? "true" : "false");
    botaoLerSozinho.addEventListener("click", function () {
      var ligar = ler("sus-ler-sozinho", "0") !== "1";
      guardar("sus-ler-sozinho", ligar ? "1" : "0");
      botaoLerSozinho.setAttribute("aria-pressed", ligar ? "true" : "false");
    });
  }
  document.getElementById("botao-escuro").addEventListener("click", function () {
    var ligar = !raiz.classList.contains("escuro");
    guardar("sus-tema", ligar ? "escuro" : "claro");
    if (ligar && raiz.classList.contains("alto-contraste")) { guardar("sus-contraste", "0"); aplicarContraste(false); }
    aplicarTema();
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
    // Lê também o que está dentro dos cartões fechados (<details>).
    var fechados = [].slice.call(alvo.querySelectorAll("details:not([open])"));
    fechados.forEach(function (d) { d.open = true; });
    // Cada linha (título, item de lista) vira uma frase, para a voz fazer uma pausa entre elas.
    var texto = alvo.innerText.split(/\n+/).map(function (l) {
      l = l.replace(/\s+/g, " ").trim();
      return l && !/[.!?:;]$/.test(l) ? l + "." : l;
    }).filter(Boolean).join(" ");
    fechados.forEach(function (d) { d.open = false; });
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
  // I8: "Ler as perguntas sozinho". O pra-onde.js e o teste.js chamam isto a cada tela nova.
  window.SUS.lerSozinho = function (tela) {
    if (!falar || !tela || ler("sus-ler-sozinho", "0") !== "1") return;
    lerElemento(tela, tela.querySelector(".ouvir-tela"));
  };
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
      lerElemento(b.closest(".tela, .balao-palavra") || document.getElementById("conteudo"), b);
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
    // Guarda onde a pessoa parou (só depois que ela rolou a tela de verdade).
    if (atual >= 0 && window.scrollY > window.innerHeight && atual !== guardada) {
      guardada = atual;
      try { localStorage.setItem("sus-cartilha-parou", secoes[atual].id); } catch (e) {}
    }
  }
  var guardada = null;

  // "Continuar de onde parou": na próxima visita (sem endereço de seção), oferece voltar à seção guardada.
  (function () {
    var id;
    try { id = localStorage.getItem("sus-cartilha-parou"); } catch (e) { id = null; }
    var alvo = id && document.getElementById(id);
    if (!alvo || location.hash || secoes.indexOf(alvo) < 1) return;
    var titulo = alvo.querySelector("h2");
    var aviso = document.createElement("div");
    aviso.className = "continuar-leitura";
    aviso.innerHTML = '<p>Você parou em <strong></strong></p>' +
      '<a class="botao" href="#' + id + '">Continuar de onde parei</a>' +
      '<button type="button" class="fechar" aria-label="Fechar o aviso">✕</button>';
    aviso.querySelector("strong").textContent = titulo ? titulo.textContent : "";
    aviso.querySelector("a").addEventListener("click", function () { aviso.remove(); });
    aviso.querySelector(".fechar").addEventListener("click", function () { aviso.remove(); });
    var nav = document.querySelector("nav.sumario") || sumario;
    nav.parentNode.insertBefore(aviso, nav);
  })();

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

// ---------- Minha UBS ----------
// A pessoa escreve o nome e o telefone do postinho dela (e do agente comunitário, se quiser).
// Fica guardado só neste aparelho (localStorage). O site não inventa nenhum número.
// Onde houver <div data-minha-ubs></div>, aparece o cartão. O pra-onde.js chama SUS.minhaUbs.preencher().
(function () {
  window.SUS = window.SUS || {};
  var CHAVE = "sus-minha-ubs";
  var form = null;

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function digitos(t) { return String(t || "").replace(/\D/g, ""); }
  function ler() {
    try { return JSON.parse(localStorage.getItem(CHAVE) || "null"); } catch (e) { return null; }
  }
  function ligar(tel, rotulo) {
    var d = digitos(tel);
    if (d.length < 8) return "";
    return '<a class="ligar-ubs" href="tel:' + d + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" fill="currentColor"/></svg>' +
      rotulo + " <span>" + esc(tel) + "</span></a>";
  }

  // Cartão de bolso: telefones úteis + o postinho guardado, para imprimir (cartao.html).
  var linkCartao = '<a class="link-cartao" href="cartao.html"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M6 10h7M6 14h4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><rect x="15" y="9" width="4" height="4" rx="1" fill="currentColor"/></svg><span>Imprimir meu cartão de bolso</span></a>';

  function cartao() {
    var u = ler();
    var icone = '<span class="ico-ubs" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M3 14 L16 4 L29 14Z" fill="#00843F"/><rect x="6" y="13" width="20" height="16" rx="3" fill="#00A859"/><rect x="13" y="18" width="6" height="11" rx="1.5" fill="#fff"/></svg></span>';
    if (!u || !u.nome) {
      return '<div class="cartao-ubs vazio">' + icone +
        '<div><h2>Minha UBS</h2><p>Guarde o nome e o telefone do seu postinho para achar rápido quando precisar.</p>' +
        '<p class="nota-ubs-curta">Sem cadastro e sem senha. Fica guardado só neste celular.</p>' +
        '<button type="button" class="botao-ubs" data-editar-ubs>Guardar meu postinho</button>' +
        linkCartao + '</div></div>';
    }
    var agente = u.agente ? '<p class="agente-ubs">Agente comunitário: <strong>' + esc(u.agente) + "</strong></p>" : "";
    return '<div class="cartao-ubs">' + icone +
      '<div><p class="rotulo-ubs">Meu postinho</p><h2>' + esc(u.nome) + "</h2>" +
      ligar(u.tel, "Ligar") + agente + ligar(u.agenteTel, "Ligar para o agente") +
      '<button type="button" class="botao-texto" data-editar-ubs>Mudar<span class="so-leitor"> os dados do meu postinho</span></button>' +
      linkCartao + '</div></div>';
  }

  function preencher(raiz) {
    (raiz || document).querySelectorAll("[data-minha-ubs]").forEach(function (el) { el.innerHTML = cartao(); });
    // Verso do cartão de bolso (cartao.html): o que foi guardado, ou linhas para escrever à mão.
    var verso = document.querySelector("[data-ubs-cartao]");
    if (verso) {
      var u = ler() || {};
      var linha = function (rotulo, valor) {
        return "<p><span>" + rotulo + "</span>" + (valor ? "<strong>" + esc(valor) + "</strong>" : '<span class="linha-escrever"></span>') + "</p>";
      };
      verso.innerHTML = linha("Nome:", u.nome) + linha("Telefone:", u.tel) +
        linha("Agente comunitário:", u.agente) + linha("Telefone:", u.agenteTel);
    }
  }

  function campo(id, rotulo, tipo, dica) {
    return '<label for="' + id + '">' + rotulo + "</label>" +
      (dica ? '<span class="dica" id="' + id + '-dica">' + dica + "</span>" : "") +
      '<input id="' + id + '" name="' + id + '" type="' + tipo + '"' + (tipo === "tel" ? ' inputmode="tel"' : "") +
      ' autocomplete="off"' + (dica ? ' aria-describedby="' + id + '-dica"' : "") + ">";
  }

  function abrir() {
    if (!form) {
      form = document.createElement("dialog");
      form.className = "form-ubs";
      form.setAttribute("aria-labelledby", "form-ubs-titulo");
      form.innerHTML = '<form method="dialog">' +
        '<h2 id="form-ubs-titulo">Minha UBS</h2>' +
        '<p class="nota-ubs">Não precisa de cadastro. Fica guardado <strong>só neste celular</strong>, neste navegador, até você apagar. Ninguém mais vê, nem nós. Se trocar de celular ou limpar os dados do navegador, é só guardar de novo.</p>' +
        '<p class="nota-ubs">Não sabe o telefone? Pergunte na recepção do postinho.</p>' +
        campo("ubs-nome", "Nome do postinho", "text", "Ex.: UBS do seu bairro") +
        campo("ubs-tel", "Telefone do postinho (se souber)", "tel") +
        campo("ubs-agente", "Nome do agente comunitário de saúde (se tiver)", "text") +
        campo("ubs-agente-tel", "Telefone do agente (se tiver)", "tel") +
        '<p class="erro-ubs" role="alert"></p>' +
        '<div class="botoes-ubs"><button type="submit" class="botao" value="guardar">Guardar</button>' +
        '<button type="submit" class="botao-texto" value="cancelar" formnovalidate>Cancelar</button>' +
        '<button type="submit" class="botao-texto apagar-ubs" value="apagar" formnovalidate>Apagar</button></div></form>';
      document.body.appendChild(form);
      form.querySelector("form").addEventListener("submit", function (ev) {
        var acao = ev.submitter ? ev.submitter.value : "guardar";
        if (acao === "apagar") { localStorage.removeItem(CHAVE); preencher(); return; }
        if (acao !== "guardar") return;
        var v = function (id) { return form.querySelector("#" + id).value.trim().slice(0, 80); };
        var erro = form.querySelector(".erro-ubs");
        if (!v("ubs-nome")) { ev.preventDefault(); erro.textContent = "Escreva o nome do postinho."; form.querySelector("#ubs-nome").focus(); return; }
        var tels = [v("ubs-tel"), v("ubs-agente-tel")];
        for (var i = 0; i < tels.length; i++) {
          var d = digitos(tels[i]).length;
          if (tels[i] && (d < 8 || d > 13)) {
            ev.preventDefault();
            erro.textContent = "Confira o telefone: ele deve ter de 8 a 13 números (com o DDD).";
            form.querySelector(i ? "#ubs-agente-tel" : "#ubs-tel").focus();
            return;
          }
        }
        try {
          localStorage.setItem(CHAVE, JSON.stringify({ nome: v("ubs-nome"), tel: v("ubs-tel"), agente: v("ubs-agente"), agenteTel: v("ubs-agente-tel") }));
        } catch (e) {}
        if (window.SUS.contar) window.SUS.contar("minha-ubs/guardada"); // só o fato; os dados ficam no celular
        preencher();
      });
    }
    var u = ler() || {};
    form.querySelector("#ubs-nome").value = u.nome || "";
    form.querySelector("#ubs-tel").value = u.tel || "";
    form.querySelector("#ubs-agente").value = u.agente || "";
    form.querySelector("#ubs-agente-tel").value = u.agenteTel || "";
    form.querySelector(".erro-ubs").textContent = "";
    form.querySelector(".apagar-ubs").hidden = !u.nome;
    form.showModal();
  }

  document.addEventListener("click", function (ev) {
    if (ev.target.closest("[data-editar-ubs]") && typeof HTMLDialogElement !== "undefined") abrir();
  });
  // Cartão de bolso: botão de imprimir.
  var imprimir = document.querySelector("[data-imprimir]");
  if (imprimir && window.print) {
    imprimir.hidden = false;
    imprimir.addEventListener("click", function () { window.print(); });
  }
  window.SUS.minhaUbs = { ler: ler, preencher: preencher };
  preencher();
})();

// ---------- Passos do encaminhamento: cada passo acende quando aparece na tela ----------
(function () {
  var listas = document.querySelectorAll(".passos-encaminhamento");
  if (!listas.length || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("aceso"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  listas.forEach(function (ol) {
    ol.classList.add("acender");
    ol.querySelectorAll("li").forEach(function (li) { obs.observe(li); });
  });
})();

// ---------- "Abrir todos" (Seus direitos) ----------
(function () {
  var botao = document.querySelector(".abrir-todos");
  if (!botao) return;
  var cartoes = [].slice.call(document.querySelectorAll(".grupo-direitos details"));
  botao.hidden = false;
  function atualizar() {
    var todos = cartoes.every(function (d) { return d.open; });
    botao.textContent = todos ? "Fechar todos" : "Abrir todos";
    botao.setAttribute("aria-pressed", todos ? "true" : "false");
  }
  botao.addEventListener("click", function () {
    var abrir = !cartoes.every(function (d) { return d.open; });
    cartoes.forEach(function (d) { d.open = abrir; });
    atualizar();
  });
  cartoes.forEach(function (d) { d.addEventListener("toggle", atualizar); });
})();

// ---------- E5: o ✓ dos direitos se desenha quando aparece na tela ----------
(function () {
  var marcas = document.querySelectorAll(".direito");
  if (!marcas.length || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("anima-ok");
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  marcas.forEach(function (m) { obs.observe(m); });
})();

// ---------- Palavras tocáveis ----------
// As palavras do "Palavras do SUS" ficam sublinhadas com pontinhos (o build.py marca a 1ª vez em cada seção).
// Ao tocar, abre um balão com a explicação. Sem JavaScript, o link leva à página "Palavras do SUS".
(function () {
  if (typeof HTMLDialogElement === "undefined") return;
  var dados = null;  // lido no 1º toque (o JSON vem no fim da página, depois deste arquivo)
  var balao = null;

  function criar() {
    balao = document.createElement("dialog");
    balao.className = "balao-palavra";
    balao.setAttribute("aria-labelledby", "balao-palavra-titulo");
    balao.innerHTML = '<div class="balao-topo"><h2 id="balao-palavra-titulo"></h2>' +
      '<button type="button" class="fechar" aria-label="Fechar">✕</button></div>' +
      '<p class="balao-texto"></p>' +
      '<div class="balao-rodape"><a class="balao-mais" href="palavras.html">Ver todas as Palavras do SUS ›</a></div>';
    balao.querySelector(".fechar").addEventListener("click", function () { balao.close(); });
    balao.addEventListener("click", function (ev) { if (ev.target === balao) balao.close(); });
    document.body.appendChild(balao);
  }

  document.addEventListener("click", function (ev) {
    var a = ev.target.closest("a.termo[data-palavra]");
    if (!a) return;
    if (!dados) {
      var fonte = document.getElementById("palavras-dados");
      dados = fonte ? JSON.parse(fonte.textContent) : {};
    }
    var p = dados[a.getAttribute("data-palavra")];
    if (!p) return;
    ev.preventDefault();
    if (!balao) criar();
    balao.querySelector("h2").textContent = p.nome;
    balao.querySelector(".balao-texto").innerHTML = p.texto;
    balao.querySelector(".balao-mais").href = "palavras.html#" + a.getAttribute("data-palavra");
    var ouvir = balao.querySelector(".ouvir-tela");
    if (!ouvir && window.SUS && window.SUS.botaoOuvir) {
      balao.querySelector(".balao-rodape").insertAdjacentHTML("afterbegin", window.SUS.botaoOuvir());
    }
    balao.showModal();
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

// ---------- Pôr o site na tela do celular (instalar como aplicativo) ----------
// Android/Chrome: o navegador avisa que dá para instalar (beforeinstallprompt) e o botão aparece.
// iPhone: não há esse aviso; mostramos como fazer pelo menu Compartilhar.
// Quem já abriu pelo ícone (modo aplicativo) não vê nada.
(function () {
  var caixa = document.querySelector(".instalar");
  if (!caixa) return;
  var jaInstalado = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
  if (jaInstalado) return;
  var botao = caixa.querySelector(".botao-instalar");
  var pedido = null;
  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    pedido = ev;
    caixa.hidden = false;
    botao.hidden = false;
  });
  botao.addEventListener("click", function () {
    if (!pedido) return;
    pedido.prompt();
    pedido.userChoice.then(function (r) {
      if (window.SUS.contar) window.SUS.contar("instalar/" + (r && r.outcome === "accepted" ? "aceitou" : "desistiu"));
      pedido = null;
      caixa.hidden = true;
    });
  });
  window.addEventListener("appinstalled", function () { caixa.hidden = true; });
  var iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) && !window.MSStream;
  if (iphone) {
    caixa.hidden = false;
    // Chrome, Firefox, Edge e outros no iPhone (CriOS, FxiOS, EdgiOS...): nem sempre deixam pôr na tela.
    // Nesses, ensinamos a abrir no Safari, com um botão para copiar o endereço.
    var outro = /CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(navigator.userAgent);
    var dica = caixa.querySelector(outro ? ".dica-outro-navegador" : ".dica-iphone:not(.dica-outro-navegador)");
    dica.hidden = false;
    var copiar = caixa.querySelector(".botao-copiar-endereco");
    var aviso = caixa.querySelector(".copiado");
    if (outro && copiar) copiar.addEventListener("click", function () {
      var endereco = location.origin + location.pathname.replace(/index\.html$/, "");
      var ok = function () { aviso.textContent = "Endereço copiado. Agora abra o Safari e cole."; };
      var falhou = function () { aviso.textContent = "Não deu para copiar. Escreva no Safari: " + endereco; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(endereco).then(ok, falhou);
      else falhou();
      if (window.SUS.contar) window.SUS.contar("instalar/iphone-outro-navegador");
    });
  }
})();

// ---------- Contador de visitas (GoatCounter) ----------
// Ligado: conta as visitas no GoatCounter (gratuito, sem cookies e sem dados pessoais).
// Painel: https://desmistificando-sus.goatcounter.com
// Para desligar, troque o endereço abaixo por "". Para trocar de conta, coloque
// o endereço da outra conta no formato https://NOME.goatcounter.com/count
// Só conta no site publicado (https), não no computador de quem edita.
//
// Eventos para o TCC (C3): além das visitas, conta ONDE as pessoas chegam e O QUE usam, sem dados pessoais.
// Nada do que a pessoa digita é enviado (nem a busca, nem o "Minha UBS"). Cada evento é só um nome, como
// "resultado/upa" ou "teste/casos/7-de-8". No painel, os eventos aparecem com o nome começando por "evento/".
// Lista completa dos eventos: site/README.md, seção "Contador de visitas".
(function () {
  var CONTADOR = "https://desmistificando-sus.goatcounter.com/count";
  var ligado = !!CONTADOR && location.protocol === "https:";
  var fila = [];
  window.SUS = window.SUS || {};
  window.SUS.eventos = []; // os eventos desta visita (os testes automáticos conferem por aqui)
  // Guarda os nomes desta visita (aba aberta) para o "Sobre" mostrar o que foi contado.
  function lerVisita() { try { return JSON.parse(sessionStorage.getItem("sus-contado") || "[]"); } catch (e) { return []; } }
  window.SUS.contar = function (nome, titulo) {
    window.SUS.eventos.push(nome);
    try { sessionStorage.setItem("sus-contado", JSON.stringify(lerVisita().concat([nome]).slice(-30))); } catch (e) {}
    if (!ligado) return;
    var ev = { path: "evento/" + nome, title: titulo || nome, event: true };
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count(ev);
    else fila.push(ev);
  };
  // Eventos de cliques que valem em todas as páginas.
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("button, a");
    if (!b) return;
    if (b.matches("button.compartilhar")) window.SUS.contar("compartilhar/" + (b.getAttribute("data-pagina") || "site").replace(/\.html/, ""));
    else if (b.matches(".compartilhar-selo")) window.SUS.contar("compartilhar/selo");
    else if (b.matches("a.termo[data-palavra]")) window.SUS.contar("palavra/" + b.getAttribute("data-palavra").replace(/^palavra-/, ""));
    else if (b.matches("[data-imprimir]")) window.SUS.contar("cartao-de-bolso/imprimir");
    else if (b.matches(".como-chegar")) window.SUS.contar("mapa/" + (location.hash.slice(3) || "pagina"));
    else if (b.matches("a.ligar-ubs")) window.SUS.contar("ligar/minha-ubs"); // o número da pessoa nunca é enviado
    else if (b.matches('a[href^="tel:"]')) {
      var numero = b.getAttribute("href").slice(4);
      window.SUS.contar("ligar/" + (/^(192|193|136|188)$/.test(numero) ? numero : "outro"));
    }
    else if (b.matches(".ouvir-tela, #botao-ouvir")) window.SUS.contar("acessibilidade/ouvir");
    else if (b.matches("#texto-maior")) window.SUS.contar("acessibilidade/texto-maior");
    else if (b.matches("#botao-contraste, #botao-escuro, #botao-libras, #botao-ler-sozinho") && b.getAttribute("aria-pressed") === "false") {
      window.SUS.contar("acessibilidade/" + b.id.replace("botao-", ""));
    }
  }, true);

  // "Sobre": transparência. Mostra as páginas e os eventos contados nesta visita.
  var caixa = document.querySelector(".contado-visita");
  if (caixa) {
    var lista = lerVisita();
    caixa.hidden = false;
    caixa.querySelector("ol").innerHTML = lista.length
      ? lista.map(function (n) { return "<li>" + n.replace(/[<&]/g, "") + "</li>"; }).join("")
      : "<li>Nada além das visitas às páginas.</li>";
  }

  if (!ligado) return;
  var sc = document.createElement("script");
  sc.async = true;
  sc.src = "https://gc.zgo.at/count.js";
  sc.setAttribute("data-goatcounter", CONTADOR);
  sc.onload = function () {
    while (fila.length && window.goatcounter && window.goatcounter.count) window.goatcounter.count(fila.shift());
  };
  document.body.appendChild(sc);
})();
