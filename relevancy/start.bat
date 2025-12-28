@echo off
echo ========================================
echo FYP Relevancy Checker - Quick Start
echo ========================================
echo.

REM Check if virtual environment exists
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
    echo.
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate
echo.

REM Check if dependencies are installed
echo Checking Python dependencies...
pip show flask >nul 2>&1
if errorlevel 1 (
    echo Installing Python dependencies...
    pip install -r requirements.txt
    echo.
    echo Downloading spaCy model...
    python -m spacy download en_core_web_sm
    echo.
)

REM Check if frontend dependencies are installed
if not exist "frontend\node_modules\" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
    echo.
)

echo ========================================
echo Starting Backend Server...
echo ========================================
echo Backend will run on: http://127.0.0.1:5000
echo.
echo To start the frontend, open another terminal and run:
echo   cd frontend
echo   npm run dev
echo.
echo Then open: http://localhost:3000
echo ========================================
echo.

REM Start the Flask backend
python app.py

