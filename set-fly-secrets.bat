@echo off
echo ========================================
echo   Set Fly.io Secrets from .env
echo ========================================
echo.

REM Check if .env exists
if not exist .env (
    echo ERROR: .env file not found!
    echo Please create .env file first.
    pause
    exit /b 1
)

echo Reading .env file...
echo.

REM Read and display current values (masked)
echo Current .env configuration:
echo ----------------------------------------

for /f "usebackq tokens=1,* delims==" %%a in (".env") do (
    set "line=%%a"
    set "value=%%b"
    
    REM Skip comments and empty lines
    if not "!line!"=="" (
        if not "!line:~0,1!"=="#" (
            if "%%a"=="VITE_GROQ_API_KEY" echo ✓ GROQ API Key: [SET]
            if "%%a"=="DATABASE_URL" echo ✓ Database URL: [SET]
            if "%%a"=="JWT_SECRET" echo ✓ JWT Secret: [SET]
            if "%%a"=="VITE_HUGGINGFACE_API_KEY" echo ✓ HuggingFace Key: [SET]
            if "%%a"=="VITE_OPENAI_API_KEY" echo ✓ OpenAI Key: [SET]
        )
    )
)

echo ----------------------------------------
echo.

echo.
echo ========================================
echo   MANUAL SECRET SETTING REQUIRED
echo ========================================
echo.
echo Due to Windows batch limitations, please run these commands manually:
echo.
echo Copy and paste each command, replacing with actual values from .env:
echo.
echo ----------------------------------------

REM Parse .env and generate commands
for /f "usebackq tokens=1,* delims==" %%a in (".env") do (
    set "key=%%a"
    set "value=%%b"
    
    REM Remove quotes from value
    set "value=!value:"=!"
    
    REM Only show commands for required secrets
    if "%%a"=="VITE_GROQ_API_KEY" if not "!value!"=="" echo fly secrets set GROQ_API_KEY="!value!"
    if "%%a"=="DATABASE_URL" if not "!value!"=="" echo fly secrets set DATABASE_URL="!value!"
    if "%%a"=="JWT_SECRET" if not "!value!"=="" echo fly secrets set JWT_SECRET="!value!"
    if "%%a"=="VITE_HUGGINGFACE_API_KEY" if not "!value!"=="" if not "!value!"=="your_huggingface_token" echo fly secrets set HUGGINGFACE_API_KEY="!value!"
)

echo ----------------------------------------
echo.

echo After setting secrets, verify with:
echo   fly secrets list
echo.

pause
