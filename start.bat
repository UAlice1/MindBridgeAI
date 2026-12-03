@echo off
echo ========================================
echo   YourVoice Backend Setup and Start
echo ========================================
echo.

echo [1/5] Checking Node.js installation...
node --version
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js is installed
echo.

echo [2/5] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed
echo.

echo [3/5] Generating Prisma client...
call npm run db:generate
if errorlevel 1 (
    echo ERROR: Failed to generate Prisma client
    pause
    exit /b 1
)
echo ✓ Prisma client generated
echo.

echo [4/5] Syncing database schema...
call npm run db:push
if errorlevel 1 (
    echo ERROR: Failed to sync database
    echo Please check your DATABASE_URL in .env file
    pause
    exit /b 1
)
echo ✓ Database synced
echo.

echo [5/5] Starting backend server...
echo.
echo ========================================
echo   Backend server starting...
echo   URL: http://localhost:3001
echo   Health: http://localhost:3001/health
echo ========================================
echo.
call npm run dev:backend
