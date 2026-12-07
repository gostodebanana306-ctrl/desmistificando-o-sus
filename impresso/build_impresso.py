#!/usr/bin/env python3
"""Gera a versão impressa da cartilha (livreto A5) a partir de conteudo/.

Uso, na raiz do repositório:
    python3 impresso/build_impresso.py      # gera impresso/cartilha-impressa.html
    node impresso/gerar-pdf.js              # gera o PDF (precisa do Playwright)

O texto vem dos mesmos arquivos do site (cartilha.md, pra-onde-eu-vou.md,
palavras.md e contatos.md), com as mesmas funções do site/build.py.
Assim, site e impresso dizem sempre a mesma coisa.
"""
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "site"))
import build as b  # noqa: E402

PASTA = RAIZ / "impresso"


def desenho_capa():
    """A ilustração das três portas, a mesma da tela inicial do site."""
    s = (b.SITE / "template-inicio.html").read_text(encoding="utf-8")
    i = s.index('<svg viewBox="0 40 400 390"')
    j = s.index("</svg>", i) + 6
    svg = s[i:j]
    # No papel é sempre dia: tira a lua, as estrelas, a sombra da noite e o facho do farol
    # (no site, eles só aparecem com o CSS da tela inicial).
    svg = re.sub(r'\s*<g class="(?:lua|estrelas|farol-luz)">.*?</g>', "", svg, flags=re.S)
    svg = re.sub(r'\s*<g class="estrelas"[^>]*>.*?</g>', "", svg, flags=re.S)
    svg = re.sub(r'\s*<rect class="noite-chao"[^>]*/>', "", svg)
    for camada in ("lua", "estrelas", "noite-chao", "farol-luz"):
        if f'class="{camada}' in svg:
            sys.exit(f"Erro: a camada '{camada}' da noite ficou no desenho impresso")
    return re.sub(r'role="group" aria-label="[^"]*"', 'aria-hidden="true"', svg, count=1)


def guia(roteiro):
    """'Pra onde eu vou?' em papel: as perguntas em ordem, com a saída do Sim de cada uma."""
    res = roteiro["resultados"]
    passos = []
    perguntas = roteiro["perguntas"]
    for n, p in enumerate(perguntas, 1):
        sim = res[p["sim"]]
        itens = "".join(f"<li>{t}</li>" for t in p["itens"])
        fonte = f'<span class="fonte">{p["fonte"]}</span>' if p.get("fonte") else ""
        if p.get("nao"):
            nao = f'<div class="nao">Não: <strong>{res[p["nao"]]["titulo"]}</strong></div>'
        else:
            nao = '<div class="nao">Não: siga para a próxima ↓</div>'
        passos.append(
            f'<li class="passo porta-{sim["porta"]}{" alerta" if p.get("tipo") == "alerta" else ""}">'
            f'<div class="q"><span class="num">{n}</span><div><p class="pergunta">{p["pergunta"]}</p>'
            f'{"<ul>" + itens + "</ul>" if itens else ""}{fonte}</div></div>'
            f'<div class="saidas"><div class="sim">Sim: <strong>{sim["titulo"]}</strong></div>{nao}</div></li>'
        )
    return '<ol class="guia">' + "\n".join(passos) + "</ol>"


# ---------- versão resumida (folder A4 dobrado em três) ----------

def _plano(t):
    """Texto sem marcas: sem (Fonte: N), sem [REVISAR], sem negrito, sem marcador de lista ou título."""
    t = re.sub(r"\(Fonte:[^)]*\)", " ", t)
    t = re.sub(r"\[(?:REVISAR|TELEFONE LOCAL)[^\]]*\]", " ", t)
    t = t.replace("**", "")
    t = re.sub(r"^\s*(?:[-*]|\d+\.|#{1,6})\s+", "", t)
    t = re.sub(r"^\d+\.\s+", "", t.strip())  # "## 1. O que é o SUS" vira "O que é o SUS"
    return re.sub(r"\s+", " ", t).strip()


