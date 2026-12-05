# Próximos passos da cartilha

> **STATUS: RASCUNHO — pendente de revisão dos autores.**
> Plano feito em 5 dez. 2026 a partir de `projeto.md`, do estado do repositório e de uma pesquisa na internet. As decisões de escopo, de método e de conteúdo médico são dos autores e do orientador.

## Onde estamos

| Parte | Situação |
|---|---|
| Texto da cartilha (`conteudo/cartilha.md`) | Rascunho completo, 8 seções. 53 marcas `[REVISAR]`, 11 `[TELEFONE LOCAL]`, 6 referências "Não conferido" (as 3 leis do Planalto foram conferidas em 5 dez. 2026). |
| Site (`site/`) | Etapas 1 a 5 prontas e no ar como rascunho (faixa "RASCUNHO" e `noindex`). Contador de visitas ligado. |
| Versão impressa (`impresso/`) | Rascunho do livreto A5 (24 páginas) gerado de `conteudo/` em 5 dez. 2026. Banner 60 x 90 cm em rascunho. Ver `impresso/README.md`. |
| Vídeos (`videos/`) | Só o guia de estilo. Nenhum roteiro. |
| Divulgação | Não começou. |

**Atenção ao prazo.** O cronograma do projeto previa a divulgação entre agosto e dezembro de 2026. Hoje é dezembro de 2026, e a cartilha ainda não foi revisada. Vale combinar com o orientador um cronograma novo antes de seguir.

## O que a pesquisa encontrou

### 1. Legibilidade: o texto já está perto do 6º ano

Medi o índice de Flesch adaptado para o português (Martins et al., 1996) em cada seção. Pela escala mais citada, 50 a 75 = "fácil" (do 6º ao 9º ano) e 75 a 100 = "muito fácil" (até o 5º ano). O resultado é só um indicador: a fórmula foi calculada aqui com uma contagem de sílabas automática e aproximada.

| Seção | Palavras por frase | Índice |
|---|---|---|
| 1. O que é o SUS | 10,0 | 72 |
| 2. Atenção Primária | 7,5 | 65 |
| 3. Atenção Secundária | 6,4 | **56** |
| 4. Atenção Terciária | 7,0 | 60 |
| 5. Urgência e emergência | 6,8 | 68 |
| 6. Pra onde eu vou? | 5,1 | 84 |
| 7. Seus direitos | 9,6 | 64 |
| **Total** | **7,0** | **69** |

- As frases já são curtas: média de 7 palavras. Só 7 frases passam de 20 palavras (seções 1, 5 e 7).
- As seções 3 e 4 são as mais difíceis por causa das palavras longas (especialista, encaminhamento, regulação). Dá para trocar algumas por palavras do dia a dia.
- **Sigla sem explicação:** `CAPS` (seção 6) aparece sem dizer o que é. As outras (UBS, UPA, SAMU, AVC, UTI, CVV) já são explicadas na primeira vez.

### 2. Validação: o método mais usado em cartilhas de saúde no Brasil

