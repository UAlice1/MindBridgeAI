@echo off
REM Reads secrets from your local .env (git-ignored) and stores them in Fly.
REM Never hardcode secrets in this file.
powershell -ExecutionPolicy Bypass -File "%~dp0Set-FlySecrets.ps1"