def _frases(t):
    return [f for f in re.split(r"(?<=[.!?])\s+", t) if f]


def _nums_fonte(t):
    return {n for m in re.finditer(r"\(Fonte: ([\d,\s]+)\)", t) for n in re.findall(r"\d+", m.group(1))}


def conferir_resumo(resumo, cartilha):
    """Cada frase do resumo tem de ser uma frase inteira da cartilha completa (nem cortada, nem mudada),
    e as fontes de cada linha
    têm de ser fontes que a cartilha usa para aquelas frases. Devolve a lista de erros."""
    fonte_linhas = cartilha.splitlines()
    origem = []  # (texto plano, fontes permitidas)
    for i, l in enumerate(fonte_linhas):
        if not l.strip() or l.lstrip().startswith(">"):
            continue
        nums = _nums_fonte(l)
        if not nums:  # frase sem fonte na linha: vale a próxima fonte do mesmo trecho
            for prox in fonte_linhas[i + 1:]:
                if prox.startswith("#"):
                    break
                nums = _nums_fonte(prox)
                if nums:
                    break
        origem.append((set(_frases(_plano(l))), nums))
    erros = []
    for n, l in enumerate(resumo.splitlines(), 1):
        s = l.strip()
        if not s or s.startswith(">") or s.startswith("# ") or s.startswith("## Painel:") or s in ("{{escada}}", "{{guia}}"):
            continue
        plano = _plano(s)
        if s.startswith("### "):
            # Título: pode ser o começo de uma frase ou título da cartilha, cortado entre palavras
            # (ex.: "Sinais de perigo", de "Sinais de perigo na gestante, na criança e na dengue.").
            # Nenhuma palavra nova entra.
            if not any(f.rstrip(".?") == plano.rstrip(".?")
                       or (len(f) > len(plano) and f.startswith(plano) and f[len(plano)] in " ,:")
                       for frases, _ in origem for f in frases):
                erros.append(f"linha {n}: este título não é o começo de uma frase ou título da cartilha: “{plano}”")
            continue
        permitidas = set()
        for frase in _frases(plano):
            achou = [nums for frases, nums in origem if frase in frases]
            if not achou:
                erros.append(f"linha {n}: esta frase não está na cartilha completa: “{frase}”")
            for nums in achou:
                permitidas |= nums
        sobra = _nums_fonte(s) - permitidas
        if sobra and permitidas:
            erros.append(f"linha {n}: fonte {', '.join(sorted(sobra, key=int))} não é a fonte desta frase na cartilha "
                         f"(lá: {', '.join(sorted(permitidas, key=int))})")
    return erros


# Ícones da escada (desenho simples, sem texto)
_IC = 'viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'
ICONES_DEGRAU = {
    "1": f'<svg {_IC}><path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/></svg>',
    "2": f'<svg {_IC}><path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="11" r="2"/></svg>',
    "3": f'<svg {_IC}><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 7.5v6M9 10.5h6"/><path d="M10 21v-3h4v3"/></svg>',
}


def escada(cartilha):
    """Os três degraus, da tabela da seção 1 da cartilha (mesmo texto)."""
    linhas = [l for l in cartilha.splitlines() if re.match(r"^\|\s*[123]º\s*\|", l)]
    if len(linhas) != 3:
        sys.exit("Erro: o folder não achou a tabela dos três degraus na seção 1 da cartilha")
    itens = []
    for l in linhas:
        deg, nome, onde, para, como = [c.strip() for c in l.strip().strip("|").split("|")]
        itens.append(f'<li class="d{deg[0]}"><span class="icone">{ICONES_DEGRAU[deg[0]]}</span><div>'
                     f'<span class="nome"><span class="num">{deg}</span>{b.inline(nome)}</span>'
                     f'{b.inline(onde)} · {b.inline(para)}<span class="como">{b.inline(como)}</span></div></li>')
    return '<ol class="escada">' + "".join(itens) + "</ol>"


