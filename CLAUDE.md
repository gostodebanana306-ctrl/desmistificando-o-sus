# CLAUDE.md — Desmistificando o SUS

## Contexto do projeto

TCC do curso de Medicina da EMESCAM (Escola Superior de Ciências da Santa Casa de Misericórdia de Vitória).

- **Título:** Desmistificando o SUS: Desenvolvimento de Cartilha para Orientar o Uso Correto dos Níveis de Atenção à Saúde
- **Autores:** Gabriel Barreto de Sousa, Júlia Ferri Leal Borges, Luciano Rabelo Bragatto
- **Orientador:** Prof. Dr. Dalton Valentim Vassallo
- **Ano:** 2025 (execução prevista em 2026)

### Problema
Muita gente desconhece como o SUS se organiza (atenção primária, secundária e terciária). Isso leva à procura errada por serviços, como ir à emergência por casos que a unidade básica resolveria. O resultado é sobrecarga de urgência/emergência e pior atendimento.

### Objetivo
Criar uma cartilha educativa, acessível e didática, que oriente a população sobre **onde e quando procurar cada nível de atenção do SUS**, valorizando a Atenção Primária como porta de entrada.

### Entregas (desfecho primário)
Cartilha **impressa e digital**, com divulgação em unidades de saúde, escolas e redes sociais (parcerias com Secretarias Municipais de Saúde, ONGs e eventos comunitários).

### Etapas (metodologia qualitativa e exploratória)
1. Revisão de literatura (SciELO, LILACS, BVS, PubMed). Descritores: Sistema Único de Saúde, Educação em Saúde, Atenção Primária à Saúde, Acesso aos Serviços de Saúde, Promoção da Saúde.
2. Análise de materiais informativos existentes (cartilhas, folders, infográficos, manuais do Ministério da Saúde).
3. Confecção da cartilha.
4. Estratégias de divulgação.

Cronograma: revisão jan–ago/2026; análise mar–ago/2026; confecção jun–ago/2026; divulgação ago–dez/2026.

O texto completo do projeto está em `projeto.md` (fornecido pelos autores; consultar antes de qualquer decisão de escopo).

## Regras obrigatórias

1. **Público leigo.** Escrever para quem não tem formação em saúde.
2. **Linguagem simples, nível de 6º ano.** Frases curtas, palavras do dia a dia, voz ativa. Evitar siglas e termos técnicos; quando inevitáveis, explicar na primeira vez (ex.: "UBS, a unidade básica de saúde, o 'postinho'").
3. **Fontes oficiais.** O conteúdo deve se basear em fontes oficiais do Ministério da Saúde (gov.br/saude, manuais e portarias). Citar a fonte de cada informação. Não inventar dados, números, telefones ou fluxos; se a fonte oficial não cobrir algo, sinalizar a lacuna em vez de preencher.
4. **Revisão pelos autores.** Todo conteúdo médico será revisado pelos autores antes de publicar. Marcar rascunhos como `STATUS: RASCUNHO — pendente de revisão dos autores` e nunca tratar como final nem publicar sem essa revisão.

## Estrutura do repositório

- `conteudo/` — textos-fonte da cartilha (única fonte de verdade do conteúdo).
- `site/` — versão digital (web) da cartilha.
- `impresso/` — arquivos da versão impressa (diagramação, PDFs, banner).
- `videos/` — roteiros e produção de vídeos de divulgação.

## Convenções

- Idioma: português do Brasil.
- Reaproveitar o texto de `conteudo/` no site, no impresso e nos vídeos, sem reescrever à parte, para manter tudo consistente.
- Não versionar vídeos renderizados (`*.mp4`, `videos/out/`) nem `node_modules/`.
