@echo off
echo Launching FYP Relevancy Checker...

echo Starting Backend...
start "FYP Backend Server" cmd /k "call venv\Scripts\activate & python app.py"

echo Starting Frontend...
cd frontend
start "FYP Frontend Server" cmd /k "npm run dev"
cd ..

echo Opening Browser...
timeout /t 5
start http://localhost:3000

echo Done.
pause
