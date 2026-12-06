// Gera o PDF da cartilha impressa (A5) a partir de impresso/cartilha-impressa.html.
// Uso, na raiz do repositório (precisa do Playwright):
//   python3 impresso/build_impresso.py && node impresso/gerar-pdf.js
// Saídas em impresso/pdf/ (fora do git):
//   cartilha-A5.pdf   páginas na ordem de leitura (para ler na tela e revisar)
//   banner-60x90.pdf  banner vertical
//   folder-A4.pdf     versão resumida: folha A4 deitada, frente e verso, dobrada em três
// Um livreto dobrado precisa de um número de páginas múltiplo de 4. Se faltar, o script
// acrescenta páginas de "Anotações" antes da contracapa.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

function contarPaginas(buf) {
  return (buf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
}

(async () => {
  const pasta = __dirname;
  const saida = path.join(pasta, "pdf");
  fs.mkdirSync(saida, { recursive: true });
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  await pagina.goto("file://" + path.join(pasta, "cartilha-impressa.html"));
  await pagina.evaluate(() => document.fonts.ready);
  const opcoes = { preferCSSPageSize: true, printBackground: true };
  let pdf = await pagina.pdf(opcoes);
  let total = contarPaginas(pdf);
  const faltam = (4 - (total % 4)) % 4;
  if (faltam) {
    await pagina.evaluate((n) => {
      const contra = document.querySelector(".contracapa");
      for (let i = 0; i < n; i++) {
        const s = document.createElement("section");
        s.className = "anotacoes";
        s.innerHTML = '<h2 class="titulo-pagina">Anotações</h2><div class="linhas"></div>';
        contra.before(s);
      }
    }, faltam);
    pdf = await pagina.pdf(opcoes);
    total = contarPaginas(pdf);
  }
  fs.writeFileSync(path.join(saida, "cartilha-A5.pdf"), pdf);
  console.log("Gerado: impresso/pdf/cartilha-A5.pdf (" + total + " páginas" + (faltam ? ", com " + faltam + " de anotações" : "") + ")");
  // Banner 60 x 90 cm
  const banner = await navegador.newPage();
  await banner.goto("file://" + path.join(pasta, "banner.html"));
  await banner.evaluate(() => document.fonts.ready);
  fs.writeFileSync(path.join(saida, "banner-60x90.pdf"), await banner.pdf(opcoes));
  console.log("Gerado: impresso/pdf/banner-60x90.pdf");
  // Versão resumida: folder A4, frente e verso, dobrado em três
  const folder = await navegador.newPage();
  await folder.goto("file://" + path.join(pasta, "folder.html"));
  await folder.evaluate(() => document.fonts.ready);
  const cheios = await folder.evaluate(() =>
    [...document.querySelectorAll(".painel")]
      .filter((p) => p.scrollHeight > p.clientHeight + 1)
      .map((p) => p.dataset.painel + " (sobram " + Math.round((p.scrollHeight - p.clientHeight) * 25.4 / 96) + " mm)"));
  if (cheios.length) {
    console.error("Erro: o texto não cabe nestes painéis do folder: " + cheios.join(", ") +
      ". Corte frases em conteudo/cartilha-resumida.md.");
    process.exitCode = 1;
  }
  const pdfFolder = await folder.pdf(opcoes);
  fs.writeFileSync(path.join(saida, "folder-A4.pdf"), pdfFolder);
  console.log("Gerado: impresso/pdf/folder-A4.pdf (" + contarPaginas(pdfFolder) + " páginas: fora e dentro)");
  await navegador.close();
})();
