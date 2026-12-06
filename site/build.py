#!/usr/bin/env python3
"""Gera o site a partir de conteudo/cartilha.md.

Uso (na raiz do repositório):
    python3 site/build.py

Gera:
    site/index.html     tela inicial (de site/template-inicio.html)
    site/cartilha.html  cartilha completa em texto (de site/template-cartilha.html)
    site/pra-onde.html  "Pra onde eu vou?" (de conteudo/pra-onde-eu-vou.md
                        e site/template-pra-onde.html)
    site/conheca.html   "Conheça o SUS" (seções 1 a 4 da cartilha
                        e site/template-conheca.html)
    site/teste.html     "Mito ou verdade" e "Você decide" (de conteudo/teste.md
                        e site/template-teste.html)
    site/direitos.html  "Seus direitos" (seção 7 da cartilha e site/template-direitos.html)
    site/sobre.html     "Sobre o projeto" (referências da seção 8 e site/template-sobre.html)

Não precisa instalar nada: usa só o Python padrão.
O texto da cartilha fica SEMPRE em conteudo/cartilha.md.
Visual: site/estilo.css. Interações: site/app.js.
Nos templates, {{secao:N}} vira o endereço da seção "## N. ..." da cartilha.
"""

import datetime
import html
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "conteudo" / "cartilha.md"
SITE = RAIZ / "site"
TEMPLATE_INICIO = SITE / "template-inicio.html"
TEMPLATE_CARTILHA = SITE / "template-cartilha.html"
ROTEIRO = RAIZ / "conteudo" / "pra-onde-eu-vou.md"
TEMPLATE_PRA_ONDE = SITE / "template-pra-onde.html"


# ---------- trechos dentro da linha ----------

def slug(texto):
    t = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    t = re.sub(r"[^a-zA-Z0-9]+", "-", t.lower()).strip("-")
    return t or "secao"


def fontes(m, ref=""):
    numeros = re.findall(r"\d+", m.group(1))
    links = ", ".join(f'<a href="{ref}#ref-{n}">{n}</a>' for n in numeros)
    return f'<span class="fonte">(Fonte: {links})</span>'


# Data mostrada em "Atualizado em" (preenchida em main).
ATUALIZADO = ""

# Página onde ficam as referências. Vazio = a mesma página (cartilha.html).
REF_ATUAL = ""


def inline(texto, ref=None):
    """ref: página das referências (None = REF_ATUAL)."""
    if ref is None:
        ref = REF_ATUAL
    t = html.escape(texto, quote=False)
    # aspas tipográficas: "postinho" vira “postinho”
    t = re.sub(r'(^|[\s(\[—–/])"', "\\1“", t)
    t = t.replace('"', "”")
    # links
    t = re.sub(r"(https?://[^\s<]+[^\s<.,;:)])", r'<a href="\1">\1</a>', t)
    # marcas para os autores
    t = re.sub(r"\[(REVISAR[^\]]*)\]", r'<mark class="revisar">\1</mark>', t)
    t = re.sub(r"\[TELEFONE LOCAL\]", r'<mark class="local">telefone local</mark>', t)
    # (Fonte: 1, 2) vira link para a referência
    t = re.sub(r"\(Fonte: ([\d,\s]+)\)", lambda m: fontes(m, ref), t)
    # negrito
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    # números de emergência viram botão de ligar
    t = re.sub(r"\b(ligue|Ligue|Ligar|ligar) (192|193|188|136)\b",
               r'\1 <a class="tel" href="tel:\2">\2</a>', t)
    # telefones locais, como (27) 3137-2764, viram link para ligar
    t = re.sub(r"\((\d{2})\) (\d{4,5})-(\d{4})\b",
               r'<a class="tel-local" href="tel:+55\1\2\3">(\1) \2-\3</a>', t)
    return t


# ---------- blocos ----------

RE_LISTA = re.compile(r"^(\s*)([-*]|\d+\.)\s+(.*)$")


def tipo_destino(linha):
    """Cor do 'cartão' em 'Pra onde eu vou?'."""
    if "192" in linha or "188" in linha:
        return "samu"
    if "UPA" in linha:
        return "upa"
    return "ubs"


def paragrafo(linhas):
    if any(l.startswith("→") for l in linhas):
        partes = []
        tipo = "ubs"
        for l in linhas:
            if l.startswith("→"):
                tipo = tipo_destino(l)
                partes.append(f'<p class="destino">{inline(l[1:].strip())}</p>')
            elif l.startswith("Por quê:"):
                partes.append(f'<p class="porque">{inline(l)}</p>')
            else:
                partes.append(f'<p class="pergunta">{inline(l)}</p>')
        return f'<div class="situacao {tipo}">' + "".join(partes) + "</div>"
    return "<p>" + "<br>\n".join(inline(l) for l in linhas) + "</p>"


def tabela(linhas):
    def celulas(l):
        return [c.strip() for c in l.strip().strip("|").split("|")]
    cab = celulas(linhas[0])
    corpo = [celulas(l) for l in linhas[2:]]
    h = ['<div class="tabela" tabindex="0" role="region" aria-label="Tabela (deslize para o lado para ver tudo)"><table>', "<thead><tr>"]
    h += [f'<th scope="col">{inline(c)}</th>' for c in cab]
    h.append("</tr></thead><tbody>")
    for linha in corpo:
        h.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in linha) + "</tr>")
    h.append("</tbody></table></div>")
    return "\n".join(h)


def lista(itens, ordenada, eh_ref):
    tag = "ol" if ordenada else "ul"
    attrs = ' class="referencias"' if eh_ref else ""
    h = [f"<{tag}{attrs}>"]
    for num, texto, subitens in itens:
        extra = ""
        if ordenada:
            extra = f' value="{num}"'
            if eh_ref:
                extra += f' id="ref-{num}"'
        sub = ""
        if subitens:
            sub = "<ul>" + "".join(f"<li>{inline(t)}</li>" for t in subitens) + "</ul>"
        h.append(f"<li{extra}>{inline(texto)}{sub}</li>")
    h.append(f"</{tag}>")
    return "\n".join(h)


