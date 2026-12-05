#!/usr/bin/env python3
"""Monta o livreto para imprimir em folhas A4, frente e verso (imposição).

Uso, na raiz do repositório (depois do gerar-pdf.js):
    pip install pypdf
    python3 impresso/livreto.py

Lê impresso/pdf/cartilha-A5.pdf e grava impresso/pdf/cartilha-livreto-A4.pdf.
Cada folha A4 deitada leva 2 páginas A5 de cada lado. Imprima frente e verso
virando pela borda curta, empilhe as folhas na ordem, dobre ao meio e grampeie.
Para a gráfica, mande o cartilha-A5.pdf: a gráfica faz a própria montagem.
"""
import sys
from pathlib import Path

from pypdf import PdfReader, PdfWriter, Transformation

PASTA = Path(__file__).resolve().parent / "pdf"


def main():
    leitor = PdfReader(PASTA / "cartilha-A5.pdf")
    paginas = list(leitor.pages)
    n = len(paginas)
    if n % 4:
        sys.exit(f"Erro: o livreto precisa de um número de páginas múltiplo de 4 (tem {n}).")
    w = float(paginas[0].mediabox.width)
    h = float(paginas[0].mediabox.height)
    saida = PdfWriter()
    for folha in range(n // 4):
        # números de página (começando em 1) de cada lado da folha
        frente = (n - 2 * folha, 1 + 2 * folha)
        verso = (2 + 2 * folha, n - 1 - 2 * folha)
        for esquerda, direita in (frente, verso):
            lado = saida.add_blank_page(width=2 * w, height=h)
            lado.merge_transformed_page(paginas[esquerda - 1], Transformation())
            lado.merge_transformed_page(paginas[direita - 1], Transformation().translate(tx=w))
    with open(PASTA / "cartilha-livreto-A4.pdf", "wb") as f:
        saida.write(f)
    print(f"Gerado: impresso/pdf/cartilha-livreto-A4.pdf ({n // 4} folhas A4, frente e verso)")


if __name__ == "__main__":
    main()
