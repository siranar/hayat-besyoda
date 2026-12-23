@echo off
chcp 65001 >nul
cd /d "%~dp0"
set EAS_NO_VCS=1
echo [1/2] Paketler kontrol ediliyor...
call npm install --no-audit --no-fund
echo.
echo [2/2] APK Expo sunucularinda derleniyor. 10-20 dakika surebilir.
echo "Generate a new Android Keystore?" sorusuna Y (evet) de.
call npx eas-cli@latest build --platform android --profile apk
echo.
echo Bitince yukarida "https://expo.dev/artifacts/..." ile biten APK baglantisi cikar.
echo Bu baglantiyi Android telefonlarda acip APK'yi indirip kurabilirsiniz.
pause
