#!/usr/bin/env python3
"""Gera o site a partir de conteudo/cartilha.md.

Uso (na raiz do repositório):
    python3 site/build.py

Gera:
    site/index.html     tela inicial (de site/template-inicio.html)
    site/cartilha.html  cartilha completa em texto (de site/template-cartilha.html)

Não precisa instalar nada: usa só o Python padrão.
O texto da cartilha fica SEMPRE em conteudo/cartilha.md.
Visual: site/estilo.css. Interações: site/app.js.
Nos templates, {{secao:N}} vira o endereço da seção "## N. ..." da cartilha.
"""

import html
import re
import sys
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "conteudo" / "cartilha.md"
SITE = RAIZ / "site"
TEMPLATE_INICIO = SITE / "template-inicio.html"
TEMPLATE_CARTILHA = SITE / "template-cartilha.html"


# ---------- trechos dentro da linha ----------

def slug(texto):
    t = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    t = re.sub(r"[^a-zA-Z0-9]+", "-", t.lower()).strip("-")
    return t or "secao"


def fontes(m):
    numeros = re.findall(r"\d+", m.group(1))
    links = ", ".join(f'<a href="#ref-{n}">{n}</a>' for n in numeros)
    return f'<span class="fonte">(Fonte: {links})</span>'


def inline(texto):
    t = html.escape(texto, quote=False)
    # links
    t = re.sub(r"(https?://[^\s<]+[^\s<.,;:)])", r'<a href="\1">\1</a>', t)
    # marcas para os autores
    t = re.sub(r"\[(REVISAR[^\]]*)\]", r'<mark class="revisar">\1</mark>', t)
    t = re.sub(r"\[TELEFONE LOCAL\]", r'<mark class="local">telefone local</mark>', t)
    # (Fonte: 1, 2) vira link para a referência
    t = re.sub(r"\(Fonte: ([\d,\s]+)\)", fontes, t)
    # negrito
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    # números de emergência viram botão de ligar
    t = re.sub(r"\b(ligue|Ligue|Ligar|ligar) (192|193|188|136)\b",
               r'\1 <a class="tel" href="tel:\2">\2</a>', t)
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
    h = ['<div class="tabela"><table>', "<thead><tr>"]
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
    for num, texto in itens:
        extra = ""
        if ordenada:
            extra = f' value="{num}"'
            if eh_ref:
                extra += f' id="ref-{num}"'
        h.append(f"<li{extra}>{inline(texto)}</li>")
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
                if m and m.group(2)[0].isdigit() == ordenada:
                    num = m.group(2).rstrip(".") if ordenada else None
                    itens.append((num, m.group(3)))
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

    return re.sub(r"\{\{secao:(\d+)\}\}", troca, pagina)


def main():
    md = ORIGEM.read_text(encoding="utf-8")
    sumario = []
    corpo = blocos(md.splitlines(), sumario)

    itens = "\n".join(f'<li><a href="#{i}">{inline(t)}</a></li>' for i, t in sumario)
    cartilha = TEMPLATE_CARTILHA.read_text(encoding="utf-8")
    cartilha = cartilha.replace("{{sumario}}", itens).replace("{{conteudo}}", corpo)
    (SITE / "cartilha.html").write_text(trocar_secoes(cartilha, sumario), encoding="utf-8")

    inicio = TEMPLATE_INICIO.read_text(encoding="utf-8")
    (SITE / "index.html").write_text(trocar_secoes(inicio, sumario), encoding="utf-8")

    revisar = len(re.findall(r"\[REVISAR", md))
    local = md.count("[TELEFONE LOCAL]")
    print("Gerado: site/index.html e site/cartilha.html")
    print(f"Seções: {len(sumario)} | [REVISAR]: {revisar} | [TELEFONE LOCAL]: {local}")
    if "RASCUNHO" in md:
        print("Atenção: a cartilha ainda está marcada como RASCUNHO. Não publicar.")


if __name__ == "__main__":
    sys.exit(main())
