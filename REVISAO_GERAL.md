# Revisão geral antes da versão impressa

> **STATUS: RASCUNHO — pendente de revisão dos autores.**
> Análise feita em 5 dez. 2026 com:
> - leitura completa de `conteudo/` (cartilha, roteiro "Pra onde eu vou?" e teste);
> - revisão do código do site;
> - fotos de todas as telas em celular comum (390 px), celular pequeno (320 px, com texto em 140%) e computador (1366 px);
> - prévia de impressão da cartilha em A4.
>
> Quem faz: **A** = autores, **C** = Claude. Esforço: ● pequeno, ●● médio, ●●● grande.

## Resumo

O site está bonito, coerente e funciona. Não achei erro grave. Os pontos mais importantes são:

1. **O botão de acessibilidade cobre partes da tela** (o botão "Sim" das perguntas, o texto do 1º andar). Isso atrapalha justamente quem mais precisa de ajuda.
2. **O texto de "Pra onde eu vou?" e do teste não acompanhou a nova linguagem da cartilha.** Hoje há duas versões do mesmo texto, o que vai contra a regra do projeto de manter tudo igual.
3. **A página da cartilha abre com as notas internas dos autores** (status, conferência de fontes). O leitor vê primeiro um bloco técnico.
4. **Na prévia de impressão, o botão de acessibilidade aparece em cima do texto.** Isso precisa estar certo antes da versão impressa.
5. **Faltam ideias simples que ajudam muito na divulgação e no TCC:** a prévia bonita no WhatsApp, o botão de compartilhar e a contagem de quais resultados as pessoas recebem.

---

## A. Correções (antes de imprimir)

> **Feito em 5 dez. 2026 (A1 a A10).** O botão de acessibilidade foi para a barra do topo, o 192 da tela inicial ganhou um rodapé próprio e a ilustração ficou mais baixa. O VLibras agora liga e desliga no painel de acessibilidade. O `build.py` avisa sobre as palavras de `conteudo/PALAVRAS_DIFICEIS.md`.

| # | O quê | Onde | Por que importa | Quem | Esforço |
|---|---|---|---|---|---|
| A1 | O botão flutuante de acessibilidade cobre conteúdo: o botão **Sim** na pergunta de AVC, o título do 1º andar em "Conheça o SUS" e parte do card principal na tela inicial. Na tela inicial, o botão "Emergência? 192" também cobre a descrição de "Pra onde eu vou?". **Proposta:** levar o botão de acessibilidade para a barra do topo, como um ícone ao lado do 192, e deixar a ilustração da tela inicial um pouco mais baixa, para o card principal aparecer inteiro na primeira tela. | todas as telas | quem usa letra grande ou tem pouca prática com celular pode tocar no botão errado | C | ●● |
| A2 | O texto de "Pra onde eu vou?" ficou diferente da cartilha. Ele ainda diz "exame mais complexo", "Seu pedido entra na regulação" e "Mantenha seu telefone e endereço atualizados na UBS". **Proposta:** igualar agora e fazer o `build.py` avisar quando um texto repetido ficar diferente da cartilha. | `conteudo/pra-onde-eu-vou.md` | regra do projeto: um texto só, igual em todo lugar | C (A aprova) | ● |
| A3 | A página da cartilha abre com o bloco "STATUS: RASCUNHO / Marcas usadas / Conferência de fontes", que é nota para os autores. **Proposta:** o site mostra só a faixa "RASCUNHO" no topo, e a nota fica apenas no arquivo `.md`. | `cartilha.html` | a primeira coisa que o leitor vê deve ser o conteúdo | C | ● |
| A4 | Impressão: o botão de acessibilidade (e o VLibras, quando carrega) aparece por cima do texto. | estilo de impressão | prévia para a versão impressa | C | ● |
| A5 | Na página da cartilha, o 192 é um botão flutuante, e nas outras páginas internas ele fica na barra do topo. **Proposta:** usar o mesmo padrão da barra. | `cartilha.html` | consistência e menos coisa cobrindo o texto | C | ● |
| A6 | O botão **Ouvir** lê também "Fonte: 12, 13" e as marcas REVISAR. **Proposta:** pular as fontes e as marcas na leitura em voz alta. | `app.js` | quem ouve recebe números soltos no meio da frase | C | ● |
| A7 | Modo sem internet: com internet fraca, o site espera a rede responder antes de usar a cópia guardada, e pode ficar muitos segundos em branco. **Proposta:** se a rede não responder em 3 segundos, mostrar a cópia guardada. | `sw.js` | o público costuma ter dados móveis fracos | C | ● |
| A8 | O VLibras (alguns MB) carrega em toda página, mesmo para quem não usa. **Proposta:** carregar só quando a pessoa tocar em "Libras" no painel de acessibilidade. | `app.js` | economiza dados móveis e deixa as páginas mais rápidas | C | ● |
| A9 | Com texto em 140% num celular pequeno, o título da barra quebra em 3 linhas ("Pra / onde eu / vou?") e a faixa de rascunho em 3 linhas. A barra fica alta e rouba espaço. **Proposta:** a barra não aumenta junto com o texto, e o título corta com "…" se não couber. | barra do topo | quem aumenta o texto fica com pouco espaço útil | C | ● |
| A10 | Em "Conheça o SUS", o botão "Pra onde eu vou?" quebra a linha com o texto alinhado à esquerda, diferente do botão "Ligar 192" ao lado. | `conheca.html` | acabamento | C | ● |

