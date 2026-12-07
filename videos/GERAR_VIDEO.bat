@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist node_modules call npm install
echo Gerando o video em videos\out\teste.mp4 ...
call npm run render
echo.
echo Pronto! O video esta em videos\out\teste.mp4
pause