# "Pra onde eu vou?" no folder: as perguntas do roteiro do site, agrupadas em 5 passos.
# Se o roteiro mudar (pergunta nova, tirada ou fora de ordem), o build para e pede para rever os grupos.
GRUPOS_GUIA = [["peito", "ar", "avc", "grave"], ["gestante", "crianca", "dengue"], ["rapido"], ["especialista"], ["rotina"]]
# Perguntas cujos exemplos aparecem no esquema. Os sinais das outras estão na aba (192) e em "Sinais de perigo" (painel 3).
COM_EXEMPLOS = {"rapido", "especialista", "rotina"}


def guia_folder(roteiro):
    perguntas = {q["id"]: q for q in roteiro["perguntas"]}
    res = roteiro["resultados"]
    ordem = [q["id"] for q in roteiro["perguntas"]]
    if ordem != [i for g in GRUPOS_GUIA for i in g]:
        sys.exit("Erro: as perguntas de conteudo/pra-onde-eu-vou.md mudaram. Revise GRUPOS_GUIA em impresso/build_impresso.py "
                 f"(roteiro: {ordem})")

    def fontes(qs):
        nums = sorted({n for q in qs for n in re.findall(r"#ref-(\d+)", q["fonte"])}, key=int)
        return b.inline(f"(Fonte: {', '.join(nums)})") if nums else ""

    def sim(nome, fonte=""):
        r = res[nome]
        return (f'<span class="sim">Sim <span class="seta">→</span> <b class="porta-{r["porta"]}">{r["titulo"]}</b>'
                f'{fonte}</span>')

    def exemplos(q):
        if q["id"] not in COM_EXEMPLOS or not q["itens"]:
            return ""
        return '<span class="ex-linha">' + " · ".join(q["itens"]) + "</span>"

    def fontes_resultado(r):
        m = re.search(r'<span class="fonte">.*?</span>', r["resumo"])
        return m.group(0) if m else ""

    passos = []
    for n, grupo in enumerate(GRUPOS_GUIA, 1):
        qs = [perguntas[i] for i in grupo]
        cor = res[qs[0]["sim"]]["porta"]
        if len(qs) == 1:
            q = qs[0]
            miolo = f'<p class="perg">{q["pergunta"]}</p>{exemplos(q)}{sim(q["sim"], fontes(qs))}'
        elif len({q["sim"] for q in qs}) == 1:
            chips = "".join(f"<li>{q['curta']}</li>" for q in qs)
            miolo = f'<ul class="chips">{chips}</ul>{sim(qs[0]["sim"], fontes(qs))}'
        else:
            linhas = "".join(f'<li><strong>{q["curta"]}</strong>{exemplos(q)}{sim(q["sim"], fontes([q]))}</li>' for q in qs)
            miolo = f'<ul class="linhas">{linhas}</ul>'
        passos.append(f'<li class="passo cor-{cor}"><span class="n">{n}</span><div class="miolo">{miolo}</div></li>')
    fim = res[roteiro["perguntas"][-1]["nao"]]
    passos.append(f'<li class="passo fim cor-{fim["porta"]}"><span class="n">?</span><div class="miolo">'
                  f'<p class="perg">Não sabe, ou nenhuma resposta foi “Sim”?</p>'
                  f'<span class="sim"><span class="seta">→</span> <b class="porta-{fim["porta"]}">{fim["titulo"]}</b>'
                  f'{fontes_resultado(fim)}</span></div></li>')
    return ('<p class="guia-intro">Responda de cima para baixo. Pare no primeiro <strong>Sim</strong>.</p>'
            '<ol class="guia-folder">' + "\n".join(passos) + "</ol>")


