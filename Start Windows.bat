@echo off
title Volle Runde
cd /d "%~dp0"
if not exist "server.py" goto entpacken
py -3 --version >nul 2>nul
if not errorlevel 1 goto mitpy
python --version >nul 2>nul
if not errorlevel 1 goto mitpython
echo.
echo   Es fehlt noch Python. Das ist gratis und in einer Minute installiert:
echo   1. Microsoft Store oeffnen und "Python" suchen
echo   2. "Python 3.13" der Python Software Foundation installieren
echo   3. Diese Datei nochmals doppelklicken
echo.
pause
exit /b
:entpacken
echo.
echo   Bitte zuerst die Zip-Datei ganz entpacken:
echo   Rechtsklick auf die Zip-Datei, dann "Alle extrahieren".
echo.
pause
exit /b
:mitpy
py -3 server.py
pause
exit /b
:mitpython
python server.py
pause
