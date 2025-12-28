@echo off
title FYP Relevancy Checker - Launcher
cls
echo ===================================================
echo    FYP Relevancy Checker - One-Click Start
echo ===================================================
echo.

REM --- 1. Python Setup ---11
echo [1/4] Checking Python Environment...
if not exist "venv" (
    echo        Creating virtual environment (First time setup)...
    python -m venv venv
)

echo        Activating virtual environment...
call venv\Scripts\activate

echo        Ensuring requirements are installed...
pip install -r requirements.txt
if errorlevel 1 (
   echo [ERROR] Failed to install python requirements.
   pause
   exit /b
)

echo        Checking NLP Model...
python -c "import spacy; spacy.load('en_core_web_sm')" 2>nul
if errorlevel 1 (
    echo        Downloading spacy model...
    python -m spacy download en_core_web_sm
)

echo.

REM --- 2. Frontend Setup ---
echo [2/4] Checking Frontend Environment...
cd frontend
if not exist "node_modules" (
    echo        Installing node modules (First time setup - this may take a minute)...
    call npm install
)
cd ..
echo.

REM --- 3. Launch Servers ---
echo [3/4] Launching Servers...

REM Start Backend in new window
start "FYP Backend Server" cmd /k "call venv\Scripts\activate & python app.py"

REM Start Frontend in new window
cd frontend
start "FYP Frontend Server" cmd /k "npm run dev"
cd ..

REM --- 4. Open Browser ---
echo [4/4] Opening Browser...
echo.
echo ===================================================
echo    All systems go! 
echo    Waiting 10 seconds for servers to wake up...
echo ===================================================
timeout /t 10

start http://localhost:3000

echo.
echo Done. You can minimize this window.
pause
