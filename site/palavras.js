// "Palavras do SUS": filtra a lista enquanto a pessoa digita.
// Acha a palavra mesmo sem acento e sem maiúscula ("regulacao" acha "Regulação").
// Também mostra as palavras cuja explicação cita o que foi digitado.
(function () {
  var campo = document.getElementById("busca");
  var itens = Array.prototype.slice.call(document.querySelectorAll(".lista-palavras > li"));
  var contagem = document.getElementById("contagem");
  var vazio = document.querySelector(".sem-resultado");
  function simples(t) {
    return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  itens.forEach(function (li) {
    li._nome = simples(li.getAttribute("data-busca"));
    li._busca = li._nome + " " + simples(li.textContent);
  });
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
    vazio.hidden = n > 0;
    contagem.textContent = q ? (n === 1 ? "1 palavra encontrada" : n + " palavras encontradas") : itens.length + " palavras";
  }
  campo.addEventListener("input", filtrar);
  filtrar();
})();