## B. Conteúdo (decisão dos autores)

### B1. Inconsistências dentro da própria cartilha

| # | O quê | Sugestão |
|---|---|---|
| B1.1 | A tabela da seção 1 ainda diz "Casos graves e tratamentos **complexos**", mas o título da seção 4 agora diz "casos mais graves". A seção 1 também usa "do simples ao complexo" duas vezes. | Trocar para "Casos graves e tratamentos mais difíceis". |
| B1.2 | Na tabela, a coluna "Onde fica" do 2º degrau diz "Especialistas e exames", que não é um lugar. | "Policlínicas e centros de especialidades". |
| B1.3 | Na seção 2, "Vacinas" aparece duas vezes seguidas na lista do que o postinho resolve ("Consultas, exames e vacinas" e logo depois "Vacinas para..."). | Juntar em um item só. |
| B1.4 | Situação 1 (gripe): "Procure a **emergência** se aparecer falta de ar forte". Na lista de sinais de alerta, falta de ar forte é "**ligue 192**". | Usar a mesma orientação nos dois lugares. **Feito em 10 dez. 2026: "ligue 192".** |
| B1.5 | Situação 7 (corte): "Aperte o corte com um pano limpo no caminho" é uma orientação de primeiros socorros **sem fonte**. | Pôr uma fonte oficial ou marcar [REVISAR]. **Feito em 10 dez. 2026: a dica foi retirada.** |
| B1.6 | O texto usa aspas retas ("postinho") em vários lugares. | Aspas tipográficas (“postinho”) ficam mais bonitas no impresso. O Claude pode trocar automaticamente. |

### B2. Pendências que já estão marcadas (lembrete das mais importantes)

- **UPA ou SAMU no infarto e no AVC:** a página da UPA e a do SAMU dizem coisas diferentes. A cartilha segue o SAMU (ligue 192). Esta é a decisão de conteúdo mais importante, porque aparece em três lugares: na cartilha, em "Pra onde eu vou?" e no teste.
- **Definições de urgência e emergência:** estão sem fonte oficial conferida (Portaria 1.600/2011).
- **Teste rápido do AVC (sorria, levante os braços, repita):** não está nas páginas do Ministério. Indicar a fonte ou retirar.
- **Acompanhante:** a Lei 14.737/2023 mudou o direito a acompanhante (ref. 20).
- **Toxcen-ES:** hoje se chama **CIATox-ES**. Confirmar o 0800.
- **58 marcas [REVISAR] e 11 [TELEFONE LOCAL].**

### B3. Temas que podem entrar (só com fonte oficial)

São sugestões. O Claude não escreve nenhuma sem uma fonte oficial que a sustente.

| Tema | Por que ajudaria |
|---|---|
| **Cartão SUS:** o que é e como fazer | a cartilha pede "Cartão SUS, se tiver", mas não explica como conseguir |
| **Aplicativo Meu SUS Digital** (oficial do Ministério) | carteira de vacina, exames e histórico no celular |
| **Farmácia Popular** | complementa o item sobre remédios gratuitos |
| **Dor de dente** | aparece como "não é caso de SAMU", mas não diz aonde ir |
| **"Palavras do SUS"**, um glossário curto (UBS, UPA, SAMU, regulação, encaminhamento, prontuário, triagem) | funciona bem no impresso, como verso da capa, e no site |

---

## C. Funcionalidades novas

> **Feito em 5 dez. 2026: C1, C2, C5, C6, C7, C9, C10 e C12** (e C8, junto com o grupo A). C3 feito em 5 dez. 2026 (eventos no GoatCounter, sem dados pessoais; lista em `site/README.md`). Faltam C4 e C11, que dependem da decisão dos autores. Em C7, as 36 palavras de `conteudo/palavras.md` usam só explicações que já estão na cartilha, com as mesmas fontes e marcas `[REVISAR]`; os autores precisam revisar.

