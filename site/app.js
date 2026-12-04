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
