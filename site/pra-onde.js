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
  // Personagens (desenhados em personagens.js). O SUS é para todos:
  // cada resultado mostra uma pessoa diferente chegando à porta.
  var PERSONAGENS = window.SUS.personagens;
  // Qual pessoa aparece em cada resultado.
  var PERSONAGEM_DO_RESULTADO = { upa: "pessoa", ubs: "idosa", encaminhamento: "mae", duvida: "cadeirante" };

  function personagem(id) {
    var desenho = PERSONAGENS[PERSONAGEM_DO_RESULTADO[id] || "pessoa"];
    return '<g transform="translate(100 184)"><g class="chegando">' +
      '<ellipse cx="0" cy="0" rx="15" ry="3.5" fill="#000" opacity=".12"/>' + desenho + "</g></g>";
  }

  function predio(porta, id, placaTexto) {
    var c = {
      ubs: { corpo: "#00A859", escuro: "#0a5a35", claro: "#E2F6EA", placa: "UBS", texto: "#00703b" },
      upa: { corpo: "#FFD43B", escuro: "#8a6a00", claro: "#fff6d1", placa: "UPA 24h", texto: "#fff" }
    }[porta];
    if (placaTexto) c.placa = placaTexto;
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
      (p.id === "avc" && dados.testeAvc ? '<a class="botao-texto link-teste-avc" href="#avc-1">Não tem certeza? Faça o teste rápido do AVC ›</a>' : "") +
      '<a class="botao-texto" href="' + anterior + '">‹ Voltar</a>' +
      "</section>";
  }

  // ---------- teste rápido do AVC (I7) ----------
  // Texto da seção 5 da cartilha (build.py: ler_teste_avc). Endereços #avc-1, #avc-2... e #avc-fim.
  // "Sim" (deu errado) leva ao resultado do 192; "Não" passa ao próximo passo.
  var ICONES_AVC = [
    '<circle cx="32" cy="32" r="26" fill="#C68B59"/><circle cx="23" cy="27" r="3.2" fill="#18212f"/><circle cx="41" cy="27" r="3.2" fill="#18212f"/><path d="M20 38 q12 11 24 0" stroke="#18212f" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    '<circle cx="32" cy="17" r="8" fill="#C68B59"/><rect x="24" y="27" width="16" height="26" rx="8" fill="#E63946"/><path d="M25 31 L12 10 M39 31 L52 10" stroke="#C68B59" stroke-width="6" stroke-linecap="round"/>',
    '<path d="M8 14a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H28l-12 12V44h0a8 8 0 0 1-8-8z" fill="#0055A5"/><path d="M18 22h28M18 31h18" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'
  ];
  function telaAvc(k) {
    var t = dados.testeAvc, passo = t.passos[k], total = t.passos.length;
    var proximo = k + 1 < total ? "#avc-" + (k + 2) : "#avc-fim";
    var anterior = k === 0 ? "#p-avc" : "#avc-" + k;
    return '<section class="tela tela-pergunta alerta tela-avc">' +
      '<div class="progresso" role="progressbar" aria-valuemin="1" aria-valuemax="' + total + '" aria-valuenow="' + (k + 1) + '" aria-label="Passo ' + (k + 1) + " de " + total + '">' +
      '<span style="width:' + Math.round(((k + 1) / total) * 100) + '%"></span></div>' +
      '<p class="etapa"><span class="selo-alerta">Teste rápido do AVC</span> <span class="contador">' + (k + 1) + "/" + total + "</span>" + ouvir() + "</p>" +
      (ICONES_AVC[k] ? '<svg class="ico-avc" viewBox="0 0 64 64" aria-hidden="true">' + ICONES_AVC[k] + "</svg>" : "") +
      '<p class="pede-avc">' + t.pede + "</p>" +
      '<h2 tabindex="-1">' + passo.acao + ".</h2>" +
      '<p class="pergunta-avc">' + passo.pergunta + "</p>" +
      (k === 0 && t.revisar ? '<p class="fonte-tela">' + t.revisar + "</p>" : "") +
      '<div class="respostas">' +
      '<a class="botao sim" href="#r-samu">Sim</a>' +
      '<a class="botao nao" href="' + proximo + '">Não</a>' +
      "</div>" +
      '<a class="botao-texto" href="' + anterior + '">‹ Voltar</a>' +
      "</section>";
  }
  function telaAvcFim() {
    var t = dados.testeAvc;
    return '<section class="tela tela-pergunta alerta tela-avc">' +
      '<p class="etapa"><span class="selo-alerta">Teste rápido do AVC</span>' + ouvir() + "</p>" +
      '<h2 tabindex="-1">Nenhum dos ' + t.passos.length + " passos deu errado.</h2>" +
      // Na tela final, só a parte que vale quando nenhum passo deu errado (a frase começa com "Se nenhum").
      "<p>" + (t.fim.indexOf("Se nenhum") > 0 ? t.fim.slice(t.fim.indexOf("Se nenhum")) : t.fim) + "</p>" +
      (t.revisar ? '<p class="fonte-tela">' + t.revisar + "</p>" : "") +
      '<a class="botao grande" href="#p-avc">Voltar às perguntas</a>' +
      '<a class="botao ligar-avc" href="tel:192">Ligar 192</a>' +
      "</section>";
  }

  // ---------- suas respostas ----------
  // Guarda a última resposta (qual pergunta e se foi Sim ou Não). Como as perguntas vêm em ordem,
  // e o "Não" leva à próxima, dá para saber todas as respostas até o resultado.
  var CHAVE = "sus-ultima-resposta";
  main.addEventListener("click", function (ev) {
    var a = ev.target.closest(".respostas a");
    if (!a) return;
    var atual = decodeURIComponent(location.hash.slice(1));
    // No teste do AVC, a resposta conta como a da pergunta "avc".
    var i = indice(atual.indexOf("avc-") === 0 ? "avc" : atual.slice(2));
    try { sessionStorage.setItem(CHAVE, JSON.stringify({ i: i, sim: a.classList.contains("sim") })); } catch (e) {}
  });

  function suasRespostas(id) {
    var u;
    try { u = JSON.parse(sessionStorage.getItem(CHAVE) || "null"); } catch (e) { u = null; }
    if (!u || u.i < 0 || !perguntas[u.i]) return "";
    var p = perguntas[u.i];
    // Confere se a resposta guardada leva mesmo a este resultado (quem abriu um link direto não vê a lista).
    if (u.sim ? p.sim !== id : p.nao !== id) return "";
    var itens = "";
    for (var k = 0; k <= u.i; k++) {
      var sim = k === u.i && u.sim;
      itens += '<li><a href="#p-' + perguntas[k].id + '"><span class="pergunta-curta">' + (perguntas[k].curta || perguntas[k].pergunta) + "?</span> " +
        '<strong class="' + (sim ? "r-sim" : "r-nao") + '">' + (sim ? "Sim" : "Não") + "</strong>" +
        '<span class="mudar">Mudar<span class="so-leitor"> esta resposta</span></span></a></li>';
    }
    return '<details class="suas-respostas"><summary>Suas respostas <span>(' + (u.i + 1) + ")</span> · Mudar uma resposta</summary>" +
      "<ol>" + itens + "</ol></details>";
  }

  // Ícone de cada bloco do resultado, pelo título (sem título conhecido: um "i").
  var ICONES_BLOCO = [
    [/levar/i, '<rect x="5" y="9" width="22" height="16" rx="3" fill="#0055A5"/><path d="M12 9V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="#0055A5" stroke-width="2.4" fill="none"/><rect x="5" y="14" width="22" height="3" fill="#003a73"/>'],
    [/hor[aá]rio/i, '<circle cx="16" cy="16" r="11" fill="#fff" stroke="#0055A5" stroke-width="2.6"/><path d="M16 9.5V16l4.5 3" stroke="#0055A5" stroke-width="2.6" fill="none" stroke-linecap="round"/>'],
    [/onde fica|onde ir|maternidade/i, '<path d="M16 4a8 8 0 0 0-8 8c0 6 8 15 8 15s8-9 8-15a8 8 0 0 0-8-8z" fill="#E63946"/><circle cx="16" cy="12" r="3" fill="#fff"/>'],
    [/piorar|aten[cç][aã]o/i, '<path d="M16 4 L29 27 H3 Z" fill="#FFD43B" stroke="#8a6a00" stroke-width="2" stroke-linejoin="round"/><rect x="14.6" y="12" width="2.8" height="8" rx="1.4" fill="#1a1a1a"/><circle cx="16" cy="23.3" r="1.6" fill="#1a1a1a"/>'],
    [/atendido primeiro|fila/i, '<circle cx="8" cy="11" r="3.2" fill="#E63946"/><rect x="4.8" y="15" width="6.4" height="11" rx="3.2" fill="#E63946"/><circle cx="17" cy="11" r="3.2" fill="#0055A5"/><rect x="13.8" y="15" width="6.4" height="11" rx="3.2" fill="#0055A5"/><circle cx="26" cy="11" r="3.2" fill="#8FB8E3"/><rect x="22.8" y="15" width="6.4" height="11" rx="3.2" fill="#8FB8E3"/>'],
    [/marcar/i, '<rect x="5" y="7" width="22" height="20" rx="3" fill="#fff" stroke="#0055A5" stroke-width="2.4"/><rect x="5" y="7" width="22" height="6" rx="2" fill="#0055A5"/><rect x="10" y="4" width="2.6" height="6" rx="1.3" fill="#003a73"/><rect x="19.4" y="4" width="2.6" height="6" rx="1.3" fill="#003a73"/><path d="M11 20l3 3 7-7" stroke="#2b8a3e" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
    [/dica/i, '<path d="M16 4a8 8 0 0 0-5 14.3V22h10v-3.7A8 8 0 0 0 16 4z" fill="#FFD43B" stroke="#8a6a00" stroke-width="1.8"/><rect x="12" y="24" width="8" height="3" rx="1.5" fill="#8a6a00"/>'],
    [/d[uú]vida/i, '<circle cx="16" cy="16" r="12" fill="#0055A5"/><text x="16" y="22" text-anchor="middle" font-family="Baloo 2, Nunito, sans-serif" font-weight="800" font-size="17" fill="#fff">?</text>'],
    [/ligar|diga/i, '<path d="M9.6 14.8a13 13 0 0 0 5.7 5.7l1.9-1.9a.9.9 0 0 1 .9-.2 9.8 9.8 0 0 0 3.1.5.9.9 0 0 1 .9.9v3.1a.9.9 0 0 1-.9.9A14.6 14.6 0 0 1 6.6 9.2a.9.9 0 0 1 .9-.9h3a.9.9 0 0 1 .9.9c0 1.1.2 2.1.5 3.1a.9.9 0 0 1-.2.9z" fill="#E63946"/>'],
    [/./, '<circle cx="16" cy="16" r="12" fill="#e3effa" stroke="#0055A5" stroke-width="2"/><circle cx="16" cy="10.5" r="1.9" fill="#0055A5"/><rect x="14.4" y="13.8" width="3.2" height="9" rx="1.6" fill="#0055A5"/>']
  ];
  function iconeBloco(titulo) {
    var t = titulo.replace(/<[^>]+>/g, "");
    for (var i = 0; i < ICONES_BLOCO.length; i++) {
      if (ICONES_BLOCO[i][0].test(t)) return '<svg viewBox="0 0 32 32">' + ICONES_BLOCO[i][1] + "</svg>";
    }
    return "";
  }

  // Título sem HTML, para o texto de compartilhar (aspas viram aspas curvas, para não quebrar o atributo).
  function textoPuro(h) {
    var d = document.createElement("div");
    d.innerHTML = h;
    return d.textContent.replace(/"/g, "”").replace(/</g, "");
  }

  function telaResultado(id) {
    var r = resultados[id];
    var desenho = r.porta === "samu" ? telefone() : predio(r.porta, id, r.placa);
    var botao = r.botao
      ? '<a class="botao ligar-grande" href="tel:' + r.botao + '">Ligar ' + r.botao + " agora</a>"
      : "";
    // Emergência: tudo aberto (nada para tocar). Nos outros: cartões que abrem e fecham, o 1º aberto.
    var blocos = r.blocos.map(function (b, k) {
      var miolo = lista(b.itens) + b.notas.map(function (n) { return "<p>" + n + "</p>"; }).join("");
      var cabeca = '<span class="ico-bloco" aria-hidden="true">' + iconeBloco(b.titulo) + "</span><h3>" + b.titulo + "</h3>";
      if (r.porta === "samu") return '<div class="bloco"><div class="bloco-cabeca">' + cabeca + "</div>" + miolo + "</div>";
      return '<details class="bloco"' + (k === 0 ? " open" : "") + "><summary>" + cabeca + "</summary>" +
        '<div class="bloco-miolo">' + miolo + "</div></details>";
    }).join("");
    return '<section class="tela tela-resultado porta-' + r.porta + '">' +
      '<div class="topo-resultado">' + desenho +
      '<p class="rotulo">' + (r.rotulo || (r.porta === "samu" ? "Emergência" : "Sua porta é")) + "</p>" +
      '<h2 tabindex="-1">' + r.titulo + "</h2>" +
      "<p>" + r.resumo + "</p>" + botao + (r.mapa === false ? "" : comoChegar(r.porta)) + ouvir() + "</div>" +
      (r.porta === "samu" ? '<p class="cartao-samu"><a href="cartao.html">Tenha o 192 e outros números sempre com você: <strong>cartão de bolso para imprimir</strong></a></p>' : "") +
      (r.porta === "ubs" ? '<div class="minha-ubs" data-minha-ubs></div>' : "") +
      suasRespostas(id) +
      blocos +
      '<div class="fim-resultado">' +
      '<a class="botao" href="#inicio">Refazer as perguntas</a>' +
      // F5: manda o link direto deste resultado, com o título dele.
      '<button class="botao-texto compartilhar" type="button" data-pagina="pra-onde.html#r-' + id + '" data-texto="' +
      textoPuro(r.titulo) + '. Veja o que fazer:">Mandar este resultado para alguém</button>' +
      '<button class="botao-texto compartilhar" type="button" data-pagina="pra-onde.html" data-texto="Não sabe se vai ao postinho, à UPA ou se liga 192? Responda umas perguntas e descubra:">Mandar o guia completo</button>' +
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
    if (h.indexOf("avc-") === 0) return indice("avc") + 1 + (h === "avc-fim" ? 0.9 : parseInt(h.slice(4), 10) / 10);
    return 0;
  }

  function mostrar() {
    var h = decodeURIComponent(location.hash.slice(1));
    var html, porta = null;
    if (h.indexOf("p-") === 0 && indice(h.slice(2)) >= 0) {
      html = telaPergunta(indice(h.slice(2)));
    } else if (dados.testeAvc && /^avc-\d+$/.test(h) && dados.testeAvc.passos[parseInt(h.slice(4), 10) - 1]) {
      html = telaAvc(parseInt(h.slice(4), 10) - 1);
    } else if (dados.testeAvc && h === "avc-fim") {
      html = telaAvcFim();
    } else if (h.indexOf("r-") === 0 && resultados[h.slice(2)]) {
      html = telaResultado(h.slice(2));
      porta = resultados[h.slice(2)].porta;
    } else {
      html = telaInicio();
    }
    main.innerHTML = html;
    // C3: conta a chegada a cada resultado e o uso do teste do AVC (sem dados pessoais).
    if (window.SUS.contar) {
      if (porta) window.SUS.contar("resultado/" + h.slice(2), "Pra onde eu vou? Resultado: " + h.slice(2));
      else if (h === "avc-1") window.SUS.contar("teste-avc/comecou");
      else if (h === "avc-fim") window.SUS.contar("teste-avc/nenhum-deu-errado");
      else if (h === "p-" + perguntas[0].id && ordemAnterior === 0) window.SUS.contar("pra-onde/comecou");
    }
    if (window.SUS.minhaUbs) window.SUS.minhaUbs.preencher(main);
    var agora = ordem(h);
    if (ordemAnterior !== null && agora !== ordemAnterior) {
      main.querySelector(".tela").classList.add(agora > ordemAnterior ? "entra-dir" : "entra-esq");
    }
    ordemAnterior = agora;
    document.body.classList.toggle("modo-samu", porta === "samu");
    // A barra do topo (e a cor do navegador no celular) ganha a cor da porta.
    ["samu", "upa", "ubs"].forEach(function (c) { document.body.classList.toggle("barra-" + c, porta === c); });
    var cor = document.querySelector('meta[name="theme-color"]');
    if (cor) cor.setAttribute("content", { samu: "#E63946", upa: "#FFD43B", ubs: "#00A859" }[porta] ||
      (document.documentElement.classList.contains("escuro") ? "#0f1722" : "#0055A5"));
    window.scrollTo(0, 0);
    var titulo = main.querySelector("h2");
    if (titulo && h) titulo.focus({ preventScroll: true });
    if (h && window.SUS.lerSozinho) window.SUS.lerSozinho(main.querySelector(".tela"));
    var predioEl = main.querySelector(".predio");
    if (predioEl) {
      if (semMovimento) predioEl.classList.add("aberta");
      else setTimeout(function () { predioEl.classList.add("aberta"); }, 350);
    }
  }

  window.addEventListener("hashchange", mostrar);
  mostrar();
})();