| # | Ideia | Para quê | Quem | Esforço |
|---|---|---|---|---|
| C1 | ✔ **Prévia no WhatsApp**: título, frase e imagem (ilustração das três portas) quando alguém compartilha o link | a divulgação vai acontecer principalmente pelo WhatsApp; hoje o link aparece sem imagem | C | ● |
| C2 | ✔ **Botão "Compartilhar"** no resultado de "Pra onde eu vou?", no selo do teste e na tela inicial (abre o menu de compartilhar do celular) | cada pessoa vira divulgadora | C | ● |
| C3 | **Contar no GoatCounter quais resultados e pontuações aparecem** (ex.: quantas pessoas chegaram em "Ligue 192", "UPA" ou "Postinho"; média de acertos no teste), sem dados pessoais | dá **números para o TCC** sobre o uso da cartilha | C (A decide) | ● |
| C4 | **"Esta página ajudou? Sim / Não"**, anônimo | avaliação simples da clareza. ⚠ É consulta a pessoas: falar com o CEP antes (ver `PROXIMOS_PASSOS.md`) | A decide, C faz | ● |
| C5 | ✔ **Botão de ouvir em cada pergunta e em cada resultado** de "Pra onde eu vou?" (ícone de alto-falante ao lado) | ajuda quem lê com dificuldade, justamente no momento da dúvida | C | ● |
| C6 | ✔ **"Como chegar"** no resultado UPA ou postinho: abre o mapa do celular buscando "UPA 24h perto de mim" ou "Unidade Básica de Saúde perto de mim" | a pessoa sai do resultado já com o caminho. Não inventa endereço: é uma busca no mapa | C | ● |
| C7 | ✔ **Página "Palavras do SUS"** (glossário, item B3), com busca | consulta rápida; serve também para o impresso | C escreve a partir da cartilha, A revisa | ●● |
| C8 | ✔ **"Atualizado em" (data)** no rodapé de todas as páginas, gerado automaticamente | material de saúde precisa mostrar se está atualizado | C | ● |
| C9 | ✔ **Versão para computador**: hoje é uma coluna de celular no meio da tela. Em telas largas, ilustração à esquerda e botões à direita; no computador, o 192 mostra "Ligue 192 do seu telefone" em vez de tentar ligar | apresentações na banca, em eventos e em computadores das UBS | C | ●● |
| C10 | ✔ **Página de "não encontrado" (404)** com o visual do site e o botão de voltar ao início | hoje um link errado mostra a página padrão do GitHub | C | ● |
| C11 | **Licença** (sugestão: Creative Commons BY-NC-SA) no "Sobre" e no impresso | secretarias e escolas podem reproduzir a cartilha sem pedir permissão | A decide, C faz | ● |
| C12 | ✔ **Telefones locais em um só arquivo** (`conteudo/contatos.md`), usados pela cartilha, pelo site e pelo impresso | quando os autores confirmarem um número, ele muda em todos os lugares de uma vez | C | ● |

## D. Estética (para deixar ainda mais bonito)

> **Feito em 5 dez. 2026: D1, D2, D4, D5, D6, D7 e D8.** D7 vale para Android; o iPhone mostra a tela branca padrão. Em D1, a ambulância ficou de fora: o resultado do SAMU mostra o telefone tocando, e o foco ali é ligar. Em D2, os personagens estão nos resultados de "Pra onde eu vou?": a pessoa da tela inicial (UPA), uma pessoa idosa com bengala (postinho), uma mãe com bebê (encaminhamento) e uma pessoa em cadeira de rodas (dúvida). No teste "Você decide", cada caso mostra quem conta a história (desenhos em `site/personagens.js`).

| # | Ideia | Esforço |
|---|---|---|
| D1 | ✔ **Bonequinho nos resultados:** em "Pra onde eu vou?", o mesmo bonequinho da tela inicial aparece entrando na porta certa (UBS, UPA ou ambulância). Liga o resultado à história da tela inicial. | ●● |
| D2 | ✔ **Mais personagens:** variações do bonequinho (pessoa idosa, mãe com bebê, pessoa com bengala ou cadeira de rodas) nas telas de resultado e no teste. Mostra que o SUS é para todos e conversa com o princípio da equidade da seção 1. | ●● |
| D3 | **Tela inicial mais "app":** ilustração um pouco mais baixa e o card "Pra onde eu vou?" logo abaixo, na primeira tela. Resolve também parte do A1. | ● |
| D4 | ✔ **Selo do teste como imagem para compartilhar** (C2): um cartão quadrado com o selo "Sei usar o SUS" e o link, no tamanho certo para os status do WhatsApp e do Instagram. | ●● |
| D5 | ✔ **Transição entre perguntas:** a pergunta atual desliza para o lado e a próxima entra. Hoje ela só aparece. Respeita "reduzir movimento". | ● |
| D6 | ✔ **Ícones dos andares em "Conheça o SUS":** um ícone em cada andar (estetoscópio, lupa com exame, cama de hospital) e a setinha "›" centralizada. Hoje ela fica no canto de baixo e é pequena. | ● |
| D7 | ✔ **Tela de abertura do aplicativo instalado:** quando a pessoa usa "Adicionar à tela inicial", abrir com o fundo azul e o logo, em vez do fundo cinza-claro de hoje. | ● |
| D8 | ✔ **Aspas e travessões tipográficos** em todo o texto (ver B1.6). | ● |

---

## Ordem sugerida

1. **Agora, antes do impresso (C):** A1 a A10, B1.6, C8 e C12. São correções e ajustes sem mudar conteúdo médico. Entram junto D3 e D6, que são baratos.
2. **Autores:** decidir os itens B1 e B2 (principalmente UPA × SAMU) e responder se querem C4 e C11.
3. **Depois (C):** C1, C2, C5 e C6, que ajudam na divulgação. Em seguida D1, D2 e D4. ✔ Feito em 5 dez. 2026.
4. **Versão impressa:** começar depois dos itens 1 e 2, para o impresso já sair do texto revisado.
