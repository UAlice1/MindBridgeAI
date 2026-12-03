@echo off
REM Step 1: push secrets from your local .env (git-ignored) to Fly.
REM Step 2: deploy. Never hardcode secrets in this file.
powershell -ExecutionPolicy Bypass -File "%~dp0Set-FlySecrets.ps1"
if %errorlevel% neq 0 exit /b 1
fly deploy -a yourvoice-app
pause
