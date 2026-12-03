@echo off
echo ============================================
echo Deploying YourVoice to Fly.io
echo ============================================
echo.
REM Secrets (GROQ_API_KEY, DATABASE_URL, JWT_SECRET, ...) are set once with
REM Set-FlySecrets.ps1 and stored by Fly. Never put keys in this file.
fly deploy -a yourvoice-app
echo.
pause
