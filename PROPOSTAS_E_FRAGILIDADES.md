# Revisão do projeto: fragilidades, melhorias e propostas

> **STATUS: RASCUNHO — pendente de revisão dos autores.**
> Revisão feita em 10 dez. 2026, a partir do estado do repositório (site versão 34, teste de vídeo v35, cartilha A5 de 36 páginas, folder A4, banner e roteiros de vídeo). As decisões de escopo, de método e de conteúdo médico são dos autores e do orientador. Onde uma ideia depende de algo que ainda não foi conferido numa fonte oficial, está escrito **(a confirmar)**.

> **Atualização em 10 dez. 2026 (revisão de conteúdo, ver `FUNDAMENTACAO.md` 4.10):** F13, F14 e F20 foram resolvidos. F2 foi resolvido em parte (UPA × SAMU e sangramento decididos). F1 e F3 diminuíram: nos textos ficaram 8 `[REVISAR]` e 1 `[TELEFONE LOCAL]`. As contagens abaixo são as de antes da revisão e incluíam legendas e arquivos de registro. F4 continua: os sites de legislação do Ministério da Saúde recusam acesso automático.

Legenda de quem decide ou faz:

- **A**: autores (conteúdo médico, decisões do TCC).
- **O**: orientador.
- **C**: pode ser feito no código, depois que os autores decidirem.

Este documento não repete o que já está em `PROXIMOS_PASSOS.md`, `REVISAO_GERAL.md` e na seção 5 do `FUNDAMENTACAO.md`. Ele aponta para esses arquivos quando o assunto já foi tratado lá.

---

## 1. Resumo em 5 pontos

1. **O conteúdo ainda é rascunho.** Há 31 marcas `[REVISAR]`, 5 `[TELEFONE LOCAL]`, 6 referências "Não conferido" e 11 decisões pendentes. Nada pode ser divulgado como final antes da revisão dos autores. Este é o principal gargalo do projeto.
2. **O prazo do projeto acabou.** O cronograma previa a divulgação de agosto a dezembro de 2026. Vale combinar um cronograma novo com o orientador.
3. **Falta testar com o público.** A cartilha ainda não foi validada com juízes (especialistas) nem com leitores leigos. Para ouvir pessoas, é preciso passar pelo Comitê de Ética (CEP).
4. **O site depende de uma conta pessoal.** O endereço do site e o QR code impresso no folder apontam para uma conta pessoal do GitHub. Se a conta mudar de nome ou for apagada, todos os folders impressos passam a levar a uma página que não existe.
5. **A parte técnica está sólida.** O site funciona sem internet, tem testes automáticos e de acessibilidade, e o texto sai de uma fonte só (`conteudo/`). As melhorias técnicas propostas aqui são de menor risco que os pontos 1 a 4.

---

## 2. Fragilidades a resolver

Ordenadas da mais grave para a menos grave.

### 2.1 Graves: impedem a divulgação

| # | Fragilidade | Por que importa | O que fazer | Quem |
|---|---|---|---|---|
| F1 | **Conteúdo médico sem revisão final.** 31 `[REVISAR]` (cartilha 14, palavras 11, contatos 1, pra-onde 1, propostas de linguagem 4). | Um erro de orientação pode mandar alguém grave para o lugar errado. | Revisar marca por marca. Usar a lista de `FUNDAMENTACAO.md` seção 5 (itens 1 a 11) como roteiro. | A, O |
| F2 | **Decisões clínicas em aberto.** UPA × SAMU para infarto, AVC, falta de ar e convulsão; "sangramento forte que não para" sem fonte; "perda de líquido" na gestante. | São as orientações de maior risco do guia. | Decidir e registrar a fonte de cada decisão (`FUNDAMENTACAO.md` 3.4, 3.5 e 3.8). | A, O |
| F3 | **Telefones locais sem fonte oficial.** 5 marcas `[TELEFONE LOCAL]` (cartilha 1, contatos 4). | Telefone errado em material impresso não tem como corrigir depois. | Conferir cada número numa página oficial (Prefeitura de Vitória, Sesa-ES) e anotar a data. Se não houver fonte, tirar o número. | A |
| F4 | **6 referências "Não conferido".** Portarias 2.436/2017, 4.279/2010, 1.559/2008, 1.600/2011, 1.820/2009 e o documento de classificação de risco de 2009 (ref. 14). | A regra do projeto é citar só fonte conferida. | Abrir cada texto oficial e marcar ✔ com a data. Decidir também se a citação é pela portaria original ou pela Portaria de Consolidação (`FUNDAMENTACAO.md` seção 5, item 9). | A |
| F5 | **Sem aprovação ética para ouvir pessoas.** | Testar a cartilha com o público, aplicar questionário ou usar o botão "Esta página ajudou?" para pesquisa exige CEP (Resolução CNS 510/2016). | Submeter o projeto de validação ao CEP antes de qualquer coleta com pessoas. | A, O |
| F6 | **Cronograma vencido.** | A banca e as parcerias (Secretarias, escolas) precisam de datas reais. | Novo cronograma: revisão → validação → impressão → divulgação. | A, O |

