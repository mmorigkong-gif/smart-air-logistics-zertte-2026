@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 --version >nul 2>nul
  if not errorlevel 1 (
    py -3 ai_server.py
  ) else (
    python ai_server.py
  )
) else (
  python ai_server.py
)
pause