def blocos(linhas, sumario, em_referencias=False):
    """Converte linhas de Markdown (o pedaço usado na cartilha) em HTML."""
    out = []
    i = 0
    n = len(linhas)
    secao_aberta = False
    while i < n:
        l = linhas[i]
        s = l.strip()
        if not s:
            i += 1
            continue
        # títulos
        m = re.match(r"^(#{1,4})\s+(.*)$", s)
        if m:
            nivel = len(m.group(1))
            texto = m.group(2)
            ident = slug(texto)
            if nivel == 2:
                if secao_aberta:
                    out.append("</section>")
                out.append(f'<section class="secao" id="{ident}">')
                secao_aberta = True
                sumario.append((ident, texto))
                em_referencias = "Refer" in texto
                out.append(f'<h2>{inline(texto)}</h2>')
            elif nivel == 1:
                out.append(f'<h1 id="{ident}">{inline(texto)}</h1>')
            elif out and out[-1].startswith("<h1"):
                # subtítulo logo abaixo do título principal: não pula nível de título
                out.append(f'<p class="subtitulo" id="{ident}">{inline(texto)}</p>')
            else:
                out.append(f'<h{nivel} id="{ident}">{inline(texto)}</h{nivel}>')
            i += 1
            continue
        # linha horizontal (separador entre seções: não precisa aparecer)
        if re.match(r"^-{3,}$", s):
            i += 1
            continue
        # citação / aviso
        if s.startswith(">"):
            bloco = []
            while i < n and linhas[i].strip().startswith(">"):
                bloco.append(re.sub(r"^\s*>\s?", "", linhas[i]))
                i += 1
            if "STATUS: RASCUNHO" in "".join(bloco[:1]):
                continue  # nota interna para os autores: fica só no .md (o site já mostra a faixa RASCUNHO)
            interno = blocos(bloco, [], em_referencias)
            out.append(f'<aside class="aviso" role="note">{interno}</aside>')
            continue
        # tabela
        if s.startswith("|") and i + 1 < n and re.match(r"^\|?[\s:-]+\|", linhas[i + 1].strip()):
            bloco = []
            while i < n and linhas[i].strip().startswith("|"):
                bloco.append(linhas[i])
                i += 1
            out.append(tabela(bloco))
            continue
        # listas (itens podem ter linha em branco entre eles)
        m = RE_LISTA.match(l)
        if m:
            ordenada = m.group(2)[0].isdigit()
            itens = []
            while i < n:
                m = RE_LISTA.match(linhas[i])
                if m and len(m.group(1)) >= 2 and itens and not m.group(2)[0].isdigit():
                    # subitem (linha com recuo de 2 espaços ou mais): vai para dentro do item anterior
                    itens[-1][2].append(m.group(3))
                    i += 1
                elif m and m.group(2)[0].isdigit() == ordenada:
                    num = m.group(2).rstrip(".") if ordenada else None
                    itens.append((num, m.group(3), []))
                    i += 1
                elif not linhas[i].strip():
                    j = i
                    while j < n and not linhas[j].strip():
                        j += 1
                    m2 = RE_LISTA.match(linhas[j]) if j < n else None
                    if m2 and m2.group(2)[0].isdigit() == ordenada:
                        i = j
                    else:
                        break
                else:
                    break
            out.append(lista(itens, ordenada, em_referencias and ordenada))
            continue
        # parágrafo: junta linhas até uma linha em branco ou outro bloco
        bloco = []
        while i < n:
            t = linhas[i].strip()
            if (not t or t.startswith(("#", ">", "|")) or RE_LISTA.match(linhas[i])
                    or re.match(r"^-{3,}$", t)):
                break
            bloco.append(t)
            i += 1
        out.append(paragrafo(bloco))
    if secao_aberta:
        out.append("</section>")
    return "\n".join(out)



# ---------- roteiro de "Pra onde eu vou?" ----------

PORTAS = {"samu", "upa", "ubs"}


def erro(msg):
    sys.exit(f"Erro em conteudo/pra-onde-eu-vou.md: {msg}")


def ler_roteiro(md):
    """Lê conteudo/pra-onde-eu-vou.md e devolve perguntas e resultados."""
    ref = "cartilha.html"
    parte = None
    perguntas, resultados = [], {}
    atual = None
    bloco = None
    for n, linha in enumerate(md.splitlines(), 1):
        s = linha.strip()
        if s.startswith(">") or not s:
            continue
        if s.startswith("## "):
            parte = "perguntas" if "Pergunta" in s else "resultados" if "Resultado" in s else None
            atual = bloco = None
            continue
        if parte is None or s.startswith("# "):
            continue
        if s.startswith("### "):
            nome = s[4:].strip()
            if not re.fullmatch(r"[a-z0-9-]+", nome):
                erro(f"linha {n}: o nome '{nome}' deve ter só letras minúsculas, números e hífen")
            if parte == "perguntas":
                atual = {"id": nome, "tipo": "normal", "pergunta": "", "curta": "", "itens": [], "fonte": "",
                         "sim": None, "nao": None}
                perguntas.append(atual)
            else:
                atual = {"porta": None, "titulo": "", "resumo": "", "botao": None, "blocos": []}
                resultados[nome] = atual
            bloco = None
            continue
        if atual is None:
            continue
        if parte == "resultados" and s.startswith("#### "):
            bloco = {"titulo": inline(s[5:].strip(), ref), "itens": [], "notas": []}
            atual["blocos"].append(bloco)
            continue
        m = re.match(r"^(Tipo|Pergunta|Curta|Fonte|Se sim|Se não|Porta|Título|Resumo|Botão|Rótulo|Placa|Mapa):\s*(.*)$", s)
        if m and bloco is None:
            campo, valor = m.group(1), m.group(2).strip()
            if campo == "Tipo":
                atual["tipo"] = valor
            elif campo == "Pergunta":
                atual["pergunta"] = inline(valor, ref)
            elif campo == "Curta":
                atual["curta"] = inline(valor, ref)
            elif campo == "Fonte":
                atual["fonte"] = inline(f"(Fonte: {valor})", ref)
            elif campo == "Se sim":
                atual["sim"] = valor
            elif campo == "Se não":
                atual["nao"] = valor
            elif campo == "Porta":
                if valor not in PORTAS:
                    erro(f"linha {n}: Porta deve ser samu, upa ou ubs (está '{valor}')")
                atual["porta"] = valor
            elif campo == "Título":
                atual["titulo"] = inline(valor, ref)
            elif campo == "Resumo":
                atual["resumo"] = inline(valor, ref)
            elif campo == "Botão":
                atual["botao"] = valor
            elif campo == "Rótulo":
                atual["rotulo"] = valor
            elif campo == "Placa":
                atual["placa"] = valor
            elif campo == "Mapa":
                atual["mapa"] = valor.lower() not in ("não", "nao")
            continue
        item = s[2:].strip() if s.startswith("- ") else None
        destino = bloco if bloco is not None else atual
        if item is not None:
            destino["itens"].append(inline(item, ref))
        elif bloco is not None:
            bloco["notas"].append(inline(s, ref))
        else:
            erro(f"linha {n}: não entendi '{s}'")

    if not perguntas:
        erro("não achei nenhuma pergunta")
    for p in perguntas:
        if not p["pergunta"]:
            erro(f"a pergunta '{p['id']}' está sem 'Pergunta:'")
        if p["sim"] is None and p["tipo"] == "alerta":
            p["sim"] = "samu"
        for alvo in (p["sim"], p["nao"]):
            if alvo is not None and alvo not in resultados:
                erro(f"a pergunta '{p['id']}' leva ao resultado '{alvo}', que não existe")
        if p["sim"] is None:
            erro(f"a pergunta '{p['id']}' está sem 'Se sim:'")
    if perguntas[-1]["nao"] is None:
        erro(f"a última pergunta ('{perguntas[-1]['id']}') precisa de 'Se não:'")
    for nome, r in resultados.items():
        if not r["porta"] or not r["titulo"]:
            erro(f"o resultado '{nome}' precisa de 'Porta:' e 'Título:'")
    return {"perguntas": perguntas, "resultados": resultados}