### 2.2 Importantes: podem causar problema depois da divulgação

| # | Fragilidade | Por que importa | O que fazer | Quem |
|---|---|---|---|---|
| F7 | **Endereço do site ligado a uma conta pessoal.** O QR code do folder leva a `gostodebanana306-ctrl.github.io/...`. | Se a conta mudar de nome, for apagada ou a pessoa sair do projeto, o QR impresso para de funcionar. Hoje só uma pessoa consegue publicar (risco de "uma pessoa só"). | Antes de imprimir em quantidade: (a) usar um endereço próprio (domínio da EMESCAM ou um domínio do projeto) que aponte para o site, e gerar o QR com esse endereço; ou (b) transferir o repositório para uma organização do GitHub com os três autores e o orientador como donos. | A, O, C |
| F8 | **Quem cuida do site depois do TCC?** | Endereços de UPA, horários e telefones mudam. Um material de saúde desatualizado pode orientar errado. | Definir um responsável (por exemplo, a liga acadêmica ou a Semus parceira), uma data de validade no material ("Informações conferidas em ...") e uma revisão a cada 6 meses. Se ninguém assumir, tirar o site do ar ou deixar um aviso de "material não atualizado". | A, O |
| F9 | **Sem licença de uso.** O repositório é público, mas não tem licença. | Sem licença, Secretarias e escolas não sabem se podem copiar e imprimir. | Escolher uma licença (sugestão já feita: CC BY-NC-SA 4.0 para o texto e as imagens; uma licença de software, como MIT, para o código). | A, O, C |
| F10 | **Publicação do site falha às vezes.** Das últimas 30 publicações, 8 falharam (o passo de publicar do GitHub Pages, não os testes). | Uma correção urgente pode não entrar no ar sem ninguém perceber. | Conferir o resultado de cada publicação. No código: fazer o passo de publicação tentar de novo sozinho uma vez. | C |
| F11 | **Links oficiais podem quebrar.** As páginas do gov.br mudam de endereço com frequência. | As referências e os botões "Saiba mais" ficariam quebrados. | Rodar uma vez por mês uma verificação automática dos links das referências, que avise quando um link parar de abrir. | C |
| F12 | **E-mail pessoal no histórico do repositório.** Dois commits antigos foram feitos com um endereço de e-mail pessoal como autor, e o repositório é público. | Qualquer pessoa pode ver esse e-mail no histórico. | Para os próximos commits, usar o e-mail "noreply" que o GitHub oferece nas configurações da conta. Apagar do histórico exige reescrever o repositório inteiro; só vale fazer se o autor quiser, e com cuidado. | A |
| F13 | **Listas diferentes entre a cartilha e o guia do site.** Os sinais de perigo da gestante e da criança são mais completos no "Pra onde eu vou?" do que na seção 5 da cartilha. | O leitor pode achar que um sinal "não conta" por não estar no papel. | Decidir qual lista vale e igualar as duas (`FUNDAMENTACAO.md` seção 5, item 11). | A |
| F14 | **Pontos da revisão anterior ainda abertos.** (a) Linha 243: "Procure a emergência se aparecer falta de ar forte", enquanto o resto da cartilha manda ligar 192 para falta de ar forte. (b) Linha 267: "Aperte o corte com um pano limpo no caminho" (conferir se as fontes 12 e 13 dizem isso). (c) Linha 233: o nome "Toxcen-ES" (conferir o nome atual numa página oficial da Sesa-ES). | Pequenas contradições confundem o leitor. | Decidir cada uma (`REVISAO_GERAL.md` B1.4 e B1.5). | A |

### 2.3 Menores: melhoram a qualidade

