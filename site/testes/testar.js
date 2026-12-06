// Testes automáticos do site "Desmistificando o SUS".
// Rodam no GitHub antes de cada publicação: se algo falhar, o site não é publicado.
//
// Para rodar no computador (precisa do Node):
//   python3 site/build.py
//   cd site/testes && npm install && npx playwright install chromium && npm test
//
// O que é conferido:
//  1. Acessibilidade (axe) em todas as páginas e telas principais.
//  2. Nenhum erro de JavaScript em nenhuma página.
//  3. "Pra onde eu vou?": cada pergunta e cada resultado abre; "Sim" e "Não" levam ao lugar certo.
//  4. Teste: o "Mito ou verdade" e o "Você decide" vão até o fim, e o selo aparece.
//  5. No celular, nenhuma página fica mais larga que a tela (nem durante a troca de tela).
//  6. Links internos: toda página e todo #endereço citado existe.
//  7. Palavras do SUS: a busca funciona.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium, devices } = require("playwright");

const SITE = path.resolve(__dirname, "..");
const AXE = process.env.AXE_PATH || require.resolve("axe-core/axe.min.js");
const PAGINAS = ["index.html", "cartilha.html", "pra-onde.html", "conheca.html", "teste.html",
  "direitos.html", "sobre.html", "palavras.html", "cartao.html", "404.html"];
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".woff2": "font/woff2", ".png": "image/png", ".svg": "image/svg+xml",
  ".jpg": "image/jpeg", ".pdf": "application/pdf" };

let falhas = 0;
function ok(cond, msg) {
  if (cond) console.log("  ✔ " + msg);
  else { falhas++; console.log("  ✘ " + msg); }
}

// Servidor simples. Aceita também o endereço com /desmistificando-o-sus/ (usado pela página 404).
function servidor() {
  return new Promise((resolve) => {
    const s = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/desmistificando-o-sus\//, "/");
      if (p.endsWith("/")) p += "index.html";
      const arq = path.join(SITE, p);
      if (!arq.startsWith(SITE) || !fs.existsSync(arq) || fs.statSync(arq).isDirectory()) {
        res.writeHead(404, { "Content-Type": "text/html" });
        return res.end(fs.readFileSync(path.join(SITE, "404.html")));
      }
      res.writeHead(200, { "Content-Type": TIPOS[path.extname(arq)] || "application/octet-stream" });
      res.end(fs.readFileSync(arq));
    });
    s.listen(0, () => resolve(s));
  });
}

