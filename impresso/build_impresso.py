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
    if "RASCUNHO" in md:
        print("Atenção: a cartilha ainda está marcada como RASCUNHO. Não mandar para a gráfica.")


if __name__ == "__main__":
    main()
