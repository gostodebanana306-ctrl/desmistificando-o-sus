@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo === Desmistificando o SUS - videos ===
echo.
if not exist node_modules (
  echo Instalando o Remotion. Isso so acontece na primeira vez e leva alguns minutos...
  call npm install
)
echo Abrindo a previa no navegador. Para fechar, feche esta janela.
call npm run studio
pause
