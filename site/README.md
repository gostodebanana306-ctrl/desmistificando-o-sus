# site/

Cartilha interativa "Desmistificando o SUS", com cara de aplicativo e feita primeiro para o celular. O plano completo está em `PLANO_SITE.md`. A identidade visual segue `videos/GUIA_DE_ESTILO.md`.

**Etapa atual: 5 de 6.** Prontas: identidade visual, tela inicial, "Pra onde eu vou?", "Conheça o SUS", "Teste seus conhecimentos", "Seus direitos", "Palavras do SUS", "Sobre o projeto", acessibilidade e modo sem internet. Falta a etapa 6: a revisão dos autores.

## Como editar o texto

O texto **não** é escrito aqui. Ele vem de `conteudo/`:

- `conteudo/cartilha.md`: a cartilha completa.
- `conteudo/pra-onde-eu-vou.md`: as perguntas e os resultados de "Pra onde eu vou?". O começo do arquivo explica como editar.
- `conteudo/teste.md`: os cartões de "Mito ou verdade" e os casos de "Você decide". O começo do arquivo explica como editar.
- `conteudo/palavras.md`: as "Palavras do SUS" (pequeno dicionário). Cada explicação vem da cartilha; se ela mudar na cartilha, mude aqui também.
- `conteudo/contatos.md`: os telefones e endereços de Vitória. Nos textos, eles aparecem como `{{contato:nome}}`. Quando um número for confirmado, mude só neste arquivo.

1. Edite o arquivo em `conteudo/` (pode ser pelo próprio GitHub).
2. Faça commit na `main`. O GitHub gera e publica o site sozinho em 1 ou 2 minutos (aba **Actions**).

Para ver no seu computador antes de publicar, gere o site na raiz do repositório e abra `site/index.html` no navegador:

```bash
python3 site/build.py
```

Não precisa instalar nada: o gerador usa só o Python padrão. **Não edite os arquivos `.html` que não começam com `template-` à mão.** Eles são refeitos a cada geração, e a mudança se perde.

## O que mexe em quê

| Arquivo | Para quê |
|---|---|
| `conteudo/cartilha.md` | O texto da cartilha |
| `site/template-inicio.html` | Tela inicial: ilustração do caminho com as três portas e botões |
| `site/template-cartilha.html` | Página da cartilha em texto |
| `conteudo/pra-onde-eu-vou.md` | Perguntas e resultados de "Pra onde eu vou?" |
| `site/template-pra-onde.html` | Página de "Pra onde eu vou?" |
| `site/pra-onde.js` | Mostra uma pergunta por tela e o resultado com a porta que abre, a pessoa que chega à porta e o botão "Ver no mapa o mais perto" |
| `site/template-conheca.html` | "Conheça o SUS": prédio de três andares, caminho e urgência |
| `site/conheca.js` | Abre o painel de cada andar |
| `conteudo/teste.md` | Cartões de "Mito ou verdade" e casos de "Você decide" |
| `site/template-teste.html` | Página do teste |
| `site/teste.js` | Vira os cartões, confere as respostas, conta os pontos e dá o selo "Sei usar o SUS" (que vira imagem para compartilhar) |
| `site/template-direitos.html` | "Seus direitos": usa a seção 7 da cartilha (direitos, deveres e como reclamar) |
| `site/template-sobre.html` | "Sobre o projeto": autores, orientador, aviso e as referências da seção 8 |
| `site/sw.js` e `site/manifest.webmanifest` | Deixam instalar o site como aplicativo e abrir sem internet |
| `site/icones/` | Ícone do aplicativo |
| `site/compartilhar.jpg` | Imagem que aparece quando alguém manda o link no WhatsApp. Para refazer: `node site/ferramentas/gerar-imagem.js` (desenho em `site/ferramentas/imagem-compartilhar.html`) |
| `site/template-palavras.html` e `site/palavras.js` | "Palavras do SUS": a lista vem de `conteudo/palavras.md`. A busca acha a palavra mesmo sem acento e também os trechos da cartilha e dos direitos |
| `site/template-cartao.html` | Cartão de bolso para imprimir: os números vêm de "Outros números úteis" (seção 5 da cartilha) e o verso traz o "Minha UBS" |
| `site/template-404.html` | Página de endereço errado ("Esta porta não existe"). O `build.py` gera o `404.html` |
| `site/personagens.js` | Os quatro personagens (pessoa da tela inicial, pessoa idosa, mãe com bebê e pessoa em cadeira de rodas), usados nos resultados e no teste |
| `site/estilo.css` | Cores, fontes, tamanhos e animações |
| `site/app.js` | Interações: porta que abre ao tocar, botão de acessibilidade, botões de ouvir e de compartilhar, modo sem internet e contador de visitas (GoatCounter) |
| `site/fontes/` | Fontes Nunito e Baloo 2 (licença livre OFL), guardadas no próprio site |
| `site/build.py` | Junta tudo e gera `index.html`, `cartilha.html`, `pra-onde.html`, `conheca.html` e `teste.html`. Avisa se o roteiro tiver erro |
| `.github/workflows/pages.yml` | Gera e publica no GitHub Pages a cada mudança |

