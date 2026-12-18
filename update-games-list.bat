@echo off
rem Updates the games list in the menu and prepares new games to run from disk.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0launcher\update-games-list.ps1"
echo.
pause
