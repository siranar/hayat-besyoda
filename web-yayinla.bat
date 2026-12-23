@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo [1/3] Paketler kontrol ediliyor...
call npm install --no-audit --no-fund
echo.
echo [2/3] Web surumu hazirlaniyor...
if exist dist rmdir /s /q dist
call npx expo export --platform web
echo.
echo [3/3] Expo Hosting'e yukleniyor. Soru sorarsa Enter ile onayla.
call npx eas-cli@latest deploy --prod
echo.
echo Yukarida "https://....expo.app" ile biten adresi kopyala.
echo Bu adres iPhone'da Safari'de acilir, Expo Go gerekmez.
pause
