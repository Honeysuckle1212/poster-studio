@echo off
rem ASCII-only: Win7 cmd has a chcp 65001 batch-parsing bug that kills
rem UTF-8 batches before "pause" runs. Do NOT add Chinese or chcp here.
cd /d "%~dp0"
title Poster Render Service (offline)
echo ============================================
echo   Poster Render Service (offline, 127.0.0.1)
echo   Keep this window OPEN while exporting.
echo ============================================
echo.
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 --version
  py -3 server.py
  goto end
)
where python >nul 2>nul
if %errorlevel%==0 (
  python --version
  python server.py
  goto end
)
echo [ERROR] Python 3 not found in PATH.
echo Install Python 3.8.10 (check "Add Python to PATH"), or use poster-render.exe.
:end
echo.
echo Service exited. Press any key to close this window.
pause >nul