# ---------- "Conheça o SUS" (gerado das seções 1 a 4 da cartilha) ----------

def cartao_na_cartilha(pagina):
    """Depois da lista "Outros números úteis", um link para o cartão de bolso (só no site, não no impresso)."""
    m = re.search(r'(<h3 id="outros-numeros-uteis">.*?</ul>)', pagina, re.S)
    if not m:
        return pagina
    link = ('<p class="link-cartao-cartilha"><a href="cartao.html">Leve estes números na carteira: '
            '<strong>cartão de bolso para imprimir</strong></a></p>')
    return pagina[:m.end()] + link + pagina[m.end():]


def secoes_md(md):
    """Divide a cartilha em {número: (título, linhas)} pelos títulos '## N. ...'."""
    secoes, atual = {}, None
    for linha in md.splitlines():
        m = re.match(r"^##\s+(\d+)\.\s+(.*)$", linha.strip())
        if m:
            atual = m.group(1)
            secoes[atual] = (f"{m.group(1)}. {m.group(2)}", [])
        elif linha.strip().startswith("## "):
            atual = None
        elif atual:
            secoes[atual][1].append(linha)
    return secoes


def tabela_niveis(linhas):
    """Lê a tabela da seção 1: | Degrau | Nome | Onde fica | Para quê |."""
    linhas_tab = [l for l in linhas if l.strip().startswith("|")]
    if len(linhas_tab) < 5:
        sys.exit("Erro: a seção 1 da cartilha precisa da tabela com os três degraus")
    niveis = []
    for l in linhas_tab[2:5]:
        c = [x.strip() for x in l.strip().strip("|").split("|")]
        niveis.append({"degrau": c[0], "nome": c[1], "onde": c[2], "praque": c[3]})
    return niveis


# Ícones dos andares de "Conheça o SUS" (1: cuidado do dia a dia, 2: especialista, 3: hospital)
ICONES_ANDAR = {
    1: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M6.5 12h3l1.5-2.5 2 5 1.5-2.5h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    2: '<svg viewBox="0 0 24 24"><path d="M6 3v6a4 4 0 0 0 8 0V3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M10 13v2a5 5 0 0 0 10 0v-2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="20" cy="11" r="2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    3: '<svg viewBox="0 0 24 24"><path d="M3 6v13M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="11.5" r="2" fill="currentColor"/></svg>',
}


# ---------- Os 5 passos do encaminhamento, com desenho ----------
# A lista numerada logo depois do título "... encaminhamento" (seção 3) ganha um desenho em cada passo.
# O texto é o mesmo da cartilha. O app.js acende cada passo quando ele aparece na tela.
ICONES_PASSOS = [
    # 1. postinho
    '<path d="M6 21 L24 8 L42 21Z" fill="#00843F"/><rect x="10" y="19" width="28" height="21" rx="3" fill="#00A859"/>'
    '<rect x="20" y="27" width="8" height="13" rx="2" fill="#fff"/><rect x="13" y="24" width="5" height="5" rx="1" fill="#E2F6EA"/><rect x="30" y="24" width="5" height="5" rx="1" fill="#E2F6EA"/>',
    # 2. papel do encaminhamento
    '<rect x="12" y="6" width="24" height="34" rx="3" fill="#fff" stroke="#0055A5" stroke-width="2.5"/>'
    '<path d="M17 14h14M17 20h14M17 26h9" stroke="#0055A5" stroke-width="2.5" stroke-linecap="round"/>'
    '<path d="M27 33 l3 3 l6 -7" stroke="#00A859" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    # 3. fila da regulação: pessoas em fila, a mais grave na frente
    '<circle cx="10" cy="17" r="4.5" fill="#E63946"/><rect x="5.5" y="23" width="9" height="15" rx="4.5" fill="#E63946"/>'
    '<circle cx="24" cy="17" r="4.5" fill="#0055A5"/><rect x="19.5" y="23" width="9" height="15" rx="4.5" fill="#0055A5"/>'
    '<circle cx="38" cy="17" r="4.5" fill="#0055A5" opacity=".6"/><rect x="33.5" y="23" width="9" height="15" rx="4.5" fill="#0055A5" opacity=".6"/>'
    '<path d="M4 8 h40" stroke="#8a6a00" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 5"/>',
    # 4. aviso da data: calendário com sino
    '<rect x="7" y="10" width="28" height="28" rx="4" fill="#fff" stroke="#0055A5" stroke-width="2.5"/><rect x="7" y="10" width="28" height="8" rx="3" fill="#0055A5"/>'
    '<path d="M14 6v7M28 6v7" stroke="#0055A5" stroke-width="2.5" stroke-linecap="round"/><rect x="13" y="23" width="6" height="5" rx="1" fill="#FFD43B"/>'
    '<circle cx="36" cy="34" r="8" fill="#FFD43B"/><path d="M32.5 36.5h7M33.5 36.5v-3a2.5 2.5 0 0 1 5 0v3M35 39h2" stroke="#1a1a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    # 5. volta ao postinho
    '<path d="M14 21 L28 11 L42 21Z" fill="#00843F"/><rect x="17" y="20" width="22" height="18" rx="3" fill="#00A859"/><rect x="25" y="27" width="6" height="11" rx="1.5" fill="#fff"/>'
    '<path d="M12 40 C4 40 4 28 10 26" stroke="#0055A5" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M6 24 l5 1.5 l-2 4.5" stroke="#0055A5" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
]


def passos_encaminhamento(pagina):
    m = re.search(r'(<h3[^>]*>[^<]*encaminhamento</h3>(?:(?!<h[23]).)*?)<ol>(.*?)</ol>', pagina, re.S)
    if not m:
        print("Atenção: não achei a lista de passos do encaminhamento (seção 3) para desenhar.")
        return pagina
    itens = re.findall(r"<li([^>]*)>(.*?)</li>", m.group(2), re.S)
    if len(itens) != len(ICONES_PASSOS):
        print(f"Atenção: o encaminhamento tem {len(itens)} passos e há {len(ICONES_PASSOS)} desenhos. Os desenhos ficaram de fora.")
        return pagina
    lis = "".join(
        f'<li{attrs}><span class="passo-ico" aria-hidden="true"><svg viewBox="0 0 48 48">{ico}</svg></span>'
        f'<div class="passo-texto">{texto}</div></li>'
        for (attrs, texto), ico in zip(itens, ICONES_PASSOS))
    return pagina[:m.start()] + m.group(1) + f'<ol class="passos-encaminhamento">{lis}</ol>' + pagina[m.end():]


