@echo off
setlocal
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to run the offline server.
  echo Install Node.js LTS from https://nodejs.org/ and run this script again.
  pause
  exit /b 1
)
node "%~dp0offline-server.mjs"
pause
