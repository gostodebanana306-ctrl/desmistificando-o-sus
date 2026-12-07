# videos/

Roteiros e arquivos-fonte de vídeos curtos de divulgação para redes sociais. Vídeos renderizados vão em `videos/out/` e não são versionados (ver `.gitignore`).


- `roteiros.md`: rascunho dos 5 roteiros da série "Por qual porta entrar?", com as falas tiradas da cartilha e do teste (mesmas fontes). Pendente de revisão dos autores.
- `GUIA_DE_ESTILO.md`: formato, visual, legenda e estrutura dos vídeos.

## Como ver e gerar os videos (Windows)

Precisa do Node.js instalado.

- `ABRIR_PREVIA.bat`: clique duas vezes. Na primeira vez instala o Remotion (alguns minutos) e depois abre a previa no navegador.
- `GERAR_VIDEO.bat`: gera o MP4 em `videos/out/` (nao vai para o GitHub).

Codigo:

- `src/Teste.jsx`: teste de 10 s com a fala do Vídeo 1 ("Passou mal. E agora: postinho, UPA ou hospital? O caminho começa no postinho."), em 7 cortes de 1 a 2,4 s: coração, relógio, rosto em dúvida, placa com setas, multidão vista de cima, plano aberto do caminho e bonequinho feliz na porta da UBS.
- `src/cena/Bonequinho.jsx`: bonequinho com corpo em cápsula, braços e pernas curtas, calça, sapatos, sobrancelhas e expressões (`neutro`, `duvida`, `alegria`).
- `src/cena/Predio.jsx` (UBS, UPA, hospital), `Natureza.jsx` (árvores, arbustos, flores, postes, bancos, nuvens), `Objetos.jsx` (coração, relógio, placa), `formas.js` (geometrias arredondadas).
- `src/cena/Acabamento.jsx`: luz com sombra suave e oclusão de ambiente (GTAO do three.js).
- `src/Legenda.jsx` (uma palavra por vez), `src/Selo.jsx`, `src/Interrogacao.jsx` ("?" vermelho), `src/estilo.js` (cores do site).

Para conferir um quadro sem abrir a prévia: `npx remotion still src/index.js Teste out/quadro.png --frame=85`.
