# Próximas melhorias do site (proposta, 5 dez. 2026)

Análise feita depois das rodadas de correções e melhorias (ver `REVISAO_GERAL.md`). Os itens feitos estão marcados com ✔.

## Como o site está hoje

- **Medições (Lighthouse, celular):** desempenho 99 a 100, acessibilidade 100 e boas práticas 100 em todas as páginas. A nota de busca é baixa de propósito (`noindex`, por ser rascunho).
- **Peso:** cerca de 250 KB no total, com fontes e imagens. Abre rápido mesmo em internet fraca.
- **Acessibilidade:** sem erros no axe em 16 telas. O site tem ouvir, tamanho do texto, contraste e Libras.
- **Pontos fracos que encontrei:**
  - O painel de cada andar em "Conheça o SUS" e o resultado de "Pra onde eu vou?" são muito texto corrido. Os 5 passos do encaminhamento, por exemplo, poderiam ser um desenho.
  - "Seus direitos" é uma lista longa de 13 cartões iguais.
  - As palavras difíceis da cartilha (regulação, encaminhamento, UTI...) não levam ao "Palavras do SUS".
  - O teste tem sempre as mesmas perguntas, na mesma ordem, e no fim não mostra o que a pessoa errou.
  - Não há modo escuro.

**Legenda.** Impacto: ●●● alto, ●● médio, ● baixo. Esforço: P pequeno, M médio, G grande. **A?** = precisa de decisão ou revisão dos autores antes.

---

## 1. Mais interativo

| # | Ideia | Para quê | Impacto | Esforço |
|---|---|---|---|---|
| I1 ✔ | **Palavras tocáveis.** Na cartilha, no "Conheça o SUS" e nos resultados, as 36 palavras do "Palavras do SUS" ficam sublinhadas com pontinhos. Ao tocar, abre um balão com a explicação. | A pessoa entende a palavra difícil na hora, sem sair da página. Usa o texto que já existe em `palavras.md`. | ●●● | M |
| I2 ✔ | **"Suas respostas" no resultado de "Pra onde eu vou?"** Uma linha como "Você respondeu: dor no peito? Não · Falta de ar? Não · Atendimento rápido? Sim", com o botão "Mudar uma resposta". | A pessoa entende por que chegou naquele lugar e corrige um toque errado sem recomeçar. | ●●● | P |
| I3 ✔ | **Os 5 passos do encaminhamento em desenho**, no andar 2 do "Conheça o SUS": postinho → papel de encaminhamento → fila da regulação → aviso da data → volta ao postinho. Cada passo acende ao rolar a tela. | É o ponto mais confuso para o público, e hoje é uma lista. O texto continua o mesmo da seção 3. | ●●● | M |
| I4 | **Lista "O que levar"** para marcar antes de sair de casa: documento com foto, CPF, Cartão SUS, caderneta de vacina, receitas e exames. Fica guardada no celular. | Transforma uma dica da cartilha em uma ação. ⚠ A lista exata está marcada [REVISAR] na cartilha. | ●● | P (A?) |
| I5 ✔ | **Teste melhor:** perguntas em ordem sorteada; no fim, "Reveja o que você errou", com a explicação de cada erro; jogar de novo mostra cartões em outra ordem. | Dá vontade de jogar de novo e ensina mais com os erros. | ●● | P |
| I6 | **Mais perguntas no teste.** Hoje são 8 mitos e 8 casos. Exemplos de temas: direitos, nome social, prontuário, CAPS, vacinas. | Mais conteúdo para quem gosta do jogo. Os textos saem da cartilha. | ●● | P (A?) |
| I7 ✔ | **Teste do AVC interativo:** três cartões grandes ("Sorria", "Levante os braços", "Repita uma frase") e, no fim, o botão de ligar 192. | Prático numa hora de nervoso. ⚠ Depende de os autores indicarem a fonte do teste em 3 passos (hoje está [REVISAR]). | ●● | P (A?) |
| I8 ✔ | **Leitura automática no "Pra onde eu vou?":** uma opção no painel de acessibilidade para cada pergunta ser lida sozinha quando aparece. | Para quem não lê bem. Hoje é preciso tocar em "Ouvir" em cada tela. | ●● | P |

