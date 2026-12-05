// "Pra onde eu vou?": perguntas de sim ou não, uma por tela.
// O texto vem de conteudo/pra-onde-eu-vou.md (gerado por site/build.py).
// Endereços: #inicio, #p-<pergunta>, #r-<resultado>. O botão Voltar do celular funciona.
(function () {
  var dados = JSON.parse(document.getElementById("roteiro").textContent);
  var perguntas = dados.perguntas;
  var resultados = dados.resultados;
  var main = document.getElementById("conteudo");
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function indice(id) {
    for (var i = 0; i < perguntas.length; i++) if (perguntas[i].id === id) return i;
    return -1;
  }

  function lista(itens) {
    if (!itens || !itens.length) return "";
    return "<ul>" + itens.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>";
  }

  // ---------- desenhos ----------
  // Personagens que chegam à porta do resultado. O SUS é para todos:
  // cada resultado mostra uma pessoa diferente. Desenho com os pés no ponto (0, 0).
  var OLHOS = '<circle cx="-3.5" cy="-45" r="1.5" fill="#18212f"/><circle cx="3.5" cy="-45" r="1.5" fill="#18212f"/>' +
    '<path d="M-3 -40.5 q3 2 6 0" stroke="#18212f" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
  var PERSONAGENS = {
    // a mesma pessoa da tela inicial
    pessoa: '<rect x="-10" y="-34" width="20" height="32" rx="10" fill="#E63946"/><circle cx="0" cy="-44" r="11" fill="#C68B59"/>' + OLHOS,
    // pessoa idosa com bengala
    idosa: '<circle cx="0" cy="-47" r="12" fill="#D9DDE3"/><circle cx="0" cy="-58" r="5" fill="#D9DDE3"/>' +
      '<path d="M-11 -2 L-8 -32 Q0 -37 8 -32 L11 -2 Z" fill="#0055A5"/>' +
      '<path d="M7 -27 L14 -21" stroke="#0055A5" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M14 -24 q4 -3 6 1 L16 0" stroke="#8a5a2b" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="-44" r="10.5" fill="#F1C27D"/>' +
      '<circle cx="-3.8" cy="-45" r="3.2" fill="none" stroke="#18212f" stroke-width="1"/><circle cx="3.8" cy="-45" r="3.2" fill="none" stroke="#18212f" stroke-width="1"/>' + OLHOS,
    // mãe com bebê no colo
    mae: '<path d="M-6 -55 Q8 -60 11 -44 Q14 -34 9 -28 L6 -40 Z" fill="#18212f"/>' +
      '<rect x="-10" y="-34" width="20" height="32" rx="10" fill="#00A859"/>' +
      '<circle cx="0" cy="-44" r="10.5" fill="#8D5524"/><path d="M-10.5 -46 Q-8 -57 2 -55.5 Q10 -54 10.5 -46 Q3 -50 -10.5 -46Z" fill="#18212f"/>' + OLHOS +
      '<path d="M-9 -16 Q0 -30 16 -27 Q20 -18 8 -12 Q-4 -9 -9 -16Z" fill="#fff" stroke="#FFD43B" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="12.5" cy="-29" r="6" fill="#C68B59"/><path d="M10 -29.5 q1 1 2 0M14 -29.5 q1 1 2 0" stroke="#18212f" stroke-width="1" fill="none" stroke-linecap="round"/>' +
      '<path d="M-7 -20 Q3 -10 14 -17" stroke="#8D5524" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
    // pessoa em cadeira de rodas
    cadeirante: '<path d="M-14 -46 L-12 -26 L10 -26" stroke="#43506a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="-11" y="-49" width="18" height="25" rx="9" fill="#FFD43B"/>' +
      '<path d="M-2 -27 L10 -27 L12 -8 L17 -8" stroke="#0a3d6b" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="-2" cy="-59" r="10" fill="#E0AC69"/>' +
      '<path d="M-12 -61 Q-10 -71 -1 -70 Q8 -69 8 -61 Q0 -65 -12 -61Z" fill="#6b3e1f"/>' +
      '<circle cx="-5.5" cy="-60" r="1.4" fill="#18212f"/><circle cx="1.5" cy="-60" r="1.4" fill="#18212f"/><path d="M-5 -55.5 q3 2 6 0" stroke="#18212f" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="-3" cy="-13" r="13" fill="none" stroke="#18212f" stroke-width="3"/><circle cx="-3" cy="-13" r="2" fill="#18212f"/>' +
      '<circle cx="13" cy="-4" r="4" fill="none" stroke="#18212f" stroke-width="2.5"/>'
  };
  // Qual pessoa aparece em cada resultado.
  var PERSONAGEM_DO_RESULTADO = { upa: "pessoa", ubs: "idosa", encaminhamento: "mae", duvida: "cadeirante" };

  function personagem(id) {
    var desenho = PERSONAGENS[PERSONAGEM_DO_RESULTADO[id] || "pessoa"];
    return '<g transform="translate(100 184)"><g class="chegando">' +
      '<ellipse cx="0" cy="0" rx="15" ry="3.5" fill="#000" opacity=".12"/>' + desenho + "</g></g>";
  }

  function predio(porta, id) {
    var c = {
      ubs: { corpo: "#00A859", escuro: "#0a5a35", claro: "#E2F6EA", placa: "UBS", texto: "#00703b" },
      upa: { corpo: "#FFD43B", escuro: "#8a6a00", claro: "#fff6d1", placa: "UPA 24h", texto: "#fff" }
    }[porta];
    var telhado = porta === "ubs"
      ? '<path d="M20 70 L100 18 L180 70 Z" fill="#00843F" stroke="#00843F" stroke-width="10" stroke-linejoin="round"/>'
      : "";
    var placa = porta === "ubs"
      ? '<rect x="60" y="74" width="80" height="28" rx="14" fill="#fff"/><text x="100" y="95" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="19" fill="' + c.texto + '">' + c.placa + "</text>"
      : '<text x="100" y="65" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="20" fill="#fff">' + c.placa + "</text>";
    return '<svg class="predio porta" viewBox="0 0 200 190" aria-hidden="true">' +
      '<ellipse cx="100" cy="184" rx="92" ry="6" fill="#000" opacity=".08"/>' +
      telhado +
      '<rect x="30" y="' + (porta === "ubs" ? 62 : 40) + '" width="140" height="' + (porta === "ubs" ? 120 : 142) + '" rx="12" fill="' + c.corpo + '"/>' +
      (porta === "upa" ? '<rect x="30" y="40" width="140" height="34" rx="12" fill="#E63946"/><rect x="30" y="60" width="140" height="14" fill="#E63946"/>' : "") +
      placa +
      '<rect x="42" y="116" width="24" height="22" rx="5" fill="' + c.claro + '"/><rect x="134" y="116" width="24" height="22" rx="5" fill="' + c.claro + '"/>' +
      '<rect x="78" y="110" width="44" height="72" rx="8" fill="' + c.escuro + '"/>' +
      '<rect class="luz" x="82" y="114" width="36" height="68" rx="5" fill="#FFF1A6"/>' +
      '<g class="folha"><rect x="82" y="114" width="36" height="68" rx="5" fill="#fff"/>' +
      '<rect x="87" y="121" width="26" height="20" rx="4" fill="' + c.claro + '"/>' +
      '<circle cx="111" cy="152" r="3" fill="' + c.escuro + '"/></g>' +
      personagem(id) +
      "</svg>";
  }

  function telefone() {
    return '<div class="sirene" aria-hidden="true"><span class="onda"></span><span class="onda o2"></span>' +
      '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" fill="#E63946"/></svg></div>';
  }

  // ---------- telas ----------
  // Botão de alto-falante (vem do app.js; some se o navegador não fala).
  function ouvir() { return window.SUS && window.SUS.botaoOuvir ? window.SUS.botaoOuvir() : ""; }

  // "Como chegar": abre a busca do mapa do celular com o tipo de serviço, perto de onde a pessoa está.
  // Não guardamos endereços: o mapa mostra os mais próximos.
  var BUSCA_MAPA = { upa: "UPA 24h", ubs: "Unidade Básica de Saúde" };
  function comoChegar(porta) {
    var busca = BUSCA_MAPA[porta];
    if (!busca) return "";
    return '<a class="botao como-chegar" href="https://www.google.com/maps/search/?api=1&amp;query=' +
      encodeURIComponent(busca) + '" target="_blank" rel="noopener">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z" fill="currentColor"/></svg>' +
      "Ver no mapa o mais perto<span class=\"so-leitor\"> (abre o mapa)</span></a>";
  }

  function telaInicio() {
    return '<section class="tela tela-inicio">' +
      '<div class="ilustra-inicio" aria-hidden="true">' +
      '<svg viewBox="0 20 200 115"><rect y="20" width="200" height="115" fill="#BFE3FF"/>' +
      '<path d="M0 104 Q100 84 200 104 V150 H0Z" fill="#8FDCA8"/>' +
      '<rect x="18" y="58" width="44" height="46" rx="7" fill="#00A859"/><rect x="78" y="50" width="44" height="54" rx="7" fill="#FFD43B"/><rect x="78" y="50" width="44" height="13" rx="6" fill="#E63946"/><rect x="138" y="34" width="44" height="70" rx="7" fill="#0055A5"/>' +
      '<rect x="33" y="80" width="14" height="24" rx="3" fill="#fff"/><rect x="93" y="80" width="14" height="24" rx="3" fill="#fff"/><rect x="153" y="80" width="14" height="24" rx="3" fill="#fff"/>' +
      '<g class="boneco"><rect x="90" y="112" width="20" height="32" rx="10" fill="#E63946"/><circle cx="100" cy="104" r="11" fill="#C68B59"/><circle cx="96.5" cy="105" r="1.5" fill="#18212f"/><circle cx="103.5" cy="105" r="1.5" fill="#18212f"/><path d="M97 109 q3 2 6 0" stroke="#18212f" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>' +
      '<g class="duvida"><circle cx="124" cy="92" r="11" fill="#fff"/><text x="124" y="98.5" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="16" fill="#E63946">?</text></g>' +
      "</svg></div>" +
      '<h2 tabindex="-1">Vamos descobrir juntos</h2>' +
      "<p>Responda <strong>Sim</strong> ou <strong>Não</strong>, uma pergunta por vez.</p>" +
      "<p>Primeiro, vamos ver se é uma <strong>emergência</strong>. Depois, qual é o melhor lugar para o seu caso.</p>" +
      '<a class="botao grande" href="#p-' + perguntas[0].id + '">Começar</a>' +
      '<p class="nota-tela">Este guia orienta. Ele não substitui a avaliação de um profissional de saúde.</p>' +
      "</section>";
  }

  function telaPergunta(i) {
    var p = perguntas[i];
    var alerta = p.tipo === "alerta";
    var etapa = alerta ? "Primeiro: é emergência?" : "Agora: qual é o lugar certo?";
    var proximo = p.nao ? "#r-" + p.nao : "#p-" + perguntas[i + 1].id;
    var anterior = i === 0 ? "#inicio" : "#p-" + perguntas[i - 1].id;
    var pct = Math.round(((i + 1) / perguntas.length) * 100);
    return '<section class="tela tela-pergunta' + (alerta ? " alerta" : "") + '">' +
      '<div class="progresso" role="progressbar" aria-valuemin="1" aria-valuemax="' + perguntas.length + '" aria-valuenow="' + (i + 1) + '" aria-label="Pergunta ' + (i + 1) + " de " + perguntas.length + '">' +
      '<span style="width:' + pct + '%"></span></div>' +
      '<p class="etapa">' + (alerta ? '<span class="selo-alerta">Sinal de alerta</span> ' : "") + etapa +
      ' <span class="contador">' + (i + 1) + "/" + perguntas.length + "</span>" + ouvir() + "</p>" +
      '<h2 tabindex="-1">' + p.pergunta + "</h2>" +
      lista(p.itens) +
      (p.fonte ? '<p class="fonte-tela">' + p.fonte + "</p>" : "") +
      '<div class="respostas">' +
      '<a class="botao sim" href="#r-' + p.sim + '">Sim</a>' +
      '<a class="botao nao" href="' + proximo + '">Não</a>' +
      "</div>" +
      '<a class="botao-texto" href="' + anterior + '">‹ Voltar</a>' +
      "</section>";
  }

  function telaResultado(id) {
    var r = resultados[id];
    var desenho = r.porta === "samu" ? telefone() : predio(r.porta, id);
    var botao = r.botao
      ? '<a class="botao ligar-grande" href="tel:' + r.botao + '">Ligar ' + r.botao + " agora</a>"
      : "";
    var blocos = r.blocos.map(function (b) {
      return '<div class="bloco"><h3>' + b.titulo + "</h3>" + lista(b.itens) +
        b.notas.map(function (n) { return "<p>" + n + "</p>"; }).join("") + "</div>";
    }).join("");
    return '<section class="tela tela-resultado porta-' + r.porta + '">' +
      '<div class="topo-resultado">' + desenho +
      '<p class="rotulo">' + (r.porta === "samu" ? "Emergência" : "Sua porta é") + "</p>" +
      '<h2 tabindex="-1">' + r.titulo + "</h2>" +
      "<p>" + r.resumo + "</p>" + botao + comoChegar(r.porta) + ouvir() + "</div>" +
      blocos +
      '<div class="fim-resultado">' +
      '<a class="botao" href="#inicio">Refazer as perguntas</a>' +
      '<button class="botao-texto compartilhar" type="button" data-pagina="pra-onde.html" data-texto="Não sabe se vai ao postinho, à UPA ou se liga 192? Responda umas perguntas e descubra:">Mandar este guia para alguém</button>' +
      '<a class="botao-texto" href="cartilha.html">Ler a cartilha completa</a>' +
      '<p class="nota-tela">Este guia orienta. Ele não substitui a avaliação de um profissional de saúde.</p>' +
      "</div></section>";
  }

  // ---------- navegação ----------
  // Ordem das telas, para a nova tela entrar pelo lado certo (avançar: pela direita; voltar: pela esquerda).
  var ordemAnterior = null;
  function ordem(h) {
    if (h.indexOf("p-") === 0) return indice(h.slice(2)) + 1;
    if (h.indexOf("r-") === 0) return 100;
    return 0;
  }

  function mostrar() {
    var h = decodeURIComponent(location.hash.slice(1));
    var html, porta = null;
    if (h.indexOf("p-") === 0 && indice(h.slice(2)) >= 0) {
      html = telaPergunta(indice(h.slice(2)));
    } else if (h.indexOf("r-") === 0 && resultados[h.slice(2)]) {
      html = telaResultado(h.slice(2));
      porta = resultados[h.slice(2)].porta;
    } else {
      html = telaInicio();
    }
    main.innerHTML = html;
    var agora = ordem(h);
    if (ordemAnterior !== null && agora !== ordemAnterior) {
      main.querySelector(".tela").classList.add(agora > ordemAnterior ? "entra-dir" : "entra-esq");
    }
    ordemAnterior = agora;
    document.body.classList.toggle("modo-samu", porta === "samu");
    window.scrollTo(0, 0);
    var titulo = main.querySelector("h2");
    if (titulo && h) titulo.focus({ preventScroll: true });
    var predioEl = main.querySelector(".predio");
    if (predioEl) {
      if (semMovimento) predioEl.classList.add("aberta");
      else setTimeout(function () { predioEl.classList.add("aberta"); }, 350);
    }
  }

  window.addEventListener("hashchange", mostrar);
  mostrar();
})();
