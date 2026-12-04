# site/

Versão digital (web) da cartilha. É uma página só (`index.html`), feita para ler no celular, que abre em qualquer navegador sem precisar de internet.

## Como editar

O texto **não** é escrito aqui. Ele vem de `conteudo/cartilha.md`, que é a única fonte do conteúdo.

1. Edite `conteudo/cartilha.md` (pode ser pelo próprio GitHub).
2. Na raiz do repositório, gere o site de novo:

   ```bash
   python3 site/build.py
   ```

3. Faça commit do `conteudo/cartilha.md` **e** do `site/index.html` gerado.

Não precisa instalar nada: o gerador usa só o Python padrão (3.8 ou mais novo).

**Não edite `site/index.html` à mão.** Ele é refeito a cada `build.py`, e a mudança se perde.

## O que mexe em quê

| Arquivo | Para quê |
|---|---|
| `conteudo/cartilha.md` | O texto da cartilha |
| `site/template.html` | Estrutura da página: faixa do SAMU, sumário, rodapé com autores |
| `site/estilo.css` | Cores, fontes e tamanhos |
| `site/build.py` | Junta tudo e gera `site/index.html` |
| `site/index.html` | Resultado final (gerado) |

## Como o texto vira site

O gerador entende o Markdown usado na cartilha: títulos (`#`, `##`, `###`), parágrafos, listas, tabelas, citações (`>`), **negrito** e links. Além disso:

- Cada título `##` vira uma seção e entra no sumário.
- `(Fonte: 3, 12)` vira link para a referência de mesmo número na seção de Referências.
- `ligue 192`, `ligue 188` etc. viram botões que fazem a ligação no celular.
- Em "Pra onde eu vou?", o parágrafo com uma linha que começa com `→` vira um cartão colorido: vermelho se a resposta tiver 192 ou 188, laranja se tiver UPA, verde nos outros casos (postinho).
- `[REVISAR: ...]` aparece com fundo amarelo e `[TELEFONE LOCAL]` com borda azul, para os autores acharem fácil. Na versão final, essas marcas devem sair do texto.

## Antes de publicar

Enquanto `conteudo/cartilha.md` tiver a palavra `RASCUNHO`, o gerador avisa que o site não deve ser publicado. Pela regra do projeto, todo conteúdo médico precisa ser revisado pelos autores antes. Quando o texto estiver aprovado, também é preciso tirar a faixa "Rascunho · não publicar" e a linha `noindex` de `site/template.html`.