(async () => {
  const srv = await servidor();
  const BASE = "http://localhost:" + srv.address().port + "/";
  const navegador = await chromium.launch();
  const erros = [];
  function vigiar(p) {
    p.on("pageerror", (e) => erros.push(p.url() + ": " + e.message));
    p.on("console", (m) => {
      // A página 404 local não acha os arquivos pelo endereço do GitHub; isso não é erro do site.
      if (m.type() === "error" && !/Failed to load resource/.test(m.text())) erros.push(p.url() + ": " + m.text());
    });
  }

  // 1. Acessibilidade
  console.log("1. Acessibilidade (axe)");
  const ctx = await navegador.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  vigiar(p);
  const telas = PAGINAS.concat(["pra-onde.html#p-peito", "pra-onde.html#r-samu", "pra-onde.html#r-upa", "pra-onde.html#r-ubs",
    "pra-onde.html#r-gestante", "pra-onde.html#r-crianca", "pra-onde.html#r-dengue", "pra-onde.html#avc-fim",
    "conheca.html#andar-1", "conheca.html#andar-3", "teste.html#mitos", "teste.html#casos"]);
  for (const t of telas) {
    await p.goto(BASE + t);
    await p.waitForTimeout(450);
    await p.addScriptTag({ path: AXE });
    const r = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ["violations"] })).violations
      .map((v) => v.id + " (" + v.nodes.length + ")"));
    ok(r.length === 0, t + (r.length ? ": " + r.join(", ") : ""));
  }

  // 1b. As mesmas telas com o celular em modo escuro
  console.log("1b. Acessibilidade no modo escuro (axe)");
  {
    const ctxEscuro = await navegador.newContext({ viewport: { width: 390, height: 844 }, colorScheme: "dark" });
    const pe = await ctxEscuro.newPage();
    vigiar(pe);
    for (const t of telas.concat(["conheca.html#andar-2"])) {
      await pe.goto(BASE + t);
      await pe.waitForTimeout(450);
      const escuro = await pe.evaluate(() => document.documentElement.classList.contains("escuro"));
      await pe.addScriptTag({ path: AXE });
      const r = await pe.evaluate(async () => (await window.axe.run(document, { resultTypes: ["violations"] })).violations
        .map((v) => v.id + " (" + v.nodes.length + ": " + v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ") + ")"));
      ok(escuro && r.length === 0, t + " (escuro)" + (escuro ? "" : ": o modo escuro não ligou") + (r.length ? ": " + r.join(", ") : ""));
    }
    await ctxEscuro.close();
  }

  // 3. Pra onde eu vou?
  console.log("3. Pra onde eu vou?");
  const roteiro = await (async () => { await p.goto(BASE + "pra-onde.html"); return p.evaluate(() => JSON.parse(document.getElementById("roteiro").textContent)); })();
  for (let i = 0; i < roteiro.perguntas.length; i++) {
    const q = roteiro.perguntas[i];
    await p.goto(BASE + "pra-onde.html#p-" + q.id);
    await p.waitForTimeout(150);
    await p.click("a.botao.sim");
    await p.waitForTimeout(150);
    ok(p.url().endsWith("#r-" + q.sim) && (await p.$(".tela-resultado")) !== null, "pergunta " + q.id + ": Sim leva a " + q.sim);
    ok((await p.$$(".suas-respostas li")).length === i + 1, "pergunta " + q.id + ": \"Suas respostas\" mostra " + (i + 1));
  }
  await p.click(".suas-respostas summary");
  await p.click(".suas-respostas li:first-child a");
  await p.waitForTimeout(150);
  ok(p.url().endsWith("#p-" + roteiro.perguntas[0].id), "\"Mudar\" volta para a pergunta");
  if (roteiro.testeAvc) {
    // Teste rápido do AVC: "Não" em todos os passos chega ao fim; "Sim" em um passo leva ao 192.
    await p.goto(BASE + "pra-onde.html#p-avc");
    await p.waitForTimeout(150);
    await p.click(".link-teste-avc");
    for (let k = 0; k < roteiro.testeAvc.passos.length; k++) {
      await p.waitForTimeout(150);
      await p.click(".respostas .nao");
    }
    await p.waitForTimeout(150);
    ok(p.url().endsWith("#avc-fim"), "teste do AVC: \"Não\" em todos os passos chega ao fim");
    await p.goto(BASE + "pra-onde.html#avc-1");
    await p.waitForTimeout(500);
    await p.addScriptTag({ path: AXE });
    const r = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ["violations"] })).violations
      .map((v) => v.id + " (" + v.nodes.map((n) => n.target.join(" ")).join(" | ") + ")"));
    ok(r.length === 0, "teste do AVC sem erro de acessibilidade" + (r.length ? ": " + r.join(", ") : ""));
    await p.click(".respostas .sim");
    await p.waitForTimeout(150);
    ok(p.url().endsWith("#r-samu"), "teste do AVC: \"Sim\" leva ao resultado do 192");
  }
  for (const id of Object.keys(roteiro.resultados)) {
    await p.goto(BASE + "pra-onde.html#r-" + id);
    await p.waitForTimeout(150);
    ok((await p.textContent(".tela-resultado h2")).trim().length > 0, "resultado " + id + " abre");
  }
  // Gestante: rótulo e placa próprios, sem o mapa da "UPA mais perto" (a Caderneta manda ao postinho, à maternidade ou à urgência).
  await p.goto(BASE + "pra-onde.html#r-gestante");
  await p.waitForTimeout(300);
  const rotuloGest = (await p.textContent(".tela-resultado")).toLowerCase();
  ok(rotuloGest.includes("atenção, gestante"), "gestante: mostra o rótulo \"Atenção, gestante\"");
  ok((await p.$(".tela-resultado .como-chegar, .tela-resultado [data-mapa]")) === null, "gestante: não mostra o mapa da UPA");
  // Ordem das perguntas: alerta (SAMU) antes dos grupos de risco, e estes antes da UPA.
  const ordem = roteiro.perguntas.map((q) => q.id);
  ok(["peito", "ar", "avc", "grave"].every((x) => ordem.indexOf(x) < ordem.indexOf("gestante"))
    && ["gestante", "crianca", "dengue"].every((x) => ordem.indexOf(x) < ordem.indexOf("rapido")),
    "ordem: sinais do 192 → gestante, criança, dengue → UPA");

  // 4. Teste
  console.log("4. Teste");
  await p.goto(BASE + "teste.html");
  const dados = await p.evaluate(() => JSON.parse(document.getElementById("dados-teste").textContent));
  // Banco: 3 rodadas de 8 em cada jogo.
  for (const modo of ["mitos", "casos"]) {
    const porRodada = [1, 2, 3].map((r) => dados[modo].filter((x) => (x.rodada || 1) === r).length);
    ok(porRodada.every((q) => q === 8), modo + ": 3 rodadas de 8 itens (" + porRodada.join(", ") + ")");
  }
  await p.evaluate(() => localStorage.setItem("sus-medalhas", "{}"));
  await p.goto(BASE + "teste.html#mitos");
  await p.waitForTimeout(300);
  ok((await p.$$(".lista-rodadas a.rodada")).length === 1 && (await p.$$(".lista-rodadas .rodada.fechada")).length === 2,
    "no começo, só a rodada 1 está aberta");
  await p.goto(BASE + "teste.html#casos-3");
  await p.waitForTimeout(300);
  ok(p.url().endsWith("#casos"), "rodada fechada volta para a escolha da rodada");
  await p.goto(BASE + "teste.html#mitos-1");
  await p.waitForTimeout(300);
  const r1 = dados.mitos.filter((x) => (x.rodada || 1) === 1);
  for (let i = 0; i < r1.length; i++) {
    await p.click(".escolha .botao >> nth=0");
    await p.waitForTimeout(100);
    await p.click(".seguir button");
    await p.waitForTimeout(100);
  }
  ok((await p.$(".fim-teste")) !== null, "Mito ou verdade: a rodada 1 vai até o fim");
  {
    // Sempre "Mito": erra todas as verdades da rodada. A revisão mostra uma explicação por erro.
    const verdades = r1.filter((m) => m.resposta === "verdade").length;
    ok((await p.$$(".reveja li")).length === verdades, "\"Reveja o que você errou\" mostra os " + verdades + " erros");
  }
  // Você decide: acertando tudo nas 3 rodadas, ganha as 3 medalhas e o selo.
  // O jogo sorteia a ordem: a resposta certa é lida do próprio caso na tela.
  for (const r of [1, 2, 3]) {
    await p.goto(BASE + "teste.html#casos-" + r);
    await p.waitForTimeout(300);
    const lista = dados.casos.filter((x) => (x.rodada || 1) === r);
    for (let i = 0; i < lista.length; i++) {
      const texto = (await p.textContent(".balao-caso h2")).trim();
      const caso = lista.find((c) => c.texto.replace(/<[^>]+>/g, "").trim() === texto);
      await p.click('.porta-escolha[data-r="' + (caso ? caso.resposta : "ubs") + '"]', { force: true });
      await p.waitForTimeout(80);
      await p.click(".retorno button");
      await p.waitForTimeout(100);
    }
    if (r < 3) ok((await p.$(".medalha.grande.ganha")) !== null, "Você decide: a rodada " + r + " dá a medalha " + ["Postinho", "UPA"][r - 1]);
  }
  ok((await p.$(".selo-sus")) !== null, "Você decide: com as 3 medalhas, ganha o selo");
  {
    const ev = await p.evaluate(() => window.SUS.eventos);
    ok(ev.includes("teste/selo") && ev.includes("teste/medalha/3") && ev.includes("teste/casos/r3/8-de-8"),
      "conta a pontuação, as medalhas e o selo (" + ev.slice(-5).join(", ") + ")");
  }
  await p.goto(BASE + "teste.html#inicio");
  await p.waitForTimeout(300);
  ok((await p.$$(".estante-medalhas .medalha.ganha")).length === 3, "o menu mostra as 3 medalhas ganhas");
  {
    await p.addScriptTag({ path: AXE });
    const r = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ["violations"] })).violations.map((v) => v.id));
    ok(r.length === 0, "menu do teste com medalhas sem erro de acessibilidade" + (r.length ? ": " + r.join(", ") : ""));
  }
  await p.evaluate(() => { localStorage.setItem("sus-medalhas", "{}"); localStorage.setItem("sus-selo", "0"); });

  // 7. Palavras do SUS
  console.log("7. Palavras do SUS");
  await p.goto(BASE + "palavras.html");
  await p.fill("#busca", "regulacao");
  ok((await p.$$eval(".palavra:not([hidden])", (l) => l.length)) >= 1, "a busca sem acento acha \"Regulação\"");
  await p.fill("#busca", "vacina");
  await p.waitForSelector(".achados:not([hidden]) li", { timeout: 5000 }).catch(() => {});
  ok((await p.$$(".achados li a[href^='cartilha.html#']")).length >= 1, "a busca geral acha \"vacina\" na cartilha");
  await p.fill("#busca", "xyzw");
  await p.waitForTimeout(200);
  ok(await p.isVisible(".sem-resultado"), "busca sem resultado mostra o aviso");
  await p.fill("#busca", "");
  const lista = await p.$$eval(".lista-palavras > li h3", (l) => l.map((h) => h.textContent));
  ok(lista.length >= 60, "Palavras do SUS: " + lista.length + " palavras (60 ou mais)");
  const simples = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  ok(lista.every((t, i) => i === 0 || simples(lista[i - 1]) <= simples(t)), "as palavras estão em ordem alfabética");
  const linksQuebrados = await p.$$eval(".indice-az a, .veja-tambem a", (l) => l.filter((a) => !document.getElementById(a.getAttribute("href").slice(1))).map((a) => a.textContent));
  ok(linksQuebrados.length === 0, "índice de A a Z e \"Veja também\" levam a palavras que existem" + (linksQuebrados.length ? ": " + linksQuebrados.join(", ") : ""));
  ok((await p.$$(".exemplo-palavra")).length >= 10, "há palavras com exemplo do dia a dia");
  ok(await p.$$eval(".exemplo-palavra", (l) => l.every((e) => /Fonte/.test(e.textContent))), "todo exemplo cita a fonte");
  await p.fill("#busca", "engasg");
  await p.waitForTimeout(150);
  ok(await p.isHidden(".indice-az") && await p.isHidden("#palavra-sinais-de-alerta"), "o índice de A a Z some durante a busca");
  await p.click("#palavra-engasgo .veja-tambem a:has-text('Sinais de alerta')");
  await p.waitForTimeout(300);
  ok(await p.isVisible("#palavra-sinais-de-alerta") && (await p.inputValue("#busca")) === "", "\"Veja também\" mostra a palavra mesmo se a busca a escondia");
  await p.click(".indice-az a:has-text('V')");
  await p.waitForTimeout(300);
  ok((await p.evaluate(() => location.hash)) === "#palavra-vacina", "tocar numa letra leva à 1ª palavra dela");

  // 8. Palavras tocáveis, Minha UBS e passos do encaminhamento
  console.log("8. Palavras tocáveis, Minha UBS e passos");
  async function axeAqui(nome) {
    await p.addScriptTag({ path: AXE });
    const r = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ["violations"] })).violations
      .map((v) => v.id + " (" + v.nodes.length + ")"));
    ok(r.length === 0, nome + " sem erro de acessibilidade" + (r.length ? ": " + r.join(", ") : ""));
  }
  for (const pg of ["cartilha.html", "conheca.html", "direitos.html", "pra-onde.html"]) {
    await p.goto(BASE + pg);
    const falta = await p.evaluate(() => {
      const el = document.getElementById("palavras-dados");
      const dados = el ? JSON.parse(el.textContent) : {};
      const ids = [...document.querySelectorAll("a.termo")].map((a) => a.dataset.palavra);
      const rot = document.getElementById("roteiro");
      const doRoteiro = rot ? (rot.textContent.match(/data-palavra="[^"]+"/g) || []).map((m) => m.slice(14, -1)) : [];
      return ids.concat(doRoteiro).filter((id) => !dados[id]);
    });
    ok(falta.length === 0, pg + ": toda palavra marcada tem explicação" + (falta.length ? ": " + falta.join(", ") : ""));
  }
  await p.goto(BASE + "cartilha.html");
  await p.locator("a.termo").first().click();
  await p.waitForTimeout(300);
  ok(await p.isVisible("dialog.balao-palavra[open] h2"), "tocar numa palavra abre o balão");
  await axeAqui("balão da palavra");
  // PDFs para imprimir: o livreto (completo) e o folder (versão resumida)
  for (const pg of ["sobre.html", "cartilha.html"]) {
    await p.goto(BASE + pg);
    const pdfs = await p.$$eval('a[href$="-para-imprimir.pdf"]', (l) => l.map((a) => a.getAttribute("href")));
    ok(pdfs.includes("cartilha-para-imprimir.pdf") && pdfs.includes("folder-para-imprimir.pdf"), pg + ": tem os links da cartilha completa e da versão resumida em PDF");
    for (const arq of pdfs) {
      const r = await p.request.get(BASE + arq);
      ok(r.ok() && (await r.body()).subarray(0, 5).toString() === "%PDF-", pg + ": " + arq + " abre (é um PDF)");
    }
  }
  const limparUbs = () => p.evaluate(() => localStorage.setItem("sus-minha-ubs", "null"));
  await p.goto(BASE + "index.html");
  await limparUbs();
  await p.reload();
  await p.click("[data-editar-ubs]");
  await axeAqui("formulário Minha UBS");
  await p.fill("#ubs-nome", "UBS de teste");
  await p.fill("#ubs-tel", "12");
  await p.click(".botoes-ubs button[value=guardar]");
  ok(await p.isVisible(".erro-ubs"), "Minha UBS: telefone curto mostra o aviso");
  await p.fill("#ubs-tel", "(27) 3333-4444");
  await p.click(".botoes-ubs button[value=guardar]");
  ok((await p.getAttribute("a.ligar-ubs", "href")) === "tel:2733334444", "Minha UBS: guarda e mostra o botão de ligar");
  // Próxima consulta, endereço, lista do que levar e perguntas
  const isoDaqui = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  await p.click(".mais-ubs");
  ok(await p.evaluate(() => document.activeElement && document.activeElement.id === "ubs-data"), "Minha UBS: \"Anotar minha próxima consulta\" abre o formulário no dia");
  await p.fill("#ubs-data", isoDaqui(-3));
  await p.click(".botoes-ubs button[value=guardar]");
  ok(await p.isVisible("dialog.form-ubs[open]") && !(await p.evaluate(() => (JSON.parse(localStorage.getItem("sus-minha-ubs")) || {}).consulta)),
    "Minha UBS: não aceita consulta num dia que já passou");
  await p.fill("#ubs-data", isoDaqui(1));
  await p.fill("#ubs-hora", "08:00");
  await p.fill("#ubs-endereco", "Rua de Teste, 1");
  await p.click(".botoes-ubs button[value=guardar]");
  ok(/É amanhã/.test(await p.textContent(".consulta-ubs")) && /às 8h/.test(await p.textContent(".quando-ubs")), "Minha UBS: mostra a próxima consulta e quanto falta");
  ok((await p.getAttribute("[data-como-chegar-ubs]", "href")).includes("Rua%20de%20Teste"), "Minha UBS: o endereço vira o botão \"Como chegar\"");
  const ics = await p.evaluate(() => window.SUS.minhaUbs.arquivoAgenda(window.SUS.minhaUbs.ler()));
  ok(/BEGIN:VEVENT[\s\S]*DTSTART:\d{8}T080000[\s\S]*TRIGGER:-P1D[\s\S]*END:VCALENDAR/.test(ics) && /Documento com foto/.test(ics.replace(/\r\n /g, "")),
    "Minha UBS: o arquivo da agenda tem a hora, o lembrete de 1 dia antes e o que levar");
  ok((await p.$$(".levar-ubs [data-levar]")).length >= 4, "Minha UBS: a lista do que levar vem do resultado do postinho");
  await p.click(".levar-ubs summary");
  await p.check('[data-levar="1"]');
  await p.click(".perguntas-ubs summary");
  await p.fill("[data-perguntas-ubs]", "Pergunta de teste");
  await p.waitForTimeout(600);
  await p.reload();
  ok((await p.textContent(".conta-levar")).trim().startsWith("1 de") && (await p.inputValue("[data-perguntas-ubs]")) === "Pergunta de teste",
    "Minha UBS: o que foi marcado e as perguntas continuam depois de fechar o site");
  await axeAqui("tela inicial com Minha UBS");
  await p.goto(BASE + "pra-onde.html#r-ubs");
  await p.waitForTimeout(300);
  ok(await p.isVisible(".tela-resultado a.ligar-ubs"), "Minha UBS aparece no resultado do postinho");
  await limparUbs();
  await p.goto(BASE + "conheca.html#andar-2");
  await p.waitForTimeout(300);
  ok((await p.$$("#painel-2 .passos-encaminhamento li .passo-ico")).length === 5, "andar 2 mostra os 5 passos do encaminhamento com desenho");
  // Painéis dos andares: resumo em 3 partes; no 1º andar, destaque do postinho e cartões dos exemplos.
  for (const n of [1, 2, 3]) {
    ok((await p.$$("#painel-" + n + " .resumo-andar-item")).length === 3, "andar " + n + " mostra o resumo (onde fica, para quê, como chegar)");
  }
  ok((await p.$$("#painel-1 .destaque-aps li")).length >= 5, "andar 1 mostra \"Por que começar pelo postinho?\"");
  ok((await p.$$("#painel-1 .cartoes-andar li")).length >= 10 && (await p.$$("#painel-3 .cartoes-andar li")).length === 5, "andares 1 e 3 mostram os exemplos em cartões");
  ok((await p.$$("#painel-3 .caminhos-andar li")).length === 2, "andar 3 mostra os 2 caminhos até o hospital");

  // 8b. As três portas da tela inicial levam à explicação (Conheça o SUS); a UPA abre o seu cartão
  console.log("8b. Portas da tela inicial e cartão de bolso");
  await p.goto(BASE);
  const portas = await p.$$eval("a.porta", (as) => as.map((a) => a.getAttribute("href")));
  ok(portas.every((h) => h.startsWith("conheca.html#")), "as 3 portas levam ao Conheça o SUS (" + portas.join(", ") + ")");
  const ceu = {};
  for (const h of [10, 18, 22, 3]) {
    await p.goto(BASE + "index.html?hora=" + h);
    ceu[h] = await p.$eval(".inicio-cena", (c) => ["dia", "tarde", "noite"].find((k) => c.classList.contains(k)));
  }
  ok(ceu[10] === "dia" && ceu[18] === "tarde" && ceu[22] === "noite" && ceu[3] === "noite", "o céu da tela inicial segue a hora (" + JSON.stringify(ceu) + ")");
  ok(await p.$eval('.porta[data-porta="2"] .janela-acesa', (g) => getComputedStyle(g).fill === "rgb(255, 229, 138)"), "à noite, a UPA 24h fica com as janelas acesas");
  await Promise.all([p.waitForURL(/conheca\.html#andar-1$/), p.click('a.porta[data-porta="1"]')]);
  ok(true, "tocar no postinho leva ao 1º andar do Conheça o SUS");
  await p.goto(BASE);
  await p.click('a.porta[data-porta="3"]');
  await p.waitForTimeout(150);
  ok(await p.$eval(".inicio-cena", (c) => c.classList.contains("indo-3")), "ao tocar numa porta, o bonequinho anda até ela");
  await p.waitForURL(/conheca\.html#andar-3$/);
  await p.goto(BASE);
  await p.click("a.ambulancia-cena");
  await p.waitForTimeout(150);
  ok(await p.$eval("a.ambulancia-cena", (a) => a.classList.contains("partindo")), "ao tocar na ambulância, ela sai com o giroflex ligado");
  await p.waitForURL(/conheca\.html#urgencia$/);
  await p.waitForTimeout(300);
  ok(await p.$eval("#servico-samu", (d) => d.open) && await p.isVisible("#urgencia h2"), "a ambulância leva à parte de urgência e emergência, com o SAMU aberto");
  await p.goto(BASE);
  await Promise.all([p.waitForURL(/conheca\.html#servico-upa$/), p.click('a.porta[href="conheca.html#servico-upa"]')]);
  await p.waitForSelector("#servico-upa[open]");
  ok(await p.$eval("#servico-upa", (d) => d.open), "a porta da UPA abre o cartão da UPA");
  ok((await p.$$("details.servico")).length === 3, "Conheça o SUS mostra SAMU, UPA e pronto-socorro");
  for (const pg of ["index.html", "cartilha.html", "pra-onde.html#r-samu"]) {
    await p.goto(BASE + pg);
    await p.waitForTimeout(300);
    ok((await p.$$('a[href="cartao.html"]')).length > 0, pg + " tem link para o cartão de bolso");
  }

  // 9. Contagem para o TCC (C3): eventos certos e nenhum dado pessoal
  console.log("9. Contagem de uso (GoatCounter)");
  {
    const eventos = () => p.evaluate(() => (window.SUS && window.SUS.eventos) || []);
    await p.goto(BASE + "pra-onde.html");
    await p.click("a.botao.grande");
    await p.waitForTimeout(150);
    await p.click(".respostas .sim");
    await p.waitForTimeout(150);
    let ev = await eventos();
    ok(ev.includes("pra-onde/comecou") && ev.includes("resultado/samu"), "conta o começo e o resultado do Pra onde eu vou? (" + ev.join(", ") + ")");
    // Minha UBS: guarda dados de mentira e confere que nada deles vai para a contagem.
    await p.goto(BASE + "index.html");
    await p.click("[data-editar-ubs]");
    await p.fill("#ubs-nome", "Posto Fulano de Tal");
    await p.fill("#ubs-tel", "(27) 99876-5432");
    await p.click(".botoes-ubs button[value=guardar]");
    await p.click("a.ligar-ubs");
    ev = await eventos();
    const vazou = ev.filter((e) => /fulano|98765|5432/i.test(e));
    ok(ev.includes("minha-ubs/guardada") && ev.includes("ligar/minha-ubs") && vazou.length === 0,
      "Minha UBS: conta só o uso, sem nome nem telefone (" + ev.join(", ") + ")");
    await p.evaluate(() => localStorage.setItem("sus-minha-ubs", "null"));
    await p.goto(BASE + "palavras.html");
    await p.fill("#busca", "meu nome secreto");
    await p.waitForTimeout(300);
    ev = await eventos();
    ok(!ev.some((e) => /secreto/.test(e)), "a busca não é enviada para a contagem");
  }

  // 6. Links internos
  console.log("6. Links internos");
  const quebrados = [];
  for (const pg of PAGINAS.filter((x) => x !== "404.html")) {
    await p.goto(BASE + pg);
    const links = await p.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
    for (const h of links) {
      if (/^(https?:|tel:|mailto:|data:|blob:)/.test(h) || !h) continue;
      const [arq, ancora] = h.split("#");
      const destino = arq || pg;
      if (!fs.existsSync(path.join(SITE, destino))) { quebrados.push(pg + " → " + h); continue; }
      // âncoras de seção estática (não as das telas do Pra onde / teste / Conheça, que são do JavaScript)
      if (ancora && !/^(p-|r-|inicio$|mitos$|casos$|andar-)/.test(ancora)) {
        const html = fs.readFileSync(path.join(SITE, destino), "utf8");
        if (!html.includes('id="' + ancora + '"')) quebrados.push(pg + " → " + h);
      }
    }
  }
  ok(quebrados.length === 0, "nenhum link interno quebrado" + (quebrados.length ? ": " + [...new Set(quebrados)].join(", ") : ""));

  // 5. Largura no celular
  console.log("5. Largura no celular (iPhone)");
  const cel = await navegador.newContext({ ...devices["iPhone 13"] });
  const c = await cel.newPage();
  vigiar(c);
  const largura = devices["iPhone 13"].viewport.width;
  for (const pg of PAGINAS) {
    await c.goto(BASE + pg);
    await c.waitForTimeout(250);
    ok((await c.evaluate(() => innerWidth)) === largura, pg + " cabe na tela");
  }
  await c.goto(BASE + "pra-onde.html#inicio");
  await c.waitForTimeout(200);
  await c.click("a.botao.grande");
  await c.waitForTimeout(60);
  ok((await c.evaluate(() => innerWidth)) === largura, "troca de tela não alarga a página");

  // Android sem o aviso de instalar do navegador: aparece a dica pelo menu (Chrome e Internet Samsung)
  for (const [nome, ua, classe] of [
    ["Chrome", "Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36", ".dica-chrome"],
    ["Internet Samsung", "Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/26.0 Chrome/122.0 Mobile Safari/537.36", ".dica-samsung"]]) {
    const ctx = await navegador.newContext({ ...devices["Galaxy S9+"], userAgent: ua });
    const a = await ctx.newPage();
    vigiar(a);
    await a.goto(BASE);
    await a.waitForTimeout(2800);
    ok(await a.isVisible(".instalar " + classe), "Android (" + nome + "): mostra como pôr o site na tela pelo menu");
    await ctx.close();
  }

  // 2. Erros de JavaScript
  console.log("2. Erros de JavaScript");
  ok(erros.length === 0, "nenhum erro" + (erros.length ? ":\n    " + erros.join("\n    ") : ""));

  await navegador.close();
  srv.close();
  console.log(falhas ? "\n" + falhas + " teste(s) falharam." : "\nTodos os testes passaram.");
  process.exit(falhas ? 1 : 0);
})();
