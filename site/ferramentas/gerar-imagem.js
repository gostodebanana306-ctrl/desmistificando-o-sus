// Gera site/compartilhar.jpg (1200x630) a partir de imagem-compartilhar.html.
// Uso: node site/ferramentas/gerar-imagem.js   (precisa do Playwright instalado)
const path = require("path");
const { chromium } = require("playwright");
(async () => {
  const pasta = __dirname;
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await pagina.goto("file://" + path.join(pasta, "imagem-compartilhar.html"));
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: path.join(pasta, "..", "compartilhar.jpg"), type: "jpeg", quality: 88 });
  await navegador.close();
  console.log("Gerado: site/compartilhar.jpg");
})();