"Conheça o SUS" não tem arquivo próprio: ele usa as seções 1 a 4 da `cartilha.md`. Os nomes dos andares vêm da tabela da seção 1, e o texto de cada andar vem das seções 2, 3 e 4.

Nos templates, `{{secao:2}}` vira o endereço da seção `## 2. ...` da cartilha. Assim, se o título da seção mudar, os links das portas continuam funcionando.

## Identidade visual

- Cores: azul `#0055A5`, verde `#00A859`, amarelo `#FFD43B`, vermelho de alerta `#E63946`, fundo `#F4F6F8`, céu `#BFE3FF`. Para texto pequeno, o CSS usa tons mais escuros dessas cores, para dar contraste suficiente.
- Fontes: Baloo 2 nos títulos e Nunito no texto, com no mínimo 18 px.
- Ilustração: caminho que se divide em três portas (UBS, UPA 24h, Hospital), com um bonequinho de corpo em cápsula e cabeça redonda, como nos reels. A ilustração é desenhada em SVG dentro de `template-inicio.html`.
- Animações: o bonequinho anda, as nuvens se movem e a porta abre ao tocar. Tudo para se o celular estiver com "reduzir movimento" ligado.

## Palavras difíceis

Ao gerar o site, o `build.py` avisa onde aparecem as palavras listadas em `conteudo/PALAVRAS_DIFICEIS.md` (ex.: "complexo", "legível"). É só um lembrete: o site é gerado do mesmo jeito. Para incluir uma palavra, acrescente uma linha `- palavra: sugestão` nesse arquivo.

## Como o texto vira a página da cartilha

O gerador entende o Markdown usado na cartilha: títulos, parágrafos, listas, tabelas, citações (`>`), **negrito** e links. Além disso:

- Cada título `##` vira um cartão e entra no sumário.
- `(Fonte: 3, 12)` vira link para a referência de mesmo número.
- `ligue 192`, `ligue 188` etc. viram botões que fazem a ligação no celular.
- Em "Pra onde eu vou?", o parágrafo com uma linha que começa com `→` vira um cartão colorido: vermelho se a resposta tiver 192 ou 188, amarelo se tiver UPA, verde nos outros casos (postinho).
- `[REVISAR: ...]` e `[TELEFONE LOCAL]` aparecem destacados, para os autores acharem fácil.
- Aspas retas (`"postinho"`) viram aspas tipográficas (“postinho”).
- O rodapé mostra "Atualizado em" com a data da última mudança publicada.
- A nota do começo da cartilha (o bloco que começa com `STATUS: RASCUNHO`) é só para os autores: ela não aparece no site.

## Acessibilidade

O botão com o bonequinho, na barra do topo de todas as telas, abre:

- **Ouvir esta página**: lê o texto da tela com a voz do próprio celular. Ela pula as fontes "(Fonte: N)" e as marcas de revisão.
- **Tamanho do texto**: 4 tamanhos. O site lembra a escolha.
- **Alto contraste**: preto no branco, com bordas fortes. O site lembra a escolha.
- Além do painel, cada pergunta e cada resultado de "Pra onde eu vou?", e cada cartão e caso do teste, têm um botão **Ouvir** que lê só aquela tela.
- **Libras**: liga o widget oficial **VLibras** (Governo Federal). Ele fica desligado por padrão, para não gastar dados de quem não usa. Ao ligar, a página recarrega e o botão das mãos aparece no canto da tela. Precisa de internet.

## Funcionar sem internet

Depois da primeira visita, o site fica guardado no celular e abre mesmo sem internet. Com internet, ele sempre busca a versão mais nova. Se a internet demorar mais de 3 segundos, mostra a cópia guardada. No celular, dá para "Adicionar à tela inicial" e usar como aplicativo. Se criar uma página nova, inclua o nome dela na lista `ARQUIVOS` do `site/sw.js`.