def gerar_conheca(md, sumario):
    global REF_ATUAL
    REF_ATUAL = "cartilha.html"
    try:
        secoes = secoes_md(md)
        for n in "1234":
            if n not in secoes:
                sys.exit(f"Erro: 'Conheça o SUS' precisa da seção '## {n}. ...' na cartilha")
        niveis = tabela_niveis(secoes["1"][1])

        # introdução: seção 1 até "### Como o SUS se organiza"
        linhas1 = secoes["1"][1]
        corte = next((i for i, l in enumerate(linhas1) if l.strip().startswith("### Como")), len(linhas1))
        intro = blocos(linhas1[:corte], [])
        urg = next((l.strip() for l in linhas1 if "urgência" in l and "emergência" in l), "")
        urg = re.sub(r"^Além disso,\s*(\w)", lambda m: m.group(1).upper(), urg)
        urgencia = f"<p>{inline(urg)}</p>" if urg else ""

        andares, paineis = [], []
        for i, nv in enumerate(niveis, 1):
            titulo, linhas = secoes[str(i + 1)]
            corpo = blocos(linhas, [])
            ancora = next((ident for ident, t in sumario if t.startswith(f"{i + 1}.")), "")
            andares.append(
                f'<a class="andar andar-{i}" href="#andar-{i}" aria-haspopup="dialog">'
                f'<span class="ico-andar" aria-hidden="true">{ICONES_ANDAR[i]}</span>'
                f'<span class="andar-num">{html.escape(nv["degrau"])} andar</span>'
                f'<strong>{inline(nv["nome"])}</strong>'
                f'<span class="andar-onde">{inline(nv["onde"])}</span>'
                f'<span class="ver-andar" aria-hidden="true">Ver o que faz ›</span>'
                f'<span class="janelas" aria-hidden="true"><i></i><i></i><i></i></span></a>')
            paineis.append(
                f'<dialog class="painel andar-{i}" id="painel-{i}" aria-labelledby="titulo-painel-{i}">'
                f'<div class="painel-topo"><span class="andar-num">{html.escape(nv["degrau"])} andar · {inline(nv["praque"])}</span>'
                f'<h2 id="titulo-painel-{i}">{inline(titulo.split(". ", 1)[1])}</h2>'
                f'<button class="fechar" type="button" aria-label="Fechar">×</button></div>'
                f'<div class="painel-corpo leitura">{corpo}'
                f'<a class="botao-texto" href="cartilha.html#{ancora}">Ler esta parte na cartilha</a></div>'
                f'</dialog>')
        andares.reverse()  # o 3º andar fica em cima

        # "Os três serviços" da seção 5 (SAMU, UPA, pronto-socorro): um cartão que abre para cada um.
        # A porta da UPA na tela inicial leva a #servico-upa.
        servicos = []
        if "5" in secoes:
            l5 = secoes["5"][1]
            ini = next((i for i, l in enumerate(l5) if l.strip().startswith("### Os três serviços")), None)
            if ini is not None:
                fim = next((i for i in range(ini + 1, len(l5)) if l5[i].strip().startswith("### ")), len(l5))
                nome, itens = None, []
                def fechar_servico():
                    if nome:
                        chave = "samu" if "SAMU" in nome else "upa" if "UPA" in nome else "ps"
                        servicos.append(
                            f'<details class="servico servico-{chave}" id="servico-{chave}">'
                            f'<summary>{inline(nome)}</summary><div class="servico-corpo">{blocos(itens, [])}</div></details>')
                for l in l5[ini + 1:fim]:
                    m = re.match(r"^\*\*(.+)\*\*\s*$", l.strip())
                    if m:
                        fechar_servico()
                        nome, itens = m.group(1), []
                    elif nome:
                        itens.append(l)
                fechar_servico()
        servicos_html = (f'<div class="tres-servicos">{"".join(servicos)}</div>'
                         '<p class="servicos-mais"><a href="cartilha.html#5-urgencia-e-emergencia">Ler mais na cartilha</a></p>') if servicos else ""
        return {"intro": intro, "urgencia": urgencia, "servicos": servicos_html,
                "andares": "\n".join(andares), "paineis": "\n".join(paineis)}
    finally:
        REF_ATUAL = ""



# ---------- "Seus direitos" (seção 7 da cartilha) e "Sobre" (seção 8) ----------

# "Seus direitos": os direitos da seção 7 em 4 grupos, cada um com ícone. O texto não muda.
# Cada direito vai para o 1º grupo que tiver uma das palavras no título (em minúsculas).
GRUPOS_DIREITOS = [
    ("Atendimento",
     '<circle cx="16" cy="16" r="15" fill="#E2F6EA"/><path d="M8 13 L16 7 L24 13Z" fill="#00843F"/><rect x="10" y="12" width="12" height="11" rx="2" fill="#00A859"/><path d="M15 15h2v2h2v2h-2v2h-2v-2h-2v-2h2z" fill="#fff"/>',
     ["acolhido", "urgência", "acompanhante", "segunda opinião"]),
    ("Respeito",
     '<circle cx="16" cy="16" r="15" fill="#FDE3E5"/><path d="M16 25s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 24 14c0 6-8 11-8 11z" fill="#E63946"/>',
     ["respeito", "nome", "sigilo"]),
    ("Informação",
     '<circle cx="16" cy="16" r="15" fill="#e3effa"/><circle cx="16" cy="9.5" r="2.4" fill="#0055A5"/><rect x="14" y="13.5" width="4" height="11" rx="2" fill="#0055A5"/>',
     ["entender", "recusar", "prontuário"]),
    ("Remédios e documentos",
     '<circle cx="16" cy="16" r="15" fill="#FFF3C4"/><rect x="9" y="7" width="14" height="18" rx="2" fill="#fff" stroke="#8a6a00" stroke-width="1.8"/><path d="M12 12h8M12 16h8M12 20h5" stroke="#8a6a00" stroke-width="1.8" stroke-linecap="round"/>',
     ["receita", "remédio", "laudo"]),
]


