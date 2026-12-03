@echo off
echo ========================================
echo   YourVoice Full Stack Start
echo   Frontend + Backend
echo ========================================
echo.

echo Checking Node.js installation...
node --version
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download from https://nodejs.org/
    pause
    exit /b 1
)
echo.

echo Installing dependencies (if needed)...
call npm install
echo.

echo Generating Prisma client...
call npm run db:generate
echo.

echo Syncing database...
call npm run db:push
echo.

echo ========================================
echo   Starting Frontend and Backend...
echo   Frontend: http://localhost:5173
echo   Backend: http://localhost:3001
echo ========================================
echo.
call npm run dev:all
