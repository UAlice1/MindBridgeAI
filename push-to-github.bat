@echo off
echo ============================================
echo   YourVoice AI - GitHub Push Script
echo ============================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)

echo [1/6] Checking git status...
git status >nul 2>&1
if errorlevel 1 (
    echo Initializing git repository...
    git init
    echo Git initialized!
) else (
    echo Git already initialized.
)
echo.

echo [2/6] Adding all files...
git add .
echo Files added!
echo.

echo [3/6] Committing changes...
git commit -m "Ready for deployment - %date% %time%"
if errorlevel 1 (
    echo No changes to commit or already committed.
)
echo.

echo [4/6] Setting up GitHub remote...
echo.
echo IMPORTANT: You need to provide your GitHub repository URL
echo.
echo Go to: https://github.com/new
echo Create a new repository named: yourvoice-ai
echo Then copy the URL that looks like:
echo https://github.com/YOUR_USERNAME/yourvoice-ai.git
echo.
set /p GITHUB_URL="Paste your GitHub repository URL here: "

REM Remove existing origin if it exists
git remote remove origin >nul 2>&1

REM Add new origin
git remote add origin %GITHUB_URL%
echo Remote added!
echo.

echo [5/6] Renaming branch to main...
git branch -M main
echo Branch renamed!
echo.

echo [6/6] Pushing to GitHub...
echo.
echo You will be asked for your GitHub credentials:
echo - Username: your GitHub username
echo - Password: your GitHub password OR Personal Access Token
echo.
echo NOTE: If password doesn't work, you need a Personal Access Token:
echo       https://github.com/settings/tokens
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo ============================================
    echo   PUSH FAILED!
    echo ============================================
    echo.
    echo Common reasons:
    echo 1. Wrong username/password
    echo 2. Need Personal Access Token instead of password
    echo 3. Repository doesn't exist on GitHub
    echo.
    echo To get a Personal Access Token:
    echo 1. Go to: https://github.com/settings/tokens
    echo 2. Click "Generate new token (classic)"
    echo 3. Check 'repo' permissions
    echo 4. Copy the token and use it as your password
    echo.
) else (
    echo.
    echo ============================================
    echo   SUCCESS!
    echo ============================================
    echo.
    echo Your code is now on GitHub!
    echo.
    echo Next steps:
    echo 1. Go to: https://vercel.com
    echo 2. Import your GitHub repository
    echo 3. Deploy!
    echo.
)

pause