def gerar_direitos(md):
    global REF_ATUAL
    REF_ATUAL = "cartilha.html"
    try:
        secoes = secoes_md(md)
        if "7" not in secoes:
            sys.exit("Erro: 'Seus direitos' precisa da seção '## 7. ...' na cartilha")
        linhas = secoes["7"][1]

        def achar(trecho):
            for i, l in enumerate(linhas):
                if trecho in l:
                    return i
            sys.exit(f"Erro: a seção 7 da cartilha precisa da linha com '{trecho}'")

        i_dir, i_dev, i_rec = achar("tem direito a"), achar("tem deveres"), achar("### Como reclamar")
        intro = blocos(linhas[:i_dir], [])

        def itens(trecho):
            return [l.strip()[2:] for l in trecho if l.strip().startswith("- ")]

        grupos = {g[0]: [] for g in GRUPOS_DIREITOS}
        for t in itens(linhas[i_dir:i_dev]):
            m = re.match(r"^\*\*(.+?)\*\*[,.:]?\s*(.*)$", t)
            if m:
                titulo, resto = m.group(1).rstrip(".:"), m.group(2)
            else:
                titulo, resto = t, ""
            if resto:
                resto = resto[0].upper() + resto[1:]
            if resto:
                cartao = ('<li class="direito"><details><summary><span class="marca-ok" aria-hidden="true"></span>'
                          f'<strong>{inline(titulo)}</strong></summary><p>{inline(resto)}</p></details></li>')
            else:
                cartao = ('<li class="direito"><div class="sem-mais"><span class="marca-ok" aria-hidden="true"></span>'
                          f'<strong>{inline(titulo)}</strong></div></li>')
            nome = next((g[0] for g in GRUPOS_DIREITOS if any(c in titulo.lower() for c in g[2])), GRUPOS_DIREITOS[-1][0])
            if not any(c in titulo.lower() for g in GRUPOS_DIREITOS for c in g[2]):
                print(f"Atenção: o direito '{titulo}' não tem grupo em GRUPOS_DIREITOS (build.py). Foi para '{nome}'.")
            grupos[nome].append(cartao)
        cartoes = []
        for nome, icone, _ in GRUPOS_DIREITOS:
            if not grupos[nome]:
                continue
            ident = "grupo-" + re.sub(r"[^a-z]+", "-", unicodedata.normalize("NFD", nome.lower()).encode("ascii", "ignore").decode()).strip("-")
            cartoes.append(
                f'<section class="grupo-direitos" aria-labelledby="{ident}">'
                f'<h3 id="{ident}"><span class="ico-grupo" aria-hidden="true"><svg viewBox="0 0 32 32">{icone}</svg></span>'
                f'{html.escape(nome)}</h3><ul class="lista-direitos">' + "".join(grupos[nome]) + "</ul></section>")
        deveres = "".join(f"<li>{inline(t)}</li>" for t in itens(linhas[i_dev:i_rec]))
        reclamar = blocos(linhas[i_rec + 1:], [])
        return {"intro": intro, "direitos": "\n".join(cartoes),
                "deveres": deveres, "reclamar": reclamar,
                "fonte": inline("(Fonte: 8)")}
    finally:
        REF_ATUAL = ""


def gerar_cartao(md):
    """Cartão de bolso: os números em negrito de "Outros números úteis" (seção 5 da cartilha)."""
    secoes = secoes_md(md)
    linhas = secoes.get("5", ("", []))[1]
    ini = next((i for i, l in enumerate(linhas) if l.strip().startswith("### Outros números")), None)
    if ini is None:
        sys.exit("Erro: o cartão de bolso precisa do título '### Outros números úteis' na seção 5 da cartilha")
    itens = []
    for l in linhas[ini + 1:]:
        l = l.strip()
        if l.startswith("#"):
            break
        m = re.match(r"^- \*\*(.+?):\s*([\d ]+?)\.?\*\*", l)
        if m:
            nome = m.group(1).split(" (")[0]
            numero = m.group(2).strip()
            itens.append(f'            <li><span class="nome-num">{html.escape(nome)}</span><strong>{numero}</strong></li>')
    if not itens:
        sys.exit("Erro: não achei números em 'Outros números úteis' para o cartão de bolso")
    return "\n".join(itens)


def gerar_referencias(md):
    secoes = secoes_md(md)
    if "8" not in secoes:
        sys.exit("Erro: 'Sobre' precisa da seção '## 8. Referências' na cartilha")
    # em_referencias=True: a lista numerada ganha os ids ref-N
    return blocos(secoes["8"][1], [], em_referencias=True)


# ---------- "Teste seus conhecimentos" ----------

def ler_teste(md):
    """Lê conteudo/teste.md: 'Mito ou verdade' e 'Você decide'."""
    ref = "cartilha.html"
    def falha(msg):
        sys.exit(f"Erro em conteudo/teste.md: {msg}")
    parte, atual = None, None
    mitos, casos = [], []
    for n, linha in enumerate(md.splitlines(), 1):
        s = linha.strip()
        if not s or s.startswith(">") or s.startswith("# "):
            continue
        if s.startswith("## "):
            parte = "mitos" if "Mito" in s else "casos" if "decide" in s else None
            atual = None
            continue
        if parte is None:
            continue
        if s.startswith("### "):
            atual = {"id": s[4:].strip()}
            (mitos if parte == "mitos" else casos).append(atual)
            continue
        m = re.match(r"^(Frase|Situação|Resposta|Explicação):\s*(.*)$", s)
        if not m or atual is None:
            falha(f"linha {n}: não entendi '{s}'")
        campo, valor = m.group(1), m.group(2).strip()
        if campo == "Resposta":
            atual["resposta"] = valor.lower()
        else:
            atual[{"Frase": "texto", "Situação": "texto", "Explicação": "explicacao"}[campo]] = inline(valor, ref)
    for item in mitos:
        if item.get("resposta") not in ("mito", "verdade"):
            falha(f"'{item['id']}': Resposta deve ser Mito ou Verdade")
    for item in casos:
        if item.get("resposta") not in ("ubs", "upa", "samu"):
            falha(f"'{item['id']}': Resposta deve ser ubs, upa ou samu")
    for item in mitos + casos:
        if "texto" not in item or "explicacao" not in item:
            falha(f"'{item['id']}' está sem frase/situação ou sem explicação")
    if not mitos or not casos:
        falha("precisa ter itens em 'Mito ou verdade' e em 'Você decide'")
    return {"mitos": mitos, "casos": casos}



# ---------- Contatos locais (conteudo/contatos.md) ----------

def ler_contatos():
    arq = RAIZ / "conteudo" / "contatos.md"
    contatos, atual = {}, None
    if not arq.exists():
        return contatos
    for linha in arq.read_text(encoding="utf-8").splitlines():
        s = linha.strip()
        if s.startswith("### "):
            atual = s[4:].strip()
        elif atual and s.startswith("Contato:"):
            contatos[atual] = s[len("Contato:"):].strip()
    return contatos


