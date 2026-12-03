@echo off
echo ========================================
echo   MindBridgeAI - Fly.io Deployment
echo ========================================
echo.

echo Step 1: Checking Fly CLI...
where fly >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Fly CLI not found!
    echo Please install it first:
    echo powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"
    pause
    exit /b 1
)
echo ✓ Fly CLI found
echo.

echo Step 2: Authenticating with Fly.io...
echo Please complete the browser authentication...
fly auth login
if %errorlevel% neq 0 (
    echo ERROR: Authentication failed!
    pause
    exit /b 1
)
echo ✓ Authenticated
echo.

echo Step 3: Reading your .env file...
if not exist .env (
    echo ERROR: .env file not found!
    echo Please create .env file with your secrets
    pause
    exit /b 1
)
echo ✓ .env file found
echo.

echo ========================================
echo   IMPORTANT: Set Your Secrets
echo ========================================
echo.
echo Before deploying, you need to set these secrets:
echo.
echo 1. GROQ_API_KEY
echo 2. DATABASE_URL
echo 3. JWT_SECRET
echo.
echo Run these commands manually:
echo.
echo fly secrets set GROQ_API_KEY="your_key"
echo fly secrets set DATABASE_URL="your_database_url"
echo fly secrets set JWT_SECRET="your_jwt_secret"
echo.
echo ========================================
echo.

choice /C YN /M "Have you already set your secrets?"
if %errorlevel% equ 2 (
    echo.
    echo Please set your secrets first, then run this script again.
    pause
    exit /b 0
)

echo.
echo Step 4: Checking if app exists...
fly apps list | findstr "yourvoice-app" >nul 2>&1
if %errorlevel% neq 0 (
    echo App does not exist. Creating it...
    fly apps create yourvoice-app
    if %errorlevel% neq 0 (
        echo ERROR: Failed to create app!
        echo The name might be taken. Try a different name.
        pause
        exit /b 1
    )
    echo ✓ App created
) else (
    echo ✓ App already exists
)
echo.

echo Step 5: Deploying to Fly.io...
echo This will take 3-5 minutes...
echo.
fly deploy
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Deployment failed!
    echo Check the logs above for details.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   🎉 DEPLOYMENT SUCCESSFUL!
echo ========================================
echo.
echo Your app is live at:
echo https://yourvoice-app.fly.dev
echo.
echo Opening in browser...
fly open
echo.

echo Useful commands:
echo - View logs: fly logs -f
echo - Check status: fly status
echo - Redeploy: fly deploy
echo.
pause
