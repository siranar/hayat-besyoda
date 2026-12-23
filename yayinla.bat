@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo [1/4] Paketler kuruluyor...
call npm install --no-audit --no-fund
call npx expo install expo-updates
echo.
echo [2/4] Expo hesabina giris. E-posta ve sifreyi sen yaz.
call npx eas-cli@latest login
echo.
echo [3/4] Proje Expo hesabina baglaniyor...
call npx eas-cli@latest init
call npx eas-cli@latest update:configure
echo.
echo [4/4] Yayinlaniyor...
call npx eas-cli@latest update --branch paylasim --message "prototip"
echo.
echo Yukaridaki "Update URL" veya QR baglantisini iPhone'lu arkadaslarina gonder.
pause
