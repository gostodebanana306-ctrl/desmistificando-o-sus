// "Conheça o SUS": cada andar do prédio abre um painel com o texto da cartilha.
// Endereços #andar-1, #andar-2, #andar-3. O botão Voltar do celular fecha o painel.
(function () {
  var aberto = null;
  var abertoPeloSite = false;

  function painelDoHash() {
    var m = location.hash.match(/^#andar-(\d)$/);
    return m ? document.getElementById("painel-" + m[1]) : null;
  }

  // E5: o andar escolhido acende no prédio (e fica aceso ao fechar o painel: é o último que a pessoa viu).
  function acender(painel) {
    document.querySelectorAll("a.andar").forEach(function (a) {
      a.classList.toggle("escolhido", !!painel && a.getAttribute("href") === "#andar-" + painel.id.slice(7));
    });
  }

  function sincronizar() {
    var alvo = painelDoHash();
    if (alvo) acender(alvo);
    if (aberto && aberto !== alvo) { aberto.close(); aberto = null; }
    if (alvo && !alvo.open) {
      alvo.showModal();
      alvo.querySelector(".painel-corpo").scrollTop = 0;
      aberto = alvo;
    }
  }

  function fechar() {
    if (abertoPeloSite) history.back();
    else history.replaceState(null, "", location.pathname);
    if (aberto) { aberto.close(); aberto = null; }
    abertoPeloSite = false;
  }

  document.querySelectorAll('a[href^="#andar-"]').forEach(function (a) {
    a.addEventListener("click", function () { abertoPeloSite = true; });
  });
  document.querySelectorAll("dialog.painel").forEach(function (d) {
    d.querySelector(".fechar").addEventListener("click", fechar);
    d.addEventListener("click", function (ev) { if (ev.target === d) fechar(); });
    d.addEventListener("cancel", function (ev) { ev.preventDefault(); fechar(); });
  });

  window.addEventListener("hashchange", sincronizar);
  sincronizar();
})();

// Os três serviços de urgência (SAMU, UPA, pronto-socorro). A porta da UPA na tela inicial
// leva a #servico-upa: o cartão da UPA abre, aparece na tela e pisca uma vez.
(function () {
  function abrirServico() {
    // A ambulância da tela inicial leva a #urgencia: a parte "E quando não dá para esperar?"
    // aparece desde o começo (urgência × emergência) e o cartão do SAMU já fica aberto.
    if (location.hash === "#urgencia") {
      var samu = document.getElementById("servico-samu");
      var secao = document.getElementById("urgencia");
      if (samu) samu.open = true;
      if (secao) {
        secao.classList.remove("destaque");
        void secao.offsetWidth;
        secao.classList.add("destaque");
      }
      return;
    }
    var m = location.hash.match(/^#servico-(\w+)$/);
    var d = m && document.getElementById("servico-" + m[1]);
    if (!d) return;
    d.open = true;
    d.classList.remove("destaque");
    void d.offsetWidth;
    d.classList.add("destaque");
    var suave = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    d.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "center" });
  }
  window.addEventListener("hashchange", abrirServico);
  abrirServico();
})();
