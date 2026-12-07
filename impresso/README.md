# impresso/

Versão impressa da cartilha: livreto A5 (uma folha A4 dobrada ao meio), 500 exemplares previstos, banners (5 previstos) e a **versão resumida**: um folder A4 dobrado em três, com QR code para o site.

> **STATUS: RASCUNHO — pendente de revisão dos autores.** O PDF mostra as marcas ⚠ REVISAR e "telefone local" de propósito, para a revisão. Não mandar para a gráfica antes de a cartilha sair de rascunho.

## O que tem aqui

| Arquivo | Para quê |
|---|---|
| `pdf/cartilha-A5.pdf` | **O livreto para ler e revisar**, página por página. É também o arquivo para mandar à gráfica. |
| `pdf/banner-60x90.pdf` | **O banner** vertical de 60 x 90 cm (PDF vetorial: pode ser ampliado para 80 x 120 cm sem perder qualidade). |
| `pdf/folder-A4.pdf` | **A versão resumida** (folder): 2 páginas A4 deitadas, frente e verso, para dobrar em três. |
| `template-folder.html` e `folder.css` | Visual do folder, verso (QR code, telefones, fontes e créditos) e capa. O texto dos painéis vem de `conteudo/cartilha-resumida.md`. |
| `template-banner.html` e `banner.css` | Texto e visual do banner. As frases foram copiadas da cartilha (seções 1, 2, 3 e 5), com as fontes. Se a cartilha mudar, confira o banner. |
| `template-cartilha.html` | Capa, "Antes de começar", guia rápido, contracapa e a ordem das partes |
| `impresso.css` | Tamanho da página, cores, fontes e números de página |
| `build_impresso.py` | Junta o texto de `conteudo/` com o template e gera `cartilha-impressa.html` |
| `gerar-pdf.js` | Gera o PDF. Se o número de páginas não for múltiplo de 4, põe páginas de "Anotações" antes da contracapa |
| `livreto.py` | Monta `pdf/cartilha-livreto-A4.pdf` (fora do git), para imprimir em casa ou na escola: frente e verso, dobrar e grampear |
| `qr-site.svg` | QR code do endereço do site (conferido com um leitor de QR code) |

## Como gerar

Na raiz do repositório:

```bash
python3 impresso/build_impresso.py
```

```bash
node impresso/gerar-pdf.js
```

Para o livreto em A4 (opcional):

```bash
pip install pypdf && python3 impresso/livreto.py
```

O texto **não** é escrito aqui. Ele vem dos mesmos arquivos do site: `conteudo/cartilha.md`, `pra-onde-eu-vou.md` (o guia rápido), `palavras.md` e `contatos.md`. Mudou o texto lá, gere de novo aqui.

## Como ficou (rascunho de 5 dez. 2026)

**24 páginas A5**, nesta ordem:

1. Capa, com a ilustração das três portas.
2. Antes de começar: para que serve, o 192 em destaque e o sumário.
3. Guia rápido "Pra onde eu vou?" (2 páginas): as 7 perguntas do site, em ordem. Pare no primeiro "Sim".
4. Seções 1 a 7 da cartilha, uma atrás da outra (cada nível com a sua cor).
5. Palavras do SUS.
6. Referências.
7. Contracapa: QR code do site, os números 192, 136 e 188, e os créditos.

Letra do texto: 10,5 pt (Nunito). Títulos em Baloo 2. As mesmas cores do site.

## A versão resumida (folder)

Uma folha **A4 deitada, frente e verso, dobrada em três** (dobra para dentro, como um folder de posto de saúde).

| Folha | Esquerda (97 mm) | Meio (100 mm) | Direita (100 mm) |
|---|---|---|---|
| 1 (fora) | Aba: sinais de alerta (192), teste do AVC com desenhos e quando **não** ligar 192 | Verso: QR code, o que levar, direitos e 136, os números 192/136/188, fontes e créditos | **Capa** |

| Folha | Esquerda (100 mm) | Meio (100 mm) | Direita (97 mm) |
|---|---|---|---|
| 2 (dentro) | Como o SUS se organiza: a escada dos três níveis (com desenhos) e o encaminhamento em setas, com a volta ao postinho | **Pra onde eu vou?**: esquema de Sim/Não com as perguntas do site, em 5 passos coloridos | UPA 24h (com os PA de Vitória), quem é atendido primeiro e os sinais de perigo na gestante, na criança e na dengue |

**Como imprimir:** frente e verso, **virando pela borda curta**. Dobre primeiro a parte da direita da folha 2 (a de 97 mm, a "aba") para dentro; depois dobre a capa por cima. Há marquinhas de dobra no alto e no pé da folha. Ao abrir a capa, a primeira coisa que aparece são os sinais de alerta.

**O texto** fica em `conteudo/cartilha-resumida.md` e **toda frase é copiada, inteira, da cartilha completa**, com a mesma fonte. O esquema "Pra onde eu vou?" é desenhado pelo build a partir de `conteudo/pra-onde-eu-vou.md`, o mesmo roteiro do site (perguntas, exemplos e resultados). O `build_impresso.py` confere isso: se a cartilha mudar e o folder ficar diferente, ele para com erro e diz qual frase. O `gerar-pdf.js` também avisa se algum painel ficar com texto demais.

Letra: 9,3 pt no texto (a lista de fontes do verso é menor). As cores e o desenho da capa são os mesmos do livreto e do site.

## O banner

De cima para baixo: título "Por qual porta entrar?", a ilustração das três portas, "Na maioria das vezes, o caminho começa no postinho", três cartões (Postinho, UPA 24h e Ligue 192, com exemplos da cartilha), a frase sobre especialista e hospital, e o QR code do site.

⚠ O cartão "Ligue 192" põe dor no peito e sinais de AVC no SAMU, como a cartilha faz hoje. Isso depende da decisão UPA × SAMU (item B da `REVISAO_GERAL.md`). Se os autores mudarem a cartilha, mudem também o banner.

## Decisões dos autores (ver `PROXIMOS_PASSOS.md`, tarefa 3.1)

- **Número de páginas e orçamento.** O projeto prevê R$ 2,90 por exemplar. 24 páginas coloridas podem passar disso: peçam orçamento à gráfica com este PDF. Se for preciso encurtar, as opções são, da mais simples para a mais trabalhosa:
  - tirar "Palavras do SUS" e as referências do livreto e deixar só no site (o QR code leva até lá); fica com cerca de 18 páginas, ou seja, 20 com anotações;
  - imprimir só a capa em cores e o miolo em preto e branco;
  - fazer uma versão curta: capa, guia rápido, seções 2, 5 e 6 e contracapa.
- **Ficha catalográfica e ISBN** (tarefa 3.3): o lugar dela é a página 2 ou o verso da capa. Hoje não existe.
- **Marcas de revisão:** quando a cartilha sair de rascunho, as marcas ⚠ somem sozinhas do PDF, porque vêm do texto.