Quando o `site/sw.js` muda (troque o número em `CACHE`, como `sus-v7` → `sus-v8`, a cada mudança no site), quem já tinha o site guardado vê o aviso **"Tem uma versão nova do site. Toque para atualizar."**

## Cartilha em PDF

No "Sobre" e no fim da cartilha há um link para baixar o livreto em PDF. O `build.py` copia `impresso/pdf/cartilha-A5.pdf` para `site/cartilha-para-imprimir.pdf` (essa cópia não vai para o git). Se o texto de `conteudo/` (ou o layout do impresso) mudou depois do último PDF, o `build.py` avisa: **"o texto mudou depois do último PDF"**. Aí gere o PDF de novo (ver `impresso/README.md`) e faça commit dele.

## Testes automáticos

A pasta `site/testes/` tem um teste que abre o site num navegador e confere:

- acessibilidade (axe) em todas as páginas e nas telas do "Pra onde eu vou?" e do teste;
- que cada "Sim" do "Pra onde eu vou?" leva ao resultado certo e que todo resultado abre;
- que o "Mito ou verdade" e o "Você decide" vão até o fim e dão o selo;
- a busca do "Palavras do SUS";
- links internos quebrados;
- que nenhuma página fica mais larga que a tela do celular;
- erros de JavaScript.

O GitHub roda esse teste a cada mudança. **Se algum falhar, o site não é publicado** e a aba Actions mostra o que quebrou. Para rodar no computador:

```bash
python3 site/build.py
cd site/testes && npm install && npx playwright install chromium && npm test
```

## Ajudas de leitura

- **Cartilha em texto:** uma linha verde no topo mostra quanto já foi lido. Depois de rolar uma tela, aparece o botão "Seções", com a lista das seções e a marca "você está aqui".
- **Sem internet:** se o site abrir da cópia guardada, aparece o aviso "Sem internet".
- **Selo:** quem ganha o selo no teste vê "Você já tem o selo" na tela inicial e no menu do teste. Fica guardado só no celular.

## Palavras tocáveis

As palavras de `conteudo/palavras.md` ficam sublinhadas com pontinhos na cartilha, no "Conheça o SUS", no "Pra onde eu vou?" e em "Seus direitos". O `build.py` marca a 1ª vez que cada palavra aparece em cada seção (não marca títulos, negritos, links nem as Referências; "SUS" nunca é marcado). Ao tocar, abre um balão com a explicação, o botão Ouvir e o link para o "Palavras do SUS". Para incluir uma palavra, basta pô-la em `palavras.md`.

## Suas respostas (Pra onde eu vou?)

No resultado, "Suas respostas" mostra o que a pessoa respondeu, com "Mudar" em cada pergunta. O texto curto de cada pergunta é a linha `Curta:` em `conteudo/pra-onde-eu-vou.md`. Quem abre um resultado por link direto não vê a lista.

## Minha UBS

Na tela inicial e nos resultados do postinho há o cartão **"Minha UBS"**. A pessoa escreve o nome e o telefone do postinho dela e, se quiser, o nome e o telefone do agente comunitário. Fica guardado só no aparelho (`localStorage`, chave `sus-minha-ubs`); nada é enviado. O site não inventa nenhum número.

## Passos do encaminhamento

A lista numerada da seção 3 ("Como chegar ao especialista: o encaminhamento") ganha um desenho em cada passo, na cartilha e no 2º andar do "Conheça o SUS". Cada passo acende quando aparece na tela. Os desenhos ficam em `ICONES_PASSOS`, no `build.py`, na ordem dos passos; se o número de passos mudar, o `build.py` avisa e mostra a lista sem desenho.

## Seus direitos em grupos

A página "Seus direitos" mostra os direitos da seção 7 em 4 grupos com ícone (Atendimento, Respeito, Informação e Remédios e documentos). Cada direito é um cartão que abre e fecha; o botão "Abrir todos" abre todos. O texto é o mesmo da cartilha. O grupo de cada direito sai das palavras do título, em `GRUPOS_DIREITOS` no `build.py`. Se um direito novo não couber em nenhum grupo, o `build.py` avisa.

## Resultado do "Pra onde eu vou?"

