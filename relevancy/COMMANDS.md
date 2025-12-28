# Quick Command Reference

## 🚀 Starting the Application

### Windows
```bash
# Option 1: Use quick start script
start.bat

# Option 2: Manual start
# Terminal 1 (Backend)
venv\Scripts\activate
python app.py

# Terminal 2 (Frontend)
cd frontend
npm run dev
```

### macOS/Linux
```bash
# Option 1: Use quick start script
chmod +x start.sh
./start.sh

# Option 2: Manual start
# Terminal 1 (Backend)
source venv/bin/activate
python app.py

# Terminal 2 (Frontend)
cd frontend
npm run dev
```

## 📦 Installation Commands

### First Time Setup (Windows)
```bash
# 1. Create virtual environment
python -m venv venv

# 2. Activate it
venv\Scripts\activate

# 3. Install Python packages
pip install -r requirements.txt

# 4. Download spaCy model
python -m spacy download en_core_web_sm

# 5. Install frontend packages
cd frontend
npm install
cd ..
```

### First Time Setup (macOS/Linux)
```bash
# 1. Create virtual environment
python3 -m venv venv

# 2. Activate it
source venv/bin/activate

# 3. Install Python packages
pip install -r requirements.txt

# 4. Download spaCy model
python -m spacy download en_core_web_sm

# 5. Install frontend packages
cd frontend
npm install
cd ..
```

## 🔧 Development Commands

### Backend
```bash
# Start dev server
python app.py

# Install new package
pip install package-name

# Update requirements.txt
pip freeze > requirements.txt

# Check installed packages
pip list

# Run Python shell with Flask context
python
>>> from app import *
>>> # Test functions here
```

### Frontend
```bash
cd frontend

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install new package
npm install package-name

# Check for outdated packages
npm outdated

# Update packages
npm update

# Lint code
npm run lint
```

## 🧪 Testing Commands

### Test Backend API
```bash
# Using curl (Windows: use Git Bash or WSL)
curl -X POST http://127.0.0.1:5000/check \
  -H "Content-Type: application/json" \
  -d "{\"inputSummary\":\"A mobile tourism app with GPS tracking\"}"

# Get all projects
curl http://127.0.0.1:5000/api/projects

# Using Python
python
>>> import requests
>>> response = requests.post('http://127.0.0.1:5000/check', 
...     json={'inputSummary': 'A mobile tourism app'})
>>> print(response.json())
```

### Test Frontend
```bash
# Open in browser
http://localhost:3000

# Check build size
cd frontend
npm run build
# Check frontend/dist/ folder size
```

## 🛠️ Maintenance Commands

### Update All Dependencies

#### Backend
```bash
# Activate venv first
pip install --upgrade pip
pip install -r requirements.txt --upgrade
python -m spacy download en_core_web_sm
```

#### Frontend
```bash
cd frontend
npm update
npm audit fix  # Fix vulnerabilities
```

### Clean & Reinstall

#### Backend
```bash
# Remove virtual environment
# Windows
rmdir /s venv

# macOS/Linux
rm -rf venv

# Recreate
python -m venv venv
# Then activate and install as normal
```

#### Frontend
```bash
cd frontend

# Windows
rmdir /s node_modules
del package-lock.json

# macOS/Linux
rm -rf node_modules
rm package-lock.json

# Reinstall
npm install
```

### Clear Cache
```bash
# Python cache
# Windows
for /d /r . %d in (__pycache__) do @if exist "%d" rd /s /q "%d"

# macOS/Linux
find . -type d -name __pycache__ -exec rm -rf {} +

# npm cache
npm cache clean --force
```

## 🐛 Debugging Commands

### Check Versions
```bash
python --version
pip --version
node --version
npm --version
git --version
```

### Check Installed Packages
```bash
# Python
pip show flask
pip show sentence-transformers
pip show spacy

# Node
npm list react
npm list vite
npm list tailwindcss
```

### Verify spaCy Model
```bash
python -c "import spacy; nlp = spacy.load('en_core_web_sm'); print('OK')"
```

### Check Port Usage
```bash
# Windows
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# macOS/Linux
lsof -i :5000
lsof -i :3000
```