| # | Fragilidade | O que fazer | Quem |
|---|---|---|---|
| F15 | **Letra pequena no folder.** O texto principal tem 9,3 pt e a lista de fontes, 5,6 pt. Idosos e pessoas com pouca visão podem ter dificuldade. | Testar a leitura com idosos. Se for difícil, tirar texto do folder (ele já leva ao site) em vez de diminuir a letra. | A, C |
| F16 | **PDFs sem estrutura para leitor de tela.** Os PDFs da cartilha e do folder não são "marcados" (tagged). | Quem usa leitor de tela deve ser orientado a usar o site, que é acessível. Gerar PDF marcado é possível, mas exige outra ferramenta (a confirmar). | C |
| F17 | **Os PDFs não ficam guardados para uso sem internet.** O site funciona offline, mas os PDFs só abrem com internet. | Avisar na página ("precisa de internet") ou guardar o folder, que é pequeno, no modo offline. | C |
| F18 | **Livreto de 36 páginas é caro para imprimir.** | Para a divulgação em massa, usar o folder (1 folha A4). Imprimir o livreto só para unidades de saúde e escolas, como material de consulta. | A |
| F19 | **Serviços externos gratuitos.** O site usa GitHub Pages, GoatCounter (contador de visitas), VLibras e Google Maps. | Se um deles mudar ou sair do ar, só aquela parte para; o resto continua. Registrar no `README.md` o que cada um faz e o que acontece se parar. | C |
| F20 | **Os 48 itens do teste não foram revisados.** | Revisar, em especial "pressão 15 por 9 sem sintomas → postinho" (`FUNDAMENTACAO.md` seção 5, item 8). | A |
| F21 | **Vídeos ainda em teste.** Há 5 roteiros e um teste animado de 10 s (vídeo 1, em `videos/src/`). | Terminar os vídeos só depois da revisão do conteúdo, porque as falas saem da cartilha. Começar pelos que divulgam o "Pra onde eu vou?". | A |

---

## 3. Melhorar a experiência de uso

### 3.1 No site

| Proposta | Para quê | Esforço |
|---|---|---|
| **Completar o aviso de "sem internet"** | O site já avisa quando está sem internet. Falta dizer que o guia funciona, mas o mapa e os PDFs precisam de internet. | Pequeno |
| **Data de atualização visível** em cada página ("Informações conferidas em ...") | Dá confiança e mostra quando o conteúdo está velho (F8). | Pequeno |
| **Página "Para profissionais e parceiros"** | Explica como imprimir, como usar o folder numa sala de espera e como pedir o arquivo editável. Facilita as parcerias do projeto. | Médio |
| **Modo "sala de espera"** (tela cheia, letra grande, passando sozinho pelas situações) | Para TVs de unidades de saúde. | Médio |
| **Teste com pessoas reais** (5 a 8 pessoas por rodada, olhando a pessoa usar o celular) | Mostra onde as pessoas travam. Precisa de aprovação no CEP (F5). | Médio |

### 3.2 No impresso

| Proposta | Para quê |
|---|---|
| **Cartaz A3 "Pra onde eu vou?"** com o mesmo esquema do folder e um QR code | Para paredes de unidades de saúde, escolas e farmácias. Reaproveita o esquema do folder, sem texto novo. |
| **Ímã de geladeira ou cartão de bolso** só com 192, 136, 188 e o QR code | É o material que a pessoa guarda. Custo baixo. |
| **QR codes diferentes por local de divulgação** (escola, UBS, evento), com o mesmo endereço e um marcador no fim | Mostra no contador de visitas qual local trouxe mais acessos, sem coletar dado pessoal. |

---

## 4. Tornar o conteúdo mais didático

Todas as ideias abaixo reaproveitam o texto de `conteudo/`, como manda o `CLAUDE.md`. Nenhuma cria orientação médica nova.

| Proposta | Como funciona | Observação |
|---|---|---|
| **Histórias com personagens** | Uma pessoa por situação (por exemplo, "Dona Maria com pressão alta", "o filho com febre"). Cada história mostra o caminho certo: postinho → especialista → hospital. Pode virar tirinha no site, no folder e nos vídeos. | O site já tem personagens (`personagens.js`). Usar o mesmo desenho. |
| **Um desenho (pictograma) para cada uma das 12 situações** | Ajuda quem lê pouco. O mesmo ícone aparece no site, no folder e no cartaz. | Testar se as pessoas entendem cada desenho. |
| **Versão em áudio da cartilha** | Gravar o texto, com voz humana, em trechos curtos. Serve para quem não lê e para enviar por WhatsApp. | O botão "Ouvir" do site usa voz do celular, que nem sempre soa bem. |
| **"Mitos e verdades"** | Frases comuns ("na emergência é mais rápido", "o postinho só dá remédio") com a resposta da cartilha. | Só com respostas que já estão na cartilha, com a mesma fonte. |
| **Antes e depois** | Uma pergunta antes de ler e a mesma pergunta depois. Mostra para o leitor o que ele aprendeu. | Se for usado para pesquisa, precisa do CEP (F5). |
| **Medir de novo a legibilidade** | Calcular o índice de Flesch depois da revisão final, e comparar com a tabela de `PROXIMOS_PASSOS.md`. | A seção 3 (Atenção Secundária) foi a mais difícil (índice 56). |
| **Validação formal** | Com juízes (especialistas), usando o IVCES; com o público, usando o SAM. | Já descrito em `PROXIMOS_PASSOS.md`. Fortalece o TCC. |