Os blocos do resultado (o que faz, o que levar, horário, onde fica...) têm ícone e abrem e fecham, com o primeiro aberto. No resultado do SAMU, tudo fica aberto: na emergência, nada para tocar. A barra do topo (e a cor do navegador no celular) fica vermelha no SAMU, amarela na UPA e verde no postinho. O botão Ouvir lê também os blocos fechados.

## Teste

Cada jogo sorteia uma ordem nova para os cartões e os casos. No fim, "Reveja o que você errou" mostra a explicação de cada erro.

## Modo escuro

O site segue o modo escuro do celular. No painel de acessibilidade, o botão "Modo escuro" liga ou desliga, e a escolha fica guardada (`sus-tema`). Com "Alto contraste" ligado, o site fica claro. As cores do modo escuro estão no fim do `estilo.css` (bloco "MODO ESCURO"). Cada página tem no `<head>` um script curto que liga o modo escuro antes de desenhar a tela, para ela não piscar. Os testes rodam o axe também no modo escuro.

## Busca geral

No "Palavras do SUS", com 3 letras ou mais, a busca mostra também os trechos da cartilha e de "Seus direitos" que citam o que foi digitado ("vacina" acha a seção 2 e a situação da seção 6), com link para o lugar. O `palavras.js` lê as próprias páginas `cartilha.html` e `direitos.html`, então nada precisa ser mantido à parte. Dá para abrir já com uma busca: `palavras.html?q=vacina`.

## Cartão de bolso

`cartao.html` é um cartão do tamanho de um cartão de banco, para imprimir, recortar e dobrar. A frente tem os números em negrito de "Outros números úteis" (seção 5 da cartilha); o verso tem o "Minha UBS" guardado no celular ou linhas para escrever à mão. Enquanto a cartilha for rascunho, o cartão impresso diz isso. O link fica no "Sobre" e no cartão "Minha UBS".

## Leitura automática e compartilhar um resultado

- No painel de acessibilidade, **"Ler as perguntas sozinho"** faz o "Pra onde eu vou?" e o teste lerem cada tela quando ela aparece (chave `sus-ler-sozinho`).
- No resultado do "Pra onde eu vou?", **"Mandar este resultado para alguém"** manda o link direto daquele resultado (ex.: `pra-onde.html#r-upa`).

## Continuar de onde parou, instalar e QR code

- **Cartilha:** o site guarda no celular a última seção lida (`sus-cartilha-parou`). Na próxima visita, aparece "Você parou em ... · Continuar de onde parei".
- **Tela inicial:** no Android, quando o navegador permite instalar, aparece o botão "Pôr o site na tela do celular". No iPhone, aparece como fazer pelo menu Compartilhar. Quem já abriu pelo ícone não vê nada.
- **Cartão de bolso:** o verso traz o QR code do site (o mesmo de `impresso/qr-site.svg`).

## Versão, transparência do contador e vibração

- **Versão:** o "Sobre" mostra "Versão N", o número de `CACHE` no `site/sw.js` (troque a cada mudança no site). Serve para saber, num teste, se o celular está com a versão mais nova.
- **O que foi contado:** no "Sobre", "Ver o que foi contado nesta visita" lista os eventos enviados ao GoatCounter nesta aba (guardados em `sessionStorage`, chave `sus-contado`).
- **Vibração:** no teste, o celular vibra de leve ao acertar e duas vezes ao errar (só onde há vibração; nada com "reduzir movimento").

## Teste rápido do AVC

Na pergunta do AVC do "Pra onde eu vou?", o link "Faça o teste rápido do AVC" abre os passos do "Teste rápido do AVC" da seção 5 da cartilha, um por tela (`#avc-1`, `#avc-2`...). "Sim" (deu errado) leva ao resultado do 192; "Não" passa ao próximo passo. O texto sai da cartilha (`ler_teste_avc`, no `build.py`), com a marca [REVISAR] que estiver logo depois da lista. Se o teste sair da cartilha, o link some.

## Conferir os links das referências

Todo dia 3, o GitHub roda `site/testes/conferir_links.py` (`.github/workflows/conferir-links.yml`). Se um link da seção 8 da cartilha quebrar, ele abre um aviso na aba Issues. Links que o site recusa abrir de forma automática (comum no gov.br) aparecem à parte, para conferir no navegador. Para rodar no computador: `python3 site/testes/conferir_links.py`.

## No computador

- A tela inicial fica em duas colunas: o desenho à esquerda e os botões à direita. As outras páginas continuam numa coluna de celular, que é mais fácil de ler.
- Computador não faz ligação. Ao clicar em um botão de ligar (192 ou outro número), aparece o aviso "Ligue de um telefone para 192".