Os estudos brasileiros de construção de cartilhas costumam validar em duas etapas ([Unicamp, 2025](https://prp.unicamp.br/inscricao-congresso/resumos/2025P24472A38006O6086.pdf); [Cad. Saúde Coletiva, 2023](https://scielosp.org/pdf/csc/2023.v28n8/2215-2226/pt); [UFC, 2022](https://repositorio.ufc.br/bitstream/riufc/74688/1/2022_dis_akbcosta.pdf)):

1. **Juízes especialistas** (saúde e, às vezes, comunicação ou design) avaliam com o **IVCES** (Instrumento de Validação de Conteúdo Educativo em Saúde). Cada item é aceito com IVC (Índice de Validade de Conteúdo) de 0,80 ou mais.
2. **Público-alvo** avalia a compreensão e a aparência. É comum usar o **SAM** (*Suitability Assessment of Materials*, 30 itens) ([USP](https://repositorio.usp.br/directbitstream/3ab8a7a7-5e39-4ed5-8103-dfdfc428576f/TURRINI)).

**Isso muda o escopo do projeto.** O `projeto.md` diz que o conteúdo será validado "por revisão bibliográfica e análise crítica de materiais informativos". Ele **não prevê** juízes nem testes com pessoas. Incluir essa etapa é decisão dos autores e do orientador.

**Ética.** Consultar pessoas é pesquisa com seres humanos. A Resolução CNS 510/2016 (art. 1º, parágrafo único, I) dispensa do sistema CEP/Conep só a "pesquisa de opinião pública com participantes não identificados". O Ofício Circular Conep 17/2022 lembra que, mesmo dispensado, o protocolo pode precisar de análise ética na própria instituição ([texto da resolução](https://fm.unb.br/images/cep/2021/19_-_Reso-510-2016.pdf); [Ofício 17/2022](https://fcfrp.usp.br/wp-content/uploads/sites/528/2024/12/Oficio-Circular-17-2022.pdf)). **Antes de mostrar a cartilha a qualquer pessoa para avaliá-la, consultem o CEP da EMESCAM.**

### 3. Telefones locais: a pesquisa não achou fonte oficial atual

A regra do projeto é não inventar telefones. Por isso, **nada foi colocado na cartilha**. O que apareceu:

| Contato | O que achei | Situação |
|---|---|---|
| Ouvidoria da Saúde de Vitória | Nenhum número próprio. A prefeitura tem o "Fala Vitória 156" para reclamações em geral ([Folha Vitória](https://www.folhavitoria.com.br/geral/confira-os-servicos-com-plantao-especial-nos-dias-24-e-31-de-dezembro-em-vitoria/)). | Os autores devem confirmar com a Semus (Secretaria Municipal de Saúde) se o 156 recebe manifestações sobre saúde. |
| Ouvidoria da SESA-ES | Notícia de **2019** com telefones (27) 3347-5732 / 3347-5733 e e-mail ouvidoriasus@sesa.es.gov.br ([es.gov.br](https://www.es.gov.br/Noticia/ouvidoria-da-sesa-recebe-mais-de-tres-mil-manifestacoes-de-usuarios-do-sus-em-2019)) | Antigo. Confirmar em saude.es.gov.br ou por telefone. |
| Toxcen-ES (hoje **CIATox-ES**) | 0800 283 9904, 24 horas, grátis. Mudou de nome para CIATox. Um comunicado sem data fala de troca temporária de contatos ([es.gov.br](https://www.es.gov.br/Noticia/comunicado-ciatox-alteracao-temporaria-nos-contatos)). | Confirmar se o número vale hoje e trocar "Toxcen" por "CIATox-ES" na cartilha. |

### 4. Acessibilidade do site: poucos ajustes

Rodei o verificador automático axe-core (regras WCAG 2.1 AA) nas 12 telas principais:

- **Contraste do vermelho.** Texto branco sobre o vermelho `#E63946` tem contraste 4,2:1. O mínimo para texto normal é 4,5:1. Afeta o botão "192", o selo de alerta e os botões de ligar. Correção: escurecer o vermelho dos botões para `#D62839` (contraste 5,0:1), mantendo a cor da identidade nas ilustrações.
- **Ajustes pequenos:**
  - a tela inicial não tem título principal (`h1`);
  - a tabela da cartilha não rola pelo teclado;
  - a faixa de rascunho e o botão de emergência ficam fora das regiões da página.

Os ajustes técnicos podem ser feitos pelo Claude sem mexer no conteúdo.

## Plano

> Antes da versão impressa, ver também `REVISAO_GERAL.md` (5 dez. 2026): correções, conteúdo, funcionalidades novas e estética, com a ordem sugerida.

Quem faz: **A** = autores, **O** = orientador, **C** = Claude.

### Fase 1: revisão do conteúdo (prioridade máxima; nada é publicado antes)

| # | Tarefa | Quem |
|---|---|---|
| 1.1 | Combinar o cronograma novo e decidir se haverá validação com juízes e público-alvo (ver item 2 da pesquisa). | A + O |
| 1.2 | Revisar os 53 `[REVISAR]`. Sugestão: dividir as seções entre os três autores e cruzar a revisão. | A |
| 1.3 | Conferir as 6 referências "Não conferido" (as 3 leis do Planalto foram conferidas em 5 dez. 2026). Os sites do Planalto e da BVS bloqueiam acesso automático. | A (ou C, pelo navegador do computador de vocês) |
| 1.4 | Confirmar os telefones locais (item 3 da pesquisa) e trocar Toxcen por CIATox-ES. | A |
| 1.5 | ~~Explicar `CAPS` na primeira vez. Simplificar palavras das seções 3 e 4.~~ Feito em 5 dez. 2026 (ver `conteudo/PROPOSTA_LINGUAGEM.md`). Falta conferir as 4 novas marcas `[REVISAR]`. | C propõe, A aprova |
| 1.6 | Revisar `conteudo/pra-onde-eu-vou.md` e `conteudo/teste.md`, que repetem textos da cartilha. | A |

### Fase 2: ajustes técnicos do site (pode correr junto com a Fase 1)

| # | Tarefa | Quem |
|---|---|---|
| 2.1 | Corrigir contraste do vermelho, `h1` da tela inicial, tabela e regiões (item 4). | C |
| 2.2 | Testar em celulares reais: Android simples, iPhone, internet fraca, modo sem internet, VLibras, "Ouvir". Roteiro pronto em `TESTES_NO_CELULAR.md`. | A |
| 2.3 | Depois da revisão: tirar a faixa "RASCUNHO" e o `noindex`, e definir a licença (sugestão: Creative Commons BY-NC-SA, para secretarias poderem reproduzir). | A decide, C faz |

### Fase 3: versão impressa

| # | Tarefa | Quem |
|---|---|---|
| 3.1 | Escolher formato e número de páginas. O orçamento é de R$ 2,90 por exemplar (500 unidades), o que sugere um livreto pequeno: pedir orçamento à gráfica antes de diagramar. | A |
| 3.2 | ✔ Rascunho feito em 5 dez. 2026: gerar a diagramação a partir de `conteudo/` (mesmo texto do site), com QR code para o site. | C |
| 3.3 | Ficha catalográfica com a biblioteca da EMESCAM; ver com o orientador se vale pedir ISBN. | A |
| 3.4 | ✔ Rascunho feito em 5 dez. 2026: banner (5 unidades) com o caminho das três portas e o QR code. | C faz, A aprova |

### Fase 4: vídeos e divulgação

| # | Tarefa | Quem |
|---|---|---|
| 4.1 | ✔ Rascunho feito em 5 dez. 2026 (`videos/roteiros.md`): roteiros de vídeos curtos (um por porta, um de mitos), usando o texto de `conteudo/` e o `videos/GUIA_DE_ESTILO.md`. | C escreve, A revisa |
| 4.2 | Contato com a Semus Vitória, escolas e ONGs. Levar a cartilha revisada e o link do site. | A |
| 4.3 | Acompanhar visitas pelo GoatCounter e registrar para o TCC. | A |
| 4.4 | Resumo para congresso (o orçamento prevê submissão). | A + O |

## Próximo passo sugerido

1. **Agora (Claude):** fazer os ajustes técnicos da Fase 2.1 e propor as mudanças de linguagem da 1.5 para os autores aprovarem.
2. **Esta semana (autores):** decisão 1.1 com o orientador e começo da revisão 1.2.