---

## 5. Integrações possíveis

Ordem sugerida: primeiro as que não dependem de ninguém de fora; depois as que dependem de parceria.

### 5.1 Sem depender de parceiros

| Integração | O que já existe | Proposta |
|---|---|---|
| **Links diretos para cada resultado** | Cada resultado do "Pra onde eu vou?" já tem endereço próprio (a parte depois do `#`). | Usar esses links em QR codes de cartazes e em posts de redes sociais (por exemplo, um post sobre dengue que leva direto ao resultado da dengue). |
| **Meu SUS Digital** (aplicativo oficial do Ministério da Saúde) | Não citado no site. | Explicar, com fonte oficial, para que serve (vacinas, exames, Cartão SUS) e pôr o link da página oficial. Era um tema pendente (`REVISAO_GERAL.md` B3). |
| **Imagens para compartilhar** | `site/ferramentas/gerar-imagem.js` já gera a imagem de compartilhamento. | Gerar um cartão por situação, pronto para Instagram e WhatsApp, a partir do texto do roteiro. |
| **Calendário** | O site já exporta lembrete de consulta (arquivo de calendário). | Manter. Não guardar mais dados de saúde no celular sem necessidade. |

### 5.2 Com parceria ou dados oficiais (a confirmar)

| Integração | Proposta | O que precisa conferir |
|---|---|---|
| **Lista oficial de UBS e UPA** | Mostrar a unidade mais próxima a partir de uma lista oficial, em vez da busca no Google Maps. | Se o CNES (cadastro nacional de estabelecimentos de saúde) ou a Prefeitura de Vitória oferecem essa lista em dados abertos, com que frequência é atualizada e com que licença **(a confirmar)**. |
| **Agendamento da Prefeitura de Vitória** | Um botão "Marcar consulta no postinho" que leva ao serviço oficial. | Qual é o serviço oficial atual e se ele aceita link direto **(a confirmar)**. |
| **Guia dentro de outros sites** | Uma versão do "Pra onde eu vou?" que a Secretaria, a EMESCAM ou escolas possam colocar nos próprios sites, sempre puxando o conteúdo atualizado deste projeto. | Acordo com cada parceiro sobre quem responde pelo conteúdo. |
| **Material para agentes comunitários de saúde** | Um roteiro curto para o agente usar o folder nas visitas. | Parceria com a Semus; o conteúdo continua sendo o da cartilha. |
| **Outras cidades** | O site separa o que é de Vitória (`conteudo/contatos.md`). Outra cidade poderia ter sua versão trocando só esse arquivo. | Cada cidade precisa conferir os próprios contatos e serviços com fontes oficiais locais. |

**O que não recomendo:** robô de conversa (chatbot) com inteligência artificial para responder dúvidas de saúde. Ele pode inventar orientações, o que vai contra a regra do projeto de só usar fonte oficial conferida.

---

## 6. Propostas para o futuro (depois do TCC)

1. **Transformar em projeto de extensão** da EMESCAM, com novos alunos a cada ano. Resolve a manutenção (F8) e o "uma pessoa só" (F7).
2. **Avaliar o efeito** em uma unidade parceira: comparar a procura por urgência por casos leves antes e depois da divulgação. Precisa do CEP, de parceria com a Semus e de um método definido pelo orientador.
3. **Artigo ou relato de experiência** sobre a construção da cartilha, com a validação por juízes e pelo público.
4. **Versões para públicos específicos**: gestantes, pais de crianças pequenas, idosos. Mesmo texto-base, recortes diferentes.
5. **Tradução para Libras em vídeo** de trechos principais, além do VLibras automático.

---

## 7. Ordem sugerida de trabalho

1. **Revisão médica** (F1 a F4, F13, F14, F20). Sem ela, nada mais anda.
2. **Novo cronograma e CEP** (F5, F6).
3. **Endereço definitivo e licença** (F7, F9), **antes de imprimir em quantidade**: o QR code fica no papel para sempre.
4. **Validação** com juízes e público; ajustes.
5. **Impressão do folder** e divulgação; vídeos.
6. **Plano de manutenção** (F8) e integrações (seção 5).

Do lado do código, os itens que podem ser feitos já, sem decisão médica: F10 (publicação que tenta de novo), F11 (verificação mensal de links), F17 (aviso sobre os PDFs) e a data de atualização visível (3.1).