def referencias_curtas(md, numeros):
    """'4 Saiba mais sobre a APS (Ministério da Saúde)': título e autor de cada fonte usada no folder."""
    refs = {}
    for l in md[md.index("\n## 8."):].splitlines():
        m = re.match(r"^(\d+)\.\s+(.*?)\*\*(.+?)\*\*", l)
        if m:
            autor = m.group(2)
            for chave, nome in (("Ministério da Saúde", "Ministério da Saúde"), ("CONSELHO NACIONAL", "Conselho Nacional de Saúde"),
                                ("AGÊNCIA NACIONAL", "Anvisa"), ("ESPÍRITO SANTO", "Governo do Espírito Santo"),
                                ("VITÓRIA", "Prefeitura de Vitória"), ("BRASIL", "Brasil")):
                if chave in autor:
                    autor = nome
                    break
            refs[m.group(1)] = f"{m.group(3).rstrip('.')} ({autor})"
    faltam = [n for n in numeros if n not in refs]
    if faltam:
        sys.exit(f"Erro: o folder cita fontes que não estão nas referências da cartilha: {faltam}")
    return "\n".join(f"        <li><b>{n}</b> {html_escape(refs[n])}</li>" for n in sorted(numeros, key=int))


def html_escape(t):
    import html
    return html.escape(t, quote=False)


def folder(md, contatos):
    """Gera impresso/folder.html a partir de conteudo/cartilha-resumida.md."""
    arq = RAIZ / "conteudo" / "cartilha-resumida.md"
    resumo = b.aplicar_contatos(arq.read_text(encoding="utf-8"), "cartilha-resumida.md", contatos)
    corpo = md[md.index("\n## 1."):md.index("\n## 8.")]
    erros = conferir_resumo(resumo, corpo)
    if erros:
        sys.exit("Erro em conteudo/cartilha-resumida.md (o folder só pode copiar frases da cartilha):\n  " + "\n  ".join(erros))

    roteiro = b.ler_roteiro(b.aplicar_contatos(b.ROTEIRO.read_text(encoding="utf-8"), "pra-onde-eu-vou.md", contatos))
    paineis = {}
    for parte in re.split(r"^## Painel:\s*", resumo, flags=re.M)[1:]:
        nome, _, texto = parte.partition("\n")
        b.REF_ATUAL = ""
        h = b.blocos(texto.splitlines(), [])
        h = h.replace("<p>{{escada}}</p>", escada(corpo))
        h = h.replace("<p>{{guia}}</p>", guia_folder(roteiro))
        h = re.sub(r' id="[^"]*"', "", h)  # os títulos do folder não precisam de âncora
        h = h.replace("<p>Leve um documento com foto.", '<p class="levar">Leve um documento com foto.')
        paineis[nome.strip()] = h

    pagina = (PASTA / "template-folder.html").read_text(encoding="utf-8")
    usados = set(re.findall(r'href="(?:cartilha\.html)?#ref-(\d+)"', "".join(paineis.values())))
    usados |= set(re.findall(r"\d+", " ".join(re.findall(r"\(Fonte: ([\d,\s]+)\)", pagina))))
    for chave, valor in paineis.items():
        pagina = pagina.replace("{{painel:" + chave + "}}", valor)
    for chave, valor in {
        "capa": desenho_capa(),
        "qr": (PASTA / "qr-site.svg").read_text(encoding="utf-8").strip(),
        "site_url": b.SITE_URL,
        "atualizado": b.ATUALIZADO,
        "fontes": referencias_curtas(md, usados),
    }.items():
        pagina = pagina.replace("{{" + chave + "}}", valor)
    # No papel, nada é link: fonte vira número, telefone vira negrito.
    pagina = re.sub(r'<a href="(?:cartilha\.html)?#ref-(\d+)">\1</a>', r"\1", pagina)
    pagina = re.sub(r'<a class="tel" href="tel:[^"]*">([^<]*)</a>', r'<strong class="tel">\1</strong>', pagina)
    pagina = re.sub(r'<a class="tel-local" href="tel:[^"]*">([^<]*)</a>', r"\1", pagina)
    if "{{" in pagina:
        sys.exit("Erro: sobrou um {{...}} sem trocar no folder: " + re.search(r"\{\{[^}]*\}\}", pagina).group(0))
    (PASTA / "folder.html").write_text(pagina, encoding="utf-8")
    print(f"Gerado: impresso/folder.html (versão resumida; {len(usados)} fontes; frases conferidas com a cartilha)")