## Compartilhar

- **Prévia do link:** ao mandar o link no WhatsApp ou nas redes, aparece título, frase e a imagem `compartilhar.jpg`. O `build.py` coloca essas marcas em todas as páginas, com o título e a descrição de cada uma. O endereço do site fica em `SITE_URL`, no `build.py`. Se o endereço mudar, troque lá.
- **Botões de compartilhar:** na tela inicial, no fim de "Pra onde eu vou?" e no fim do "Mito ou verdade". No celular, abrem o menu de compartilhar. No computador, abrem o WhatsApp.
- **Selo:** quem ganha o selo pode mandar ou salvar uma imagem quadrada dele. A imagem é feita no próprio aparelho; nada é enviado para servidor.
- **Como chegar:** nos resultados de UPA e postinho, o botão abre o mapa do celular com a busca "UPA 24h" ou "Unidade Básica de Saúde". O site não guarda endereços.

## Contador de visitas

O site conta as visitas com o **GoatCounter** (gratuito, não usa cookies e não guarda dados pessoais). Para ver os números, entre no painel com a conta dos autores: https://desmistificando-sus.goatcounter.com

Para desligar, troque o endereço em `var CONTADOR = "..."` no fim de `site/app.js` por `""`. Abrir o site no próprio computador (fora do GitHub Pages) não conta visita.

### Eventos para o TCC (C3)

Além das visitas, o site conta **onde as pessoas chegam e o que usam**. No painel, cada evento aparece com o nome começando por `evento/`. Nenhum evento leva dado pessoal: nada do que a pessoa digita (busca, "Minha UBS") é enviado, e os testes automáticos conferem isso.

| Evento | Quando conta |
|---|---|
| `pra-onde/comecou` | Tocou em "Começar" no "Pra onde eu vou?" |
| `resultado/samu`, `resultado/upa`, `resultado/ubs`, `resultado/encaminhamento`, `resultado/duvida` | Chegou a esse resultado |
| `teste-avc/comecou`, `teste-avc/nenhum-deu-errado` | Abriu o teste rápido do AVC / chegou ao fim sem nenhum "Sim" |
| `teste/mitos/comecou`, `teste/casos/comecou` | Começou "Mito ou verdade" ou "Você decide" |
| `teste/mitos/6-de-8`, `teste/casos/7-de-8` (etc.) | Pontuação no fim de cada jogo |
| `teste/selo` | Ganhou o selo "Sei usar o SUS" |
| `palavra/regulacao` (etc.) | Tocou numa palavra sublinhada (mostra quais palavras confundem mais) |
| `instalar/aceitou`, `instalar/desistiu` | Tocou em "Pôr o site na tela do celular" e aceitou ou desistiu |
| `instalar/iphone-outro-navegador` | No iPhone, fora do Safari (Chrome etc.), tocou em "Copiar o endereço" para abrir no Safari |
| `ligar/192`, `ligar/193`, `ligar/136`, `ligar/188`, `ligar/minha-ubs`, `ligar/outro` | Tocou num botão de ligar (nunca o número do "Minha UBS") |
| `mapa/upa`, `mapa/ubs` | Tocou em "Ver no mapa o mais perto" |
| `minha-ubs/guardada` | Guardou o "Minha UBS" (só o fato; os dados ficam no celular) |
| `compartilhar/...` | Tocou em compartilhar (o nome diz a página ou o resultado) |
| `cartao-de-bolso/imprimir` | Tocou em "Imprimir o cartão" |
| `acessibilidade/ouvir`, `texto-maior`, `contraste`, `escuro`, `libras`, `ler-sozinho` | Usou cada ajuda de acessibilidade (conta ao ligar) |

O "Sobre" tem a seção "Sua privacidade", que explica isso ao público. Para o TCC, os números do painel podem ser exportados em CSV (no GoatCounter: Settings › Export).

## Antes de divulgar

O site está no ar só para os autores verem no celular. Ele mostra a faixa "RASCUNHO · NÃO PUBLICAR" e pede aos buscadores que não o mostrem (`noindex`). Pela regra do projeto, todo conteúdo médico precisa ser revisado pelos autores antes de divulgar. Depois da revisão, tire a faixa `rascunho` e a linha `noindex` dos templates.

Atenção: os botões de compartilhar já funcionam. Enquanto o conteúdo for rascunho, usem só entre os autores e o orientador.