### Kill Process on Port
```bash
# Windows (replace PID with actual process ID)
taskkill /PID <PID> /F

# macOS/Linux
kill -9 $(lsof -t -i:5000)
kill -9 $(lsof -t -i:3000)
```

## 📊 Production Commands

### Build Frontend for Production
```bash
cd frontend
npm run build
# Output in frontend/dist/
```

### Run with Production Server (Gunicorn)
```bash
# Install gunicorn first
pip install gunicorn

# Run with 4 workers
gunicorn -w 4 -b 0.0.0.0:5000 app:app

# With access log
gunicorn -w 4 -b 0.0.0.0:5000 app:app --access-logfile access.log
```

### Set Environment Variables
```bash
# Windows
set FLASK_ENV=production
set FLASK_DEBUG=0

# macOS/Linux
export FLASK_ENV=production
export FLASK_DEBUG=0
```

## 🔍 Useful Utilities

### Python Interactive Testing
```bash
python
>>> from app import projectDatabase, analyze_logical_flow
>>> project = projectDatabase[0]
>>> print(project['title'])
>>> result = analyze_logical_flow("Your test text here")
>>> print(result)
```

### Check File Sizes
```bash
# Windows
dir /s

# macOS/Linux
du -sh .
du -sh frontend/dist/
```

### View Logs
```bash
# Backend logs (if logging to file)
tail -f app.log

# Frontend dev logs (in terminal where npm run dev is running)
```

## 🌐 Network Commands

### Test Localhost
```bash
# Test if backend is responding
curl http://127.0.0.1:5000/api/projects

# Test if frontend is accessible
curl http://localhost:3000
```

### Check Network Interfaces
```bash
# Windows
ipconfig

# macOS/Linux
ifconfig
# or
ip addr show
```

## 📝 Git Commands (if using version control)

```bash
# Initialize repo
git init

# Add files
git add .

# Commit
git commit -m "Initial commit"

# Create .gitignore
# (already created in project)

# Check status
git status

# View changes
git diff
```

## 🎯 Quick Fixes

### "Module not found"
```bash
pip install -r requirements.txt
```

### "spaCy model not found"
```bash
python -m spacy download en_core_web_sm
```

### "Port already in use"
```bash
# Change port in app.py or use different port
# Backend: Edit line 517 in app.py
# Frontend: Vite will auto-select next port
```

### "npm packages missing"
```bash
cd frontend
npm install
```

### "Python not found"
```bash
# Try python3 instead of python
python3 --version
# Or add Python to PATH
```

### "Permission denied"
```bash
# Windows: Run as Administrator
# macOS/Linux: Use sudo (for system-wide installs)
sudo npm install -g npm@latest
```

## 🆘 Emergency Reset

If everything breaks:

```bash
# 1. Remove all generated files
# Windows
rmdir /s venv
rmdir /s frontend\node_modules
rmdir /s frontend\dist

# macOS/Linux
rm -rf venv
rm -rf frontend/node_modules
rm -rf frontend/dist

# 2. Reinstall everything
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
python -m spacy download en_core_web_sm

cd frontend
npm install
cd ..

# 3. Test
python app.py
# (in another terminal)
cd frontend && npm run dev
```

## 📚 Help Commands

```bash
# Python help
python --help
pip --help

# Flask help
python -m flask --help

# npm help
npm --help
npm help install

# Node help
node --help

# Get specific package info
pip show package-name
npm info package-name
```

## ✅ Verification Checklist

Run these to verify everything is working:

```bash
# 1. Python version
python --version  # Should be 3.8+

# 2. Node version
node --version  # Should be 16+

# 3. Virtual environment activated
which python  # Should point to venv
# or on Windows:
where python

# 4. Flask installed
pip show flask

# 5. spaCy model installed
python -c "import spacy; spacy.load('en_core_web_sm')"

# 6. Frontend packages installed
ls frontend/node_modules  # Should show many folders

# 7. Backend starts
python app.py  # Should show "Running on http://127.0.0.1:5000"

# 8. Frontend starts
cd frontend && npm run dev  # Should show "Local: http://localhost:3000"
```

---

**Keep this file handy for quick reference!** 📌