def main():
    contatos = b.ler_contatos()
    b.ATUALIZADO = b.data_atualizacao()
    md = b.aplicar_contatos(b.ORIGEM.read_text(encoding="utf-8"), "cartilha.md", contatos)

    # Corpo: seções 1 a 7. A capa já tem o título; as referências (seção 8) vão para o fim.
    ini = md.index("\n## 1.")
    fim = md.index("\n## 8.")
    b.REF_ATUAL = ""
    sumario = []
    corpo = b.blocos(md[ini:fim].splitlines(), sumario)
    refs = b.blocos(md[fim:].splitlines(), [], True)
    itens_sumario = "\n".join(f"<li>{b.inline(t)}</li>" for _, t in sumario)

    roteiro_md = b.aplicar_contatos(b.ROTEIRO.read_text(encoding="utf-8"), "pra-onde-eu-vou.md", contatos)
    guia_html = guia(b.ler_roteiro(roteiro_md))

    palavras_md = (RAIZ / "conteudo" / "palavras.md").read_text(encoding="utf-8")
    palavras, _, _ = b.gerar_palavras(palavras_md)
    # No papel, "Veja também" vira texto simples (sem link).
    palavras = re.sub(r"<a href=\"#palavra-[^\"]+\">([^<]+)</a>", r'<span class="veja">\1</span>', palavras)
    # No papel, o link "Ler na cartilha" vira "Seção N".
    palavras = re.sub(r'<a class="ler-cartilha" href="cartilha\.html#\{\{secao:(\d+)\}\}">Ler na cartilha ›</a>',
                      r'<span class="ler-cartilha">Seção \1</span>', palavras)
    palavras = palavras.replace('href="cartilha.html#ref-', 'href="#ref-')

    pagina = (PASTA / "template-cartilha.html").read_text(encoding="utf-8")
    for chave, valor in {
        "capa": desenho_capa(),
        "sumario": itens_sumario,
        "guia": guia_html,
        "conteudo": corpo,
        "palavras": palavras,
        "referencias": refs,
        "atualizado": b.ATUALIZADO,
        "qr": (PASTA / "qr-site.svg").read_text(encoding="utf-8").strip(),
        "site_url": b.SITE_URL,
    }.items():
        pagina = pagina.replace("{{" + chave + "}}", valor)
    # No papel, os números de telefone não são links.
    pagina = re.sub(r'<a class="tel" href="tel:[^"]*">([^<]*)</a>', r'<strong class="tel">\1</strong>', pagina)
    if "{{" in pagina:
        sys.exit("Erro: sobrou um {{...}} sem trocar no impresso: " + re.search(r"\{\{[^}]*\}\}", pagina).group(0))
    (PASTA / "cartilha-impressa.html").write_text(pagina, encoding="utf-8")
    print("Gerado: impresso/cartilha-impressa.html")

    banner = (PASTA / "template-banner.html").read_text(encoding="utf-8")
    for chave, valor in {"capa": desenho_capa(), "qr": (PASTA / "qr-site.svg").read_text(encoding="utf-8").strip(),
                         "site_url": b.SITE_URL}.items():
        banner = banner.replace("{{" + chave + "}}", valor)
    (PASTA / "banner.html").write_text(banner, encoding="utf-8")
    print("Gerado: impresso/banner.html")
    folder(md, contatos)
    if "RASCUNHO" in md:
        print("Atenção: a cartilha ainda está marcada como RASCUNHO. Não mandar para a gráfica.")


if __name__ == "__main__":
    main()
