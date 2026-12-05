// Personagens do site: a pessoa da tela inicial, uma pessoa idosa com bengala,
// uma mãe com bebê e uma pessoa em cadeira de rodas. O SUS é para todos.
// Cada desenho tem os pés no ponto (0, 0), para encaixar em qualquer cena.
// Usados em "Pra onde eu vou?" (chegando à porta) e no teste "Você decide" (quem conta o caso).
(function () {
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

  window.SUS = window.SUS || {};
  window.SUS.personagens = PERSONAGENS;
  // Um desenho sozinho, num <svg> próprio.
  window.SUS.desenhoPessoa = function (tipo, classe) {
    return '<svg class="' + (classe || "pessoa") + '" viewBox="-24 -74 48 78" aria-hidden="true">' +
      '<ellipse cx="0" cy="0" rx="15" ry="3.5" fill="#000" opacity=".12"/>' + (PERSONAGENS[tipo] || PERSONAGENS.pessoa) + "</svg>";
  };
})();
