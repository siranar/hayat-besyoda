@echo off
title Sanal telefon - bu pencereyi kapatma
set "EMU=%LOCALAPPDATA%\Android\Sdk\emulator\emulator.exe"
"%EMU%" -avd Medium_Phone_API_37.0 -no-snapshot -gpu swiftshader_indirect
pause
