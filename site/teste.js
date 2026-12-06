// "Teste seus conhecimentos": Mito ou verdade (cartões que viram) e Você decide (casos).
// O texto vem de conteudo/teste.md (gerado por site/build.py).
// Endereços: #inicio (menu), #mitos e #casos (escolha da rodada), #mitos-1 a #casos-3 (rodadas).
// O botão Voltar do celular volta à tela anterior.
(function () {
  var dados = JSON.parse(document.getElementById("dados-teste").textContent);
  var main = document.getElementById("conteudo");
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PORTAS = {
    ubs: { nome: "Postinho (UBS)", curto: "Postinho" },
    upa: { nome: "UPA 24h (em Vitória, Pronto Atendimento)", curto: "UPA 24h" },
    samu: { nome: "Ligar 192 (SAMU)", curto: "Ligar 192" }
  };
  var estado = null;
  // Rodadas: cada jogo tem 3 rodadas de 8. Passar uma rodada (6 ou mais acertos) dá a medalha dela
  // e abre a rodada seguinte daquele jogo. As 3 medalhas dão o selo "Sei usar o SUS".
  // Tudo fica guardado só neste celular (localStorage); nada vai para a internet.
  var RODADAS = [
    { n: 1, medalha: "Postinho", tema: "O básico do SUS", cor: "#00A859", escura: "#00703b" },
    { n: 2, medalha: "UPA", tema: "Urgência e caminhos", cor: "#FFD43B", escura: "#8a6a00" },
    { n: 3, medalha: "SAMU", tema: "Sinais de alerta e direitos", cor: "#E63946", escura: "#a3222d" }
  ];
  var JOGOS = { mitos: "Mito ou verdade", casos: "Você decide" };
  function lerMedalhas() {
    try { var m = JSON.parse(localStorage.getItem("sus-medalhas") || "{}"); return { mitos: m.mitos || [], casos: m.casos || [] }; }
    catch (e) { return { mitos: [], casos: [] }; }
  }
  function guardarRodada(modo, n) {
    var m = lerMedalhas();
    if (m[modo].indexOf(n) < 0) m[modo].push(n);
    try { localStorage.setItem("sus-medalhas", JSON.stringify(m)); } catch (e) { /* modo privado */ }
  }
  function temMedalha(n) { var m = lerMedalhas(); return m.mitos.indexOf(n) >= 0 || m.casos.indexOf(n) >= 0; }
  function aberta(modo, n) { return n === 1 || lerMedalhas()[modo].indexOf(n - 1) >= 0; }
  function todasMedalhas() { return temMedalha(1) && temMedalha(2) && temMedalha(3); }
  // O selo antigo (versões anteriores do site) continua valendo.
  function temSelo() { try { return localStorage.getItem("sus-selo") === "1" || todasMedalhas(); } catch (e) { return false; } }
  function guardarSelo() { try { localStorage.setItem("sus-selo", "1"); } catch (e) { /* modo privado */ } }
  function ouvir() { return window.SUS && window.SUS.botaoOuvir ? window.SUS.botaoOuvir() : ""; }
  function itensDa(modo, n) { return dados[modo].filter(function (it) { return (it.rodada || 1) === n; }); }
  function minimo(t) { return Math.ceil(t * 0.75); }

  // Desenho da medalha (cinza quando ainda não foi ganha).
  var MIOLO = {
    1: '<path d="M30 52 L50 34 L70 52 V72 H30Z" fill="#fff"/><rect x="44" y="58" width="12" height="14" rx="2" fill="COR"/>',
    2: '<text x="50" y="62" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="24" fill="#fff">24h</text>',
    3: '<text x="50" y="62" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="24" fill="#fff">192</text>'
  };
  function medalha(r, ganha, classe) {
    var cor = ganha ? r.cor : "#c3ccd8", esc = ganha ? r.escura : "#8d98a8";
    return '<svg class="medalha ' + (classe || "") + (ganha ? " ganha" : "") + '" viewBox="0 0 100 120" role="img" aria-label="Medalha ' + r.medalha + (ganha ? "" : " (ainda não ganha)") + '">' +
      '<path d="M32 70 L22 116 L38 108 L46 120 L52 78Z" fill="' + esc + '"/><path d="M68 70 L78 116 L62 108 L54 120 L48 78Z" fill="' + esc + '"/>' +
      '<circle cx="50" cy="52" r="40" fill="' + cor + '"/><circle cx="50" cy="52" r="32" fill="' + esc + '"/>' +
      '<circle cx="50" cy="52" r="36" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 5"/>' +
      MIOLO[r.n].replace("COR", esc) + "</svg>";
  }
  function estante() {
    return '<div class="estante-medalhas">' + RODADAS.map(function (r) {
      var g = temMedalha(r.n);
      return '<div class="item-medalha">' + medalha(r, g) + "<span>" + r.medalha + "</span>" +
        '<small>' + (g ? "Ganha" : "Rodada " + r.n) + "</small></div>";
    }).join("") + "</div>";
  }

  // ---------- confete ----------
  function confete(qtd) {
    if (semMovimento) return;
    var cores = ["#0055A5", "#00A859", "#FFD43B", "#E63946", "#BFE3FF"];
    for (var i = 0; i < qtd; i++) {
      var c = document.createElement("i");
      c.className = "confete";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = cores[i % cores.length];
      c.style.animationDelay = Math.random() * 0.25 + "s";
      c.style.setProperty("--giro", (Math.random() * 720 - 360) + "deg");
      c.style.setProperty("--desvio", (Math.random() * 120 - 60) + "px");
      document.body.appendChild(c);
      setTimeout(function (el) { el.remove(); }.bind(null, c), 1800);
    }
  }

  var primeiraTela = true;
  function focar() {
    // A nova tela entra deslizando (menos na primeira, quando a página abre).
    var tela = main.querySelector(".tela");
    if (tela && !primeiraTela) tela.classList.add("entra-dir");
    primeiraTela = false;
    window.scrollTo(0, 0);
    var t = main.querySelector("h2");
    if (t) t.focus({ preventScroll: true });
    if (window.SUS && window.SUS.lerSozinho) window.SUS.lerSozinho(tela);
  }

  function progresso(i, total) {
    return '<div class="progresso" role="progressbar" aria-valuemin="1" aria-valuemax="' + total +
      '" aria-valuenow="' + (i + 1) + '" aria-label="' + (i + 1) + " de " + total + '"><span style="width:' +
      Math.round(((i + 1) / total) * 100) + '%"></span></div>';
  }

  // ---------- menu ----------
  function menu() {
    estado = null;
    main.innerHTML = '<section class="tela">' +
      '<span class="selo-conceito">Teste</span>' +
      '<h2 tabindex="-1">Você sabe usar o SUS?</h2>' +
      "<p>São 2 jogos, cada um com 3 rodadas. Acerte 6 de 8 numa rodada para ganhar a medalha dela. Com as 3 medalhas, você ganha o selo “Sei usar o SUS”.</p>" +
      estante() +
      (temSelo() ? '<p class="ja-tem-selo"><span aria-hidden="true">🏅</span> Você já ganhou o selo “Sei usar o SUS”. Pode jogar de novo quando quiser.</p>' : "") +
      '<p class="nota-medalhas">As medalhas ficam guardadas só neste celular.</p>' +
      "</section>" +
      '<ul class="acoes">' +
      '<li><a class="acao principal" href="#mitos"><span class="ico" aria-hidden="true"><svg viewBox="0 0 32 32"><rect x="4" y="6" width="17" height="22" rx="4" fill="#FFD43B" transform="rotate(-8 12 17)"/><rect x="11" y="4" width="17" height="22" rx="4" fill="#fff"/><text x="19.5" y="20" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="13" fill="#0055A5">?</text></svg></span>' +
      '<span class="txt"><strong>Mito ou verdade</strong><span class="sub">3 rodadas de cartões para virar.</span></span>' +
      '<span class="seta" aria-hidden="true">›</span></a></li>' +
      '<li><a class="acao sus" href="#casos"><span class="ico" aria-hidden="true"><svg viewBox="0 0 32 32"><rect x="2" y="12" width="8" height="16" rx="2" fill="#00A859"/><rect x="12" y="9" width="8" height="19" rx="2" fill="#FFD43B"/><rect x="22" y="5" width="8" height="23" rx="2" fill="#0055A5"/><rect x="4.5" y="20" width="3" height="8" fill="#fff"/><rect x="14.5" y="20" width="3" height="8" fill="#fff"/><rect x="24.5" y="20" width="3" height="8" fill="#fff"/></svg></span>' +
      '<span class="txt"><strong>Você decide</strong><span class="sub">3 rodadas de casos. Escolha a porta certa.</span></span>' +
      '<span class="seta" aria-hidden="true">›</span></a></li></ul>';
    focar();
  }

  // ---------- escolha da rodada ----------
  function rodadas(modo) {
    estado = null;
    var lis = RODADAS.map(function (r) {
      var n = itensDa(modo, r.n).length;
      if (!n) return "";
      var feita = lerMedalhas()[modo].indexOf(r.n) >= 0, livre = aberta(modo, r.n);
      var dentro = medalha(r, feita, "mini") +
        '<span class="txt"><strong>Rodada ' + r.n + " · Medalha " + r.medalha + "</strong>" +
        '<span class="sub">' + r.tema + ". " + n + (modo === "mitos" ? " cartões." : " casos.") + "</span>" +
        '<span class="estado-rodada">' + (feita ? "✔ Medalha ganha. Jogue de novo quando quiser." : livre ? "Aberta" : "Passe a rodada " + (r.n - 1) + " para abrir") + "</span></span>";
      return livre ? '<li><a class="rodada" href="#' + modo + "-" + r.n + '">' + dentro + '<span class="seta" aria-hidden="true">›</span></a></li>'
        : '<li><div class="rodada fechada" aria-disabled="true"><span class="cadeado" aria-hidden="true">🔒</span>' + dentro + "</div></li>";
    }).join("");
    main.innerHTML = '<section class="tela">' +
      '<span class="selo-conceito">' + JOGOS[modo] + "</span>" +
      '<h2 tabindex="-1">Escolha a rodada</h2>' +
      "<p>Acerte " + minimo(8) + " de 8 para ganhar a medalha e abrir a próxima rodada.</p>" +
      '<ul class="lista-rodadas">' + lis + "</ul>" +
      '<a class="botao-texto" href="#inicio">Voltar ao menu</a></section>';
    focar();
  }

  // Embaralha uma cópia da lista (Fisher-Yates).
  function sortear(lista) {
    var l = lista.slice();
    for (var i = l.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = l[i]; l[i] = l[j]; l[j] = t;
    }
    return l;
  }

  // "Reveja o que você errou": no fim, a explicação de cada erro.
  function reveja(linha) {
    if (!estado.erros.length) return "";
    var n = estado.erros.length;
    return '<details class="reveja"><summary>Reveja o que você errou (' + n + ")</summary><ol>" +
      estado.erros.map(linha).join("") + "</ol></details>";
  }


  // ---------- mito ou verdade ----------
  function mito() {
    var i = estado.i, item = estado.lista[i];
    main.innerHTML = '<section class="tela">' + progresso(i, estado.lista.length) +
      '<p class="etapa">Mito ou verdade? <span class="contador">' + rotuloRodada() + (i + 1) + "/" + estado.lista.length + "</span>" + ouvir() + "</p>" +
      '<div class="cartao-vira"><div class="cartao-giro">' +
      '<div class="face frente"><span class="aspas" aria-hidden="true">“</span><h2 tabindex="-1">' + item.texto + "</h2></div>" +
      '<div class="face verso" aria-live="polite"></div>' +
      "</div></div>" +
      '<div class="respostas escolha"><button class="botao mito" type="button" data-r="mito">Mito</button>' +
      '<button class="botao verdade" type="button" data-r="verdade">Verdade</button></div>' +
      '<div class="seguir"></div></section>';
    main.querySelectorAll(".escolha .botao").forEach(function (b) {
      b.addEventListener("click", function () { responderMito(b.getAttribute("data-r")); });
    });
    focar();
  }

  // Vibração curta ao responder (só em celulares que vibram; nada com "reduzir movimento").
  function vibrar(certo) {
    if (semMovimento || !navigator.vibrate) return;
    try { navigator.vibrate(certo ? 35 : [40, 70, 40]); } catch (e) {}
  }

  function responderMito(r) {
    var item = estado.lista[estado.i];
    var certo = r === item.resposta;
    if (certo) estado.acertos++; else estado.erros.push({ item: item, r: r });
    vibrar(certo);
    var verso = main.querySelector(".verso");
    verso.className = "face verso " + item.resposta + (certo ? " certo" : " errado");
    verso.innerHTML = '<p class="veredito">' + (certo ? "Acertou!" : "Não foi dessa vez") + "</p>" +
      '<p class="e-mito">É ' + (item.resposta === "mito" ? "MITO" : "VERDADE") + "</p>" +
      "<p>" + item.explicacao + "</p>";
    main.querySelector(".cartao-vira").classList.add("virado");
    main.querySelector(".escolha").remove();
    var ultimo = estado.i === estado.lista.length - 1;
    var seguir = main.querySelector(".seguir");
    seguir.innerHTML = '<button class="botao grande" type="button">' + (ultimo ? "Ver resultado" : "Próximo cartão") + "</button>";
    seguir.querySelector("button").addEventListener("click", function () {
      estado.i++;
      if (ultimo) fimRodada(); else mito();
    });
    if (certo) confete(24);
    setTimeout(function () { seguir.querySelector("button").focus({ preventScroll: true }); }, 50);
  }

  function rotuloRodada() { return estado && estado.rodada ? "Rodada " + estado.rodada + " · " : ""; }

  // ---------- você decide ----------
  // Quem conta cada caso (só o desenho; o texto vem de teste.md). Casos novos usam um rodízio.
  var QUEM_CONTA = { gripe: "pessoa", peito: "mae", vacina: "mae", corte: "pessoa", avc: "cadeirante",
    cardiologista: "idosa", febre: "mae", braco: "pessoa" };
  var RODIZIO = ["pessoa", "idosa", "mae", "cadeirante"];
  function quemConta(item, i) { return QUEM_CONTA[item.id] || RODIZIO[i % RODIZIO.length]; }

  function caso() {
    var i = estado.i, item = estado.lista[i];
    var botoes = ["ubs", "upa", "samu"].map(function (p) {
      return '<button class="porta-escolha p-' + p + '" type="button" data-r="' + p + '">' +
        '<span class="mini-porta" aria-hidden="true"></span>' + PORTAS[p].curto + "</button>";
    }).join("");
    main.innerHTML = '<section class="tela">' + progresso(i, estado.lista.length) +
      '<p class="etapa">Qual é a porta certa? <span class="contador">' + rotuloRodada() + (i + 1) + "/" + estado.lista.length + "</span>" + ouvir() + "</p>" +
      '<div class="balao-caso"><h2 tabindex="-1">' + item.texto + "</h2></div>" +
      '<div class="quem-conta">' + window.SUS.desenhoPessoa(quemConta(item, dados.casos.indexOf(item))) + "</div>" +
      '<div class="portas-escolha">' + botoes + "</div>" +
      '<div class="retorno" aria-live="polite"></div></section>';
    main.querySelectorAll(".porta-escolha").forEach(function (b) {
      b.addEventListener("click", function () { responderCaso(b.getAttribute("data-r")); });
    });
    focar();
  }

  function responderCaso(r) {
    var item = estado.lista[estado.i];
    var certo = r === item.resposta;
    if (certo) estado.acertos++; else estado.erros.push({ item: item, r: r });
    vibrar(certo);
    main.querySelectorAll(".porta-escolha").forEach(function (b) {
      var p = b.getAttribute("data-r");
      b.disabled = true;
      if (p === item.resposta) b.classList.add("correta");
      else if (p === r) b.classList.add("marcada-errada");
    });
    var ultimo = estado.i === estado.lista.length - 1;
    var ret = main.querySelector(".retorno");
    ret.className = "retorno " + (certo ? "certo" : "errado");
    ret.innerHTML = '<p class="veredito">' + (certo ? "Acertou!" : "Quase!") + "</p>" +
      '<p class="resposta-certa">A porta certa é: <strong>' + PORTAS[item.resposta].nome + "</strong></p>" +
      "<p>" + item.explicacao + "</p>" +
      '<button class="botao grande" type="button">' + (ultimo ? "Ver resultado" : "Próximo caso") + "</button>";
    ret.querySelector("button").addEventListener("click", function () {
      estado.i++;
      if (ultimo) fimRodada(); else caso();
    });
    if (certo) confete(24);
    ret.scrollIntoView({ behavior: semMovimento ? "auto" : "smooth", block: "nearest" });
  }

  function selo() {
    return '<svg class="selo-sus" viewBox="0 0 200 220" role="img" aria-label="Selo Sei usar o SUS">' +
      '<path d="M62 150 L44 214 L72 200 L88 220 L100 160Z" fill="#E63946"/><path d="M138 150 L156 214 L128 200 L112 220 L100 160Z" fill="#c22e3a"/>' +
      '<circle cx="100" cy="92" r="84" fill="#FFD43B"/><circle cx="100" cy="92" r="70" fill="#0055A5"/>' +
      '<circle cx="100" cy="92" r="77" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 7"/>' +
      '<path d="M76 78 l16 16 l34 -36" fill="none" stroke="#FFD43B" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="100" y="124" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="12.5" letter-spacing="0.3" fill="#fff">SEI USAR O SUS</text>' +
      "</svg>";
  }

  // ---------- selo como imagem, para mandar no WhatsApp ou salvar ----------
  // A imagem é feita no próprio celular (nada é enviado para servidor).
  // Fica pronta antes do toque, porque o menu de compartilhar só abre logo após um toque.
  var TEXTO_SELO = "Ganhei o selo \u201cSei usar o SUS\u201d! Faça o teste e descubra se você sabe qual porta procurar:";
  function prepararSelo() {
    var botao = main.querySelector(".compartilhar-selo");
    var salvar = main.querySelector(".salvar-selo");
    var arquivo = null;
    botao.addEventListener("click", function () {
      window.SUS.compartilhar(TEXTO_SELO, "teste.html", arquivo);
    });
    var svg = main.querySelector(".selo-sus").cloneNode(true);
    svg.querySelector("text").remove(); // o texto é escrito depois, com a fonte do site
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("width", "400"); svg.setAttribute("height", "440");
    var img = new Image();
    var fontes = document.fonts ? Promise.all([document.fonts.load('800 40px "Baloo 2"'), document.fonts.load("700 40px Nunito")]) : Promise.resolve();
    img.onload = function () {
      fontes.catch(function () {}).then(function () {
        var c = document.createElement("canvas");
        c.width = 1080; c.height = 1080;
        var g = c.getContext("2d");
        g.fillStyle = "#EAF4FF"; g.fillRect(0, 0, 1080, 1080);
        g.fillStyle = "#0055A5"; g.fillRect(0, 0, 1080, 24); g.fillRect(0, 1056, 1080, 24);
        g.drawImage(img, 340, 130, 400, 440);
        g.textAlign = "center";
        g.fillStyle = "#fff"; g.font = '800 25px "Baloo 2", Nunito, sans-serif';
        g.fillText("SEI USAR O SUS", 540, 130 + 124 * 2);
        g.fillStyle = "#18212f"; g.font = '800 84px "Baloo 2", Nunito, sans-serif';
        g.fillText("Ganhei o selo!", 540, 690);
        g.fillStyle = "#43506a"; g.font = '700 42px Nunito, sans-serif';
        g.fillText("Eu sei qual porta do SUS procurar.", 540, 764);
        g.fillStyle = "#00478a"; g.font = '800 44px "Baloo 2", Nunito, sans-serif';
        g.fillText("Faça o teste: Desmistificando o SUS", 540, 960);
        c.toBlob(function (blob) {
          if (!blob) return;
          arquivo = new File([blob], "selo-sei-usar-o-sus.png", { type: "image/png" });
          salvar.href = URL.createObjectURL(blob);
          salvar.hidden = false;
        }, "image/png");
      });
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  }

  // ---------- fim da rodada ----------
  function fimRodada() {
    var a = estado.acertos, t = estado.lista.length, modo = estado.modo, n = estado.rodada;
    var r = RODADAS[n - 1], passou = a >= minimo(t);
    var tinhaTodas = todasMedalhas();
    if (passou) guardarRodada(modo, n);
    var agoraTodas = !tinhaTodas && todasMedalhas();
    if (window.SUS.contar) {
      window.SUS.contar("teste/" + modo + "/r" + n + "/" + a + "-de-" + t, JOGOS[modo] + ", rodada " + n + ": " + a + " de " + t);
      if (passou) window.SUS.contar("teste/medalha/" + n, "Ganhou a medalha " + r.medalha);
      if (agoraTodas) window.SUS.contar("teste/selo", "Ganhou o selo Sei usar o SUS");
    }
    var proxima = n < 3 && passou && itensDa(modo, n + 1).length;
    var outro = modo === "mitos" ? "casos" : "mitos";
    var linhaErro = modo === "mitos"
      ? function (e) {
        return "<li><p class=\"rev-texto\">“" + e.item.texto + "”</p><p class=\"rev-certa\">É <strong>" +
          (e.item.resposta === "mito" ? "MITO" : "VERDADE") + "</strong></p><p>" + e.item.explicacao + "</p></li>";
      }
      : function (e) {
        return "<li><p class=\"rev-texto\">" + e.item.texto + "</p><p class=\"rev-certa\">Você escolheu: " + PORTAS[e.r].nome +
          ". A porta certa é: <strong>" + PORTAS[e.item.resposta].nome + "</strong></p><p>" + e.item.explicacao + "</p></li>";
      };
    main.innerHTML = '<section class="tela fim-teste">' +
      (agoraTodas ? selo() : passou ? medalha(r, true, "grande") : '<div class="placar"><strong>' + a + "</strong><span>de " + t + "</span></div>") +
      '<h2 tabindex="-1">' + (agoraTodas ? "Você ganhou o selo!" : passou ? "Medalha " + r.medalha + "!" : "Quase lá!") + "</h2>" +
      "<p>Você acertou " + a + " de " + t + ". " +
      (agoraTodas ? "Com as 3 medalhas, agora você sabe por qual porta entrar no SUS."
        : passou ? (proxima ? "A rodada " + (n + 1) + " está aberta." : "Você completou as 3 rodadas deste jogo.")
        : "Para ganhar a medalha " + r.medalha + ", acerte " + minimo(t) + " ou mais.") + "</p>" +
      (agoraTodas ? "" : estante()) +
      reveja(linhaErro) +
      (agoraTodas ? '<button class="botao grande compartilhar-selo" type="button">Compartilhar meu selo</button>' +
        '<a class="botao-texto salvar-selo" download="selo-sei-usar-o-sus.png" hidden>Salvar a imagem do selo</a>' : "") +
      (proxima ? '<a class="botao grande" href="#' + modo + "-" + (n + 1) + '">Jogar a rodada ' + (n + 1) + "</a>"
        : !passou ? '<a class="botao grande" href="#' + modo + "-" + n + '" data-reiniciar>Tentar de novo</a>' : "") +
      '<a class="botao' + (proxima || !passou || agoraTodas ? "" : " grande") + '" href="#' + outro + '">Jogar “' + JOGOS[outro] + "”</a>" +
      '<button class="botao-texto compartilhar" type="button" data-pagina="teste.html" data-texto="Fiz o teste sobre o SUS e acertei ' + a + " de " + t + '. Será que você acerta mais?">Desafiar um amigo</button>' +
      '<a class="botao-texto" href="#inicio">Ver minhas medalhas</a></section>';
    if (agoraTodas) { confete(90); prepararSelo(); guardarSelo(); }
    else if (passou) confete(60);
    focar();
  }

  // ---------- navegação ----------
  // #inicio: menu. #mitos ou #casos: escolha da rodada. #mitos-2: joga a rodada 2 (se estiver aberta).
  function mostrar() {
    var h = location.hash.slice(1);
    var m = h.match(/^(mitos|casos)(?:-([123]))?$/);
    if (!m) { menu(); return; }
    var modo = m[1], n = m[2] ? +m[2] : 0;
    if (!n) { rodadas(modo); return; }
    if (!aberta(modo, n) || !itensDa(modo, n).length) { location.replace("#" + modo); return; }
    // Cada rodada sorteia uma ordem nova.
    estado = { modo: modo, rodada: n, i: 0, acertos: 0, erros: [], lista: sortear(itensDa(modo, n)) };
    if (window.SUS.contar) window.SUS.contar("teste/" + modo + "/r" + n + "/comecou");
    if (modo === "mitos") mito(); else caso();
  }
  // "Jogar de novo" aponta para o mesmo endereço: força reiniciar.
  main.addEventListener("click", function (ev) {
    var a = ev.target.closest("a[data-reiniciar]");
    if (a && a.getAttribute("href") === location.hash) { ev.preventDefault(); mostrar(); }
  });
  window.addEventListener("hashchange", mostrar);
  mostrar();
})();