def aplicar_contatos(texto, nome, contatos):
    """Troca {{contato:chave}} pelo contato de conteudo/contatos.md (menos nas notas '>')."""
    linhas = []
    for n, linha in enumerate(texto.splitlines(), 1):
        if not linha.lstrip().startswith(">"):
            def troca(m):
                chave = m.group(1)
                if chave not in contatos:
                    sys.exit(f"Erro em conteudo/{nome}, linha {n}: o contato '{chave}' não existe em conteudo/contatos.md")
                return contatos[chave]
            linha = re.sub(r"\{\{contato:([\w-]+)\}\}", troca, linha)
        linhas.append(linha)
    return "\n".join(linhas) + ("\n" if texto.endswith("\n") else "")


MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
         "agosto", "setembro", "outubro", "novembro", "dezembro"]


def data_atualizacao():
    """Data do último commit (no GitHub, a da publicação). Sem git, a data de hoje."""
    try:
        iso = subprocess.run(["git", "log", "-1", "--format=%cs"], cwd=RAIZ,
                             capture_output=True, text=True, check=True).stdout.strip()
        d = datetime.date.fromisoformat(iso)
    except Exception:
        d = datetime.date.today()
    return f"{d.day} de {MESES[d.month - 1]} de {d.year}"


# ---------- PDF para imprimir ----------

PDF_IMPRESSO = RAIZ / "impresso" / "pdf" / "cartilha-A5.pdf"
FONTES_DO_PDF = ["conteudo", "impresso/template-cartilha.html", "impresso/impresso.css", "impresso/build_impresso.py"]


def _git(*args):
    return subprocess.run(["git", *args], cwd=RAIZ, capture_output=True, text=True, check=True).stdout.strip()


def pdf_desatualizado():
    """True se o texto (conteudo/ ou o layout do impresso) mudou depois do último PDF gerado."""
    try:
        texto_mexido = _git("status", "--porcelain", "--", *FONTES_DO_PDF)
        pdf_mexido = _git("status", "--porcelain", "--", str(PDF_IMPRESSO.relative_to(RAIZ)))
        if pdf_mexido:
            return False  # o PDF acabou de ser gerado de novo
        if texto_mexido:
            return True
        t_texto = int(_git("log", "-1", "--format=%ct", "--", *FONTES_DO_PDF) or 0)
        t_pdf = int(_git("log", "-1", "--format=%ct", "--", str(PDF_IMPRESSO.relative_to(RAIZ))) or 0)
        return t_texto > t_pdf
    except Exception:
        return False


def copiar_pdf():
    """O site oferece o livreto para baixar: copia o PDF do impresso para site/ (fora do git)."""
    if PDF_IMPRESSO.exists():
        (SITE / "cartilha-para-imprimir.pdf").write_bytes(PDF_IMPRESSO.read_bytes())
    else:
        print("Atenção: falta impresso/pdf/cartilha-A5.pdf (o link 'Baixar para imprimir' vai quebrar).")
    if pdf_desatualizado():
        print("Atenção: o texto mudou depois do último PDF. Gere de novo: python3 impresso/build_impresso.py && node impresso/gerar-pdf.js")


# ---------- Aviso de palavras difíceis (conteudo/PALAVRAS_DIFICEIS.md) ----------

def avisar_palavras(textos):
    """Mostra onde aparecem as palavras da lista. Não impede gerar o site."""
    lista = RAIZ / "conteudo" / "PALAVRAS_DIFICEIS.md"
    if not lista.exists():
        return
    palavras = []
    for linha in lista.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^-\s+([^:]+):\s*(.*)$", linha.strip())
        if m:
            palavras.append((m.group(1).strip(), m.group(2).strip()))
    achados = []
    for nome, texto in textos:
        for n, linha in enumerate(texto.splitlines(), 1):
            if re.match(r"^##\s+\d+\.\s+Refer", linha.strip()):
                break  # as referências não contam
            if linha.lstrip().startswith(">"):
                continue  # notas para os autores
            limpa = re.sub(r"\[[^\]]*\]", "", linha)
            for palavra, sugestao in palavras:
                if re.search(r"(?<![\wÀ-ÿ])" + re.escape(palavra), limpa, re.IGNORECASE):
                    achados.append(f"  {nome}, linha {n}: \"{palavra}\" (sugestão: {sugestao})")
    if achados:
        print(f"Palavras difíceis ({len(achados)}), ver conteudo/PALAVRAS_DIFICEIS.md:")
        print("\n".join(achados))


# ---------- Palavras tocáveis: a palavra difícil abre um balão com a explicação ----------

PALAVRAS = []  # preenchida por gerar_palavras: [{"id", "nomes", "texto"}]
NAO_MARCAR = {"SUS"}  # aparece em todo lugar; marcar só atrapalharia a leitura
PULAR_TAGS = {"a", "h1", "h2", "h3", "h4", "h5", "h6", "button", "script", "style", "svg", "title", "summary", "label", "strong"}


def _regex_palavras():
    nomes = []
    for p in PALAVRAS:
        for n in p["nomes"]:
            if n not in NAO_MARCAR:
                nomes.append((n, p["id"]))
    nomes.sort(key=lambda x: -len(x[0]))
    por_nome = {n.lower(): i for n, i in nomes}
    padrao = re.compile(r"(?<![\w-])(" + "|".join(re.escape(n) for n, _ in nomes) + r")(?![\w-])", re.I)
    return padrao, por_nome


def marcar_texto(texto, usados):
    """Marca a 1ª vez que cada palavra aparece (o conjunto 'usados' guarda as já marcadas)."""
    if not PALAVRAS:
        return texto
    padrao, por_nome = _regex_palavras()

    def troca(m):
        ident = por_nome[m.group(1).lower()]
        if ident in usados:
            return m.group(0)
        usados.add(ident)
        return f'<a class="termo" href="palavras.html#{ident}" data-palavra="{ident}">{m.group(1)}</a>'

    partes = re.split(r"(<[^>]+>)", texto)
    pilha = []
    for k, parte in enumerate(partes):
        if parte.startswith("<"):
            m = re.match(r"<(/?)([a-zA-Z0-9]+)", parte)
            if m and m.group(2).lower() in PULAR_TAGS and not parte.endswith("/>"):
                if m.group(1):
                    if pilha:
                        pilha.pop()
                else:
                    pilha.append(m.group(2).lower())
            continue
        if not pilha and parte.strip():
            partes[k] = padrao.sub(troca, parte)
    return "".join(partes)


