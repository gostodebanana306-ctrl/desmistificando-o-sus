# Plano da cartilha interativa – "Desmistificando o SUS"

## Conceito
A cartilha é uma **jornada**: um caminho com três portas (UBS, UPA/Pronto-socorro, Hospital), a mesma metáfora dos reels. O usuário não "lê uma cartilha": ele **descobre por qual porta entrar**. Mesma identidade visual dos vídeos (ver videos/GUIA_DE_ESTILO.md).

## Identidade visual
- Paleta: azul SUS #0055A5, verde #00A859, amarelo #FFD43B, vermelho de alerta #E63946, fundo claro #F4F6F8.
- Tipografia: títulos em fonte arredondada e grossa (ex.: Baloo 2 ou Nunito 800); texto em Nunito ou Inter, mínimo 18 px.
- Ilustrações: os mesmos bonequinhos dos reels (corpo em cápsula, cabeça redonda), em SVG ou imagens exportadas do projeto de vídeo.
- Cartões grandes com cantos bem arredondados, sombras suaves, botões grandes (fácil de tocar no celular).
- Microanimações: portas que abrem, bonequinho que anda, cartões que viram, confete ao acertar.
- Pensado primeiro para celular; no computador, mesmo layout centralizado.

## Telas e funcionalidades
1. **Início:** bonequinho diante das três portas + pergunta "Do que você precisa hoje?". Botões: "Pra onde eu vou?", "Conheça o SUS", "Teste seus conhecimentos".
2. **"Pra onde eu vou?" (o coração do site):** perguntas de sim/não, uma por tela. **Primeiro os sinais de alerta** (dor no peito, falta de ar, sinais de AVC, sangramento intenso, desmaio) → se sim, tela vermelha "Ligue 192 agora" com botão que liga. Depois: é urgente mas não grave? → UPA. É acompanhamento, sintoma leve, receita, vacina, exame de rotina? → UBS. No fim, a porta escolhida abre e mostra: o que esse serviço faz, o que levar, horário típico e [TELEFONE LOCAL].
3. **Conheça o SUS:** os três níveis como um prédio de três andares; tocar em cada andar abre a explicação com exemplos do dia a dia e o caminho do encaminhamento (UBS → especialista → hospital).
4. **Mito ou verdade:** cartões que viram ao tocar (ex.: "Na UPA eu sou atendido mais rápido" / "Para ir ao especialista preciso passar pela UBS").
5. **Você decide (casos):** 6–8 situações curtas; o usuário escolhe a porta, recebe a resposta com explicação e pontuação. Ao final, um selo "Sei usar o SUS".
6. **Seus direitos:** lista curta e visual.
7. **Sobre o projeto:** autores, orientador, EMESCAM, referências, aviso "Este material não substitui avaliação profissional. Em emergência, ligue 192."

## Sempre visível
- Botão fixo vermelho **"Emergência? 192"** (link tel:192).
- Botão "Ouvir" que lê o texto em voz alta (Web Speech API).
- Botão de aumentar fonte e modo alto contraste.
- Widget VLibras (tradutor de Libras do governo federal).

## Técnica
- HTML/CSS/JS sem dependências pesadas, publicado no GitHub Pages.
- Conteúdo lido de conteudo/cartilha.md (ou um arquivo de dados único), para que corrigir o texto atualize o site.
- Funciona offline depois de aberto uma vez (PWA simples) e carrega rápido em 4G.
- Contador de visitas anônimo, sem dados pessoais (para relatar o alcance no TCC).

## Ordem de construção (uma etapa por vez, revisando no celular)
1. Identidade visual + tela inicial.
2. "Pra onde eu vou?"
3. Conheça o SUS.
4. Mito ou verdade + Você decide.
5. Direitos, Sobre, acessibilidade, PWA.
6. Revisão final de conteúdo pelos autores e orientador.
