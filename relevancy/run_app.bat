@echo off
echo =========================================
echo   FYP Relevancy Checker - Starting...
echo =========================================
echo.

REM Kill any existing Python processes
echo [1/4] Stopping old processes...
taskkill /F /IM python.exe >nul 2>&1
timeout /t 2 >nul

REM Start Backend
echo [2/4] Starting Backend (Flask)...
cd /d "%~dp0"
start "Backend Server" cmd /k "python app.py"
timeout /t 8

REM Start Frontend
echo [3/4] Starting Frontend (React)...
cd frontend
start "Frontend Server" cmd /k "npm run dev"
cd ..
timeout /t 5

REM Check Status
echo [4/4] Checking server status...
echo.
curl http://127.0.0.1:5000/api/projects >nul 2>&1
if %errorlevel% equ 0 (
    echo [SUCCESS] Backend is running on http://127.0.0.1:5000
) else (
    echo [WARNING] Backend may still be starting...
)

curl http://localhost:3000 >nul 2>&1
if %errorlevel% equ 0 (
    echo [SUCCESS] Frontend is running on http://localhost:3000
) else (
    echo [WARNING] Frontend may still be starting...
)

echo.
echo =========================================
echo   OPEN IN BROWSER: http://localhost:3000
echo =========================================
echo.
echo Press any key to open browser...
pause >nul
start http://localhost:3000

