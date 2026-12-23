@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Paketler kontrol ediliyor...
call npm install --no-audit --no-fund
call npm install --no-save --no-audit --no-fund @expo/ngrok
echo.
echo Uzak baglanti aciliyor. QR kod cikinca iPhone kamerasiyla okutun.
echo Bu pencere acik kaldigi surece uygulama calisir.
call npx expo start --tunnel
pause