def marcar_pagina(pagina, usadas_na_pagina):
    """Marca as palavras dentro de <main>. Recomeça a cada seção ou painel. Pula as Referências."""
    ini, fim = pagina.find("<main"), pagina.find("</main>")
    if ini < 0 or fim < 0:
        return pagina
    miolo = pagina[ini:fim]
    pedacos = re.split(r"(?=<section|<dialog)", miolo)
    for k, ped in enumerate(pedacos):
        if re.match(r'<section[^>]*id="[^"]*referencias', ped):
            continue
        usados = set()
        pedacos[k] = marcar_texto(ped, usados)
        usadas_na_pagina |= usados
    return pagina[:ini] + "".join(pedacos) + pagina[fim:]


def ler_teste_avc(md):
    """Teste rápido do AVC (seção 5 da cartilha), para a versão interativa do "Pra onde eu vou?".
    Usa só o texto da cartilha: a lista dos 3 passos, a frase seguinte e a marca [REVISAR] logo depois."""
    linhas = secoes_md(md).get("5", ("", []))[1]
    ini = next((i for i, l in enumerate(linhas) if "Teste rápido do AVC" in l), None)
    if ini is None:
        print("Atenção: não achei o 'Teste rápido do AVC' na seção 5. O teste interativo ficou de fora.")
        return None
    passos, depois = [], []
    for l in linhas[ini + 1:]:
        t = l.strip()
        m = re.match(r"^\d+\.\s+\*\*(.+?)\*\*\s*(.*)$", t)
        if m:
            passos.append({"acao": inline(m.group(1).rstrip(".")), "pergunta": inline(m.group(2))})
        elif t and passos:
            depois.append(t)
            if len(depois) == 2 or t.startswith("#"):
                break
    if len(passos) < 2 or not depois:
        print("Atenção: o 'Teste rápido do AVC' mudou de formato. O teste interativo ficou de fora.")
        return None
    pede = re.sub(r"^\*\*Teste rápido do AVC\.\*\*\s*", "", linhas[ini].strip())
    revisar = depois[1] if len(depois) > 1 and depois[1].startswith("[REVISAR") else ""
    return {"pede": inline(pede), "passos": passos, "fim": inline(depois[0]), "revisar": inline(revisar) if revisar else ""}


def marcar_roteiro(roteiro):
    """Pra onde eu vou?: marca as palavras em cada pergunta e em cada resultado (o texto vai em JSON)."""
    todas = set()
    for p in roteiro["perguntas"]:
        usados = set()
        p["itens"] = [marcar_texto(t, usados) for t in p["itens"]]
        todas |= usados
    for r in roteiro["resultados"].values():
        usados = set()
        r["resumo"] = marcar_texto(r["resumo"], usados)
        for b in r["blocos"]:
            b["itens"] = [marcar_texto(t, usados) for t in b["itens"]]
            b["notas"] = [marcar_texto(t, usados) for t in b["notas"]]
        todas |= usados
    return todas


def dados_palavras(usadas):
    """JSON com a explicação só das palavras marcadas na página (lido pelo app.js)."""
    dados = {p["id"]: {"nome": p["nomes"][0], "texto": p["texto"]} for p in PALAVRAS if p["id"] in usadas}
    return ('<script type="application/json" id="palavras-dados">' +
            json.dumps(dados, ensure_ascii=False).replace("</", "<\\/") + "</script>\n")


def com_palavras(pagina, extra=frozenset()):
    usadas = set(extra)
    pagina = marcar_pagina(pagina, usadas)
    if not usadas:
        return pagina
    return pagina.replace("</body>", dados_palavras(usadas) + "</body>", 1)


def gerar_palavras(md):
    """Palavras do SUS (conteudo/palavras.md): um cartão por palavra, com link para a seção da cartilha."""
    global REF_ATUAL
    REF_ATUAL = "cartilha.html"
    itens, atual = [], None
    for n, linha in enumerate(md.splitlines(), 1):
        l = linha.strip()
        if l.startswith(">") or not l or l.startswith("# "):
            continue
        if l.startswith("### "):
            nomes = [x.strip() for x in l[4:].split("|")]
            atual = {"nomes": nomes, "texto": [], "secao": None, "busca": "", "linha": n}
            itens.append(atual)
        elif atual is None:
            continue
        elif l.startswith("Seção:"):
            atual["secao"] = l.split(":", 1)[1].strip()
        elif l.startswith("Busca:"):
            atual["busca"] = l.split(":", 1)[1].strip()
        else:
            atual["texto"].append(l)
    html_itens = []
    for it in itens:
        if not it["texto"] or not it["secao"]:
            sys.exit(f"Erro em palavras.md, linha {it['linha']}: a palavra '{it['nomes'][0]}' precisa de explicação e da linha 'Seção: N'")
        nome = it["nomes"][0]
        ident = "palavra-" + re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFD", nome.lower()).encode("ascii", "ignore").decode()).strip("-")
        outros = ""
        if len(it["nomes"]) > 1:
            outros = '<span class="outros-nomes">Também chamado: ' + ", ".join(html.escape(x) for x in it["nomes"][1:]) + "</span>"
        busca = html.escape(" ".join(it["nomes"]) + " " + it["busca"], quote=True)
        PALAVRAS.append({"id": ident, "nomes": it["nomes"], "texto": inline(" ".join(it["texto"]))})
        html_itens.append(
            f'      <li class="palavra" id="{ident}" data-busca="{busca}">'
            f"<h3>{html.escape(nome)}</h3>{outros}"
            f"<p>{inline(' '.join(it['texto']))}</p>"
            f'<a class="ler-cartilha" href="cartilha.html#{{{{secao:{it["secao"]}}}}}">Ler na cartilha ›</a></li>'
        )
    return "\n".join(html_itens), len(itens)


def trocar_secoes(pagina, sumario):
    """Troca {{secao:N}} pelo id da seção cujo título começa com "N."."""
    ids = {}
    for ident, texto in sumario:
        m = re.match(r"(\d+)\.", texto)
        if m:
            ids[m.group(1)] = ident

    def troca(m):
        n = m.group(1)
        if n not in ids:
            sys.exit(f"Erro: o template pede a seção {n}, mas a cartilha não tem '## {n}. ...'")
        return ids[n]

    pagina = pagina.replace("{{atualizado}}", ATUALIZADO)
    return re.sub(r"\{\{secao:(\d+)\}\}", troca, pagina)


# Endereço do site publicado. Usado na prévia do link (WhatsApp, redes sociais),
# que precisa de endereço completo para achar a imagem.
SITE_URL = "https://gostodebanana306-ctrl.github.io/desmistificando-o-sus/"
PAGINAS = ["index", "cartilha", "pra-onde", "conheca", "teste", "direitos", "sobre", "palavras", "cartao"]


