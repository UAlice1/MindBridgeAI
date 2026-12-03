@echo off
echo ========================================
echo YourVoice Backend - Quick Start
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [1/4] Installing dependencies...
    call npm install
    echo.
) else (
    echo [1/4] Dependencies already installed
    echo.
)

REM Generate Prisma client
echo [2/4] Generating Prisma client...
call npm run db:generate
echo.

REM Push database schema
echo [3/4] Syncing database schema...
call npm run db:push
echo.

REM Start backend server
echo [4/4] Starting backend server...
echo.
echo ========================================
echo Backend will start on http://localhost:3001
echo Health check: http://localhost:3001/health
echo ========================================
echo.
call npm run dev:backend