## 2. Estética

| # | Ideia | Para quê | Impacto | Esforço |
|---|---|---|---|---|
| E1 ✔ | **Modo escuro**, que segue a configuração do celular, com um botão no painel de acessibilidade para forçar claro ou escuro. | Conforto à noite e economia de bateria. Hoje há cerca de 115 cores fixas no CSS e 77 nos desenhos: é preciso trocar por variáveis. | ●● | G |
| E2 ✔ | **"Seus direitos" em grupos**, cada um com ícone: Atendimento, Respeito, Informação e Remédios e documentos. Os cartões abrem e fecham. Os deveres ganham o mesmo visual. | A lista longa vira 4 blocos fáceis de achar. O texto não muda. | ●● | M |
| E3 ✔ | **Desenho no topo de cada página** (Palavras, Sobre, Cartilha), no mesmo estilo das portas e dos personagens. | Essas três páginas ainda não têm desenho; as outras têm. Deixa o site mais uniforme e acolhedor. | ● | P |
| E4 ✔ | **Resultado do "Pra onde eu vou?" mais visual:** os blocos (o que faz, o que levar, horário, onde fica) com ícones e em cartões que abrem e fecham, com o primeiro aberto. | Menos rolagem e leitura mais rápida no momento de dúvida. | ●● | M |
| E5 ✔ | **Pequenas animações:** o ✓ dos direitos se desenha ao aparecer na tela, botões afundam ao toque e a porta do "Conheça" acende o andar escolhido. Tudo some com "reduzir movimento". | Deixa o site mais vivo, sem pesar. | ● | P |
| E6 ✔ | **Barra do topo com a cor da página:** vermelha no resultado do SAMU, verde no postinho, amarela na UPA (inclusive a cor do navegador no celular). | Reforça a porta certa pela cor. | ● | P |

## 3. Funcionalidades novas

| # | Ideia | Para quê | Impacto | Esforço |
|---|---|---|---|---|
| F1 ✔ | **"Minha UBS":** a pessoa escreve o nome e o telefone do postinho dela, e do agente comunitário se quiser. Fica guardado só no celular e aparece na tela inicial e no resultado "Vá ao postinho", com botão de ligar. | Resolve, para cada pessoa, a falta dos telefones locais (hoje [TELEFONE LOCAL]). O site não inventa nenhum número: quem escreve é a pessoa. | ●●● | M |
| F2 ✔ | **Cartão de bolso para imprimir:** 192, 136, 188 e "Minha UBS" (F1), no tamanho de um cartão. | Para ter na carteira ou na geladeira. Útil para idosos. | ●● | P |
| F3 ✔ | **Busca geral:** a busca do "Palavras do SUS" passa a achar também trechos da cartilha e dos direitos ("vacina" mostra a palavra, a seção 2 e a situação 3 da seção 6). | Achar uma informação sem saber em que página ela está. | ●● | M |
| F4 ✔ | **Aviso de "versão nova":** quando o site for atualizado, quem tem a cópia guardada vê "Tem uma versão nova. Toque para atualizar." | Depois da revisão dos autores, garante que ninguém fique com o texto antigo. | ●● | P |
| F5 ✔ | **Compartilhar um resultado específico:** "Mandar este resultado", com link direto para ele (ex.: o resultado da UPA). | Um familiar manda para o outro o "Vá à UPA" com as orientações. | ● | P |
| F6 (C3 ✔) | **Contagem de uso para o TCC (C3)** e **"Esta página ajudou?" (C4)**, já propostos na `REVISAO_GERAL.md`. | Números para o trabalho. ⚠ C4 é consulta a pessoas: falar com o CEP. | ●●● | P (A?) |
| F7 | **Versão em espanhol** (imigrantes no ES) ou em **inglês**. | Alcance maior. ⚠ A tradução precisa de revisão. Vale só se os autores quiserem ampliar o escopo. | ● | G (A?) |

