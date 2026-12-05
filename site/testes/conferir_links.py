#!/usr/bin/env python3
"""Confere se os links das Referências da cartilha ainda abrem.

Lê os endereços de conteudo/cartilha.md (seção "## 8. Referências") e tenta abrir cada um.
- Quebrado: a página não existe mais (404, 410), o site não responde ou o endereço não existe.
- Bloqueado: o site recusou o acesso automático (403, 429...). Isso é comum no gov.br e não quer
  dizer que o link quebrou; os autores conferem abrindo no navegador.

Uso: python3 site/testes/conferir_links.py [--md arquivo-de-saida.md]
Sai com código 1 se algum link estiver quebrado. Roda todo mês no GitHub
(.github/workflows/conferir-links.yml), que abre um aviso (issue) com o resultado.
"""
import pathlib
import re
import sys
import urllib.error
import urllib.request

RAIZ = pathlib.Path(__file__).resolve().parents[2]
QUEBRADO = {404, 410}


def links():
    md = (RAIZ / "conteudo" / "cartilha.md").read_text(encoding="utf-8")
    ini = md.find("## 8.")
    refs = md[ini:] if ini >= 0 else md
    achados = []
    for n, bloco in re.findall(r"^(\d+)\. (.+)$", refs, re.M):
        for url in re.findall(r"https?://\S+", bloco):
            url = url.rstrip(".,;)]")
            achados.append((n, url))
    return achados


def abrir(url):
    pedido = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (conferencia de links da cartilha Desmistificando o SUS)",
        "Accept-Language": "pt-BR,pt;q=0.9",
    })
    try:
        with urllib.request.urlopen(pedido, timeout=30) as r:
            return r.status, ""
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception as e:  # sem resposta, DNS, certificado...
        return None, type(e).__name__ + ": " + str(e)[:120]


def main():
    saida = sys.argv[sys.argv.index("--md") + 1] if "--md" in sys.argv else None
    quebrados, bloqueados, ok = [], [], []
    for n, url in links():
        status, erro = abrir(url)
        if status is not None and status < 400:
            ok.append((n, url, status))
        elif status in QUEBRADO or status is None:
            quebrados.append((n, url, status or erro))
        else:
            bloqueados.append((n, url, status))
        print(f"[{n}] {status or erro} {url}")

    linhas = [f"Links conferidos: {len(ok) + len(quebrados) + len(bloqueados)}. "
              f"Abriram: {len(ok)}. Quebrados: {len(quebrados)}. Recusaram o acesso automático: {len(bloqueados)}.", ""]
    if quebrados:
        linhas += ["## Quebrados (corrigir na seção 8 da cartilha)", ""]
        linhas += [f"- Referência {n}: {url} ({motivo})" for n, url, motivo in quebrados] + [""]
    if bloqueados:
        linhas += ["## Recusaram o acesso automático (abrir no navegador para conferir)", ""]
        linhas += [f"- Referência {n}: {url} (código {st})" for n, url, st in bloqueados] + [""]
    texto = "\n".join(linhas)
    print("\n" + texto)
    if saida:
        pathlib.Path(saida).write_text(texto, encoding="utf-8")
    return 1 if quebrados else 0


if __name__ == "__main__":
    sys.exit(main())
