@echo off
setlocal
cd /d "%~dp0"

rem Reuse the project server if it is already responding on its expected API route.
curl.exe -fsS --max-time 2 http://127.0.0.1:8765/api/status 2>nul | findstr /C:"local-proxy" >nul
if not errorlevel 1 goto open_browser

where py >nul 2>nul
if not errorlevel 1 (
  py -3 --version >nul 2>nul
  if not errorlevel 1 (
    start "Smart Air local server" /D "%~dp0" py -3 ai_server.py
  ) else (
    start "Smart Air local server" /D "%~dp0" python ai_server.py
  )
) else (
  start "Smart Air local server" /D "%~dp0" python ai_server.py
)

rem Wait for the server instead of opening a dead localhost tab after a fixed delay.
for /L %%I in (1,1,15) do (
  curl.exe -fsS --max-time 2 http://127.0.0.1:8765/api/status 2>nul | findstr /C:"local-proxy" >nul
  if not errorlevel 1 goto open_browser
  timeout /t 1 /nobreak >nul
)

echo Smart Air-Logistics server did not start at http://127.0.0.1:8765/.
echo Check the server window for Python errors or a port conflict.
pause
exit /b 1

:open_browser
start "" http://127.0.0.1:8765/
exit /b 0
