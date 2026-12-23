@echo off
title Hayat BESYO'da - Uygulama
cd /d "%~dp0"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "PATH=%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\emulator;%PATH%"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js bulunamadi. Node.js LTS kurup tekrar dene.
  pause
  exit /b 1
)

echo Paketler kontrol ediliyor...
call npm install --no-audit --no-fund
if errorlevel 1 (
  echo Kurulum basarisiz oldu. Bu pencerenin ekran goruntusunu gonder.
  pause
  exit /b 1
)

echo Uygulama baslatiliyor. Sanal telefon acik olmali. Bu pencereyi kapatma.
call npx expo start --android
pause