## 4. Otimização e qualidade

| # | Ideia | Para quê | Impacto | Esforço |
|---|---|---|---|---|
| O1 ✔ | **Testes automáticos dentro do repositório (`site/testes/`) e rodando no GitHub a cada mudança:** acessibilidade (axe) nas 16 telas, fluxo do teste, "Pra onde eu vou?", página alargando no celular e links internos quebrados. Se algo quebrar, a publicação para e avisa. | Hoje esses testes ficam fora do repositório e somem. Com eles no GitHub, qualquer mudança dos autores no texto é conferida sozinha. Foi um desses testes que achou o defeito da página alargando no celular. | ●●● | M |
| O2 ✔ | **Conferir os links das referências todo mês** (gov.br, planalto.gov.br), com uma tarefa automática no GitHub que abre um aviso se algum link quebrar. | O Ministério muda páginas com frequência. A cartilha depende dessas fontes. | ●● | P |
| O3 ✔ | **Aviso no `build.py` se o PDF do impresso ficar velho,** ou seja, se o texto de `conteudo/` mudou depois do último PDF. | Evita que o "Baixar para imprimir" mostre um texto diferente do site. | ●● | P |
| O4 | **Arquivos menores:** compactar o CSS e o JS na publicação (cerca de 13 KB a menos) e pôr no próprio HTML a parte do CSS que desenha o topo da tela. | Ganho pequeno: o Lighthouse estima 0,4 a 0,7 s em internet 3G lenta. O site já é rápido. | ● | P |
| O5 | **Fontes só com as letras do português.** | A fonte Nunito tem 39 KB e pode cair para cerca de 20 KB. Ganho pequeno. | ● | P |
| O6 | **Testar em celulares reais** (roteiro pronto: `TESTES_NO_CELULAR.md`) (tarefa 2.2 do `PROXIMOS_PASSOS.md`): Android simples, iPhone, internet fraca, sem internet, VLibras e Ouvir. | Algumas coisas só aparecem no aparelho de verdade: a voz, o menu de compartilhar, o VLibras. | ●●● | P (A) |

---

## Ordem sugerida

1. ✔ **Pacote 1: proteger o que já existe.** O1, O3 e F4. Pequenos, e evitam que um erro chegue ao ar depois da revisão.
2. ✔ **Pacote 2: o maior ganho para o público.** I1 (palavras tocáveis), I2 (suas respostas), F1 (Minha UBS) e I3 (passos do encaminhamento).
3. ✔ **Pacote 3: deixar mais bonito e gostoso de usar.** E2 (direitos em grupos), E4 (resultado mais visual), I5 (teste melhor) e E6.
4. ✔ **Pacote 4: maior.** E1 (modo escuro), F3 (busca geral) e F2 (cartão de bolso).
5. ✔ **Itens menores (5 dez. 2026):** F5, I8, E3, E5 e O2. Ficaram de fora O4 e O5, de ganho pequeno: precisam de ferramentas (esbuild, fonttools) que não pude instalar nesta sessão.
6. ✔ **I7 em rascunho (5 dez. 2026):** o teste do AVC interativo usa só o texto da seção 5 da cartilha e mostra o [REVISAR] da fonte. Se os autores retirarem o teste da cartilha, ele some do site sozinho.
7. ✔ **C3 (5 dez. 2026):** eventos no GoatCounter, sem dados pessoais. Lista em `site/README.md`.
8. ✔ **Extras (5 dez. 2026):** "Continuar de onde parei" na cartilha, botão "Pôr o site na tela do celular" e QR code do site no cartão de bolso.
9. **Com os autores:** I4, I6, F6 (C4), F7 e O6.

Nenhum item muda o conteúdo médico. Os que usam texto novo estão marcados com **A?** e só entram depois da revisão dos autores.