def meta_compartilhar(nome):
    """Coloca na página as marcas da prévia do link (Open Graph), com o título e a descrição dela."""
    arquivo = SITE / f"{nome}.html"
    pagina = arquivo.read_text(encoding="utf-8")
    titulo = re.search(r"<title>(.*?)</title>", pagina).group(1)
    descricao = re.search(r'<meta name="description" content="(.*?)">', pagina).group(1)
    url = SITE_URL + ("" if nome == "index" else f"{nome}.html")
    marcas = "\n".join([
        '<meta property="og:type" content="website">',
        '<meta property="og:locale" content="pt_BR">',
        '<meta property="og:site_name" content="Desmistificando o SUS">',
        f'<meta property="og:title" content="{titulo}">',
        f'<meta property="og:description" content="{descricao}">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{SITE_URL}compartilhar.jpg">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="Desmistificando o SUS: por qual porta entrar? Postinho, UPA, hospital ou SAMU 192.">',
        '<meta name="twitter:card" content="summary_large_image">',
    ])
    pagina = pagina.replace('<meta name="robots"', marcas + '\n<meta name="robots"', 1)
    arquivo.write_text(pagina, encoding="utf-8")


def main():
    contatos = ler_contatos()
    global ATUALIZADO
    ATUALIZADO = data_atualizacao()
    md = aplicar_contatos(ORIGEM.read_text(encoding="utf-8"), "cartilha.md", contatos)
    sumario = []
    corpo = blocos(md.splitlines(), sumario)

    palavras_md = (RAIZ / "conteudo" / "palavras.md").read_text(encoding="utf-8")
    lista_palavras, total_palavras = gerar_palavras(palavras_md)
    pagina = (SITE / "template-palavras.html").read_text(encoding="utf-8").replace("{{palavras}}", lista_palavras)
    (SITE / "palavras.html").write_text(trocar_secoes(pagina, sumario), encoding="utf-8")

    itens = "\n".join(f'<li><a href="#{i}">{inline(t)}</a></li>' for i, t in sumario)
    cartilha = TEMPLATE_CARTILHA.read_text(encoding="utf-8")
    cartilha = cartilha.replace("{{sumario}}", itens).replace("{{conteudo}}", corpo)
    cartilha = cartao_na_cartilha(cartilha)
    (SITE / "cartilha.html").write_text(trocar_secoes(com_palavras(passos_encaminhamento(cartilha)), sumario), encoding="utf-8")

    roteiro_md = aplicar_contatos(ROTEIRO.read_text(encoding="utf-8"), "pra-onde-eu-vou.md", contatos)
    roteiro = ler_roteiro(roteiro_md)
    roteiro["testeAvc"] = ler_teste_avc(md)
    usadas_roteiro = marcar_roteiro(roteiro)
    dados = json.dumps(roteiro, ensure_ascii=False).replace("</", "<\\/")
    pra_onde = TEMPLATE_PRA_ONDE.read_text(encoding="utf-8").replace("{{roteiro}}", dados)
    (SITE / "pra-onde.html").write_text(trocar_secoes(com_palavras(pra_onde, usadas_roteiro), sumario), encoding="utf-8")

    partes = gerar_conheca(md, sumario)
    conheca = (SITE / "template-conheca.html").read_text(encoding="utf-8")
    for chave, valor in partes.items():
        conheca = conheca.replace("{{" + chave + "}}", valor)
    (SITE / "conheca.html").write_text(trocar_secoes(com_palavras(passos_encaminhamento(conheca)), sumario), encoding="utf-8")

    teste_md = aplicar_contatos((RAIZ / "conteudo" / "teste.md").read_text(encoding="utf-8"), "teste.md", contatos)
    dados_teste = json.dumps(ler_teste(teste_md), ensure_ascii=False).replace("</", "<\\/")
    teste = (SITE / "template-teste.html").read_text(encoding="utf-8").replace("{{teste}}", dados_teste)
    (SITE / "teste.html").write_text(trocar_secoes(teste, sumario), encoding="utf-8")

    versao = re.search(r'CACHE = "sus-v(\d+)"', (SITE / "sw.js").read_text(encoding="utf-8"))
    for nome, partes in (("direitos", gerar_direitos(md)),
                         ("sobre", {"referencias": gerar_referencias(md), "versao": versao.group(1) if versao else "?"})):
        pagina = (SITE / f"template-{nome}.html").read_text(encoding="utf-8")
        for chave, valor in partes.items():
            pagina = pagina.replace("{{" + chave + "}}", valor)
        if nome == "direitos":
            pagina = com_palavras(pagina)
        (SITE / f"{nome}.html").write_text(trocar_secoes(pagina, sumario), encoding="utf-8")

    cartao = (SITE / "template-cartao.html").read_text(encoding="utf-8").replace("{{numeros}}", gerar_cartao(md))
    qr = (RAIZ / "impresso" / "qr-site.svg").read_text(encoding="utf-8").strip()
    cartao = cartao.replace("{{qr}}", qr.replace("<svg ", '<svg class="qr-cartao" role="img" aria-label="QR code com o endereço do site" ', 1))
    cartao = cartao.replace("{{rascunho}}", " <span class=\"rascunho-cartao\">Rascunho: falta a revisão dos autores.</span>" if "RASCUNHO" in md else "")
    (SITE / "cartao.html").write_text(trocar_secoes(cartao, sumario), encoding="utf-8")

    inicio = TEMPLATE_INICIO.read_text(encoding="utf-8")
    (SITE / "index.html").write_text(trocar_secoes(inicio, sumario), encoding="utf-8")

    for nome in PAGINAS:
        meta_compartilhar(nome)

    # Página de endereço errado (404). O GitHub Pages a mostra em qualquer pasta, então os links usam a base do site.
    base = "/" + SITE_URL.split("://", 1)[1].split("/", 1)[1]
    nao_achou = (SITE / "template-404.html").read_text(encoding="utf-8").replace("{{base}}", base)
    (SITE / "404.html").write_text(trocar_secoes(nao_achou, sumario), encoding="utf-8")

    copiar_pdf()

    todos = md + roteiro_md + teste_md + palavras_md
    revisar = len(re.findall(r"\[REVISAR", todos))
    local = todos.count("[TELEFONE LOCAL]")
    print("Gerado: site/index.html, cartilha.html, pra-onde.html, conheca.html, teste.html, direitos.html, sobre.html, palavras.html, cartao.html e 404.html")
    print(f"Seções: {len(sumario)} | [REVISAR]: {revisar} | [TELEFONE LOCAL]: {local}")
    print(f"Palavras do SUS: {total_palavras}")
    avisar_palavras([("cartilha.md", md), ("pra-onde-eu-vou.md", roteiro_md), ("teste.md", teste_md), ("palavras.md", palavras_md)])
    if "RASCUNHO" in todos:
        print("Atenção: a cartilha ainda está marcada como RASCUNHO. Não publicar.")


if __name__ == "__main__":
    sys.exit(main())
